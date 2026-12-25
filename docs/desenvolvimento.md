# Desenvolvimento

- [Rodar a partir do código](#rodar-a-partir-do-código)
- [Requisitos](#requisitos)
- [Configuração](#configuração)
- [Arquitetura](#arquitetura)
- [Testes](#testes)
- [Gates de CI](#gates-de-ci)
- [zp-replay](#zp-replay-demos-goldsrc)

## Rodar a partir do código

```bash
bun install
bun run app          # tauri dev
bun run app:build    # instaladores em src-tauri/target/release/bundle (NSIS/MSI, deb/AppImage, dmg)
```

Precisa de Rust (MSVC no Windows) e do WebView2 — que já vem no Windows 11. No Linux, as libs do Tauri
(`libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `libsoup-3.0-dev`, `librsvg2-dev`).

Na primeira execução, clique em **escolher pasta…** e aponte para a pasta com os `.bsp`
(subpastas incluídas). A escolha fica salva para a próxima abertura.

Para só ver o app no navegador (sem Tauri; os comandos do backend não respondem): `bun run dev` serve em
`http://localhost:1420` (porta fixa, `strictPort`). `bun run build` faz typecheck e gera `dist/`.

## Requisitos

- [Bun](https://bun.sh) (gerenciador de pacotes e runner de testes; o CI usa a versão estável mais recente — não há versão fixada).
- Rust estável, MSRV `1.77` (`src-tauri/Cargo.toml`); no Windows, toolchain MSVC e WebView2.
- Linux: `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, `libsoup-3.0-dev`, `libjavascriptcoregtk-4.1-dev`, `librsvg2-dev`.
- Só para refazer as capturas de tela: Node e `playwright` (ver [Testes](#testes)).

O servidor MCP (`bsp-museum-mcp`) compila sem GTK/WebKit com `--no-default-features`.

## Configuração

O app não lê variáveis de ambiente; a pasta de mapas e as anotações ficam no `settings.json` do app. As
variáveis abaixo valem para o servidor MCP e para o script de capturas (detalhes em [`docs/MCP.md`](MCP.md)):

| variável | uso |
|---|---|
| `BSP_MUSEUM_ROOTS` | raízes extras do servidor MCP, separadas por `:` ou `;` (soma-se aos `--root`) |
| `BSP_MUSEUM_ALLOW_WRITE` | `1` = mesmo que `--allow-write` (deixa `map_radar` gravar `overviews/`) |
| `BSP_MUSEUM_MAX_OUTPUT` | teto em bytes do JSON de cada resposta MCP (padrão 48000) |
| `FIXTURE_DIR` | pasta de saída dos mapas sintéticos dos testes `gerar_dados_*` |
| `PLAYWRIGHT_MODULE` | caminho alternativo do módulo `playwright` em `scripts/screenshots.mjs` |

Nenhuma variável guarda segredo. `.env*` está no `.gitignore`.

## Arquitetura

```
src-tauri/src/
  bsp/reader.rs     cursor little-endian com limites checados (nada de panic em arquivo torto)
  bsp/mod.rs        header + lumps: vértices, arestas, surfedges, faces, texinfo (vecs), texturas; e a decodificação de pixels (mip0 + paleta -> PNG)
  bsp/entities.rs   parser do lump de texto + resumo (spawns, WADs, skyname, modo pelas entidades, instâncias de .mdl)
  bsp/palette.rs    paleta indexada (8bpp + 256 cores) -> RGBA, compartilhada por BSP/WAD/.mdl
  bsp/wad.rs        abre os `.wad`/`.mdl` declarados pelo mapa e resolve o pixel/arquivo por nome
  bsp/sky.rs        decodifica os 6 lados do céu (TGA/BMP de gfx/env) e monta a caixa do skybox
  bsp/render.rs     planta baixa em SVG                    ← puro, sem I/O
  bsp/light.rs      atlas de lightmaps + uv por vértice    ← puro
  bsp/tree.rs       ponto -> folha da árvore BSP (spawn em sólido)
  diagnostics.rs    regras: entidades (varredura), BSP/limites, disco (WAD/modelos/sons)
  resources.rs      o que o mapa precisa (FastDL), `.res`, sky, modelos, sons
  audit.rs          diagnóstico da pasta inteira + duplicados por hash
  compare.rs        comparação lado a lado de dois mapas
  entity_list.rs    entidades com posição para o painel clicável
  radar.rs          radar verde (PNG/BMP + overview .txt)
  mdl/mod.rs        parser de modelo `.mdl` (GoldSrc studiomodel v10) — pose, animação, blends, controladores, bodygroups
  mdl/extra.rs      metadados: controladores, bodyparts, flags de material, remap de cor, hitboxes, attachments, eventos
  mdl/files.rs      arquivos irmãos na pasta do modelo: `nomeT.mdl` (texturas) e `nome01.mdl` (sequências)
  catalog.rs        varredura, diagnóstico, montagem do detalhe, da malha 3D e do visualizador avulso de .mdl
  main.rs           comandos Tauri, cache e settings (só com a feature `app`)
  lib.rs            núcleo sem interface (usado pelo app e pelo servidor MCP)
  mcp/, bin/mcp.rs  servidor MCP stdio; agentctx.rs exporta o contexto para agentes
  spr.rs wadlist.rs image.rs audio.rs pak.rs modfiles.rs nav.rs demo.rs textfiles.rs  formatos de Skins (modelos, WAD, sprites, áudio, arquivos)
  hulls.rs volumes.rs scene.rs bsp/lightstyle.rs bsp/texanim.rs  recursos extras do mapa
src/                frontend (Vite + TS puro)
  viewer3d.ts       cena Three.js: chunks, lightmap, PVS, frustum, foco em entidade
  lib/geometry.ts   malha -> chunks (puro; roda no Web Worker e nos testes)
  lib/pvs.ts        folha da câmera + faces visíveis (puro)
  lib/filters.ts    filtros/ordenação/anotações da galeria (puro)
  lib/report.ts     relatório de auditoria (MD/CSV/HTML) e lista de FastDL (puro)
  i18n.ts           pt/en (`lib/dict.ts`, `lib/findings-en.ts`)
  ui/               detalhe, comparação, auditoria, modal
  lib/mdl-controls.ts  slider -> byte, cache de quadros, plano de material, caixas por quadro do .mdl (puro)
  lib/dict-model.ts    textos do painel do .mdl (entra em `DICT`)
  lib/skins.ts      família de skin -> textura, projeção UV <-> pixel, hit-test de triângulo UV (puro)
  lib/skins-catalog.ts  subabas de modelo: prefixo v_/w_/p_, pasta models/player e time TR/CT/zumbi (puro)
  lib/dict-skins.ts textos da visualização de skins (entra em `DICT`)
  resources.ts      seção Skins: barra de animação e painel de controles do .mdl
  ui/skins/         seção Skins: shell das subabas + catálogo de modelos (pastas, busca, visualizador)
  model-viewer.ts   cena própria do .mdl (materiais, overlays, comparação de skins, seleção por clique)
  mdl-rig.ts        geometria do .mdl montada uma vez e reaproveitada por todas as skins (um "look" = jogo de materiais)
  skin-studio.ts    um único WebGLRenderer compartilhado que desenha as miniaturas 3D das skins
  ui/skins.ts       faixa de skins: galeria 3D, comparar, equipes; ui/uvmap.ts: mapa UV
```

Duas decisões que valem explicação:

**A varredura não lê o mapa inteiro.** Para montar o catálogo bastam o cabeçalho, o lump de
entidades e o modelo 0 — o resto é lido por `seek`. Sem isso, abrir uma pasta com 200 mapas
significaria ler ~1 GB do disco só para preencher os cards. A varredura ainda é paralelizada com
`std::thread::scope`, sem dependência externa.

**As miniaturas são preguiçosas e cacheadas.** O SVG só é gerado quando o card entra na tela
(`IntersectionObserver`) e é guardado em disco com chave `caminho + tamanho + mtime` — mapa
recompilado invalida sozinho.

## Testes

```bash
cd src-tauri && cargo test && cargo clippy --all-targets -- -D warnings
cargo test --no-default-features       # núcleo + MCP, sem GTK/WebKit
bun run typecheck && bun test        # filtros, PVS, geometria, i18n (paridade pt/en), relatórios
```

Os BSPs de teste são **montados byte a byte no próprio teste**: dá para descrever exatamente um
chão quadrado, uma parede, um teto, um surfedge invertido ou um lump corrompido sem carregar
nenhum arquivo de 3 MB no repositório. Cobrem versão de outro engine, arquivo truncado, lump
apontando para fora, lump com tamanho não múltiplo do registro, lixo aleatório (não pode dar
panic), e cada regra do diagnóstico.

### Refazendo as capturas de tela

```bash
export FIXTURE_DIR=/tmp/museu
(cd src-tauri && cargo test gerar_dados_das_capturas -- --ignored)   # mapas sintéticos + JSON do backend
(cd src-tauri && cargo test gerar_dados_extras_das_capturas -- --ignored)   # mapa dos recursos extras (v7-*)
bun run build
node scripts/screenshots.mjs $FIXTURE_DIR prints                      # precisa de `playwright`
```

O frontend real roda no Chromium; só o `invoke` do Tauri é trocado por um simulador que devolve os
JSON gerados pelo backend em Rust (WebGL via SwiftShader).

## Gates de CI

| workflow | quando | o que checa |
|---|---|---|
| `ci.yml` (CI) | pull requests e push em `master` | `web`: `bun install --frozen-lockfile`, `bun run typecheck`, `bun test`, `bun run build`. `rust`: `cargo clippy --all-targets -- -D warnings` e `cargo test` em `src-tauri` (com GTK/WebKit). `core`: o mesmo com `--no-default-features` (núcleo + MCP). |
| `validate.yml` (Validate) | pull requests e push em `master` | validação padrão do `juninmd/base-actions` (`reusable-validate.yml`): instalação, lint, testes e auditoria de dependências; com mudanças em `zp-replay/**`, `bun run test` chama `scripts/zp-replay-ci.ts` e roda `bun install --frozen-lockfile`, `bun run test` e `bun run build` em `zp-replay/`. |
| `security.yml` (Security Scan) | push em `master`, semanal (domingo) e manual | varredura de segurança do `juninmd/base-actions` (`reusable-security-scan.yml`). |
| `sast.yml` (SAST) | push em `master` e manual | análise estática via `juninmd/base-actions/.github/workflows/reusable-sast.yml` (Semgrep em modo relatório). |
| `comments-scan.yml` (Comments Scan) | comentários de issues/PRs, edições de issues, reviews e manual | varredura de segredos fora do git via `juninmd/base-actions/.github/workflows/reusable-comments-scan.yml`. |
| `release.yml` (Release) | push em `master`, a cada 6 horas e manual | calcula a versão pelos commits semânticos desde a última release publicada (`feat`=minor, `fix`/`perf`/`refactor`=patch, `!`/`BREAKING CHANGE`=major) e publica aquele commit. `chore`/`docs`/`ci`/`test`/`build`/`style` não geram release. |
| `release-commit.yml` (Publish commit) | chamado pelo `release.yml` | `verify` (typecheck, `bun test`, build, clippy `-D warnings` e `cargo test`, com e sem `--no-default-features`) ao lado de `prepare` (changelog + rascunho) e dos instaladores (Windows, Linux, macOS arm64/Intel) e do `bsp-museum-mcp` por plataforma. O rascunho só é publicado com o `verify` verde. |

O gatilho de push do `ci.yml` cobre `master`; os pull requests também rodam o CI.

### Releases

A versão sai dos commits, não de um `bump` manual: cada push em `master` agenda um release por commit semântico,
com a tag `vX.Y.Z` criada na publicação (é a tag que manda — `tauri.conf.json` fica só com a versão de
desenvolvimento). O rascunho nasce em `release-commit.yml` e é retomado se já existir, então um runner interrompido
não deixa release pela metade: a agenda de 6 em 6 horas recoloca a fila de pé. Para ver o que sairia agora:

```bash
bun scripts/release.ts plan   # precisa de gh autenticado; imprime o candidato em JSON
```

A primeira release de um repositório sem release publicada junta todo o histórico desde a última tag em um único
release. Os instaladores assinados e o `latest.json` só existem com o secret `TAURI_SIGNING_PRIVATE_KEY`; sem ele a
release é publicada com os instaladores e o app não se atualiza sozinho.

## zp-replay (demos GoldSrc)

O diretório [`zp-replay/`](../zp-replay/README.md) reúne o antigo repositório `juninmd/zp-replay`
incorporado ao bsp-museum: prova de conceito que abre um demo GoldSrc (`.dem`) no navegador, faz o
parse via WebAssembly (`crate/` sobre o `hldemo` vendorizado em `vendor/hldemo/`) e desenha a
trajetória do gravador. Inclui também o viewer 3D de mapa BSP + trilhas offline e o extrator
`scripts/extract-replay.ts`.

O componente é independente: tem o próprio `package.json`, `bun.lock` e crate Cargo. O que funciona,
as limitações, a privacidade e o uso dos viewers 2D/3D estão em
[`zp-replay/README.md`](../zp-replay/README.md).

```bash
cd zp-replay
bun install
bun run test          # compila o WASM e roda os testes Bun
bun run build         # WASM + bundle web/map-app.js
bun scripts/serve.ts  # http://localhost:8080
```

Assets reais do jogo (`.bsp`, `.dem`) não são versionados: ficam em `zp-replay/local-maps/`,
`zp-replay/local-replays/` e `zp-replay/vendor/hldemo/test-demos/`. Quando `zp-replay/**` muda,
`scripts/zp-replay-ci.ts` (chamado por `bun run test` no `validate.yml`) roda
`bun install --frozen-lockfile`, `bun run test` e `bun run build` no subdiretório.
