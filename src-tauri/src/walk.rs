//! Varredura recursiva de pastas, usada pela galeria de mapas e pela lista de modelos.

use std::collections::{BTreeSet, HashSet};
use std::path::{Path, PathBuf};

/// Todos os arquivos com a extensão `ext` sob `dir`, em ordem. Atalhos de pasta (symlink, junction) são
/// seguidos, mas cada pasta real entra uma vez só: um atalho para a pasta de cima não repete o acervo.
/// As pastas de verdade vêm antes dos atalhos, então o caminho que aparece é o original.
pub fn files_with_ext(dir: &Path, ext: &str) -> Vec<PathBuf> {
    let mut out = Vec::new();
    let mut seen: HashSet<PathBuf> = HashSet::new();
    let mut folders = vec![dir.to_path_buf()];
    let mut links: BTreeSet<PathBuf> = BTreeSet::new();
    loop {
        let (current, is_link) = match folders.pop() {
            Some(p) => (p, false),
            None => match links.pop_first() {
                Some(p) => (p, true),
                None => break,
            },
        };
        let first_time = match std::fs::canonicalize(&current) {
            Ok(real) => seen.insert(real),
            // sem o caminho real não dá para saber se um atalho volta para trás
            Err(_) => !is_link,
        };
        if !first_time {
            continue;
        }
        let Ok(entries) = std::fs::read_dir(&current) else { continue };
        for entry in entries.flatten() {
            let path = entry.path();
            if path.is_dir() {
                if entry.file_type().is_ok_and(|t| t.is_symlink()) {
                    links.insert(path);
                } else {
                    folders.push(path);
                }
            } else if path.extension().and_then(|e| e.to_str()).is_some_and(|e| e.eq_ignore_ascii_case(ext)) {
                out.push(path);
            }
        }
    }
    out.sort();
    out
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::os::unix::fs::symlink;

    fn tree(name: &str) -> PathBuf {
        let root = std::env::temp_dir().join(format!("bsp-museum-walk-{name}-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&root);
        std::fs::create_dir_all(root.join("cstrike/maps")).unwrap();
        std::fs::write(root.join("cstrike/maps/a.bsp"), b"x").unwrap();
        root
    }

    fn rel(root: &Path, found: &[PathBuf]) -> Vec<String> {
        found.iter().map(|p| p.strip_prefix(root).unwrap().to_string_lossy().to_string()).collect()
    }

    #[test]
    fn atalho_para_a_pasta_de_cima_nao_repete_os_mapas() {
        let root = tree("volta");
        symlink(&root, root.join("cstrike/maps/volta")).unwrap();
        assert_eq!(rel(&root, &files_with_ext(&root, "bsp")), ["cstrike/maps/a.bsp"]);
        let _ = std::fs::remove_dir_all(&root);
    }

    #[test]
    fn pasta_ligada_por_atalho_continua_no_acervo() {
        let root = tree("atalho");
        let outside = tree("outro-disco");
        std::fs::write(outside.join("cstrike/maps/b.bsp"), b"x").unwrap();
        // o mesmo destino por dois atalhos conta uma vez, e a pasta de verdade ganha do atalho
        symlink(outside.join("cstrike/maps"), root.join("cstrike/extra")).unwrap();
        symlink(outside.join("cstrike/maps"), root.join("cstrike/extra2")).unwrap();
        symlink(root.join("cstrike/maps"), root.join("cstrike/a-atalho")).unwrap();
        let found = files_with_ext(&root, "bsp");
        assert_eq!(rel(&root, &found), ["cstrike/extra/a.bsp", "cstrike/extra/b.bsp", "cstrike/maps/a.bsp"]);
        let _ = std::fs::remove_dir_all(&root);
        let _ = std::fs::remove_dir_all(&outside);
    }

    #[test]
    fn a_pasta_escolhida_pode_ser_um_atalho() {
        let root = tree("raiz");
        let link = root.join("raiz-link");
        symlink(root.join("cstrike"), &link).unwrap();
        assert_eq!(rel(&link, &files_with_ext(&link, "bsp")), ["maps/a.bsp"]);
        let _ = std::fs::remove_dir_all(&root);
    }
}
