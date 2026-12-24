use crate::bsp::entities::{self, EntitySummary, GameMode};
use crate::bsp::render::{self, RenderOptions};
use crate::bsp::wad;
use crate::bsp::{Bsp, Lump, LUMP_ENTITIES, LUMP_LIGHTING, LUMP_MODELS, LUMP_NAMES, LUMP_TEXTURES};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashMap};
use std::fs::File;
use std::io::{Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};

#[derive(Debug, Clone, Copy, Serialize, Deserialize)]
pub struct Bounds {
    pub mins: [f32; 3],
    pub maxs: [f32; 3],
    pub size: [f32; 3],
}

/// Achado barato (id + severidade), calculado na varredura sem abrir o BSP inteiro.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Problem {
    pub id: String,
    pub severity: Severity,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MapSummary {
    pub path: String,
    pub name: String,
    pub file_size: u64,
    pub title: Option<String>,
    /// modo que o prefixo do arquivo promete
    pub mode: GameMode,
    pub mode_label: String,
    /// modo que as entidades entregam
    pub mode_by_entities: GameMode,
    pub ct_spawns: usize,
    pub t_spawns: usize,
    pub entity_count: usize,
    pub bounds: Option<Bounds>,
    pub fullbright: bool,
    /// preenchido quando o arquivo não pôde ser lido
    pub error: Option<String>,
    /// regras que dá para decidir só com entidades + cabeçalho (sem `poucos-spawns`,
    /// que depende do nº de slots escolhido na UI)
    #[serde(default)]
    pub problems: Vec<Problem>,
    /// versão do BSP (30 GoldSrc, 29 Quake)
    #[serde(default)]
    pub bsp_version: i32,
}

#[derive(Debug, Clone, Serialize)]
pub struct LumpInfo {
    pub name: &'static str,
    pub length: usize,
    pub percent: f32,
}

pub use crate::diagnostics::{Finding, Severity};

#[derive(Debug, Clone, Serialize)]
pub struct MapDetail {
    pub summary: MapSummary,
    pub sky: Option<String>,
    pub wads: Vec<String>,
    pub textures: Vec<String>,
    pub texture_count: usize,
    pub embedded_textures: usize,
    pub face_count: usize,
    pub vertex_count: usize,
    pub model_count: usize,
    pub histogram: Vec<(String, usize)>,
    pub lumps: Vec<LumpInfo>,
    pub findings: Vec<Finding>,
    pub svg: String,
    pub polygons: usize,
    pub resources: crate::resources::ResourceReport,
    /// contagens baratas dos recursos extras (hulls, zonas, texturas animadas, estilos de luz, cena)
    pub extra: ExtraSummary,
}

/// O que o mapa tem além da geometria visual, só em contagens — o conteúdo vem sob
/// demanda (`hulls::hull_mesh`, `volumes::volumes`, `scene::scene_of`) ou na malha 3D.
#[derive(Debug, Clone, Serialize, Default)]
pub struct ExtraSummary {
    pub clipnodes: usize,
    pub hulls: Vec<crate::hulls::HullInfo>,
    /// zonas/gatilhos por classname
    pub zones: BTreeMap<String, usize>,
    /// faces de textura invisível (clip, aaatrigger, null…) que o mapa guardou
    pub invisible_faces: usize,
    /// grupos de textura animada (`+0nome`…)
    pub animated_textures: usize,
    /// estilos de luz usados pelas faces ou declarados por `light` (0 = estático)
    pub lightstyles: Vec<u8>,
    pub switchable_lights: usize,
    /// entidades de cena por tipo
    pub scene: BTreeMap<String, usize>,
    /// brush entities com `rendermode`/`renderfx` diferente do normal
    pub rendered_models: usize,
    /// brush entities com textura `scroll*` rolando
    pub scrolling_models: usize,
    pub train_routes: usize,
}

/// Contagens dos recursos extras de um mapa já aberto.
pub fn extra_summary(bsp: &Bsp, parsed: &[entities::Entity]) -> ExtraSummary {
    let (zones, invisible_faces) = crate::volumes::counts(bsp, parsed);
    let names = bsp.raw_texture_name.iter().filter(|n| !n.is_empty()).map(String::as_str);
    let styles = crate::bsp::lightstyle::collect(bsp, parsed);
    let scene = crate::scene::collect(bsp, parsed);
    let models = crate::scene::brush_models(bsp, parsed);
    ExtraSummary {
        clipnodes: bsp.clipnodes.len(),
        hulls: crate::hulls::hull_infos(bsp),
        zones,
        invisible_faces,
        animated_textures: crate::bsp::texanim::group(names, &|_| false).len(),
        switchable_lights: styles.iter().filter(|d| d.switchable).count(),
        lightstyles: styles.iter().map(|d| d.id).collect(),
        rendered_models: models.iter().filter(|m| m.render.is_some()).count(),
        scrolling_models: models.iter().filter(|m| m.scroll.is_some()).count(),
        train_routes: scene.routes.len(),
        scene: scene.counts,
    }
}

fn map_name(path: &Path) -> String {
    path.file_stem().map(|s| s.to_string_lossy().to_string()).unwrap_or_default()
}

fn bounds_of(model: Option<crate::bsp::Model>) -> Option<Bounds> {
    model.map(|m| Bounds {
        mins: m.mins,
        maxs: m.maxs,
        size: [m.maxs[0] - m.mins[0], m.maxs[1] - m.mins[1], m.maxs[2] - m.mins[2]],
    })
}

/// Lê só os bytes de um lump, sem carregar o mapa inteiro.
/// É o que torna a varredura de 200 mapas instantânea em vez de 1 GB de I/O.
fn read_lump(file: &mut File, lump: Lump) -> std::io::Result<Vec<u8>> {
    if lump.length == 0 {
        return Ok(Vec::new());
    }
    file.seek(SeekFrom::Start(lump.offset as u64))?;
    let mut buf = vec![0u8; lump.length];
    file.read_exact(&mut buf)?;
    Ok(buf)
}

/// Resumo de um mapa do qual só se conhece o caminho; `error` diz por quê.
pub fn failed_summary(path: &Path, error: String) -> MapSummary {
    MapSummary { error: Some(error), ..blank_summary(path) }
}

fn blank_summary(path: &Path) -> MapSummary {
    let name = map_name(path);
    let mode = entities::mode_from_prefix(&name);
    MapSummary {
        path: path.to_string_lossy().to_string(),
        name,
        file_size: std::fs::metadata(path).map(|m| m.len()).unwrap_or(0),
        title: None,
        mode,
        mode_label: mode.label().to_string(),
        mode_by_entities: GameMode::Unknown,
        ct_spawns: 0,
        t_spawns: 0,
        entity_count: 0,
        bounds: None,
        fullbright: false,
        error: None,
        problems: Vec::new(),
        bsp_version: 0,
    }
}

/// Resumo barato: cabeçalho + lump de entidades + lump de modelos.
pub fn summarize_file(path: &Path) -> MapSummary {
    let mut summary = blank_summary(path);

    let mut file = match File::open(path) {
        Ok(f) => f,
        Err(err) => {
            summary.error = Some(format!("não abriu: {err}"));
            return summary;
        }
    };

    let mut header = [0u8; 4 + 15 * 8];
    if let Err(err) = file.read_exact(&mut header) {
        summary.error = Some(format!("cabeçalho ilegível: {err}"));
        return summary;
    }
    let lumps = match Bsp::header(&header) {
        Ok((version, lumps)) => {
            summary.bsp_version = version;
            lumps
        }
        Err(err) => {
            summary.error = Some(err.to_string());
            return summary;
        }
    };

    let ent_bytes = match read_lump(&mut file, lumps[LUMP_ENTITIES]) {
        Ok(bytes) => bytes,
        Err(err) => {
            summary.error = Some(format!("lump de entidades ilegível: {err}"));
            return summary;
        }
    };
    let end = ent_bytes.iter().position(|&b| b == 0).unwrap_or(ent_bytes.len());
    let text = String::from_utf8_lossy(&ent_bytes[..end]);
    let parsed = entities::parse(&text);
    let ents = entities::summarize(&parsed);

    let model_bytes = read_lump(&mut file, lumps[LUMP_MODELS]).unwrap_or_default();
    let first_model = parse_first_model(&model_bytes);

    summary.title = ents.title.clone();
    summary.mode_by_entities = ents.mode_by_entities;
    summary.ct_spawns = ents.ct_spawns;
    summary.t_spawns = ents.t_spawns;
    summary.entity_count = ents.total;
    summary.bounds = bounds_of(first_model);
    summary.fullbright = lumps[LUMP_LIGHTING].length == 0;
    summary.problems = crate::diagnostics::entity_findings(&summary, &ents, 0)
        .into_iter()
        .map(|f| Problem { id: f.id.to_string(), severity: f.severity })
        .collect();
    summary
}

fn parse_first_model(bytes: &[u8]) -> Option<crate::bsp::Model> {
    use crate::bsp::reader::Cursor;
    if bytes.len() < 64 {
        return None;
    }
    let mut cur = Cursor::new(bytes);
    let mins = cur.vec3().ok()?;
    let maxs = cur.vec3().ok()?;
    let origin = cur.vec3().ok()?;
    let headnode = cur.i32().ok()?;
    let hull_heads = [cur.i32().ok()?, cur.i32().ok()?, cur.i32().ok()?];
    let visleafs = cur.i32().ok()?;
    let first_face = cur.i32().ok()?;
    let num_faces = cur.i32().ok()?;
    Some(crate::bsp::Model { mins, maxs, origin, headnode, hull_heads, visleafs, first_face, num_faces })
}

pub fn find_bsp_files(dir: &Path) -> Vec<PathBuf> {
    let mut out = Vec::new();
    let mut stack = vec![dir.to_path_buf()];
    while let Some(current) = stack.pop() {
        let Ok(entries) = std::fs::read_dir(&current) else { continue };
        for entry in entries.flatten() {
            let path = entry.path();
            if path.is_dir() {
                stack.push(path);
            } else if path.extension().and_then(|e| e.to_str()).is_some_and(|e| e.eq_ignore_ascii_case("bsp")) {
                out.push(path);
            }
        }
    }
    out.sort();
    out
}

/// Varredura paralela sem índice persistente (os testes usam; o app usa `scan_cached`).
#[cfg(test)]
pub fn scan(dir: &Path) -> Vec<MapSummary> {
    crate::util::par_map(&find_bsp_files(dir), |p| summarize_file(p), |p, msg| failed_summary(p, msg))
}

/// Índice persistente da varredura: o resumo de cada mapa, guardado com tamanho e
/// data do arquivo. Reabrir uma pasta de 2000 mapas só relê o que mudou.
#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct IndexCache {
    /// muda quando o formato do `MapSummary` muda: índice antigo é descartado
    #[serde(default)]
    pub version: u32,
    #[serde(default)]
    pub entries: HashMap<String, IndexEntry>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct IndexEntry {
    pub size: u64,
    pub mtime: u64,
    pub summary: MapSummary,
}

/// Subir sempre que `summarize_file` ou as regras de `entity_findings` mudarem.
pub const INDEX_VERSION: u32 = 3;

fn stamp(path: &Path) -> (u64, u64) {
    let meta = std::fs::metadata(path).ok();
    let size = meta.as_ref().map(|m| m.len()).unwrap_or(0);
    let mtime = meta
        .and_then(|m| m.modified().ok())
        .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
        .map(|d| d.as_secs())
        .unwrap_or(0);
    (size, mtime)
}

/// Varredura que reaproveita o índice: só os arquivos novos ou alterados são lidos.
/// Devolve os resumos e quantos vieram do cache.
pub fn scan_cached(dir: &Path, cache: &mut IndexCache) -> (Vec<MapSummary>, usize) {
    scan_cached_with(dir, cache, summarize_file)
}

fn scan_cached_with(dir: &Path, cache: &mut IndexCache, summarize: impl Fn(&Path) -> MapSummary + Sync) -> (Vec<MapSummary>, usize) {
    if cache.version != INDEX_VERSION {
        *cache = IndexCache { version: INDEX_VERSION, entries: HashMap::new() };
    }
    let files = find_bsp_files(dir);
    let mut slots: Vec<Option<MapSummary>> = Vec::with_capacity(files.len());
    let mut stale: Vec<(usize, PathBuf)> = Vec::new();
    // carimbo lido ANTES do resumo: arquivo alterado durante a varredura não fica
    // com o carimbo novo gravado ao lado do resumo velho
    let stamps: Vec<(u64, u64)> = files.iter().map(|p| stamp(p)).collect();
    for (i, path) in files.iter().enumerate() {
        let key = path.to_string_lossy().to_string();
        let (size, mtime) = stamps[i];
        match cache.entries.get(&key) {
            Some(entry) if entry.size == size && entry.mtime == mtime => slots.push(Some(entry.summary.clone())),
            _ => {
                slots.push(None);
                stale.push((i, path.clone()));
            }
        }
    }
    let hits = files.len() - stale.len();

    let fresh = crate::util::par_map(&stale, |(i, p)| (*i, summarize(p)), |(i, p), msg| (*i, failed_summary(p, msg)));
    for (i, summary) in fresh {
        let (size, mtime) = stamps[i];
        let key = files[i].to_string_lossy().to_string();
        // erro não entra no índice: arquivo preso por outro programa é relido na próxima abertura
        if summary.error.is_none() {
            cache.entries.insert(key, IndexEntry { size, mtime, summary: summary.clone() });
        } else {
            cache.entries.remove(&key);
        }
        slots[i] = Some(summary);
    }
    (slots.into_iter().flatten().collect(), hits)
}

/// Todas as regras que não precisam olhar o disco: entidades + BSP.
pub fn findings(summary: &MapSummary, ents: &EntitySummary, bsp: &Bsp, slots: usize) -> Vec<Finding> {
    let mut out = crate::diagnostics::entity_findings(summary, ents, slots);
    out.extend(crate::diagnostics::bsp_findings(ents, bsp));
    out
}

/// Mapa aberto por inteiro + achados completos (entidades, BSP e disco).
/// É o que o detalhe, a auditoria e a comparação compartilham.
pub struct Analysis {
    pub bsp: Bsp,
    pub ents: EntitySummary,
    pub summary: MapSummary,
    pub findings: Vec<Finding>,
    pub resources: crate::resources::ResourceReport,
}

pub fn analyze(path: &Path, slots: usize) -> Result<Analysis, String> {
    let bytes = std::fs::read(path).map_err(|e| format!("não leu o arquivo: {e}"))?;
    let bsp = Bsp::parse(&bytes).map_err(|e| e.to_string())?;
    drop(bytes);
    let parsed = entities::parse(&bsp.entities_raw);
    let ents = entities::summarize(&parsed);
    let mut summary = summarize_file(path);
    // O resumo leve não enxerga o lump de iluminação com precisão; aqui sim.
    summary.fullbright = bsp.lumps[LUMP_LIGHTING].length == 0;

    let resources = crate::resources::collect(path, &ents, &parsed);
    let mut findings = findings(&summary, &ents, &bsp, slots);
    findings.extend(crate::diagnostics::disk_findings(path, &ents, &bsp, &resources));
    findings.sort_by_key(|f| f.severity);
    Ok(Analysis { bsp, ents, summary, findings, resources })
}

pub fn lump_infos(bsp: &Bsp) -> Vec<LumpInfo> {
    let total: usize = bsp.lumps.iter().map(|l| l.length).sum();
    let mut lumps: Vec<LumpInfo> = bsp
        .lumps
        .iter()
        .enumerate()
        .map(|(i, l)| LumpInfo {
            name: LUMP_NAMES[i],
            length: l.length,
            percent: if total > 0 { l.length as f32 / total as f32 * 100.0 } else { 0.0 },
        })
        .collect();
    lumps.sort_by_key(|l| std::cmp::Reverse(l.length));
    lumps
}

pub fn detail(path: &Path, opts: RenderOptions, slots: usize) -> Result<MapDetail, String> {
    detail_with(path, Some(opts), slots)
}

/// `detail` sem a planta: `svg` vazio e `polygons` 0. Para quem só quer os dados
/// (servidor MCP, exportação de contexto) e não paga o desenho.
pub fn detail_lite(path: &Path, slots: usize) -> Result<MapDetail, String> {
    detail_with(path, None, slots)
}

fn detail_with(path: &Path, opts: Option<RenderOptions>, slots: usize) -> Result<MapDetail, String> {
    let Analysis { bsp, ents, summary, findings, resources } = analyze(path, slots)?;
    let (svg, polygons) = match opts {
        Some(opts) => {
            let rendered = render::top_down(&bsp, &ents.spawns, opts);
            (rendered.svg, rendered.polygons)
        }
        None => (String::new(), 0),
    };
    let extra = extra_summary(&bsp, &entities::parse(&bsp.entities_raw));

    let mut textures: Vec<String> = bsp.textures.iter().map(|t| t.name.clone()).collect();
    textures.sort();
    textures.dedup();

    Ok(MapDetail {
        summary,
        sky: ents.sky.clone(),
        wads: ents.wads.clone(),
        texture_count: bsp.textures.len(),
        embedded_textures: bsp.textures.iter().filter(|t| t.embedded).count(),
        textures,
        face_count: bsp.faces.len(),
        vertex_count: bsp.vertices.len(),
        model_count: bsp.models.len(),
        histogram: ents.histogram.clone(),
        lumps: lump_infos(&bsp),
        findings,
        svg,
        polygons,
        resources,
        extra,
    })
}

pub fn thumbnail(path: &Path) -> Result<String, String> {
    let bytes = std::fs::read(path).map_err(|e| format!("não leu o arquivo: {e}"))?;
    let bsp = Bsp::parse(&bytes).map_err(|e| e.to_string())?;
    let parsed = entities::parse(&bsp.entities_raw);
    let ents = entities::summarize(&parsed);
    Ok(render::top_down(&bsp, &ents.spawns, RenderOptions::thumbnail()).svg)
}

/// Textura embutida no BSP, decodificada para o frontend.
#[derive(Debug, Clone, Serialize)]
pub struct MeshTexture {
    pub name: String,
    /// `data:image/png;base64,...` ou `None` para textura que vem de WAD externo.
    pub png: Option<String>,
}

/// Os 6 lados do céu (formato `gfx/env` do GoldSrc/CS 1.6).
#[derive(Debug, Clone, Serialize)]
pub struct SkyBox {
    pub up: String,
    pub down: String,
    pub left: String,
    pub right: String,
    pub front: String,
    pub back: String,
}

/// Malha 3D pronta para o WebGL: triângulos não indexados em um array plano.
#[derive(Debug, Clone, Serialize)]
pub struct MeshDetail {
    /// xyz por vértice, 9 floats por triângulo.
    pub positions: Vec<f32>,
    /// uv por vértice, 6 floats por triângulo.
    pub uvs: Vec<f32>,
    /// índice de textura por triângulo; `u32::MAX` = sem imagem (só cor).
    pub texindex: Vec<u32>,
    /// texturas na ordem referenciada por `texindex`.
    pub textures: Vec<MeshTexture>,
    pub spawns: Vec<entities::SpawnPoint>,
    pub bounds: Option<Bounds>,
    /// céu do mapa (6 lados decodificados), quando o `gfx/env` existe.
    pub skybox: Option<SkyBox>,
    /// quantas texturas vieram de WAD (não das embutidas no BSP)
    pub wad_textures: usize,
    pub triangles: usize,
    pub skipped: usize,
    /// atlas de lightmaps (`data:image/png`), ausente em mapa fullbright
    pub lightmap: Option<String>,
    /// uv no atlas por vértice (6 floats por triângulo); vazio sem atlas
    pub lm_uvs: Vec<f32>,
    /// face do BSP de cada triângulo (`-1` = prop `.mdl`, sempre visível)
    pub tri_face: Vec<i32>,
    /// árvore + visibilidade para o viewer desenhar só o que a câmera enxerga
    pub pvs: Option<PvsData>,
    /// versão do BSP (30 GoldSrc, 29 Quake)
    pub bsp_version: i32,
    /// estilos de luz de cada face do BSP, 4 por face (`255` = vazio; tudo `255` = sem
    /// lightmap); vazio sem atlas. O atlas `lightmap` guarda o slot 0; os slots 1..=3 estão
    /// em `lightmap_layers`.
    pub face_styles: Vec<u8>,
    /// luz dos slots de estilo 1..=3, mesmo layout/UV do atlas `lightmap` (fundo preto,
    /// para somar com o multiplicador do estilo)
    pub lightmap_layers: Vec<LightLayer>,
    /// padrões dos estilos usados (ver `bsp::lightstyle`)
    pub lightstyles: Vec<crate::bsp::lightstyle::LightStyleDef>,
    /// grupos de textura animada, com o índice de cada quadro em `textures`
    pub texture_anims: Vec<crate::bsp::texanim::TextureAnim>,
    /// brush entities: faixa de faces, render props e rolagem de textura
    pub brush_models: Vec<crate::scene::BrushModelInfo>,
    /// fog, sol, luzes, sprites, sons, portas, trens e rotas
    pub scene: crate::scene::SceneEntities,
}

/// Camada extra do lightmap (um slot de estilo): PNG com o mesmo layout do atlas.
#[derive(Debug, Clone, Serialize)]
pub struct LightLayer {
    /// slot do estilo na face (1, 2 ou 3)
    pub slot: u8,
    pub png: String,
}

/// Dados mínimos de PVS: o viewer acha a folha da câmera descendo a árvore e
/// liga só as faces das folhas visíveis.
#[derive(Debug, Clone, Serialize)]
pub struct PvsData {
    /// 4 floats por plano: nx, ny, nz, dist
    pub planes: Vec<f32>,
    /// 3 ints por nó: plano, filho 0, filho 1 (negativo = folha `-1 - n`)
    pub nodes: Vec<i32>,
    /// 4 ints por folha: contents, visofs, primeira marksurface, quantidade
    pub leaves: Vec<i32>,
    pub marksurfaces: Vec<u16>,
    /// lump de visibilidade em base64
    pub visibility: String,
    pub headnode: i32,
    pub visleafs: i32,
    /// faces do modelo 0 (as demais são brush entities, sempre desenhadas)
    pub world_first_face: i32,
    pub world_face_count: i32,
}

fn pvs_data(bsp: &Bsp) -> Option<PvsData> {
    use base64::Engine as _;
    let world = bsp.models.first()?;
    if bsp.nodes.is_empty() || bsp.leaves.len() < 2 || bsp.visibility.is_empty() || world.visleafs <= 0 {
        return None;
    }
    Some(PvsData {
        planes: bsp.planes.iter().flat_map(|p| [p.normal[0], p.normal[1], p.normal[2], p.dist]).collect(),
        nodes: bsp.nodes.iter().flat_map(|n| [n.plane, i32::from(n.children[0]), i32::from(n.children[1])]).collect(),
        leaves: bsp
            .leaves
            .iter()
            .flat_map(|l| [l.contents, l.visofs, i32::from(l.first_marksurface), i32::from(l.num_marksurfaces)])
            .collect(),
        marksurfaces: bsp.marksurfaces.clone(),
        visibility: base64::engine::general_purpose::STANDARD.encode(&bsp.visibility),
        headnode: world.headnode,
        visleafs: world.visleafs,
        world_first_face: world.first_face,
        world_face_count: world.num_faces,
    })
}

/// Decode de uma textura com cache: primeiro os pixels embutidos no BSP,
/// depois — nome em mãos — a textura do WAD externo. Retorna `(slot, w, h)` ou
/// `None` quando não há imagem nenhuma (a face fica com cor neutra).
#[allow(clippy::too_many_arguments)]
fn texture_slot(
    cache: &mut HashMap<usize, Option<(usize, f32, f32)>>,
    textures: &mut Vec<MeshTexture>,
    bytes: &[u8],
    lump: Lump,
    raw: usize,
    raw_name: &str,
    wads: &mut wad::WadSet,
    quake: bool,
) -> Option<(usize, f32, f32)> {
    if let Some(known) = cache.get(&raw) {
        return *known;
    }
    let mut resolved = crate::bsp::texture_image_for(bytes, lump, raw, quake).map(|img| {
        let slot = textures.len();
        textures.push(MeshTexture { name: img.name, png: Some(img.png) });
        (slot, img.width as f32, img.height as f32)
    });
    if resolved.is_none() && !raw_name.is_empty() {
        if let Some((png, w, h)) = wads.resolve(raw_name) {
            let slot = textures.len();
            textures.push(MeshTexture { name: raw_name.to_string(), png: Some(png) });
            resolved = Some((slot, w as f32, h as f32));
        }
    }
    cache.insert(raw, resolved);
    resolved
}

/// Malha 3D do mapa. Diferente da planta, inclui tetos e paredes: é para ver o
/// estado do mapa andando por dentro dele.
pub fn mesh(path: &Path) -> Result<MeshDetail, String> {
    let bytes = std::fs::read(path).map_err(|e| format!("não leu o arquivo: {e}"))?;
    let bsp = Bsp::parse(&bytes).map_err(|e| e.to_string())?;
    let parsed = entities::parse(&bsp.entities_raw);
    let ents = entities::summarize(&parsed);
    let tex_lump = bsp.lumps[LUMP_TEXTURES];
    let mut wads = wad::WadSet::for_map(path, &ents.wads);
    let skybox = crate::bsp::sky::load_sky(path, ents.sky.as_deref().unwrap_or("")).and_then(|s| {
        if let (Some(up), Some(down), Some(left), Some(right), Some(front), Some(back)) =
            (&s[0], &s[1], &s[2], &s[3], &s[4], &s[5])
        {
            Some(SkyBox {
                up: up.clone(),
                down: down.clone(),
                left: left.clone(),
                right: right.clone(),
                front: front.clone(),
                back: back.clone(),
            })
        } else {
            None
        }
    });

    let empty = |spawns, skybox| MeshDetail {
        positions: Vec::new(),
        uvs: Vec::new(),
        texindex: Vec::new(),
        textures: Vec::new(),
        spawns,
        bounds: None,
        skybox,
        wad_textures: 0,
        triangles: 0,
        skipped: 0,
        lightmap: None,
        lm_uvs: Vec::new(),
        tri_face: Vec::new(),
        pvs: None,
        bsp_version: bsp.version,
        face_styles: Vec::new(),
        lightmap_layers: Vec::new(),
        lightstyles: Vec::new(),
        texture_anims: Vec::new(),
        brush_models: Vec::new(),
        scene: crate::scene::SceneEntities::default(),
    };
    let Some(bounds) = bsp.bounds() else {
        return Ok(empty(ents.spawns, skybox));
    };

    let mut cache: HashMap<usize, Option<(usize, f32, f32)>> = HashMap::new();
    let mut textures: Vec<MeshTexture> = Vec::new();
    let mut wad_textures = 0usize;
    let mut positions = Vec::new();
    let mut uvs = Vec::new();
    let mut texindex = Vec::new();
    let mut triangles = 0usize;
    let mut skipped = 0usize;
    let atlas = crate::bsp::light::build_atlas(&bsp);
    let mut lm_uvs: Vec<f32> = Vec::new();
    let mut tri_face: Vec<i32> = Vec::new();

    for (face_index, face) in bsp.faces.iter().enumerate() {
        if bsp.texture_name_of(face).is_some_and(render::is_invisible) {
            skipped += 1;
            continue;
        }
        let Some(points) = bsp.face_polygon(face) else {
            skipped += 1;
            continue;
        };
        if points.len() < 3 {
            skipped += 1;
            continue;
        }

        let texinfo_ix = face.texinfo as usize;
        let miptex = bsp.texinfo_miptex.get(texinfo_ix).copied();
        let raw_name = miptex
            .and_then(|m| bsp.raw_texture_name.get(m as usize))
            .map(String::as_str)
            .unwrap_or("");
        let mut slot = None;
        if let Some(m) = miptex {
            slot = texture_slot(&mut cache, &mut textures, &bytes, tex_lump, m as usize, raw_name, &mut wads, bsp.is_quake());
        }
        // Índice de textura para o frontend, com sentinela para "sem imagem".
        let index = slot.map(|(s, _, _)| s as u32).unwrap_or(u32::MAX);
        // Eixos de textura: transformam cada vértice do mundo em UV.
        let vecs = bsp.texinfo_vecs.get(texinfo_ix).copied();

        let mut face_uv: Vec<[f32; 2]> = vec![[0.0, 0.0]; points.len()];
        let mut face_lm: Vec<[f32; 2]> = Vec::new();
        if let Some(v) = vecs {
            let (w, h) = slot.map(|(_, w, h)| (w, h)).unwrap_or((1.0, 1.0));
            for (i, p) in points.iter().enumerate() {
                let (s, t) = crate::bsp::light::st_of(&v, *p);
                face_uv[i] = [s / w, t / h];
                if let Some(atlas) = &atlas {
                    face_lm.push(atlas.uv(face_index, s, t));
                }
            }
        }
        if let Some(atlas) = &atlas {
            if face_lm.is_empty() {
                face_lm = vec![atlas.white_uv(); points.len()];
            }
        }

        // Fan triangulation: faces de brush do GoldSrc são convexas.
        for i in 1..points.len() - 1 {
            let a = points[0];
            let b = points[i];
            let c = points[i + 1];
            positions.extend_from_slice(&[a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]]);
            let ua = face_uv[0];
            let ub = face_uv[i];
            let uc = face_uv[i + 1];
            uvs.extend_from_slice(&[ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]]);
            if atlas.is_some() {
                let (la, lb, lc) = (face_lm[0], face_lm[i], face_lm[i + 1]);
                lm_uvs.extend_from_slice(&[la[0], la[1], lb[0], lb[1], lc[0], lc[1]]);
            }
            texindex.push(index);
            tri_face.push(face_index as i32);
            triangles += 1;
        }
    }

    // Texturas animadas: cada quadro vira uma entrada em `textures` (do BSP ou do WAD).
    let wad_names = wad::declared_name_sets(path, &ents.wads);
    let mut texture_anims = crate::bsp::texanim::group(
        bsp.raw_texture_name.iter().filter(|n| !n.is_empty()).map(String::as_str),
        &|name| wad_names.iter().any(|set| set.contains(name)),
    );
    {
        let mut by_name: HashMap<String, i32> = HashMap::new();
        let mut slot_of = |name: &str, textures: &mut Vec<MeshTexture>| -> i32 {
            let lower = name.to_ascii_lowercase();
            if let Some(&s) = by_name.get(&lower) {
                return s;
            }
            let raw = bsp.raw_texture_name.iter().position(|n| n.eq_ignore_ascii_case(name));
            let slot = match raw {
                Some(ix) => texture_slot(&mut cache, textures, &bytes, tex_lump, ix, &bsp.raw_texture_name[ix], &mut wads, bsp.is_quake())
                    .map(|s| s.0 as i32),
                None => wads.resolve(name).map(|(png, _, _)| {
                    textures.push(MeshTexture { name: name.to_string(), png: Some(png) });
                    (textures.len() - 1) as i32
                }),
            }
            .unwrap_or(-1);
            by_name.insert(lower, slot);
            slot
        };
        for anim in &mut texture_anims {
            anim.frame_slots = anim.frames.iter().map(|f| slot_of(f, &mut textures)).collect();
            anim.alt_slots = anim.alt_frames.iter().map(|f| slot_of(f, &mut textures)).collect();
        }
    }

    // Conta quantas texturas vieram de WAD (não embutidas no BSP).
    let mut embedded_names: std::collections::HashSet<String> = std::collections::HashSet::new();
    for t in &bsp.textures {
        if t.embedded {
            embedded_names.insert(t.name.to_ascii_lowercase());
        }
    }
    for t in &textures {
        if !embedded_names.contains(&t.name.to_ascii_lowercase()) {
            wad_textures += 1;
        }
    }

    // Props: entidades com `.mdl` explícito no BSP (cycler, monster_generic
    // etc.) entram nos mesmos arrays da malha do brush — sem controle
    // separado na UI, o toggle "texturizado" que já existe liga tudo junto.
    // Arquivo `.mdl` ausente ou corrompido é pulado em silêncio: não pode
    // derrubar a leitura do mapa inteiro por causa de um prop.
    let mod_dir = wad::mod_dir_of(path);
    // O mesmo `.mdl` costuma aparecer em dezenas de entidades: lê, decodifica e envia as
    // texturas uma vez só e reaproveita a malha em cada instância.
    let mut prop_cache: HashMap<String, Option<(u32, crate::mdl::MdlModel)>> = HashMap::new();
    for inst in &ents.model_instances {
        let key = inst.model.to_ascii_lowercase();
        if !prop_cache.contains_key(&key) {
            let loaded = wad::find_asset(&mod_dir, &inst.model)
                .and_then(|p| crate::mdl::files::parse_file(&p, &crate::mdl::ParseOptions::default()).ok());
            let entry = loaded.map(|model| {
                let base = textures.len() as u32;
                for t in &model.textures {
                    textures.push(MeshTexture { name: t.name.clone(), png: Some(t.png.clone()) });
                }
                (base, model)
            });
            prop_cache.insert(key.clone(), entry);
        }
        let Some((base_tex, prop)) = prop_cache.get(&key).and_then(|e| e.as_ref()) else { continue };
        let base_tex = *base_tex;
        let place = crate::mdl::entity_transform(inst.origin, inst.angles);
        for v in prop.positions.chunks_exact(3) {
            let world = place([v[0], v[1], v[2]]);
            positions.extend_from_slice(&world);
        }
        uvs.extend_from_slice(&prop.uvs);
        texindex.extend(prop.texindex.iter().map(|t| base_tex + t));
        triangles += prop.texindex.len();
        // prop sem lightmap: aponta todo vértice para o texel branco do atlas.
        tri_face.extend(std::iter::repeat(-1).take(prop.texindex.len()));
        if let Some(atlas) = &atlas {
            let white = atlas.white_uv();
            for _ in 0..prop.texindex.len() * 3 {
                lm_uvs.extend_from_slice(&white);
            }
        }
    }

    let lightmap = atlas.as_ref().and_then(|a| crate::bsp::rgba_png(a.width, a.height, &a.rgba));
    if lightmap.is_none() {
        lm_uvs.clear();
    }
    let mut lightmap_layers = Vec::new();
    let mut face_styles = Vec::new();
    if let (Some(a), Some(_)) = (&atlas, &lightmap) {
        for layer in &a.layers {
            if let Some(png) = crate::bsp::rgba_png(a.width, a.height, &layer.rgba) {
                lightmap_layers.push(LightLayer { slot: layer.slot, png });
            }
        }
        // face sem retângulo no atlas não tem luz própria: não anuncia estilos
        for (i, face) in bsp.faces.iter().enumerate() {
            face_styles.extend_from_slice(&if a.faces.get(i).copied().flatten().is_some() { face.styles } else { [255; 4] });
        }
    }

    Ok(MeshDetail {
        positions,
        uvs,
        texindex,
        textures,
        spawns: ents.spawns,
        bounds: bounds_of(Some(bounds)),
        skybox,
        wad_textures,
        triangles,
        skipped,
        lightmap,
        lm_uvs,
        tri_face,
        pvs: pvs_data(&bsp),
        bsp_version: bsp.version,
        face_styles,
        lightmap_layers,
        lightstyles: crate::bsp::lightstyle::collect(&bsp, &parsed),
        texture_anims,
        brush_models: crate::scene::brush_models(&bsp, &parsed),
        scene: crate::scene::collect(&bsp, &parsed),
    })
}

// ------------------------------------------------------------- visualizador avulso

/// Pasta com `.mdl` (recursiva, agrupada pela subpasta imediata) — a árvore
/// que o visualizador avulso navega (`models/player`, `models/weapons`, a
/// raiz de `models/` etc.), sem depender de um `.bsp` aberto.
#[derive(Debug, Clone, Serialize)]
pub struct ModelDir {
    /// caminho relativo à raiz escolhida (`.` pra a própria raiz)
    pub name: String,
    pub path: String,
    pub count: usize,
}

fn find_mdl_files(dir: &Path) -> Vec<PathBuf> {
    let mut out = Vec::new();
    let mut stack = vec![dir.to_path_buf()];
    while let Some(current) = stack.pop() {
        let Ok(entries) = std::fs::read_dir(&current) else { continue };
        for entry in entries.flatten() {
            let path = entry.path();
            if path.is_dir() {
                stack.push(path);
            } else if path.extension().and_then(|e| e.to_str()).is_some_and(|e| e.eq_ignore_ascii_case("mdl")) {
                out.push(path);
            }
        }
    }
    out.sort();
    out
}

/// Agrupa os `.mdl` encontrados sob `root` pela pasta imediata que os contém.
pub fn list_model_dirs(root: &Path) -> Vec<ModelDir> {
    let mut counts: HashMap<PathBuf, usize> = HashMap::new();
    for file in find_mdl_files(root) {
        if let Some(parent) = file.parent() {
            *counts.entry(parent.to_path_buf()).or_insert(0) += 1;
        }
    }
    let mut out: Vec<ModelDir> = counts
        .into_iter()
        .map(|(path, count)| {
            let name = path.strip_prefix(root).unwrap_or(&path).to_string_lossy().replace('\\', "/");
            ModelDir { name: if name.is_empty() { ".".to_string() } else { name }, path: path.to_string_lossy().to_string(), count }
        })
        .collect();
    out.sort_by(|a, b| a.name.cmp(&b.name));
    out
}

/// `.mdl` diretamente dentro de `dir` (não recursivo — cada `ModelDir` já é
/// uma pasta folha da árvore acima).
pub fn list_models(dir: &Path) -> Vec<String> {
    let Ok(entries) = std::fs::read_dir(dir) else { return Vec::new() };
    let mut out: Vec<String> = entries
        .flatten()
        .map(|e| e.path())
        .filter(|p| p.extension().and_then(|e| e.to_str()).is_some_and(|e| e.eq_ignore_ascii_case("mdl")))
        .map(|p| p.to_string_lossy().to_string())
        .collect();
    out.sort();
    out
}

/// Modelo `.mdl` isolado, decodificado pro frontend — mesma malha não-indexada
/// de `MeshDetail`, mais o que o frontend precisa pra animar: vértices em espaço
/// local do bone (skinning na CPU), metadado das sequências e famílias de skin.
/// Os quadros de cada sequência vêm sob demanda (`load_sequence`).
#[derive(Debug, Clone, Serialize)]
pub struct MdlSummary {
    /// pose de repouso, em espaço de mundo do modelo
    pub positions: Vec<f32>,
    pub uvs: Vec<f32>,
    pub texindex: Vec<u32>,
    pub textures: Vec<MeshTexture>,
    pub sequences: Vec<String>,
    pub sequence_info: Vec<crate::mdl::SeqInfo>,
    /// mesmos vértices de `positions`, em espaço local do bone dono (9 floats por triângulo)
    pub local_positions: Vec<f32>,
    /// bone dono de cada vértice (3 por triângulo)
    pub vert_bones: Vec<u8>,
    pub num_bones: u32,
    /// por família de skin: textura que substitui cada textura base (índice = textura da família 0)
    pub skin_families: Vec<Vec<u32>>,
    /// controladores, bodygroups, materiais, hitboxes, attachments, eventos (campos novos, opcionais)
    #[serde(flatten)]
    pub extra: crate::mdl::MdlExtra,
}

pub fn load_model(path: &Path) -> Result<MdlSummary, String> {
    load_model_ex(path, None, None, None, None)
}

/// `load_model` com bodygroup (`body`), família de skin e cores de time
/// (`top`/`bottom`, matiz 0..255). Tudo `None` = igual a `load_model`.
pub fn load_model_ex(
    path: &Path,
    body: Option<u32>,
    skin: Option<u32>,
    top: Option<u8>,
    bottom: Option<u8>,
) -> Result<MdlSummary, String> {
    let opts = crate::mdl::ParseOptions { body: body.unwrap_or(0), skin: skin.unwrap_or(0), top, bottom };
    let model = crate::mdl::files::parse_file(path, &opts)?;
    Ok(MdlSummary {
        positions: model.positions,
        uvs: model.uvs,
        texindex: model.texindex,
        textures: model
            .textures
            .into_iter()
            .map(|t| MeshTexture { name: t.name, png: Some(t.png) })
            .collect(),
        sequences: model.sequences,
        sequence_info: model.seq_info,
        local_positions: model.local_positions,
        vert_bones: model.vert_bones,
        num_bones: model.num_bones,
        skin_families: model.skin_families,
        extra: model.extra,
    })
}

/// Quadros de uma sequência (pose de mundo por bone), carregados sob demanda
/// pra não mandar a animação inteira do modelo de uma vez pelo IPC. Arredondados
/// a 1e-4 (sobra de sobra pra pose; encurta o JSON pela metade).
pub fn load_sequence(path: &Path, index: usize) -> Result<crate::mdl::SeqFrames, String> {
    load_sequence_ex(path, index, None, None, false)
}

/// `load_sequence` com blenders (bytes 0..255 dos blenders 0 e 1), bone controllers
/// (bytes dos controladores 0..3 e da boca) e caixas de acerto por quadro. Grupos
/// externos (`nome01.mdl`) são lidos da mesma pasta.
pub fn load_sequence_ex(
    path: &Path,
    index: usize,
    blend: Option<[u8; 2]>,
    controllers: Option<[u8; 5]>,
    hitboxes: bool,
) -> Result<crate::mdl::SeqFrames, String> {
    let opts = crate::mdl::SeqOptions { blend: blend.unwrap_or_default(), controllers, hitboxes };
    let mut frames = crate::mdl::files::sequence_file(path, index, &opts)?;
    for v in frames.data.iter_mut().chain(&mut frames.attachments).chain(&mut frames.hitboxes) {
        *v = (*v * 1e4).round() / 1e4;
    }
    Ok(frames)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn mapa_que_derruba_o_parser_aparece_na_galeria_e_nao_fica_no_indice() {
        let root = std::env::temp_dir().join(format!("bsp-museum-panico-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&root);
        std::fs::create_dir_all(&root).unwrap();
        for i in 0..40 {
            std::fs::write(root.join(format!("m{i:02}.bsp")), b"x").unwrap();
        }
        let mut cache = IndexCache::default();
        let summarize = |p: &Path| {
            assert!(!p.ends_with("m07.bsp"), "indice fora do lump");
            blank_summary(p)
        };
        let (maps, _) = scan_cached_with(&root, &mut cache, summarize);
        assert_eq!(maps.len(), 40, "nenhum mapa some da galeria");
        assert_eq!(maps[7].name, "m07");
        assert!(maps[7].error.as_deref().unwrap().contains("indice fora do lump"));
        assert_eq!(cache.entries.len(), 39, "o que falhou é tentado de novo na próxima abertura");

        let (again, hits) = scan_cached_with(&root, &mut cache, blank_summary);
        assert_eq!((hits, again.len()), (39, 40));
        assert!(again[7].error.is_none());
        let _ = std::fs::remove_dir_all(&root);
    }
}
