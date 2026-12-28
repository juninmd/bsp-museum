# O que o app faz, em detalhe

Referência completa das telas. O resumo está no [README](../README.md), e o que não funciona ou não foi conferido
está em [Limitações](formatos.md#limitações). As capturas usam mapas **sintéticos**, montados pelos testes, menos as do
`de_dust2`.

- [Galeria](#galeria)
- [O que cada mapa mostra](#o-que-cada-mapa-mostra)
- [Luz, auditoria, comparação e FastDL](#luz-auditoria-comparação-e-fastdl)
- [Seção Skins](#seção-skins)
- [Skins, sprites e sons em 3D](#skins-sprites-e-sons-em-3d)
- [Formatos da vista 3D e das skins](#formatos-da-vista-3d-e-das-skins)
- [Paleta de comandos e imagens para agentes](#paleta-de-comandos-e-imagens-para-agentes)

## Galeria

Só no frontend (`src/style-observatory.css`, carregado por último): trilho lateral de navegação, topo com
busca/paleta (**Ctrl/⌘+K**), **hero** com total de mapas, críticos, avisos e o anel de "mapas sem avisos", chips de modo
de jogo (espelham o filtro), galeria em vidro com card em destaque, entrada escalonada, varredura ao passar o mouse e fundo
em aurora. Respeita `prefers-reduced-motion`, tema claro/escuro e pt/en; abaixo de 980 px o trilho vira barra no topo.

![galeria](../prints/galeria.png)

## O que cada mapa mostra

**Planta baixa.** As faces viradas para cima são desenhadas do andar mais baixo para o mais alto,
com a **cor vindo da altura** (frio embaixo, quente em cima) — então uma passarela aparece por
cima da rua em vez de se perder na silhueta. Na vista detalhada, as paredes entram como traço
fino e os spawns como bolinhas (azul CT, laranja T).

**Vista 3D.** Cada mapa tem um viewport **WebGL** orbitável (arraste para girar, scroll para zoom).
Dois modos: *3D* mostra a geometria colorida por altura — você enxerga um *biowall* por cima, uma
passarela no ar, um teto que a planta escondia; *3D + texturas* aplica os **pixels reais** nas
faces: primeiro os embutidos no BSP, depois os dos **WADs** que o mapa declara (ele abre os `.wad`
da pasta do mod e resolve pelo nome). O **céu** também vem de verdade: os 6 lados de `gfx/env`
pelo `skyname` do worldspawn. Quando nada disso existe, entra uma cor neutra no lugar da textura.

Na vista 3D dá para: **tela cheia**, marcar **texturas transparentes** (respeita o alpha do mip), e ir
para **primeira pessoa (no-clip)** — você navega o mapa como no jogo: WASD anda, mouse olha,
Space/Ctrl sobe/desce, Shift corre, Esc sai. A vista é orbitável (arraste gire, scroll zoom).
Nos mapas `cs_` sem zona de resgate explícita (`func_/info_hostage_rescue`) o aviso é só informativo:
o GoldSrc resgata o refém perto de qualquer spawn de CT (fallback oficial).

### Vista 3D: painel "Camadas"

Botão **Camadas** no canto do viewer. Cada grupo só aparece se o mapa tem o que mostrar:

- **Superfície** — modos de render das brush entities (`rendermode`/`renderamt`/`rendercolor`/`renderfx`:
  aditivo, translúcido, cor, alpha-test, pulso e strobe), texturas `scroll*` (esteira/água) com a velocidade do
  backend, texturas animadas `+0…+9` (10 quadros/s; o botão alterna para a sequência `+A…+J`) e **luz animada**:
  os lightstyles (`a`..`z` a 10 Hz) somam as camadas do lightmap num shader, e o estilo 0 sai igual ao de sempre.
- **Colisão (hulls)** — botões 1/2/3. O hull vem em janelas (`map_hulls` paginado por `next_offset`), com barra de
  progresso e tetos de segurança (400 mil triângulos, 12 janelas), desenhado em aramado + translúcido por cima.
- **Volumes e zonas** — gatilhos, buyzone, alvo da bomba, resgate, VIP, fuga, escada, água e superfícies
  invisíveis (`clip`, `aaatrigger`…); a legenda liga/desliga cada categoria e o mouse mostra `message`/`target`.
- **Cena** — luzes (cor e estilo; as ligáveis alternam ao clicar), `env_sprite`/`env_glow` (o `.spr` é lido com
  `load_sprite`, com o `tex_format` e o modo de render), sons ambientes (clique: arquivo e raio), decalques, rotas de
  trem, **animar portas, plataformas e trens** (vai-e-vem entre a posição inicial e a final), névoa (`env_fog`),
  sol (`light_environment`, no sombreado do modo sem textura) e céu.

| camadas (hull 1, volumes, luzes, sprite, som, decalque) | luz animada | luz estática |
|---|---|---|
| ![painel de camadas](../prints/v7-3d-camadas.png) | ![luz animada](../prints/v7-3d-luz-animada.png) | ![luz estática](../prints/v7-3d-luz-estatica.png) |

> Capturas do mapa sintético dos recursos extras (`fixture_extra.rs`), com as texturas de 8×8 do fixture: o chão tem
> o bloco de luz vermelho do estilo 0 e um bloco verde no estilo 1 — à direita só o estático, ao meio a soma.

### O `de_dust2` no app

Planta baixa (chão + paredes + spawns) e vista 3D (cor por altura) do mapa clássico,
geradas pelo próprio app a partir do `.bsp`:

| | |
|---|---|
| ![planta baixa do de_dust2](../prints/dust2-planta.png) | ![vista 3D do de_dust2](../prints/dust2-3d.png) |

**Metadados.** Título do worldspawn, céu, WADs declarados, dimensões do mapa, contagem de faces,
vértices e brush entities, texturas usadas e quantas estão embutidas no BSP.

**O que pesa no arquivo.** Ranking dos lumps por tamanho. É como se descobre que o mapa tem 7 MB
por causa do lightmap, não da geometria.

**Diagnóstico.** As regras que decidem se o mapa realmente joga:

| id | severidade | pega |
|---|---|---|
| `de-sem-bomb-target` | crítico | prefixo `de_` sem alvo de bomba — o round nunca termina por objetivo |
| `cs-sem-refem` / `cs-sem-resgate` | crítico / info | `cs_` sem refém (crítico); refém sem `func_hostage_rescue` é só info — o GoldSrc resgata perto de any spawn CT |
| `as-incompleto` | crítico | `as_` sem `info_vip_start` ou sem `func_vip_safetyzone` |
| `prefixo-divergente` | aviso | as entidades montam um modo que o nome do arquivo não ativa |
| `sem-spawn` | crítico | nenhum `info_player_start`/`info_player_deathmatch` |
| `spawn-de-um-time-so` | crítico | só um dos times consegue entrar |
| `poucos-spawns` | aviso | menos spawns que slots do servidor → telefrag no início do round |
| `fullbright` | aviso | lump de iluminação vazio: faltou RAD ou houve leak |
| `sem-buyzone` | aviso | mapa competitivo sem `func_buyzone` |
| `wad-nao-declarado` | aviso | usa textura de WAD e o worldspawn não lista nenhum |
| `mapa-pesado` | info | acima de 8 MB, jogador desiste no download |

O número de slots usado em `poucos-spawns` é configurável (padrão 32).

Dá para **exportar a planta em SVG** — serve para post, para o site do servidor ou para anexar
num pedido de correção ao mapper.

## Luz, auditoria, comparação e FastDL

> Capturas geradas pelo próprio app a partir de um mapa **sintético** (montado byte a byte nos
> testes — nenhum mapa da Valve no repositório). Para refazê-las: ver [Testes](desenvolvimento.md#testes).

**Luz de verdade na vista 3D.** Os lightmaps do BSP viram um atlas e multiplicam a textura, como no
jogo. À esquerda com luz, à direita sem:

| com lightmaps | sem lightmaps |
|---|---|
| ![sala com lightmaps](../prints/v6-3d-lightmap.png) | ![sala sem lightmaps](../prints/v6-3d-sem-lightmap.png) |

**Só desenha o que a câmera enxerga (PVS + frustum).** A árvore BSP localiza a folha da câmera, o
`vis` diz quais folhas ela vê, e a malha é dividida em pedaços (textura × célula do mapa) que o
frustum culling descarta. O contador no canto mostra triângulos desenhados / total
(`50 / 102` com PVS contra `88 / 102` sem). A montagem dos pedaços roda num Web Worker.

![sem PVS](../prints/v6-3d-sem-pvs.png)

**Galeria com filtros, favoritos, tags e notas.** Filtra por gravidade, por regra do diagnóstico, por
tag e por favoritos; anotações ficam no `settings.json` (chave = nome do arquivo, então sobrevivem a
mover o acervo). Tema claro/escuro e interface em português/inglês (botões no topo).

| pt · escuro | en · claro · filtrando "crítico" |
|---|---|
| ![galeria](../prints/galeria.png) | ![galeria em inglês, tema claro](../prints/v6-galeria-en-claro.png) |

**Auditoria da pasta.** Roda o diagnóstico completo em todos os mapas (em paralelo), aponta arquivos
duplicados (mesmo conteúdo, nomes diferentes) e exporta Markdown, CSV ou HTML.

![auditoria](../prints/auditoria.png)

**Comparar dois mapas** (marque dois cards): diferença de lumps, entidades, texturas, WADs e quais
problemas sumiram ou surgiram.

![comparação](../prints/v6-comparar.png)

**Mais regras de diagnóstico** — `spawn-em-solido` (desce a árvore BSP com o ponto do spawn),
`sem-vis` (o VIS não roda em mapa vazado: é o sinal de *leak* que dá para ler do arquivo),
`limite-motor` (planos, folhas, vértices, faces, entidades… contra os tetos do HLCSG/engine, aviso
a 90 %), `textura-ausente`, `wad-nao-encontrado` e `recurso-ausente`. As três primeiras também
contam na galeria; as três últimas olham a pasta do mod e só aparecem no detalhe e na auditoria.

![diagnóstico](../prints/v6-diagnostico.png)

**Entidades clicáveis**: lista todas (com chaves/valores), busca por classe, nome ou valor e **leva a
câmera 3D até a entidade** (brush entities usam o centro do modelo).

![entidades](../prints/v6-entidades.png)

**Recursos necessários / FastDL**: lista mapa, `.res`, overview, WADs, céu, modelos, sprites e sons,
marca o que já vem no jogo base, soma o que o jogador baixa e exporta a lista (`.txt`).

![recursos](../prints/v6-recursos-fastdl.png)

**Radar estilo CS**: vista de cima em verde; exporta `overviews/<mapa>.bmp`, `.png` e `.txt`.

![radar](../prints/v6-radar.png)

**Também**: animação de `.mdl` e troca de skin na seção Skins (ver [Modelos](formatos.md#modelos-mdl-props-e-o-visualizador-avulso)),
BSP do **Quake (v29)** abre (texturas em tons de cinza, lightmap monocromático), índice persistente
da varredura (reabrir uma pasta só relê o que mudou), varredura/auditoria/malha fora da thread da UI,
CI no GitHub Actions e instaladores para Windows, Linux e macOS.

## Seção Skins

A navegação lateral é agrupada (Modelos, Mídia, Dados) e cobre todos os tipos de arquivo do GoldSrc, cada um com a sua aba e contador: modelos (`p_`, `v_`, `w_`,
TRs, CTs, zumbis e todos os `.mdl`), **Texturas (WAD)**, **Imagens** (TGA/BMP/LMP: céu, sprays, HUD, overviews),
**Sprites**, **Áudio**, **Mapas (.bsp)**, **Dados e configs** (`.nav`, `.dem`, `.txt`, `.cfg`, `liblist.gam`…) e
**Arquivos do mod** (tudo, inclusive `.pak`). As abas novas usam o visualizador de cada formato do explorador e
listam também o conteúdo dos `.pak`. As setas ↑↓ trocam de aba.

![abas](../prints/v10-skins-abas.png)

## Skins, sprites e sons em 3D

| skins (galeria 3D, comparar, equipes) | sprites (billboard por tipo) | sons espaciais no mapa |
|---|---|---|
| ![skins em 3D](../prints/v8-skins-3d.png) | ![sprite em 3D](../prints/v8-sprite-3d-aditivo.png) | ![sons 3D](../prints/v8-sons-3d.png) |

- **Skins** (seção **Skins** → subaba do modelo ou **Recursos**): uma miniatura 3D girando por família de skin (um só contexto WebGL compartilhado),
  comparação lado a lado ou com divisor arrastável, prévia das equipes (top/bottom) e **mapa UV** com a malha
  sobre a textura, destaque do triângulo no modelo (e o caminho inverso) e exportação PNG.
- **Sprites** (Skins → Sprites, alternador 2D | 3D): os cinco tipos de `.spr` (`parallel`, `parallel_upright`,
  `facing_upright`, `oriented`, `parallel_oriented`) comportam-se como billboards de verdade numa cena orbitável, com
  blend por `tex_format`, origem do frame, esfera do raio, `renderamt`/`rendercolor` e câmera do jogo girando sozinha.
- **Sons 3D** (camada **Sons 3D** na vista do mapa): cada `ambient_generic` vira uma fonte Web Audio com panner HRTF e
  atenuação linear pelo raio; o ouvinte acompanha a câmera (órbita e no-clip). O painel "Sons do mapa" lista distância,
  volume efetivo e medidor de nível, com mudo/solo/"ouvir" por som; arquivo ausente ou ADPCM aparecem marcados como
  indisponíveis. O áudio só começa após o botão "Ativar áudio" (política de autoplay). Os WAVs sem laço repetem por
  padrão (opção desligável); no jogo tocariam uma vez.

> Ainda não ouvido em máquina real: o Chromium de teste não tem saída de som, então a espacialização foi conferida
> pelo grafo Web Audio e pelos medidores, não de ouvido. As regras de orientação dos sprites vêm do Xash3D de memória.

## Formatos da vista 3D e das skins

> Tudo abaixo foi escrito a partir do SDK/Xash3D e testado com arquivos **sintéticos**; nenhum arquivo da
> Valve passou pelo código. Os pontos de formato não conferidos contra o jogo estão em
> [Limitações](formatos.md#limitações) e em `REFERENCES.md`.

- **Vista 3D**: render modes (aditivo, transparência, cor), texturas `scroll*` e animadas (`+0nome`),
  lightstyles animados, hulls de colisão, volumes/zonas (triggers, buyzone, bomb target…), luzes, sprites
  (`env_sprite`), sons ambientes, decals, névoa, sol, portas/plataformas/trens animados — ver o painel
  [Camadas](#vista-3d-painel-camadas).
- **Skins** (nova seção): o app agora tem duas features — **Mapas** e **Skins**. A seção Skins tem subabas
  por tipo de modelo (`p_` jogadores, `v_` 1ª pessoa, `w_` no mundo), por time (**TRs**, **CTs**, **Zumbis**,
  reconhecidos pelo nome/pasta: `terror`, `leet`, `arctic`, `guerilla` / `urban`, `gign`, `gsg9`, `sas`, `vip` /
  `zombie*`, `zumbi`, `zp_`), **Recursos** (todos os `.mdl`), **Texturas (WAD)**, **Sprites**, **Áudio** e
  **Arquivos** do mod (mod/valve/`.pak`) com visualizador por tipo; navegador de
  **WAD** (grade de texturas, mips, PNG, quais mapas usam); player de **sprites** `.spr` (2D | 3D: billboard por tipo, blend, `renderamt`/`rendercolor`, esfera do raio e câmera do mundo girando sozinha; ver `prints/v8-sprite-3d.png`); **áudio** com
  forma de onda e loop; `.nav`, `.dem`, `liblist.gam`, `hud.txt`, `_detail.txt`, `mapcycle.txt`.
- **`.mdl` completo**: bodygroups, bone controllers, blends, cores de time, chrome/aditivo/masked,
  hitboxes, attachments, eventos.
- **Servidor MCP + exportação para agentes** (`bsp-museum-mcp`): 37 ferramentas somente leitura sobre mapas,
  WADs, sprites, modelos e arquivos do mod, mais `export-context` (`index.json`, `REPORT.md`, `fastdl.txt`,
  `AGENTS.md`). Também há o botão **exportar contexto p/ agentes** na auditoria. Detalhes em
  [`docs/MCP.md`](MCP.md).

## Paleta de comandos e imagens para agentes

- **Claude Code enxerga o acervo.** Ferramentas MCP devolvem imagens: `map_view` (render 3D texturizado com
  lightmap: visão geral, planta, olhos de um spawn ou câmera livre), `model_view`/`model_texture`, `image_view`
  (TGA/BMP/LMP) e `wad_sheet` (folha de texturas), mais o prompt `tour_map`. Total: 37 ferramentas (mais `map_texture_sheet`, `map_skybox`, `map_lightmap`, `map_nearby`, `texture_usage`, `model_turnaround`, `model_filmstrip`, `sprite_sheet` e `audio_waveform`). Ver
  [`docs/MCP.md`](MCP.md).
- **WAD**: fontes do console (lump `0x46`) agora são decodificadas.
- **UI**: paleta de comandos (**Ctrl/⌘+K** ou `/`) com busca aproximada em mapas e comandos, atalhos (`F` filtra,
  `?` lista) e botão no topo.

| paleta de comandos | `map_view` (MCP) | `map_view` spawn CT (MCP) |
|---|---|---|
| ![paleta](../prints/v9-paleta-busca-mapa.png) | ![overview](../prints/v9-mcp-map-view-overview.png) | ![spawn](../prints/v9-mcp-map-view-spawn.png) |
