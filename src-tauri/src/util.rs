//! Utilidades de I/O compartilhadas pelo app e pelo servidor MCP.

use std::path::Path;

/// Grava por arquivo temporário + renomeação: queda no meio da escrita não deixa o arquivo
/// pela metade (o `settings.json` guarda favoritos e notas do usuário). O temporário tem nome
/// único por chamada para duas gravações simultâneas não truncarem uma à outra.
pub fn write_atomic(path: &Path, data: &[u8]) -> std::io::Result<()> {
    use std::io::Write;
    static SEQ: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);
    let seq = SEQ.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
    let stem = path.file_name().and_then(|n| n.to_str()).unwrap_or("file");
    let tmp = path.with_file_name(format!(".{stem}.{}.{seq}.tmp", std::process::id()));
    let result = (|| {
        let mut file = std::fs::File::create(&tmp)?;
        file.write_all(data)?;
        file.sync_all()?;
        drop(file);
        std::fs::rename(&tmp, path)
    })();
    if result.is_err() {
        let _ = std::fs::remove_file(&tmp);
    }
    result
}

/// Grava um arquivo de texto (planta SVG, relatório de auditoria, lista de FastDL).
pub fn export_text(target: &str, content: &str) -> Result<(), String> {
    // o frontend só exporta estes formatos; recusar o resto limita o estrago se algum
    // texto de mapa hostil conseguir injetar script no WebView
    const ALLOWED: [&str; 6] = ["svg", "txt", "csv", "md", "html", "json"];
    let ext = Path::new(target).extension().and_then(|e| e.to_str()).map(str::to_ascii_lowercase);
    if !ext.as_deref().is_some_and(|e| ALLOWED.contains(&e)) {
        return Err(format!("extensão não permitida para exportação: {target}"));
    }
    std::fs::write(target, content).map_err(|e| format!("não gravou {target}: {e}"))
}

/// Confere um caminho vindo da interface antes de abri-lo: sem `..`, é arquivo comum
/// (não pasta, não dispositivo), tem uma das extensões esperadas e não passa de `max_bytes`.
/// Devolve o tamanho. Cada visualizador (sprite, WAD, imagem) só abre o formato que declara.
pub fn check_file(path: &Path, exts: &[&str], max_bytes: u64) -> Result<u64, String> {
    use std::path::Component;
    if path.components().any(|c| matches!(c, Component::ParentDir)) {
        return Err(format!("caminho com `..` não é aceito: {}", path.display()));
    }
    let ext = path.extension().and_then(|e| e.to_str()).map(str::to_ascii_lowercase);
    if !ext.as_deref().is_some_and(|e| exts.contains(&e)) {
        return Err(format!("extensão não suportada (esperado: {}): {}", exts.join(", "), path.display()));
    }
    let meta = std::fs::metadata(path).map_err(|e| format!("não abriu {}: {e}", path.display()))?;
    if !meta.is_file() {
        return Err(format!("não é um arquivo: {}", path.display()));
    }
    if meta.len() > max_bytes {
        return Err(format!("arquivo grande demais ({} bytes, máximo {max_bytes}): {}", meta.len(), path.display()));
    }
    Ok(meta.len())
}

/// `check_file` + leitura inteira do arquivo.
pub fn read_checked(path: &Path, exts: &[&str], max_bytes: u64) -> Result<Vec<u8>, String> {
    check_file(path, exts, max_bytes)?;
    std::fs::read(path).map_err(|e| format!("não leu {}: {e}", path.display()))
}

/// Roda `f` e devolve a mensagem do pânico em vez de deixá-lo subir.
fn guarded<R>(f: impl FnOnce() -> R) -> Result<R, String> {
    std::panic::catch_unwind(std::panic::AssertUnwindSafe(f)).map_err(|p| {
        let text = p.downcast_ref::<&str>().map(|s| s.to_string()).or_else(|| p.downcast_ref::<String>().cloned());
        format!("falha interna ao analisar: {}", text.as_deref().unwrap_or("sem mensagem"))
    })
}

/// Aplica `f` a cada item em até 8 threads e devolve os resultados na ordem de entrada.
/// Serve às varreduras de pasta (galeria, auditoria, exportação de contexto). Um item que entra em
/// pânico vira `on_panic(item, mensagem)`: a saída tem sempre o tamanho da entrada, então um mapa
/// hostil não some calado nem leva junto os vizinhos da mesma thread.
pub fn par_map<T: Sync, R: Send>(items: &[T], f: impl Fn(&T) -> R + Sync, on_panic: impl Fn(&T, String) -> R + Sync) -> Vec<R> {
    let one = |item: &T| guarded(|| f(item)).unwrap_or_else(|msg| on_panic(item, msg));
    let workers = std::thread::available_parallelism().map(|n| n.get()).unwrap_or(4).min(8);
    if items.len() < 2 || workers < 2 {
        return items.iter().map(one).collect();
    }
    let chunk = items.len().div_ceil(workers);
    let one = &one;
    let mut out: Vec<R> = Vec::with_capacity(items.len());
    std::thread::scope(|scope| {
        let handles: Vec<_> = items.chunks(chunk).map(|slice| scope.spawn(move || slice.iter().map(one).collect::<Vec<_>>())).collect();
        for h in handles {
            // só chega aqui em pânico se o próprio `on_panic` falhar: é erro nosso, não do arquivo
            out.extend(h.join().unwrap_or_else(|p| std::panic::resume_unwind(p)));
        }
    });
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn panico_em_um_item_nao_apaga_os_vizinhos() {
        let items: Vec<u32> = (0..64).collect();
        let out = par_map(&items, |&i| if i == 5 { panic!("boom {i}") } else { Ok(i) }, |_, msg| Err(msg));
        assert_eq!(out.len(), 64, "um item por entrada");
        assert_eq!(out[5], Err("falha interna ao analisar: boom 5".to_string()));
        assert!(out.iter().enumerate().all(|(i, r)| i == 5 || *r == Ok(i as u32)), "ordem e vizinhos preservados");
    }

    #[test]
    fn panico_com_um_item_so_tambem_vira_erro() {
        let out = par_map(&[1u8], |_| -> Result<u8, String> { panic!("sozinho") }, |_, msg| Err(msg));
        assert_eq!(out, vec![Err("falha interna ao analisar: sozinho".to_string())]);
    }
}
