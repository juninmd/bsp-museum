(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e,t=!1){return window.__TAURI_INTERNALS__.transformCallback(e,t)}async function t(e,t={},n){return window.__TAURI_INTERNALS__.invoke(e,t,n)}function n(e){if(e!==void 0){if(typeof e==`string`)return e;if(`ok`in e&&`cancel`in e)return{OkCancelCustom:[e.ok,e.cancel]};if(`yes`in e&&`no`in e&&`cancel`in e)return{YesNoCancelCustom:[e.yes,e.no,e.cancel]};if(`ok`in e)return{OkCustom:e.ok}}}async function r(e={}){return typeof e==`object`&&Object.freeze(e),await t(`plugin:dialog|open`,{options:e})}async function i(e={}){return typeof e==`object`&&Object.freeze(e),await t(`plugin:dialog|save`,{options:e})}async function a(e,r){return await t(`plugin:dialog|message`,{message:e,title:r?.title,kind:r?.kind,buttons:n(r?.buttons)})}async function o(e,t){let n=typeof t==`string`?{title:t}:t,r=n?.okLabel||n?.cancelLabel,i=n?.okLabel??`Yes`;return await a(e,{title:n?.title,kind:n?.kind,buttons:r?{ok:i,cancel:n.cancelLabel??`No`}:`YesNo`})===i}var s={"mdl.panelAria":[`controles do modelo`,`model controls`],"mdl.reloadFailed":[`não foi possível recarregar o modelo`,`could not reload the model`],"mdl.bodygroups":[`bodygroups`,`bodygroups`],"mdl.bodypartN":[`parte {0}`,`part {0}`],"mdl.teamColors":[`cores de time`,`team colors`],"mdl.teamColorsHint":[`matiz 0..255 das faixas de cima e de baixo das texturas de remap`,`0..255 hue of the top and bottom ranges of the remap textures`],"mdl.teamTop":[`cima`,`top`],"mdl.teamBottom":[`baixo`,`bottom`],"mdl.default":[`padrão`,`default`],"mdl.controllers":[`controladores`,`controllers`],"mdl.controllersHint":[`bone controllers: olhar/mira e boca; o valor mostrado é o que o byte do slider produz`,`bone controllers: look/aim and mouth; the value shown is what the slider byte produces`],"mdl.controllerN":[`controlador {0}`,`controller {0}`],"mdl.mouth":[`boca`,`mouth`],"mdl.resetControllers":[`repor`,`reset`],"mdl.blends":[`blends`,`blends`],"mdl.blendsHint":[`a sequência mistura {0} animações (mira/marcha)`,`this sequence blends {0} animations (aim/gait)`],"mdl.blend":[`blend`,`blend`],"mdl.blendN":[`blend {0}`,`blend {0}`],"mdl.viewsAria":[`vistas do modelo`,`model views`],"mdl.view.hero":[`3/4`,`3/4`],"mdl.view.hero.hint":[`vista 3/4 da frente, enquadrando o modelo`,`three-quarter front view, framing the model`],"mdl.view.front":[`frente`,`front`],"mdl.view.front.hint":[`de frente para o modelo`,`facing the model head-on`],"mdl.view.side":[`lado`,`side`],"mdl.view.side.hint":[`de lado`,`side view`],"mdl.view.back":[`costas`,`back`],"mdl.view.back.hint":[`por trás do modelo`,`behind the model`],"mdl.view.top":[`topo`,`top`],"mdl.view.top.hint":[`de cima`,`top-down`],"mdl.view.fit":[`enquadrar`,`fit`],"mdl.view.fit.hint":[`reenquadra a câmera na pose atual`,`re-fits the camera on the current pose`],"mdl.overlays":[`sobreposições`,`overlays`],"mdl.hitboxes":[`hitboxes ({0})`,`hitboxes ({0})`],"mdl.attachments":[`attachments ({0})`,`attachments ({0})`],"mdl.hitgroup0":[`grupo 0: genérico`,`group 0: generic`],"mdl.hitgroup1":[`grupo 1: cabeça`,`group 1: head`],"mdl.hitgroup2":[`grupo 2: peito`,`group 2: chest`],"mdl.hitgroup3":[`grupo 3: estômago`,`group 3: stomach`],"mdl.hitgroup4":[`grupo 4: braço esquerdo`,`group 4: left arm`],"mdl.hitgroup5":[`grupo 5: braço direito`,`group 5: right arm`],"mdl.hitgroup6":[`grupo 6: perna esquerda`,`group 6: left leg`],"mdl.hitgroup7":[`grupo 7: perna direita`,`group 7: right leg`],"mdl.hitgroupN":[`grupo {0}`,`group {0}`],"mdl.events":[`eventos ({0})`,`events ({0})`],"mdl.eventFrame":[`quadro {0}`,`frame {0}`],"mdl.eventId":[`evento {0}`,`event {0}`],"mdl.eventClient":[`tratado pelo cliente`,`handled by the client`],"mdl.eventServer":[`tratado pelo servidor`,`handled by the server`],"mdl.externalTextures":[`texturas lidas de nomeT.mdl`,`textures read from nameT.mdl`],"mdl.warnings":[`avisos do modelo ({0})`,`model warnings ({0})`]},c={"nav.explorer":[`Explorador`,`Explorer`],"exp.aria":[`Explorador de arquivos do mod`,`Mod file explorer`],"nav.skins":[`Skins`,`Skins`],"skins.aria":[`Skins e recursos do mod`,`Skins and mod resources`],"skins.tabsAria":[`subseções de skins`,`skins subsections`],"skins.needFolder":[`Escolha a pasta do mod acima para listar os modelos.`,`Choose the mod folder above to list models.`],"skins.tab.p":[`Jogadores (p_)`,`Players (p_)`],"skins.tab.v":[`1ª pessoa (v_)`,`First person (v_)`],"skins.tab.w":[`No mundo (w_)`,`World (w_)`],"skins.tab.tr":[`TRs`,`TRs`],"skins.tab.ct":[`CTs`,`CTs`],"skins.tab.zombie":[`Zumbis`,`Zombies`],"skins.tab.models":[`Recursos (todos os .mdl)`,`Resources (all .mdl)`],"skins.none.p":[`Nenhum modelo de jogador (p_ ou models/player) neste mod.`,`No player model (p_ or models/player) in this mod.`],"skins.none.v":[`Nenhum modelo em primeira pessoa (v_) neste mod.`,`No first-person model (v_) in this mod.`],"skins.none.w":[`Nenhum modelo de mundo (w_) neste mod.`,`No world model (w_) in this mod.`],"skins.none.tr":[`Nenhum modelo de terrorista reconhecido pelo nome.`,`No terrorist model recognized by name.`],"skins.none.ct":[`Nenhum modelo de contra-terrorista reconhecido pelo nome.`,`No counter-terrorist model recognized by name.`],"skins.none.zombie":[`Nenhum modelo de zumbi reconhecido pelo nome.`,`No zombie model recognized by name.`],"skins.search":[`buscar modelo…`,`search model…`],"skins.dirsAria":[`pastas com modelos`,`model folders`],"skins.listAria":[`arquivos .mdl`,`.mdl files`],"skins.rootDir":[`(raiz)`,`(root)`],"skins.count":[`{0} de {1} modelos`,`{0} of {1} models`],"skins.noMatch":[`Nenhum modelo com esse filtro.`,`No models match this filter.`],"exp.pick":[`escolher pasta do mod…`,`choose mod folder…`],"exp.pickTitle":[`Pasta do mod (a que contém maps/, sound/, sprites/…)`,`Mod folder (the one with maps/, sound/, sprites/…)`],"exp.reload":[`recarregar`,`reload`],"exp.noFolder":[`nenhuma pasta escolhida`,`no folder chosen`],"exp.needFolder":[`Abra uma pasta de mapas na galeria ou escolha a pasta do mod para explorar os arquivos.`,`Open a maps folder in the gallery or choose the mod folder to explore its files.`],"exp.sum":[`{0} arquivos · {1}`,`{0} files · {1}`],"exp.sum.valve":[`camada base: {0}`,`base layer: {0}`],"exp.tabsAria":[`subseções do explorador`,`explorer subsections`],"exp.tab.files":[`Arquivos do mod`,`Mod files`],"exp.tab.wad":[`Texturas (WAD)`,`Textures (WAD)`],"exp.tab.sprites":[`Sprites`,`Sprites`],"exp.tab.images":[`Imagens`,`Images`],"exp.tab.maps":[`Mapas (.bsp)`,`Maps (.bsp)`],"exp.tab.data":[`Dados e configs`,`Data & configs`],"exp.image.listAria":[`lista de imagens`,`image list`],"exp.image.search":[`buscar imagem (céu, spray, HUD…)`,`search image (sky, spray, HUD…)`],"exp.image.pick":[`Escolha uma imagem (TGA, BMP, LMP, PNG…).`,`Pick an image (TGA, BMP, LMP, PNG…).`],"exp.image.count":[`{0} de {1} imagens`,`{0} of {1} images`],"exp.image.none":[`Nenhuma imagem encontrada.`,`No images found.`],"exp.map.listAria":[`lista de mapas`,`map list`],"exp.map.search":[`buscar mapa…`,`search map…`],"exp.map.pick":[`Escolha um mapa para ver o resumo.`,`Pick a map to see its summary.`],"exp.map.count":[`{0} de {1} mapas`,`{0} of {1} maps`],"exp.map.none":[`Nenhum mapa encontrado.`,`No maps found.`],"exp.data.listAria":[`lista de dados e configs`,`data and config list`],"exp.data.search":[`buscar .nav, .dem, .txt, .cfg…`,`search .nav, .dem, .txt, .cfg…`],"exp.data.pick":[`Escolha um arquivo (.nav, .dem, .txt, .cfg…).`,`Pick a file (.nav, .dem, .txt, .cfg…).`],"exp.data.count":[`{0} de {1} arquivos`,`{0} of {1} files`],"exp.data.none":[`Nenhum arquivo de dados encontrado.`,`No data files found.`],"exp.tab.audio":[`Áudio`,`Audio`],"exp.warnings":[`{0} aviso(s) da leitura`,`{0} reading warning(s)`],"exp.copyPath":[`copiar caminho`,`copy path`],"exp.copied":[`copiado`,`copied`],"exp.copyFail":[`não copiou`,`copy failed`],"exp.viewBytes":[`ver conteúdo cru`,`view raw contents`],"exp.kind.map":[`mapas`,`maps`],"exp.kind.wad":[`WADs`,`WADs`],"exp.kind.model":[`modelos`,`models`],"exp.kind.sprite":[`sprites`,`sprites`],"exp.kind.sound":[`sons`,`sounds`],"exp.kind.image":[`imagens`,`images`],"exp.kind.nav":[`nav (bots)`,`nav (bots)`],"exp.kind.demo":[`demos`,`demos`],"exp.kind.text":[`textos`,`text`],"exp.kind.cfg":[`configs`,`configs`],"exp.kind.pak":[`paks`,`paks`],"exp.kind.dll":[`binários`,`binaries`],"exp.kind.other":[`outros`,`other`],"exp.layer.mod":[`mod`,`mod`],"exp.layer.valve":[`valve`,`valve`],"exp.layer.pak":[`pak`,`pak`],"exp.sort.path":[`caminho`,`path`],"exp.sort.name":[`nome`,`name`],"exp.sort.size":[`tamanho`,`size`],"exp.sort.kind":[`tipo`,`type`],"exp.files.loading":[`lendo a pasta do mod…`,`reading the mod folder…`],"exp.files.listAria":[`lista de arquivos`,`file list`],"exp.files.kindChips":[`resumo por tipo`,`summary by type`],"exp.files.truncated":[`A listagem parou em {0} arquivos (teto de entradas): o que vem depois não aparece. Filtre por pasta ou escolha uma subpasta do mod.`,`The listing stopped at {0} files (entry limit): anything after that is missing. Filter by folder or pick a subfolder of the mod.`],"exp.files.search":[`buscar por nome ou caminho…`,`search by name or path…`],"exp.files.kind":[`tipo de arquivo`,`file type`],"exp.files.allKinds":[`todos os tipos`,`all types`],"exp.files.layer":[`camada`,`layer`],"exp.files.allLayers":[`todas as camadas`,`all layers`],"exp.files.sort":[`ordenar por`,`sort by`],"exp.files.desc":[`inverter a ordem`,`reverse order`],"exp.files.mode":[`modo de exibição`,`view mode`],"exp.files.modeList":[`lista`,`list`],"exp.files.modeTree":[`árvore`,`tree`],"exp.files.nFiles":[`{0} arq.`,`{0} files`],"exp.files.count":[`{0} de {1} arquivos · {2}`,`{0} of {1} files · {2}`],"exp.files.noMatch":[`Nenhum arquivo com esse filtro.`,`No files match this filter.`],"exp.files.viewerAria":[`visualizador do arquivo`,`file viewer`],"exp.files.pick":[`Escolha um arquivo na lista para ver o conteúdo.`,`Pick a file from the list to see its contents.`],"exp.view.inPakUnsupported":[`Este formato só abre a partir de um arquivo solto no disco; dentro de um .pak use a visualização de conteúdo cru.`,`This format only opens from a loose file on disk; inside a .pak use the raw contents view.`],"exp.view.noPreview":[`Sem pré-visualização para .{0}.`,`No preview for .{0}.`],"exp.view.imageTooBig":[`Imagem grande demais para a pré-visualização.`,`Image too large to preview.`],"exp.view.map":[`Mapa BSP: abra a pasta na galeria (aba Mapas) para ver planta, diagnóstico e vista 3D.`,`BSP map: open the folder in the gallery (Maps tab) to see the floor plan, diagnostics and 3D view.`],"exp.view.model.hint":[`Modelo .mdl: abra a subaba Recursos (seção Skins) e escolha este arquivo.`,`MDL model: open the Resources sub-tab (Skins section) and pick this file.`],"exp.view.model.inPak":[`Modelo dentro de um .pak: o visualizador de modelos só abre arquivos soltos no disco.`,`Model inside a .pak: the model viewer only opens loose files on disk.`],"exp.view.model.open":[`abrir a subaba Recursos`,`open the Resources sub-tab`],"exp.view.wad":[`WAD de texturas: a aba Texturas mostra a grade de miniaturas e quais mapas usam cada uma.`,`Texture WAD: the Textures tab shows the thumbnail grid and which maps use each texture.`],"exp.view.wad.open":[`abrir na aba Texturas`,`open in the Textures tab`],"exp.view.noAnalysis":[`Sem análise para este tipo de arquivo.`,`No analysis for this file type.`],"exp.raw.truncated":[`Mostrando os primeiros {0} de {1}.`,`Showing the first {0} of {1}.`],"exp.raw.more":[`ver mais bytes`,`show more bytes`],"exp.img.fit":[`ajustar`,`fit`],"exp.img.format":[`formato`,`format`],"exp.img.size":[`dimensões`,`dimensions`],"exp.img.bpp":[`profundidade`,`depth`],"exp.img.alpha":[`canal alfa`,`alpha channel`],"exp.img.rle":[`compressão RLE`,`RLE compression`],"exp.img.palette":[`paleta`,`palette`],"exp.img.palette.none":[`sem paleta`,`no palette`],"exp.img.palette.embedded":[`embutida no arquivo`,`embedded in the file`],"exp.img.palette.grayscale":[`tons de cinza (índices)`,`grayscale (indices)`],"exp.img.grayNote":[`Este .lmp não traz paleta: os índices foram mostrados em tons de cinza.`,`This .lmp has no palette: indices are shown as grayscale.`],"exp.an.key":[`chave`,`key`],"exp.an.value":[`valor`,`value`],"exp.an.name":[`nome`,`name`],"exp.an.map":[`mapa`,`map`],"exp.an.minPlayers":[`mín. jogadores`,`min players`],"exp.an.maxPlayers":[`máx. jogadores`,`max players`],"exp.an.mapcycle":[`Rotação de mapas: {0}`,`Map cycle: {0}`],"exp.an.detail":[`Texturas de detalhe: {0}`,`Detail textures: {0}`],"exp.an.texture":[`textura`,`texture`],"exp.an.detailTex":[`detalhe`,`detail`],"exp.an.scale":[`escala x × y`,`scale x × y`],"exp.an.res":[`resolução`,`resolution`],"exp.an.sprite":[`sprite`,`sprite`],"exp.an.pos":[`posição`,`position`],"exp.an.rect":[`retângulo`,`rectangle`],"exp.an.hudDeclared":[`Declarados {0}; lidos {1}.`,`{0} declared; {1} read.`],"exp.an.spriteMissing":[`sprite não encontrado na pasta`,`sprite not found in the folder`],"exp.an.skipped":[`{0} linha(s) ignorada(s) por formato inválido.`,`{0} line(s) skipped due to invalid format.`],"exp.an.noRows":[`Nada para listar.`,`Nothing to list.`],"exp.an.lines":[`linhas`,`lines`],"exp.an.bytes":[`bytes`,`bytes`],"exp.an.textTruncated":[`Texto cortado no limite de leitura.`,`Text cut at the reading limit.`],"exp.lib.game":[`jogo`,`game`],"exp.lib.type":[`tipo`,`type`],"exp.lib.version":[`versão`,`version`],"exp.lib.startmap":[`mapa inicial`,`start map`],"exp.lib.trainmap":[`mapa de treino`,`training map`],"exp.lib.gamedll":[`DLL do jogo (Windows)`,`game DLL (Windows)`],"exp.lib.gamedllLinux":[`DLL do jogo (Linux)`,`game DLL (Linux)`],"exp.lib.urlInfo":[`URL de informações`,`info URL`],"exp.lib.urlDl":[`URL de download`,`download URL`],"exp.lib.all":[`Todas as chaves ({0})`,`All keys ({0})`],"exp.nav.version":[`versão do .nav`,`nav version`],"exp.nav.areas":[`áreas`,`areas`],"exp.nav.connections":[`conexões`,`connections`],"exp.nav.hiding":[`esconderijos`,`hiding spots`],"exp.nav.approach":[`pontos de aproximação`,`approach points`],"exp.nav.encounters":[`encontros`,`encounters`],"exp.nav.bspSize":[`tamanho do .bsp gravado`,`recorded .bsp size`],"exp.nav.bspMatch":[`confere com o .bsp`,`matches the .bsp`],"exp.nav.bspMismatch":[`diferente do .bsp ao lado: nav desatualizado`,`differs from the neighboring .bsp: stale nav`],"exp.nav.bounds":[`limites`,`bounds`],"exp.nav.places":[`Lugares nomeados ({0})`,`Named places ({0})`],"exp.nav.areaList":[`Áreas`,`Areas`],"exp.nav.id":[`id`,`id`],"exp.nav.place":[`lugar`,`place`],"exp.nav.attrs":[`atributos`,`attributes`],"exp.nav.extent":[`extensão x × y`,`extent x × y`],"exp.nav.links":[`saídas`,`exits`],"exp.nav.hidingShort":[`esconde`,`hiding`],"exp.nav.crouch":[`agachar`,`crouch`],"exp.nav.jump":[`pular`,`jump`],"exp.nav.precise":[`preciso`,`precise`],"exp.nav.noJump":[`sem pulo`,`no jump`],"exp.nav.unparsed":[`Versão do .nav desconhecida: só o cabeçalho foi lido.`,`Unknown .nav version: only the header was read.`],"exp.nav.areasCut":[`Mostrando as primeiras {0} de {1} áreas.`,`Showing the first {0} of {1} areas.`],"exp.demo.map":[`mapa`,`map`],"exp.demo.gameDir":[`pasta do jogo`,`game folder`],"exp.demo.protocol":[`protocolos`,`protocols`],"exp.demo.duration":[`duração`,`duration`],"exp.demo.frames":[`frames`,`frames`],"exp.demo.crc":[`CRC do mapa`,`map CRC`],"exp.demo.size":[`tamanho`,`size`],"exp.demo.segments":[`Segmentos ({0})`,`Segments ({0})`],"exp.demo.title":[`título`,`title`],"exp.demo.type":[`tipo`,`type`],"exp.demo.kind.loading":[`carregamento`,`loading`],"exp.demo.kind.playback":[`reprodução`,`playback`],"exp.demo.kind.desconhecido":[`desconhecido`,`unknown`],"exp.pak.members":[`arquivos no pak`,`files in pak`],"exp.pak.content":[`conteúdo`,`contents`],"exp.pak.file":[`tamanho do .pak`,`pak size`],"exp.pak.search":[`buscar no pak…`,`search the pak…`],"exp.pak.count":[`{0} de {1} itens`,`{0} of {1} items`],"exp.sprite.listAria":[`lista de sprites`,`sprite list`],"exp.sprite.search":[`buscar sprite…`,`search sprite…`],"exp.sprite.pick":[`Escolha um sprite na lista.`,`Pick a sprite from the list.`],"exp.sprite.count":[`{0} de {1} sprites`,`{0} of {1} sprites`],"exp.sprite.none":[`Nenhum sprite solto encontrado nesta pasta.`,`No loose sprites found in this folder.`],"exp.sprite.browse":[`abrir .spr…`,`open .spr…`],"exp.spr.play":[`tocar`,`play`],"exp.spr.pause":[`pausar`,`pause`],"exp.spr.frame":[`frame`,`frame`],"exp.spr.fps":[`fps (frames simples)`,`fps (single frames)`],"exp.spr.zoom":[`zoom`,`zoom`],"exp.spr.bg":[`fundo`,`background`],"exp.spr.bg.checker":[`xadrez`,`checkerboard`],"exp.spr.bg.dark":[`escuro`,`dark`],"exp.spr.bg.light":[`claro`,`light`],"exp.spr.bg.gray":[`cinza`,`gray`],"exp.spr.bg.green":[`verde`,`green`],"exp.spr.blend":[`mistura`,`blend`],"exp.spr.blend.auto":[`automática ({0})`,`automatic ({0})`],"exp.spr.blend.normal":[`normal`,`normal`],"exp.spr.blend.additive":[`aditiva`,`additive`],"exp.spr.origin":[`mostrar origem`,`show origin`],"exp.spr.strip":[`frames do sprite`,`sprite frames`],"exp.spr.more":[`… e mais {0}`,`… and {0} more`],"exp.spr.version":[`versão`,`version`],"exp.spr.type":[`tipo`,`type`],"exp.spr.type.parallel_upright":[`paralelo vertical`,`parallel upright`],"exp.spr.type.facing_upright":[`de frente vertical`,`facing upright`],"exp.spr.type.parallel":[`paralelo à tela`,`parallel`],"exp.spr.type.oriented":[`orientado`,`oriented`],"exp.spr.type.parallel_oriented":[`paralelo orientado`,`parallel oriented`],"exp.spr.texFormat":[`formato de textura`,`texture format`],"exp.spr.tex.normal":[`normal (opaco)`,`normal (opaque)`],"exp.spr.tex.additive":[`aditivo (preto some)`,`additive (black vanishes)`],"exp.spr.tex.index_alpha":[`alfa pelo índice`,`alpha from index`],"exp.spr.tex.alpha_test":[`alpha test (índice 255 vaza)`,`alpha test (index 255 cut out)`],"exp.spr.size":[`maior frame`,`largest frame`],"exp.spr.frames":[`frames`,`frames`],"exp.spr.groups":[`{0} animado(s)`,`{0} animated`],"exp.spr.duration":[`duração dos grupos`,`group duration`],"exp.spr.radius":[`raio de colisão`,`bounding radius`],"exp.spr.sync":[`sincronia`,`sync`],"exp.spr.sync.sync":[`sincronizado`,`synchronized`],"exp.spr.sync.random":[`aleatório`,`random`],"exp.spr.palette":[`cores na paleta`,`palette colors`],"exp.spr.beam":[`comprimento do feixe`,`beam length`],"exp.sound.listAria":[`lista de sons`,`sound list`],"exp.sound.search":[`buscar som…`,`search sound…`],"exp.sound.pick":[`Escolha um som na lista.`,`Pick a sound from the list.`],"exp.sound.count":[`{0} de {1} sons`,`{0} of {1} sounds`],"exp.sound.none":[`Nenhum som encontrado.`,`No sounds found.`],"exp.sound.ogg":[`Arquivos .ogg não têm pré-visualização.`,`No preview for .ogg files.`],"exp.aud.loading":[`analisando o áudio…`,`analyzing audio…`],"exp.aud.unsupported":[`Formato sem análise de áudio.`,`No audio analysis for this format.`],"exp.aud.waveAria":[`forma de onda; clique para posicionar`,`waveform; click to seek`],"exp.aud.legend.loop":[`loop`,`loop`],"exp.aud.legend.cue":[`cue`,`cue`],"exp.aud.legend.head":[`cursor`,`playhead`],"exp.aud.honorLoop":[`respeitar o loop do arquivo`,`honor the file's loop`],"exp.aud.boost":[`realçar ondas baixas`,`boost quiet waveforms`],"exp.aud.noWave":[`forma de onda indisponível (codec comprimido)`,`waveform unavailable (compressed codec)`],"exp.aud.notPlayable":[`O WebView não toca o codec {0}; só a análise está disponível.`,`The WebView cannot play codec {0}; only the analysis is available.`],"exp.aud.readFail":[`Não foi possível carregar o áudio`,`Could not load the audio`],"exp.aud.container":[`formato`,`format`],"exp.aud.channels":[`canais`,`channels`],"exp.aud.mono":[`mono`,`mono`],"exp.aud.stereo":[`estéreo`,`stereo`],"exp.aud.rate":[`taxa`,`sample rate`],"exp.aud.bits":[`resolução`,`bit depth`],"exp.aud.bitrate":[`taxa de bits`,`bitrate`],"exp.aud.duration":[`duração`,`duration`],"exp.aud.frames":[`amostras`,`samples`],"exp.aud.peak":[`pico`,`peak`],"exp.aud.size":[`tamanho`,`size`],"exp.aud.tags":[`Metadados`,`Metadata`],"exp.aud.loops":[`Loops`,`Loops`],"exp.aud.cues":[`Pontos de cue`,`Cue points`],"exp.wad.file":[`WAD`,`WAD`],"exp.wad.browse":[`abrir .wad…`,`open .wad…`],"exp.wad.search":[`buscar textura…`,`search texture…`],"exp.wad.kind":[`tipo de entrada`,`entry type`],"exp.wad.allKinds":[`todos os tipos`,`all types`],"exp.wad.onlyTransp":[`só transparentes`,`transparent only`],"exp.wad.onlyUnused":[`só sem uso nos mapas`,`unused by maps only`],"exp.wad.usageRun":[`ver uso nos mapas`,`check map usage`],"exp.wad.usageTitle":[`Varre os mapas da pasta e conta quais usam cada textura (pode demorar em pastas grandes)`,`Scans the maps folder and counts which maps use each texture (can take a while on big folders)`],"exp.wad.usageRunning":[`varrendo mapas em {0}…`,`scanning maps in {0}…`],"exp.wad.usageDone":[`uso calculado`,`usage computed`],"exp.wad.usageSummary":[`{0} mapas lidos · {1} texturas sem uso`,`{0} maps read · {1} unused textures`],"exp.wad.usageTruncated":[`A pasta tem mais mapas do que o limite da varredura: só os primeiros foram lidos.`,`The folder has more maps than the scan limit: only the first ones were read.`],"exp.wad.usageFail":[`falha na varredura`,`scan failed`],"exp.wad.usageHint":[`Pasta de mapas: {0}`,`Maps folder: {0}`],"exp.wad.noMapsDir":[`Sem pasta de mapas definida.`,`No maps folder set.`],"exp.wad.loading":[`lendo o WAD…`,`reading the WAD…`],"exp.wad.none":[`Nenhum .wad encontrado nesta pasta. Use "abrir .wad…".`,`No .wad found in this folder. Use "open .wad…".`],"exp.wad.noMatch":[`Nenhuma textura com esse filtro.`,`No textures match this filter.`],"exp.wad.summary":[`{0} · {1} · {2} texturas em {3} entradas · {4}`,`{0} · {1} · {2} textures in {3} entries · {4}`],"exp.wad.cut":[`mostrando {0} de {1}`,`showing {0} of {1}`],"exp.wad.matching":[`{0} com o filtro`,`{0} match the filter`],"exp.wad.maps":[`{0} mapa(s)`,`{0} map(s)`],"exp.wad.compressed":[`Lump comprimido: não decodificável.`,`Compressed lump: cannot be decoded.`],"exp.wad.notDecodable":[`Este tipo de entrada não é uma imagem.`,`This entry type is not an image.`],"exp.wad.k.miptex":[`textura`,`texture`],"exp.wad.k.decal":[`decal`,`decal`],"exp.wad.k.qpic":[`imagem`,`picture`],"exp.wad.k.font":[`fonte`,`font`],"exp.wad.k.console":[`console`,`console`],"exp.wad.k.palette":[`paleta`,`palette`],"exp.wad.k.other":[`outro`,`other`],"exp.wad.exportPng":[`baixar PNG`,`download PNG`],"exp.wad.copyName":[`copiar nome`,`copy name`],"exp.wad.mips":[`Mipmaps`,`Mipmaps`],"exp.wad.name":[`nome`,`name`],"exp.wad.dims":[`dimensões`,`dimensions`],"exp.wad.type":[`tipo`,`type`],"exp.wad.transp":[`transparente`,`transparent`],"exp.wad.lump":[`tamanho no WAD`,`size in WAD`],"exp.wad.usedBy":[`Mapas que usam`,`Maps that use it`],"exp.wad.unused":[`Nenhum dos {0} mapas lidos usa esta textura.`,`None of the {0} maps read uses this texture.`],"exp.wad.usedIn":[`Usada em {0} de {1} mapas lidos.`,`Used in {0} of {1} maps read.`],"exp.wad.usedCut":[`Lista cortada nos primeiros {0} nomes.`,`List cut at the first {0} names.`]},l={"vw.l.sound3d":[`Sons 3D (áudio espacial)`,`3D sounds (spatial audio)`],"vw.l.sound3dHint":[`Toca os ambient_generic a partir da câmera, com alcance e volume do mapa`,`Plays the map's ambient_generic from the camera, with the map's range and volume`],"snd.title":[`Sons do mapa`,`Map sounds`],"snd.collapse":[`recolher a lista`,`collapse the list`],"snd.expand":[`expandir a lista`,`expand the list`],"snd.enable":[`Ativar áudio`,`Enable audio`],"snd.enableHint":[`O navegador só libera o som depois de um clique.`,`The browser only unlocks sound after a click.`],"snd.starting":[`iniciando…`,`starting…`],"snd.error":[`Não foi possível iniciar o áudio: {0}`,`Could not start audio: {0}`],"snd.master":[`Volume mestre`,`Master volume`],"snd.muteAll":[`Mudo`,`Mute`],"snd.repeat":[`Repetir sons sem laço`,`Repeat sounds without a loop`],"snd.repeatHint":[`No jogo, um ambient_generic sem laço no WAV toca uma vez; aqui ele repete para dar para ouvir.`,`In-game, an ambient_generic without a loop in the WAV plays once; here it repeats so you can hear it.`],"snd.summary":[`{0}/{1} tocando · {2}`,`{0}/{1} playing · {2}`],"snd.summaryHint":[`sons tocando / limite de vozes simultâneas · áudio decodificado em cache`,`sounds playing / simultaneous voice limit · decoded audio in cache`],"snd.sort":[`ordem`,`order`],"snd.sort.map":[`do mapa`,`map order`],"snd.sort.dist":[`mais próximos`,`nearest first`],"snd.empty":[`Este mapa não tem ambient_generic.`,`This map has no ambient_generic.`],"snd.note":[`A câmera é o ouvinte. Fora do raio o som some; só os mais próximos tocam ao mesmo tempo.`,`The camera is the listener. Outside the radius a sound fades out; only the nearest ones play at once.`],"snd.focus":[`Ir até o emissor`,`Go to the emitter`],"snd.mute":[`M`,`M`],"snd.muteTitle":[`Mudo neste som`,`Mute this sound`],"snd.solo":[`S`,`S`],"snd.soloTitle":[`Solo: só os sons em solo tocam`,`Solo: only soloed sounds play`],"snd.listen":[`Ouvir`,`Hear`],"snd.listenStop":[`Parar`,`Stop`],"snd.listenTitle":[`Ouvir este som isolado, sem atenuação por distância`,`Hear this sound alone, without distance attenuation`],"snd.dist":[`{0} u`,`{0} u`],"snd.vol":[`vol. {0}%`,`vol. {0}%`],"snd.radius":[`alcance {0} u`,`range {0} u`],"snd.everywhere":[`em todo o mapa`,`everywhere`],"snd.loop":[`laço`,`loop`],"snd.silent":[`inicia silencioso`,`starts silent`],"snd.level":[`nível do sinal`,`signal level`],"snd.st.idle":[`fora do alcance`,`out of range`],"snd.st.near":[`no alcance`,`in range`],"snd.st.loading":[`carregando…`,`loading…`],"snd.st.playing":[`tocando`,`playing`],"snd.st.done":[`terminou`,`finished`],"snd.st.muted":[`mudo`,`muted`],"snd.un.noFile":[`indisponível: sem arquivo (message vazio)`,`unavailable: no file (empty message)`],"snd.un.sentence":[`indisponível: sentença do sentences.txt, não é um arquivo`,`unavailable: a sentences.txt entry, not a file`],"snd.un.missing":[`indisponível: arquivo não encontrado`,`unavailable: file not found`],"snd.un.codec":[`indisponível: codec sem suporte ({0})`,`unavailable: unsupported codec ({0})`],"snd.un.decode":[`indisponível: falha ao decodificar`,`unavailable: decoding failed`],"snd.un.tooBig":[`indisponível: arquivo grande demais`,`unavailable: file too large`]},u={"tools.update":[`verificar atualizações`,`check for updates`],"update.title":[`Atualização`,`Update`],"update.checking":[`verificando atualizações…`,`checking for updates…`],"update.upToDate":[`versão {0} já é a mais recente`,`version {0} is already the latest`],"update.available":[`nova versão {0} disponível: clique em ↻ para instalar`,`new version {0} available: click ↻ to install`],"update.confirm":[`Instalar a versão {0} agora? O app será reiniciado.{1}`,`Install version {0} now? The app will restart.{1}`],"update.installing":[`instalando a versão {0}…`,`installing version {0}…`],"update.failed":[`atualização falhou: {0}`,`update failed: {0}`]};Object.assign(u,{"tools.settings":[`configurações`,`settings`],"settings.title":[`Configurações`,`Settings`],"settings.version":[`Versão instalada`,`Installed version`],"settings.language":[`Idioma`,`Language`],"settings.theme":[`Tema`,`Theme`],"settings.theme.dark":[`Escuro`,`Dark`],"settings.theme.light":[`Claro`,`Light`],"settings.auto":[`Verificar atualizações ao abrir`,`Check for updates on startup`],"settings.check":[`Verificar agora`,`Check now`],"settings.install":[`Instalar {0} e reiniciar`,`Install {0} and restart`],"settings.updates":[`Atualizações`,`Updates`],"settings.general":[`Geral`,`General`],"update.downloading":[`baixando a versão {0}… {1}`,`downloading version {0}… {1}`],"update.verifying":[`conferindo assinatura e instalando…`,`verifying signature and installing…`],"update.newBadge":[`v{0} disponível`,`v{0} available`]});var d={"rail.aria":[`navegação`,`navigation`],"pal.cta":[`Buscar mapas, comandos, texturas…`,`Search maps, commands, textures…`],"hero.aria":[`visão geral do acervo`,`collection overview`],"hero.eyebrow":[`Observatório de mapas`,`Map observatory`],"hero.title":[`Seu acervo, ao vivo.`,`Your collection, live.`],"hero.sub":[`Cada mapa desenhado a partir do próprio .bsp: planta, spawns, diagnóstico e vista 3D a um clique.`,`Every map drawn from its own .bsp: floor plan, spawns, diagnostics and a 3D view one click away.`],"hero.maps":[`mapas na pasta`,`maps in folder`],"hero.critical":[`problemas críticos`,`critical issues`],"hero.warn":[`avisos`,`warnings`],"hero.healthy":[`mapas sem avisos`,`maps without warnings`],"skins.group.models":[`Modelos`,`Models`],"skins.group.media":[`Mídia`,`Media`],"skins.group.data":[`Dados`,`Data`],"pal.open":[`Paleta de comandos (Ctrl+K)`,`Command palette (Ctrl+K)`],"pal.aria":[`paleta de comandos`,`command palette`],"pal.ph":[`buscar mapa ou comando…`,`search a map or command…`],"pal.empty":[`nada encontrado para “{0}”`,`nothing found for “{0}”`],"pal.group.action":[`Comandos`,`Commands`],"pal.group.map":[`Mapas`,`Maps`],"pal.hint":[`↑↓ navegar · Enter abrir · Esc fechar`,`↑↓ move · Enter open · Esc close`],"pal.count":[`{0} resultado(s)`,`{0} result(s)`],"pal.go.maps":[`Ir para Mapas`,`Go to Maps`],"pal.go.skins":[`Ir para Skins e recursos`,`Go to Skins & resources`],"pal.audit":[`Auditar pasta`,`Audit folder`],"pal.pick":[`Escolher pasta de mapas…`,`Choose maps folder…`],"pal.theme":[`Alternar tema claro/escuro`,`Toggle light/dark theme`],"pal.theme.kw":[`tema claro escuro dark light`,`theme light dark`],"pal.lang":[`Alternar idioma (PT/EN)`,`Toggle language (PT/EN)`],"pal.lang.kw":[`idioma língua português english`,`language portuguese english`],"pal.update":[`Verificar atualizações`,`Check for updates`],"pal.favs":[`Mostrar só favoritos`,`Show favorites only`],"pal.clear":[`Limpar filtros`,`Clear filters`],"pal.compare":[`Comparar os mapas marcados`,`Compare the marked maps`],"pal.shortcuts":[`Atalhos de teclado`,`Keyboard shortcuts`],"pal.focusSearch":[`Filtrar mapas`,`Filter maps`],"sc.title":[`Atalhos de teclado`,`Keyboard shortcuts`],"sc.palette":[`abrir a paleta de comandos`,`open the command palette`],"sc.search":[`filtrar os mapas`,`filter the maps`],"sc.help":[`esta lista`,`this list`],"sc.esc":[`fechar painel, paleta ou diálogo`,`close panel, palette or dialog`],"sc.view3d":[`na vista 3D: arrastar gira, roda dá zoom; no-clip: WASD, Espaço/Ctrl, Shift corre`,`in the 3D view: drag orbits, wheel zooms; no-clip: WASD, Space/Ctrl, Shift runs`],"sc.arrows":[`na paleta: navegar e abrir`,`in the palette: move and open`]},f={"exp.sky.title":[`Céu (skybox)`,`Sky (skybox)`],"exp.sky.found":[`{0} de 6 lados encontrados`,`{0} of 6 sides found`],"exp.sky.complete":[`Céu completo: o mapa pode usá-lo com skyname “{0}”.`,`Complete sky: a map can use it with skyname “{0}”.`],"exp.sky.incomplete":[`Faltam lados: o mapa cai no domo de reserva.`,`Sides missing: the map falls back to the default dome.`],"exp.sky.cube":[`cubo do céu girando`,`rotating sky cube`],"exp.sky.net":[`planificação das 6 faces`,`6-face layout`],"exp.sky.missing":[`faltando`,`missing`],"exp.sky.face.up":[`topo`,`top`],"exp.sky.face.dn":[`base`,`bottom`],"exp.sky.face.lf":[`esquerda`,`left`],"exp.sky.face.rt":[`direita`,`right`],"exp.sky.face.ft":[`frente`,`front`],"exp.sky.face.bk":[`trás`,`back`],"exp.sky.loading":[`lendo os 6 lados…`,`reading the 6 sides…`]},p={"nav.claude":[`Claude Link`,`Claude Link`],"claude.aria":[`Claude Link: conectar o Claude Code ao acervo`,`Claude Link: connect Claude Code to the collection`],"claude.eyebrow":[`Servidor MCP`,`MCP server`],"claude.title":[`Dê olhos ao Claude Code.`,`Give Claude Code eyes.`],"claude.sub":[`O bsp-museum-mcp deixa o Claude ler e ver mapas, WADs, sprites, modelos e sons do seu acervo, somente leitura.`,`bsp-museum-mcp lets Claude read and see maps, WADs, sprites, models and sounds from your collection, read-only.`],"claude.honest":[`O servidor roda no cliente MCP (Claude Code), fora deste app. Esta tela explica como conectar e lista o que o Claude pode fazer; não mostra as chamadas dele.`,`The server runs in the MCP client (Claude Code), outside this app. This screen explains how to connect and lists what Claude can do; it does not show its calls.`],"claude.connect":[`Conectar`,`Connect`],"claude.step1":[`1. Compile o servidor (sem GTK/WebKit)`,`1. Build the server (no GTK/WebKit)`],"claude.step2":[`2. Registre no Claude Code`,`2. Register it in Claude Code`],"claude.step3":[`Ou use um .mcp.json no projeto`,`Or use a .mcp.json in your project`],"claude.rootNote":[`A pasta do mod atual entra no comando. Troque /caminho/ pelos caminhos reais.`,`The current mod folder is in the command. Replace /caminho/ with real paths.`],"claude.noRoot":[`Escolha a pasta do mod em Skins para preencher a pasta no comando.`,`Pick the mod folder in Skins to fill in the folder in the command.`],"claude.copy":[`copiar`,`copy`],"claude.copied":[`copiado`,`copied`],"claude.prompt.title":[`Prompt pronto: tour_map`,`Ready prompt: tour_map`],"claude.prompt.desc":[`Faz o Claude olhar o mapa de verdade: visão geral, planta, spawns, objetivos, radar e texturas, e descrever o que viu.`,`Makes Claude actually look at the map: overview, plan, spawns, objectives, radar and textures, and describe what it saw.`],"claude.prompt.use":[`No Claude Code, digite:`,`In Claude Code, type:`],"claude.tools":[`Ferramentas`,`Tools`],"claude.tools.count":[`{0} ferramentas · somente leitura`,`{0} tools · read-only`],"claude.search":[`buscar ferramenta…`,`search tool…`],"claude.none":[`Nenhuma ferramenta encontrada.`,`No tool found.`],"claude.badge.image":[`imagem`,`image`],"claude.group.maps":[`Mapas e diagnóstico`,`Maps and diagnostics`],"claude.group.files":[`Arquivos do mod, WAD, modelos, sons`,`Mod files, WAD, models, sounds`],"claude.group.visual":[`O Claude vê (imagens)`,`Claude sees (images)`],"pal.go.claude":[`Ir para Claude Link`,`Go to Claude Link`],"pal.go.claude.kw":[`mcp claude code servidor ferramentas conectar`,`mcp claude code server tools connect`]},m={"vw.layers":[`Camadas`,`Layers`],"vw.note":[`Clique nos marcadores: sons mostram o raio; luzes ligáveis alternam. Passe o mouse em zonas e luzes para ver detalhes.`,`Click markers: sounds show their radius; switchable lights toggle. Hover zones and lights for details.`],"vw.sec.surface":[`Superfície`,`Surface`],"vw.sec.collision":[`Colisão (hulls)`,`Collision (hulls)`],"vw.sec.volumes":[`Volumes e zonas`,`Volumes and zones`],"vw.sec.scene":[`Cena`,`Scene`],"vw.l.renderModes":[`Modos de render (aditivo, translúcido…)`,`Render modes (additive, translucent…)`],"vw.l.scroll":[`Texturas que rolam (scroll)`,`Scrolling textures (scroll)`],"vw.l.texAnim":[`Texturas animadas (+0…+9)`,`Animated textures (+0…+9)`],"vw.l.texAlt":[`Quadros alternativos (+A…+J)`,`Alternate frames (+A…+J)`],"vw.l.texAltHint":[`Sequência que o botão ligado usaria`,`Sequence a pressed button would use`],"vw.l.lightAnim":[`Luz animada (lightstyles)`,`Animated light (lightstyles)`],"vw.l.movers":[`Animar portas, plataformas e trens`,`Animate doors, platforms and trains`],"vw.l.fog":[`Névoa (env_fog)`,`Fog (env_fog)`],"vw.l.sun":[`Sol (light_environment)`,`Sun (light_environment)`],"vw.l.sky":[`Céu`,`Sky`],"vw.l.lights":[`Luzes`,`Lights`],"vw.l.lightsHint":[`Esferas coloridas; luz ligável alterna ao clicar`,`Colored spheres; switchable lights toggle on click`],"vw.l.sprites":[`Sprites e glows`,`Sprites and glows`],"vw.l.sounds":[`Sons ambientes`,`Ambient sounds`],"vw.l.soundsHint":[`Clique para ver arquivo e raio`,`Click to see the file and radius`],"vw.l.decals":[`Decalques`,`Decals`],"vw.l.routes":[`Rotas de trem`,`Train routes`],"vw.l.volumes":[`Mostrar volumes`,`Show volumes`],"vw.hull.btn":[`Hull {0}`,`Hull {0}`],"vw.hull.n1":[`em pé`,`standing`],"vw.hull.n2":[`grande`,`large`],"vw.hull.n3":[`agachado`,`crouching`],"vw.hull.size":[`{0} · corpo {1}`,`{0} · body {1}`],"vw.hull.unavailable":[`Este mapa não tem esse hull`,`This map has no such hull`],"vw.hull.progress":[`Hull {0}: {1} / {2} triângulos · janela {3}/{4}`,`Hull {0}: {1} / {2} triangles · window {3}/{4}`],"vw.hull.done":[`Hull {0}: {1} triângulos`,`Hull {0}: {1} triangles`],"vw.hull.capped":[`Hull {0}: parou em {1} triângulos (limite de segurança)`,`Hull {0}: stopped at {1} triangles (safety limit)`],"vw.hull.truncated":[`pode estar incompleto (orçamento do backend)`,`may be incomplete (backend work budget)`],"vw.hull.error":[`Hull {0}: falhou — {1}`,`Hull {0}: failed — {1}`],"vw.vol.empty":[`Nenhum volume neste mapa.`,`No volumes in this map.`],"vw.vol.truncated":[`Parte da malha foi cortada por limite de triângulos.`,`Part of the mesh was cut by a triangle limit.`],"vw.vol.legendHint":[`Clique para ligar/desligar esta categoria`,`Click to toggle this category`],"vw.vol.error":[`Falhou ao ler os volumes: {0}`,`Could not read the volumes: {0}`],"vw.sprite.loading":[`Carregando sprites… {0}/{1}`,`Loading sprites… {0}/{1}`],"vw.sprite.missing":[`{0} sprite(s) não encontrado(s): ficam como ícone.`,`{0} sprite(s) not found: shown as an icon.`],"vw.zone.trigger":[`gatilho`,`trigger`],"vw.zone.buy_zone":[`zona de compra`,`buy zone`],"vw.zone.bomb_target":[`alvo da bomba`,`bomb target`],"vw.zone.hostage_rescue":[`resgate de reféns`,`hostage rescue`],"vw.zone.vip_safety":[`zona segura do VIP`,`VIP safety zone`],"vw.zone.escape_zone":[`zona de fuga`,`escape zone`],"vw.zone.ladder":[`escada`,`ladder`],"vw.zone.water":[`água`,`water`],"vw.tip.name":[`nome: {0}`,`name: {0}`],"vw.tip.target":[`alvo: {0}`,`target: {0}`],"vw.tip.message":[`mensagem: {0}`,`message: {0}`],"vw.tip.invisible":[`superfície invisível · {0} face(s)`,`invisible surface · {0} face(s)`],"vw.tip.light":[`luz`,`light`],"vw.tip.spot":[`luz (spot)`,`light (spot)`],"vw.tip.lightColor":[`cor RGB {0} · brilho {1}`,`RGB {0} · brightness {1}`],"vw.tip.lightStyle":[`estilo {0} · padrão {1}`,`style {0} · pattern {1}`],"vw.tip.lightSwitch":[`ligável — clique para ligar/desligar`,`switchable — click to toggle`],"vw.tip.sound":[`som ambiente`,`ambient sound`],"vw.tip.soundFile":[`arquivo: {0}`,`file: {0}`],"vw.tip.radius":[`raio: {0} unidades`,`radius: {0} units`],"vw.tip.radiusAll":[`raio: o mapa inteiro`,`radius: whole map`],"vw.tip.volume":[`volume: {0}%`,`volume: {0}%`],"vw.tip.silent":[`começa em silêncio`,`starts silent`],"vw.tip.decal":[`textura: {0}`,`texture: {0}`],"vw.tip.decalBrush":[`decalque em brush`,`brush decal`],"vw.tip.decalPoint":[`decalque pontual (infodecal)`,`point decal (infodecal)`],"vw.tip.spriteFile":[`sprite: {0}`,`sprite: {0}`],"vw.tip.spriteRender":[`render: {0} ({1})`,`render: {0} ({1})`]},h={"exp.spr3d.mode":[`modo de exibição`,`display mode`],"exp.spr3d.2d":[`2D`,`2D`],"exp.spr3d.3d":[`3D`,`3D`],"exp.spr3d.stageAria":[`cena 3D do sprite: arraste para girar, role para aproximar`,`3D sprite scene: drag to orbit, scroll to zoom`],"exp.spr3d.panelAria":[`controles da visualização 3D`,`3D view controls`],"exp.spr3d.noWebgl":[`WebGL indisponível neste ambiente.`,`WebGL is not available in this environment.`],"exp.spr3d.view":[`visão`,`view`],"exp.spr3d.view.game":[`câmera do jogo`,`game camera`],"exp.spr3d.view.observer":[`observador`,`observer`],"exp.spr3d.autoRotate":[`girar a câmera automaticamente`,`rotate the camera automatically`],"exp.spr3d.camRoll":[`rolagem da câmera`,`camera roll`],"exp.spr3d.showCamera":[`mostrar a câmera do mundo`,`show the world camera`],"exp.spr3d.showSphere":[`esfera do raio`,`radius sphere`],"exp.spr3d.resetCamera":[`repor câmera`,`reset camera`],"exp.spr3d.scale":[`escala`,`scale`],"exp.spr3d.renderamt":[`renderamt (opacidade)`,`renderamt (opacity)`],"exp.spr3d.rendercolor":[`rendercolor (cor)`,`rendercolor (color)`],"exp.spr3d.bg":[`fundo 3D`,`3D background`],"exp.spr3d.bg.dark":[`escuro`,`dark`],"exp.spr3d.bg.light":[`claro`,`light`],"exp.spr3d.bg.sky":[`céu`,`sky`],"exp.spr3d.angles":[`angles (entidade)`,`angles (entity)`],"exp.spr3d.pitch":[`pitch`,`pitch`],"exp.spr3d.yaw":[`yaw`,`yaw`],"exp.spr3d.roll":[`roll`,`roll`],"exp.spr3d.anglesRollOnly":[`só o roll vale neste tipo`,`only roll applies to this type`],"exp.spr3d.legend":[`eixos: X vermelho (frente), Y verde (esquerda), Z azul (cima) · esfera = raio de colisão {0} · escala {1}`,`axes: X red (forward), Y green (left), Z blue (up) · sphere = bounding radius {0} · scale {1}`],"exp.spr3d.degenerate":[`O motor não desenha este sprite com a câmera quase vertical (eixos indefinidos).`,`The engine does not draw this sprite when the camera is almost vertical (undefined axes).`],"exp.spr3d.rule.parallel_upright":[`paralelo vertical: sobe sempre em Z e gira só em Z acompanhando a direção do olhar; some com o olhar quase vertical.`,`parallel upright: always up along Z and turns only around Z following the view direction; vanishes when looking almost straight up or down.`],"exp.spr3d.rule.facing_upright":[`de frente vertical: sobe em Z e gira só em Z para encarar a posição da câmera (não a direção do olhar).`,`facing upright: up along Z and turns only around Z to face the camera position (not the view direction).`],"exp.spr3d.rule.parallel":[`paralelo à tela: sempre de frente para a câmera, inclusive com a rolagem dela.`,`parallel: always faces the camera, including the camera roll.`],"exp.spr3d.rule.oriented":[`orientado: plano fixo no mundo, definido pelos angles da entidade; não acompanha a câmera.`,`oriented: plane fixed in the world, set by the entity angles; does not follow the camera.`],"exp.spr3d.rule.parallel_oriented":[`paralelo orientado: de frente para a câmera, girado pelo roll dos angles.`,`parallel oriented: faces the camera, rotated by the roll of the angles.`]},g={"skins.title":[`skins`,`skins`],"skins.gallery":[`famílias de skin`,`skin families`],"skins.tile.hint":[`clique: aplica a skin · Shift+clique: define o lado B da comparação`,`click: apply the skin · Shift+click: set side B of the comparison`],"skins.tile.base":[`original`,`original`],"skins.tile.changed":[`{0} textura(s) trocada(s)`,`{0} texture(s) swapped`],"skins.cmp.title":[`comparar`,`compare`],"skins.cmp.hint":[`mostra duas skins na mesma cena, com a câmera sincronizada`,`shows two skins in the same scene with a synchronized camera`],"skins.cmp.side":[`lado a lado`,`side by side`],"skins.cmp.split":[`antes/depois (divisor)`,`before/after (divider)`],"skins.cmp.modeHint":[`como mostrar os dois lados`,`how to show the two sides`],"skins.cmp.swap":[`trocar A e B`,`swap A and B`],"skins.cmp.failed":[`não foi possível carregar a comparação`,`could not load the comparison`],"skins.teams":[`equipes`,`teams`],"skins.teamsHint":[`prévia lado a lado do modelo com as cores de time azul e vermelha (texturas de remap)`,`side-by-side preview of the model in the blue and red team colors (remap textures)`],"skins.team.model":[`cores atuais`,`current colors`],"skins.team.blue":[`azul`,`blue`],"skins.team.red":[`vermelho`,`red`],"skins.team.hint":[`cores de time (cima/baixo, matiz 0..255) aplicadas às texturas de remap deste lado`,`team colors (top/bottom, 0..255 hue) applied to this side's remap textures`],"skins.uv.title":[`mapa UV`,`UV map`],"skins.uv.titleHint":[`textura com a malha UV por cima, zoom, alpha e exportação`,`texture with the UV mesh on top, zoom, alpha and export`],"skins.uv.tris":[`{0} triângulos`,`{0} triangles`],"skins.uv.unused":[`sem uso nesta skin`,`unused in this skin`],"skins.uv.wire":[`malha UV`,`UV mesh`],"skins.uv.checker":[`xadrez`,`checker`],"skins.uv.alpha":[`alpha`,`alpha`],"skins.uv.alphaHint":[`mostra só o canal alpha, em cinza`,`shows only the alpha channel, in gray`],"skins.uv.zoomIn":[`aproximar`,`zoom in`],"skins.uv.zoomOut":[`afastar`,`zoom out`],"skins.uv.fit":[`ajustar`,`fit`],"skins.uv.fitHint":[`enquadra a textura inteira (ou duplo clique)`,`fit the whole texture (or double-click)`],"skins.uv.export":[`exportar PNG`,`export PNG`],"skins.uv.exportHint":[`baixa a textura como PNG`,`download the texture as PNG`],"skins.uv.pick":[`escolha uma textura na lista`,`pick a texture from the list`],"skins.uv.none":[`este modelo não tem texturas`,`this model has no textures`],"skins.uv.hint":[`roda: zoom · arrastar: mover · passar o mouse realça o triângulo no modelo`,`wheel: zoom · drag: pan · hovering highlights the triangle on the model`],"skins.flag.chrome":[`chrome`,`chrome`],"skins.flag.additive":[`aditivo`,`additive`],"skins.flag.masked":[`masked`,`masked`],"skins.flag.fullbright":[`fullbright`,`fullbright`],"skins.flag.flatshade":[`flatshade`,`flatshade`],"skins.flag.nomips":[`sem mipmap`,`no mipmaps`],"skins.flag.alpha":[`alpha`,`alpha`],"skins.flag.remap":[`remap`,`remap`],"skins.flagHint.chrome":[`reflexo: a textura é um espelho esférico`,`reflection: the texture is a spherical mirror`],"skins.flagHint.additive":[`soma a cor à cena (brilhos)`,`adds its color to the scene (glows)`],"skins.flagHint.masked":[`o índice 255 da paleta é transparente`,`palette index 255 is transparent`],"skins.flagHint.fullbright":[`sem iluminação`,`unlit`],"skins.flagHint.flatshade":[`sombreamento faceado`,`flat shading`],"skins.flagHint.nomips":[`sem mipmaps`,`no mipmaps`],"skins.flagHint.alpha":[`textura com canal alpha`,`texture with an alpha channel`],"skins.flagHint.remap":[`textura de cor de time: as faixas de cima e de baixo mudam com top/bottom`,`team color texture: the top and bottom ranges change with top/bottom`]},_={locale:[`pt-BR`,`en-US`],"nav.aria":[`seção`,`section`],"nav.maps":[`Mapas`,`Maps`],"nav.resources":[`Recursos`,`Resources`],"tools.lang":[`idioma (PT/EN)`,`language (PT/EN)`],"tools.theme":[`alternar tema claro/escuro`,`toggle light/dark theme`],"common.close":[`fechar`,`close`],"common.loading":[`carregando…`,`loading…`],"common.yes":[`sim`,`yes`],"common.no":[`não`,`no`],"filter.search.label":[`filtrar mapas`,`filter maps`],"filter.search.ph":[`filtrar por nome, título, modo ou tag…`,`filter by name, title, mode or tag…`],"filter.mode":[`modo de jogo`,`game mode`],"filter.mode.all":[`todos os modos`,`all modes`],"filter.severity":[`gravidade`,`severity`],"filter.severity.any":[`qualquer situação`,`any status`],"filter.severity.critical":[`com problema crítico`,`with a critical issue`],"filter.severity.warn":[`com aviso`,`with a warning`],"filter.severity.clean":[`sem problemas`,`no issues`],"filter.rule":[`regra do diagnóstico`,`diagnostic rule`],"filter.rule.any":[`qualquer regra`,`any rule`],"filter.tag":[`tag`,`tag`],"filter.tag.any":[`todas as tags`,`all tags`],"filter.fav":[`só favoritos`,`favorites only`],"sort.label":[`ordenação`,`sort order`],"sort.name":[`nome`,`name`],"sort.size":[`tamanho do arquivo`,`file size`],"sort.spawns":[`spawns`,`spawns`],"sort.area":[`área do mapa`,`map area`],"sort.problems":[`problemas primeiro`,`problems first`],"slots.label":[`slots`,`slots`],"slots.title":[`slots do servidor — quantos jogadores o mapa precisa aguentar`,`server slots — how many players the map must hold`],"pick.button":[`escolher pasta…`,`choose folder…`],"pick.title":[`pasta com os .bsp`,`folder with the .bsp files`],"compare.button":[`comparar`,`compare`],"compare.buttonN":[`comparar ({0})`,`compare ({0})`],"audit.button":[`auditar pasta`,`audit folder`],"audit.title":[`roda o diagnóstico completo em todos os mapas da pasta`,`runs the full diagnosis on every map in the folder`],"gallery.empty":[`Nenhum mapa carregado. Clique em <strong>escolher pasta…</strong> e aponte para a pasta <code>maps</code> do cstrike.`,`No maps loaded. Click <strong>choose folder…</strong> and point to the cstrike <code>maps</code> folder.`],"gallery.noMatch":[`Nenhum mapa bate com o filtro.`,`No map matches the filter.`],"card.open":[`abrir detalhes de {0}`,`open details of {0}`],"card.spawns":[`spawns`,`spawns`],"card.entities":[`entidades`,`entities`],"card.file":[`arquivo`,`file`],"card.compare":[`marcar para comparar`,`select to compare`],"card.compareAria":[`comparar {0}`,`compare {0}`],"status.count":[`{0} de {1} mapa(s)`,`{0} of {1} map(s)`],"status.count.problems":[`{0} de {1} mapa(s) · {2} com aviso`,`{0} of {1} map(s) · {2} with warnings`],"status.reading":[`lendo {0}…`,`reading {0}…`],"status.exported":[`exportado para {0}`,`exported to {0}`],"mode.bomb":[`de_ · bomba`,`de_ · bomb`],"mode.hostage":[`cs_ · reféns`,`cs_ · hostages`],"mode.assassination":[`as_ · VIP`,`as_ · VIP`],"mode.escape":[`es_ · fuga`,`es_ · escape`],"mode.zombie":[`zombie plague`,`zombie plague`],"mode.deathmatch":[`deathmatch`,`deathmatch`],"mode.unknown":[`indefinido`,`undefined`],"rule.de-sem-bomb-target":[`de_ sem alvo de bomba`,`de_ without bomb target`],"rule.cs-sem-refem":[`cs_ sem refém`,`cs_ without hostage`],"rule.cs-sem-resgate":[`refém sem zona de resgate`,`hostage without rescue zone`],"rule.as-incompleto":[`as_ incompleto`,`as_ incomplete`],"rule.prefixo-divergente":[`prefixo divergente`,`prefix mismatch`],"rule.sem-spawn":[`sem spawn`,`no spawn`],"rule.spawn-de-um-time-so":[`spawn de um time só`,`one team's spawns only`],"rule.poucos-spawns":[`poucos spawns`,`too few spawns`],"rule.fullbright":[`fullbright`,`fullbright`],"rule.sem-buyzone":[`sem buyzone`,`no buyzone`],"rule.mapa-pesado":[`mapa pesado`,`heavy map`],"rule.wad-nao-declarado":[`WAD não declarado`,`WAD not declared`],"rule.spawn-em-solido":[`spawn em parede`,`spawn inside a wall`],"rule.sem-vis":[`sem VIS (leak?)`,`no VIS (leak?)`],"rule.limite-motor":[`limite do motor`,`engine limit`],"rule.wad-nao-encontrado":[`WAD não encontrado`,`WAD not found`],"rule.textura-ausente":[`textura ausente`,`missing texture`],"rule.recurso-ausente":[`recurso ausente`,`missing resource`],"rule.erro-leitura":[`erro de leitura`,`read error`],"mdl.pick":[`escolher pasta do mod…`,`choose mod folder…`],"mdl.pickTitle":[`pasta do mod (ou de models/)`,`mod folder (or models/)`],"mdl.dirsAria":[`pastas com modelos`,`model folders`],"mdl.filesAria":[`arquivos .mdl`,`.mdl files`],"mdl.noneFound":[`Nenhum .mdl encontrado nessa pasta.`,`No .mdl found in that folder.`],"mdl.emptyDir":[`Pasta vazia.`,`Empty folder.`],"mdl.decoding":[`decodificando modelo…`,`decoding model…`],"mdl.sequence":[`sequência`,`sequence`],"mdl.seqN":[`sequência {0}`,`sequence {0}`],"mdl.play":[`tocar`,`play`],"mdl.pause":[`pausar`,`pause`],"mdl.playAria":[`tocar animação`,`play animation`],"mdl.pauseAria":[`pausar animação`,`pause animation`],"mdl.frame":[`quadro`,`frame`],"mdl.speed":[`velocidade`,`speed`],"mdl.skin":[`skin`,`skin`],"mdl.skinN":[`skin {0}`,`skin {0}`],"mdl.unavailable":[`animação indisponível`,`animation unavailable`],"mdl.loop":[`em loop`,`looping`],"mdl.once":[`uma vez`,`plays once`],"detail.aria":[`detalhes do mapa`,`map details`],"detail.reading":[`lendo {0}…`,`reading {0}…`],"detail.exportSvg":[`exportar planta (SVG)`,`export floor plan (SVG)`],"detail.polygons":[`{0} polígonos desenhados`,`{0} polygons drawn`],"detail.diagnosis":[`Diagnóstico`,`Diagnosis`],"detail.noIssues":[`Nenhum problema conhecido`,`No known issues`],"detail.geometry":[`Geometria`,`Geometry`],"detail.dimensions":[`dimensões`,`dimensions`],"detail.units":[`un`,`units`],"detail.faces":[`faces`,`faces`],"detail.vertices":[`vértices`,`vertices`],"detail.models":[`modelos (brush entities)`,`models (brush entities)`],"detail.file":[`arquivo`,`file`],"detail.textures":[`Texturas`,`Textures`],"detail.texTotal":[`total`,`total`],"detail.texEmbedded":[`embutidas no BSP`,`embedded in the BSP`],"detail.sky":[`céu`,`sky`],"detail.wads":[`WADs declarados`,`declared WADs`],"detail.none":[`nenhum`,`none`],"detail.topEntities":[`Entidades mais usadas`,`Most used entities`],"detail.lumps":[`O que pesa no arquivo`,`What weighs in the file`],"detail.texUsed":[`{0} textura(s) usadas`,`{0} texture(s) used`],"view.label":[`Modo de visualização`,`View mode`],"view.plan":[`Planta`,`Plan`],"view.3d":[`3D`,`3D`],"view.tex":[`3D + texturas`,`3D + textures`],"viewer.loading":[`montando cena 3D…`,`building 3D scene…`],"viewer.lightmaps":[`luz (lightmaps)`,`lighting (lightmaps)`],"viewer.pvs":[`corte por PVS`,`PVS culling`],"viewer.alpha":[`texturas transparentes`,`transparent textures`],"viewer.fps":[`primeira pessoa`,`first person`],"viewer.fpsExit":[`sair (Esc)`,`exit (Esc)`],"viewer.fullscreen":[`tela cheia`,`fullscreen`],"viewer.fullscreenExit":[`sair da tela cheia`,`exit fullscreen`],"viewer.orbitHint":[`arraste para girar · scroll para zoom`,`drag to rotate · scroll to zoom`],"viewer.fpsHint":[`WASD mover · mouse olhar · Space/Ctrl sobe/desce`,`WASD move · mouse look · Space/Ctrl up/down`],"viewer.cam":[`câmera {0} · yaw {1}°`,`camera {0} · yaw {1}°`],"viewer.tris":[`{0} / {1} triângulos`,`{0} / {1} triangles`],"viewer.leaf":[`folha {0}`,`leaf {0}`],"legend.ct":[`spawn CT`,`CT spawn`],"legend.t":[`spawn T`,`T spawn`],"legend.height":[`altura (baixo → alto)`,`height (low → high)`],"note.title":[`Notas e tags`,`Notes and tags`],"note.favorite":[`favorito`,`favorite`],"note.tagPlaceholder":[`nova tag…`,`new tag…`],"note.addTag":[`adicionar`,`add`],"note.removeTag":[`remover a tag {0}`,`remove tag {0}`],"note.note":[`nota sobre o mapa`,`note about the map`],"note.notePlaceholder":[`Anotações sobre o mapa (ficam salvas neste computador)…`,`Notes about the map (saved on this computer)…`],"res.title":[`Recursos necessários (FastDL)`,`Required resources (FastDL)`],"res.summary":[`O jogador baixa {0} arquivo(s), {1}. Ausentes no disco: {2}.`,`Players download {0} file(s), {1}. Missing on disk: {2}.`],"res.export":[`exportar lista de FastDL (.txt)`,`export FastDL list (.txt)`],"res.state.download":[`baixar`,`download`],"res.state.shared":[`do jogo base`,`base game`],"res.state.missing":[`ausente`,`missing`],"res.kind.mapa":[`mapa`,`map`],"res.kind.res":[`.res`,`.res`],"res.kind.txt":[`descrição`,`description`],"res.kind.overview":[`overview`,`overview`],"res.kind.wad":[`WAD`,`WAD`],"res.kind.sky":[`céu`,`sky`],"res.kind.model":[`modelo`,`model`],"res.kind.sprite":[`sprite`,`sprite`],"res.kind.sound":[`som`,`sound`],"res.kind.extra":[`extra`,`extra`],"ent.title":[`Entidades`,`Entities`],"ent.open":[`Ver as {0} entidades (clique para localizar no 3D)`,`Browse the {0} entities (click to locate in 3D)`],"ent.search":[`buscar por classe, nome ou valor…`,`search by class, name or value…`],"ent.count":[`{0} de {1}`,`{0} of {1}`],"ent.go":[`ver no 3D`,`show in 3D`],"ent.keys":[`{0} chaves`,`{0} keys`],"ent.more":[`… e mais {0}. Refine a busca.`,`… and {0} more. Narrow the search.`],"radar.title":[`Radar (overview)`,`Radar (overview)`],"radar.desc":[`Vista de cima em tons de verde, no estilo do radar do CS. Exporta overviews/<mapa>.bmp, .png e .txt.`,`Top-down view in shades of green, CS radar style. Exports overviews/<map>.bmp, .png and .txt.`],"radar.preview":[`gerar prévia`,`generate preview`],"radar.export":[`exportar para overviews/…`,`export to overviews/…`],"radar.alt":[`radar de {0}`,`radar of {0}`],"radar.pickDir":[`pasta do mod (onde fica overviews/)`,`mod folder (where overviews/ lives)`],"radar.done":[`{0} arquivo(s) gravado(s) em {1}/overviews`,`{0} file(s) written to {1}/overviews`],"cmp.title":[`Comparar {0} × {1}`,`Compare {0} × {1}`],"cmp.mode":[`modo`,`mode`],"cmp.version":[`versão do BSP`,`BSP version`],"cmp.spawns":[`spawns`,`spawns`],"cmp.entities":[`entidades`,`entities`],"cmp.fixed":[`Problemas que sumiram (em B)`,`Issues gone (in B)`],"cmp.added":[`Problemas novos (em B)`,`New issues (in B)`],"cmp.lumps":[`Lumps que mudaram de tamanho`,`Lumps that changed size`],"cmp.ents":[`Entidades que mudaram de quantidade`,`Entities whose count changed`],"cmp.noDiff":[`Sem diferenças.`,`No differences.`],"cmp.texOnly":[`Texturas só em {0}`,`Textures only in {0}`],"cmp.wadOnly":[`WADs só em {0}`,`WADs only in {0}`],"audit.title2":[`Auditoria da pasta`,`Folder audit`],"audit.running":[`Rodando o diagnóstico completo em todos os mapas…`,`Running the full diagnosis on every map…`],"audit.needFolder":[`Escolha uma pasta de mapas antes de auditar.`,`Choose a maps folder before auditing.`],"audit.maps":[`mapas`,`maps`],"audit.critical":[`críticos`,`critical`],"audit.warn":[`com aviso`,`with warnings`],"audit.clean":[`limpos`,`clean`],"audit.errors":[`ilegíveis`,`unreadable`],"audit.dups":[`grupos duplicados`,`duplicate groups`],"audit.exportMd":[`exportar Markdown`,`export Markdown`],"audit.exportCsv":[`exportar CSV`,`export CSV`],"audit.exportHtml":[`exportar HTML`,`export HTML`],"audit.exportAgent":[`exportar contexto p/ agentes`,`export agent context`],"audit.agentHint":[`gera index.json, REPORT.md, fastdl.txt e AGENTS.md para agentes de IA (veja docs/MCP.md)`,`writes index.json, REPORT.md, fastdl.txt and AGENTS.md for AI agents (see docs/MCP.md)`],"audit.agentPick":[`pasta de saída do contexto`,`context output folder`],"audit.agentDone":[`contexto de {0} mapas exportado para {1}`,`context for {0} maps exported to {1}`],"report.title":[`Auditoria do acervo de mapas`,`Map collection audit`],"report.folder":[`Pasta`,`Folder`],"report.slots":[`Slots`,`Slots`],"report.summary":[`{0} mapa(s): {1} crítico(s), {2} com aviso, {3} limpo(s), {4} ilegível(is)`,`{0} map(s): {1} critical, {2} with warnings, {3} clean, {4} unreadable`],"report.duplicates":[`Arquivos duplicados`,`Duplicate files`],"report.col.map":[`Mapa`,`Map`],"report.col.mode":[`Modo`,`Mode`],"report.col.size":[`Tamanho`,`Size`],"report.col.spawns":[`Spawns CT/T`,`Spawns CT/T`],"report.col.severity":[`Gravidade`,`Severity`],"report.col.rule":[`Regra`,`Rule`],"report.col.finding":[`Achado`,`Finding`],"report.col.findings":[`Achados`,`Findings`],...s,...c,...m,...h,...g,...l,...u,...d,...f,...p},v={"de-sem-bomb-target":{title:`de_ prefix without func_bomb_target`,detail:`CS enters bomb mode from the file prefix, but there is nothing to plant on.`,hint:`The round never ends by objective — only by time or elimination. Add func_bomb_target (or info_bomb_target), and an info_map_parameters if you want to tune the timing.`},"cs-sem-refem":{title:`cs_ prefix without hostage_entity`,detail:`Hostage-rescue map with no hostage at all.`,hint:`Without hostage_entity there is no objective. Add the hostages and the matching func_hostage_rescue.`},"cs-sem-resgate:warn":{title:`Hostages with no rescue zone and no CT spawn`,detail:`{0} hostage(s), no rescue zone and no CT spawn.`,hint:`GoldSrc rescues a hostage near any info_player_start — with no CT spawn the rescue has nowhere to converge.`},"cs-sem-resgate:info":{title:`Hostages without an explicit rescue zone`,detail:`{0} hostage(s), no func_/info_hostage_rescue.`,hint:`Not an error: with no zone, the engine rescues a hostage within 256u of any CT spawn (official GoldSrc fallback).`},"as-incompleto":{title:`as_ prefix is incomplete`,detail:`info_vip_start={0}, func_vip_safetyzone={1}`,hint:`VIP mode needs both: a VIP spawn and at least one safe zone.`},"prefixo-divergente":{title:`{0} entities in a {1} file`,detail:`CS picks the mode from the file prefix, not from the content.`,hint:`Rename the BSP to the right prefix, or the objective built into the map will never be used.`},"sem-spawn":{title:`No spawn points`,detail:`Neither info_player_start nor info_player_deathmatch.`,hint:`Nobody can join. This BSP does not run on a server.`},"spawn-de-um-time-so":{title:`Spawns for one team only`,detail:`CT={0} · T={1}`,hint:`The team without spawns cannot enter the game. In Zombie Plague maps this is sometimes intentional, but double-check.`},"poucos-spawns":{title:`{0} spawns for {1} slots`,detail:`CT={2} · T={3}`,hint:`With more players than spawns the server stacks people on the same point (telefrags and an FPS drop at round start).`},fullbright:{title:`Map has no lightmap (fullbright)`,detail:`The lighting lump is empty.`,hint:`Either RAD was not run at compile time, or the map leaked. Visually it is that flat, shadowless look.`},"sem-buyzone":{title:`Competitive map without func_buyzone`,detail:`No buy zone found.`,hint:`Without a buyzone players only get the starting pistol. In zombie maps this is usually intentional.`},"mapa-pesado":{title:`{0} MB`,detail:`Large map for players downloading from a public server.`,hint:`Above ~8 MB many people give up mid-download. Check what dominates the lumps.`},"wad-nao-declarado":{title:`{0} WAD texture(s), but the worldspawn lists none`,detail:`The worldspawn "wad" key is empty.`,hint:`Players without the right WAD see everything pink and black. Either embed the textures or declare the WAD.`},"spawn-em-solido":{title:`{0} spawn(s) inside a wall or outside the map`,detail:`First one at ({1}) — {2}.`,hint:`The player spawns stuck. Move the info_player_* into playable space (and check that the map has not leaked).`},"sem-vis":{title:`No visibility (VIS) data`,detail:`The visibility lump is empty in a map that has leaves.`,hint:`Either the map leaked and VIS did not run, or it was compiled without VIS. Without it the engine draws everything all the time: FPS drops and the map gets heavier.`},"limite-motor":{title:`Engine limits ({0} over)`,detail:`{1}`,hint:`Going over the cap makes the map fail to load or the server crash; near the cap, any edit can break it. Simplify brushes, merge entities or split the map.`},"wad-nao-encontrado":{title:`No WAD found next to the map`,detail:`Declared: {0}`,hint:`WADs are looked up in the mod folder (the one containing maps/). Outside it the textures cannot be checked.`},"textura-ausente":{title:`{0} texture(s) that no WAD found has`,detail:`{1}`,hint:`Players see pink and black on those faces. Ship the WAD that contains them, or embed the textures in the BSP.`},"recurso-ausente":{title:`{0} referenced model(s)/sound(s)/sprite(s) missing`,detail:`{1}`,hint:`The map asks for these files and they are not in the mod folder. If they are base-game assets ignore this; if custom, they are missing from the server pack.`}},y=`pt`;function b(e){y=e,typeof document<`u`&&(document.documentElement.lang=e===`pt`?`pt-BR`:`en`)}function x(){return y}function S(e,t){return e.replace(/\{(\d+)\}/g,(e,n)=>String(t[Number(n)]??``))}function C(e,...t){let n=_[e];return n?S(n[y===`pt`?0:1],t):e}var w={bomb:`mode.bomb`,hostage:`mode.hostage`,assassination:`mode.assassination`,escape:`mode.escape`,zombie:`mode.zombie`,deathmatch:`mode.deathmatch`,unknown:`mode.unknown`};function T(e){return C(w[e]??`mode.unknown`)}function E(e){if(y===`pt`)return{title:e.title,detail:e.detail,hint:e.hint};let t=v[e.id===`cs-sem-resgate`?`${e.id}:${e.args[1]??`info`}`:e.id];if(!t)return{title:e.title,detail:e.detail,hint:e.hint};let n=[...e.args];return e.id===`prefixo-divergente`&&(n[0]=T(n[0]??`unknown`),n[1]=T(n[1]??`unknown`)),{title:S(t.title,n),detail:S(t.detail,n),hint:S(t.hint,n)}}function D(e){return C(`rule.${e}`)}function O(e=document){for(let t of e.querySelectorAll(`[data-i18n]`))t.textContent=C(t.dataset.i18n);for(let t of e.querySelectorAll(`[data-i18n-ph]`))t.setAttribute(`placeholder`,C(t.dataset.i18nPh));for(let t of e.querySelectorAll(`[data-i18n-title]`))t.setAttribute(`title`,C(t.dataset.i18nTitle));for(let t of e.querySelectorAll(`[data-i18n-aria]`))t.setAttribute(`aria-label`,C(t.dataset.i18nAria))}var k={query:``,mode:``,sort:`name`,severity:``,rule:``,tag:``,favoritesOnly:!1},A={critical:0,warn:1,info:2};function j(e){return e.path.split(/[\\/]/).pop()??e.path}function M(e){return e.ct_spawns+e.t_spawns}function N(e){return e.bounds?e.bounds.size[0]*e.bounds.size[1]:0}function P(e,t){let n=[...e.problems],r=M(e);return r>0&&r<t&&n.push({id:`poucos-spawns`,severity:`warn`}),e.error&&n.push({id:`erro-leitura`,severity:`critical`}),n.sort((e,t)=>A[e.severity]-A[t.severity])}function F(e,t){return P(e,t).filter(e=>e.severity!==`info`)}function I(e,t){let n=new Set;for(let r of e)for(let e of P(r,t))n.add(e.id);return[...n].sort()}function L(e){let t=new Set;for(let n of Object.values(e))for(let e of n.tags)t.add(e);return[...t].sort((e,t)=>e.localeCompare(t))}function R(e,t,n,r,i=e=>e.mode_label){let a=t.query.trim().toLowerCase(),o=e.filter(e=>{if(t.mode&&e.mode!==t.mode)return!1;let o=n[j(e)];if(t.favoritesOnly&&!o?.favorite||t.tag&&!o?.tags.includes(t.tag))return!1;if(t.severity||t.rule){let n=P(e,r);if(t.severity===`critical`&&!n.some(e=>e.severity===`critical`)||t.severity===`warn`&&!n.some(e=>e.severity===`warn`)||t.severity===`clean`&&n.some(e=>e.severity!==`info`)||t.rule&&!n.some(e=>e.id===t.rule))return!1}return!a||e.name.toLowerCase().includes(a)||(e.title??``).toLowerCase().includes(a)||i(e).toLowerCase().includes(a)||(o?.tags??[]).some(e=>e.toLowerCase().includes(a))||(o?.note??``).toLowerCase().includes(a)}),s=t.sort===`problems`?new Map(o.map(e=>[e,P(e,r).reduce((e,t)=>e+(t.severity===`critical`?100:t.severity===`warn`?10:0),0)])):null,c=e=>s?.get(e)??0;return[...o].sort((e,n)=>{switch(t.sort){case`size`:return n.file_size-e.file_size;case`spawns`:return M(n)-M(e);case`area`:return N(n)-N(e);case`problems`:return c(n)-c(e)||e.name.localeCompare(n.name);default:return e.name.localeCompare(n.name)}})}function z(e){return e>=1048576?`${(e/1024/1024).toFixed(1)} MB`:e>=1024?`${Math.round(e/1024)} KB`:`${e} B`}var B={critical:0,warn:1,info:2};function V(e){let t={maps:e.rows.length,critical:0,warn:0,info:0,clean:0,errors:0,duplicates:e.duplicates.length};for(let n of e.rows){if(n.error){t.errors++;continue}let e=H(n);e===`critical`?t.critical++:e===`warn`?t.warn++:e===`info`?t.info++:t.clean++}return t}function H(e){let t=null;for(let n of e.findings)(t===null||B[n.severity]<B[t])&&(t=n.severity);return t}function ee(e){let t=e=>e.error?-1:H(e)?B[H(e)]:9;return[...e.rows].sort((e,n)=>t(e)-t(n)||e.name.localeCompare(n.name))}function te(e){let t=String(e);return/^[=+\-@\t\r]/.test(t)&&(t=`'${t}`),/[",\n;]/.test(t)?`"${t.replace(/"/g,`""`)}"`:t}var ne={critical:`✖`,warn:`▲`,info:`•`},U=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]??e),re;{let e=re||={};e.WINDOW_RESIZED=`tauri://resize`,e.WINDOW_MOVED=`tauri://move`,e.WINDOW_CLOSE_REQUESTED=`tauri://close-requested`,e.WINDOW_DESTROYED=`tauri://destroyed`,e.WINDOW_FOCUS=`tauri://focus`,e.WINDOW_BLUR=`tauri://blur`,e.WINDOW_SCALE_FACTOR_CHANGED=`tauri://scale-change`,e.WINDOW_THEME_CHANGED=`tauri://theme-changed`,e.WINDOW_CREATED=`tauri://window-created`,e.WINDOW_SUSPENDED=`tauri://suspended`,e.WINDOW_RESUMED=`tauri://resumed`,e.WEBVIEW_CREATED=`tauri://webview-created`,e.DRAG_ENTER=`tauri://drag-enter`,e.DRAG_OVER=`tauri://drag-over`,e.DRAG_DROP=`tauri://drag-drop`,e.DRAG_LEAVE=`tauri://drag-leave`}async function ie(e,n){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(e,n),await t(`plugin:event|unlisten`,{event:e,eventId:n})}async function ae(n,r,i){return t(`plugin:event|listen`,{event:n,target:typeof i?.target==`string`?{kind:`AnyLabel`,label:i.target}:i?.target??{kind:`Any`},handler:e(r)}).then(e=>async()=>ie(n,e))}var oe;{let e=oe||={};e.Nsis=`nsis`,e.Msi=`msi`,e.Deb=`deb`,e.Rpm=`rpm`,e.AppImage=`appimage`,e.Pacman=`pacman`,e.App=`app`}async function se(){return t(`plugin:app|version`)}var ce=()=>t(`update_check`),le=()=>t(`update_install`);async function ue(){try{return await se()}catch{return`dev`}}var de=e=>ae(`update-progress`,t=>e(t.payload));function fe(e){return e.total?Math.min(100,Math.round(e.downloaded/e.total*100)):null}function W(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]??e)}function G(e,t){let n=e.querySelector(t);if(!n)throw Error(`elemento ausente: ${t}`);return n}function K(e,t){if(t.key!==`Tab`)return;let n=Array.from(e.querySelectorAll(`button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])`)).filter(e=>e.offsetParent!==null&&!e.disabled);if(!n.length)return;let r=n[0],i=n[n.length-1];t.shiftKey&&document.activeElement===r?(t.preventDefault(),i.focus()):!t.shiftKey&&document.activeElement===i&&(t.preventDefault(),r.focus())}var pe=()=>document.querySelector(`#modal`),me=()=>document.querySelector(`#modal-scrim`),he=()=>document.querySelector(`#modal-title`),q=()=>document.querySelector(`#modal-body`),ge=null,J=0,_e=null;function ve(e){e.key===`Escape`?(e.stopPropagation(),be()):K(pe(),e)}function ye(e,t){let n=++J;return pe().hidden&&(ge=document.activeElement),_e=t??null,he().textContent=e,q().replaceChildren(),pe().hidden=!1,me().hidden=!1,document.addEventListener(`keydown`,ve,!0),document.querySelector(`#modal-close`).focus(),{body:q(),alive:()=>n===J&&!pe().hidden}}function be(){pe().hidden||(J++,pe().hidden=!0,me().hidden=!0,document.removeEventListener(`keydown`,ve,!0),_e?.(),_e=null,ge?.focus(),ge=null)}function xe(){return!pe().hidden}async function Se(e){let{body:t}=ye(C(`settings.title`)),n=await ue();t.innerHTML=`
    <section class="settings">
      <h3>${W(C(`settings.general`))}</h3>
      <div class="set-row"><span>${W(C(`settings.version`))}</span><strong id="set-version">v${W(n)}</strong></div>
      <div class="set-row"><span>${W(C(`settings.language`))}</span><button id="set-lang" class="ghost">${W(e.langLabel())}</button></div>
      <div class="set-row"><span>${W(C(`settings.theme`))}</span><button id="set-theme" class="ghost">${W(e.isDark()?C(`settings.theme.dark`):C(`settings.theme.light`))}</button></div>
      <h3>${W(C(`settings.updates`))}</h3>
      <label class="set-row"><span>${W(C(`settings.auto`))}</span><input id="set-auto" type="checkbox" ${e.autoUpdate()?`checked`:``}></label>
      <div class="set-row"><button id="set-check" class="ghost">${W(C(`settings.check`))}</button><span id="set-msg" class="dim" role="status" aria-live="polite"></span></div>
      <div id="set-notes" class="dim small" hidden></div>
      <progress id="set-bar" max="100" hidden></progress>
      <button id="set-install" hidden></button>
    </section>`;let r=e=>t.querySelector(`#${e}`),i=r(`set-msg`),a=r(`set-bar`),o=r(`set-install`),s=r(`set-check`),c=t=>{t.available?(i.textContent=C(`update.newBadge`,t.latest),r(`set-notes`).textContent=t.notes,r(`set-notes`).hidden=!t.notes,o.textContent=C(`settings.install`,t.latest),o.hidden=!1,o.onclick=async()=>{o.disabled=s.disabled=!0,a.hidden=!1,a.removeAttribute(`value`);let n=await de(n=>{let r=fe(n);if(n.done){i.textContent=C(`update.verifying`);return}r!==null&&(a.value=r);let o=C(`update.downloading`,t.latest,r===null?``:`${r}%`);i.textContent=o,e.setStatus(o)});try{await le()}catch(t){i.textContent=C(`update.failed`,String(t)),e.setStatus(C(`update.failed`,String(t)),`error`),a.hidden=!0,o.disabled=s.disabled=!1}finally{n()}}):i.textContent=C(`update.upToDate`,t.current)},l=e.known();l&&c(l),s.onclick=async()=>{i.textContent=C(`update.checking`);try{c(await ce())}catch(e){i.textContent=C(`update.failed`,String(e))}},r(`set-lang`).onclick=async()=>{await e.toggleLang(),Se(e)},r(`set-theme`).onclick=async()=>{await e.toggleTheme(),r(`set-theme`).textContent=e.isDark()?C(`settings.theme.dark`):C(`settings.theme.light`)},r(`set-auto`).onchange=t=>void e.setAutoUpdate(t.target.checked)}var Ce={last_dir:null,slots:32,lang:null,theme:null,auto_update:!0,annotations:{}},we=[];function Te(e){we=e}function Ee(e){Object.assign(Ce,e),Ce.annotations??={}}async function et(){try{await t(`save_settings`,{settings:Ce})}catch{}}function tt(e){return Ce.annotations[j(e)]??{favorite:!1,tags:[],note:``}}async function nt(e,t){let n={...tt(e),...t},r=j(e);return!n.favorite&&n.tags.length===0&&n.note.trim()===``?delete Ce.annotations[r]:Ce.annotations[r]=n,await et(),n}var rt={critical:`✖`,warn:`▲`,info:`•`};function it(e){let t=V(e),n=ee(e).map(e=>{let t=e.error?`critical`:H(e)??`ok`,n=e.error?`<li class="critical">${rt.critical} ${W(e.error)}</li>`:e.findings.length===0?`<li class="ok">✔</li>`:e.findings.map(e=>`<li class="${e.severity}">${rt[e.severity]} ${W(E(e).title)}</li>`).join(``);return`<tr class="audit-${t}" data-path="${W(e.path)}">
        <td><button class="link audit-open" data-path="${W(e.path)}"><code>${W(e.name)}</code></button></td>
        <td>${W(T(e.mode))}</td><td>${z(e.file_size)}</td>
        <td>${e.ct_spawns}/${e.t_spawns}</td><td><ul class="audit-findings">${n}</ul></td></tr>`}).join(``),r=e.duplicates.length?`<section><h3>${W(C(`report.duplicates`))}</h3><ul>${e.duplicates.map(e=>`<li>${e.map(e=>`<code>${W(e.split(/[\\/]/).pop()??e)}</code>`).join(` = `)}</li>`).join(``)}</ul></section>`:``;return`
    <div class="audit-totals">
      <span class="stat"><strong>${t.maps}</strong> ${W(C(`audit.maps`))}</span>
      <span class="stat crit"><strong>${t.critical}</strong> ${W(C(`audit.critical`))}</span>
      <span class="stat warn"><strong>${t.warn}</strong> ${W(C(`audit.warn`))}</span>
      <span class="stat ok"><strong>${t.clean}</strong> ${W(C(`audit.clean`))}</span>
      <span class="stat"><strong>${t.errors}</strong> ${W(C(`audit.errors`))}</span>
      <span class="stat"><strong>${t.duplicates}</strong> ${W(C(`audit.dups`))}</span>
    </div>
    <div class="audit-actions">
      <button class="ghost2" data-fmt="md">${W(C(`audit.exportMd`))}</button>
      <button class="ghost2" data-fmt="csv">${W(C(`audit.exportCsv`))}</button>
      <button class="ghost2" data-fmt="html">${W(C(`audit.exportHtml`))}</button>
      <button class="ghost2" id="audit-agent" title="${W(C(`audit.agentHint`))}">${W(C(`audit.exportAgent`))}</button>
    </div>
    <div class="table-wrap"><table class="table audit-table">
      <thead><tr><th>${W(C(`report.col.map`))}</th><th>${W(C(`report.col.mode`))}</th><th>${W(C(`report.col.size`))}</th><th>${W(C(`report.col.spawns`))}</th><th>${W(C(`report.col.findings`))}</th></tr></thead>
      <tbody>${n}</tbody>
    </table></div>
    ${r}`}var at={md:{ext:`md`,name:`Markdown`,make:function(e){let t=V(e),n=[];n.push(`# ${C(`report.title`)}`,``),n.push(`- ${C(`report.folder`)}: \`${e.dir}\``),n.push(`- ${C(`report.slots`)}: ${e.slots}`),n.push(`- ${C(`report.summary`,t.maps,t.critical,t.warn,t.clean,t.errors)}`,``),n.push(`| ${C(`report.col.map`)} | ${C(`report.col.mode`)} | ${C(`report.col.size`)} | ${C(`report.col.spawns`)} | ${C(`report.col.findings`)} |`),n.push(`|---|---|---|---|---|`);for(let t of ee(e)){let e=t.error?`✖ ${t.error}`:t.findings.length===0?`✔`:t.findings.map(e=>`${ne[e.severity]} ${E(e).title}`).join(`<br>`);n.push(`| \`${t.name}\` | ${T(t.mode)} | ${z(t.file_size)} | ${t.ct_spawns}/${t.t_spawns} | ${e.replace(/\|/g,`\\|`)} |`)}if(e.duplicates.length){n.push(``,`## ${C(`report.duplicates`)}`,``);for(let t of e.duplicates)n.push(`- ${t.map(e=>`\`${e}\``).join(` = `)}`)}return n.join(`
`)+`
`}},csv:{ext:`csv`,name:`CSV`,make:function(e){let t=[[C(`report.col.map`),C(`report.col.mode`),C(`report.col.size`),C(`report.col.spawns`),C(`report.col.severity`),C(`report.col.rule`),C(`report.col.finding`)].join(`,`)];for(let n of ee(e)){let e=[n.name,T(n.mode),z(n.file_size),`${n.ct_spawns} CT / ${n.t_spawns} T`];if(n.error)t.push([...e,`error`,`erro-leitura`,n.error].map(te).join(`,`));else if(n.findings.length===0)t.push([...e,`ok`,``,``].map(te).join(`,`));else for(let r of n.findings)t.push([...e,r.severity,r.id,E(r).title].map(te).join(`,`))}return`﻿`+t.join(`
`)+`
`}},html:{ext:`html`,name:`HTML`,make:function(e){let t=V(e),n=ee(e).map(e=>{let t=e.error?`critical`:H(e)??`ok`,n=e.error?`<li class="critical">✖ ${U(e.error)}</li>`:e.findings.length===0?`<li class="ok">✔</li>`:e.findings.map(e=>`<li class="${e.severity}">${ne[e.severity]} ${U(E(e).title)} <code>${U(e.id)}</code></li>`).join(``);return`<tr class="${t}"><td><code>${U(e.name)}</code></td><td>${U(T(e.mode))}</td><td>${z(e.file_size)}</td><td>${e.ct_spawns}/${e.t_spawns}</td><td><ul>${n}</ul></td></tr>`}).join(`
`),r=e.duplicates.length?`<h2>${U(C(`report.duplicates`))}</h2><ul>${e.duplicates.map(e=>`<li>${e.map(e=>`<code>${U(e)}</code>`).join(` = `)}</li>`).join(``)}</ul>`:``;return`<!doctype html>
<html lang="${x()}"><head><meta charset="utf-8"><title>${U(C(`report.title`))}</title>
<style>
body{font:14px/1.5 system-ui,sans-serif;margin:2rem;color:#1b2430}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #d0d7de;padding:.35rem .6rem;text-align:left;vertical-align:top}
th{background:#f3f5f7}ul{margin:0;padding-left:1.1rem;list-style:none}li.critical{color:#b42318}li.warn{color:#9a6700}li.ok{color:#1a7f37}
tr.critical td:first-child{border-left:4px solid #b42318}tr.warn td:first-child{border-left:4px solid #bf8700}code{font-size:.85em}
</style></head><body>
<h1>${U(C(`report.title`))}</h1>
<p>${U(C(`report.folder`))}: <code>${U(e.dir)}</code> · ${U(C(`report.slots`))}: ${e.slots}</p>
<p>${U(C(`report.summary`,t.maps,t.critical,t.warn,t.clean,t.errors))}</p>
<table><thead><tr><th>${U(C(`report.col.map`))}</th><th>${U(C(`report.col.mode`))}</th><th>${U(C(`report.col.size`))}</th><th>${U(C(`report.col.spawns`))}</th><th>${U(C(`report.col.findings`))}</th></tr></thead>
<tbody>
${n}
</tbody></table>
${r}
</body></html>
`}}};async function ot(e,n,a,o){let{body:s,alive:c}=ye(C(`audit.title2`));s.innerHTML=`<div class="loading">${W(C(`audit.running`))}</div>`;let l;try{l=await t(`audit_folder`,{dir:e,slots:n})}catch(e){c()&&(s.innerHTML=`<div class="loading error">${W(String(e))}</div>`);return}c()&&(s.innerHTML=it(l),s.querySelectorAll(`[data-fmt]`).forEach(e=>e.addEventListener(`click`,async()=>{let n=at[e.dataset.fmt],r=await i({defaultPath:`audit.${n.ext}`,filters:[{name:n.name,extensions:[n.ext]}]});r&&(await t(`export_text`,{target:r,content:n.make(l)}),o(C(`status.exported`,r)))})),s.querySelector(`#audit-agent`)?.addEventListener(`click`,async()=>{let i=await r({directory:!0,multiple:!1,title:C(`audit.agentPick`)});if(typeof i==`string`)try{let r=await t(`export_agent_context`,{dir:e,out:i,slots:n});o(C(`audit.agentDone`,r.maps,r.out_dir))}catch(e){o(String(e),`error`)}}),s.querySelectorAll(`.audit-open`).forEach(e=>e.addEventListener(`click`,()=>{be(),a(e.dataset.path)})))}function st(e){let t=e.bounds;return t?`${Math.round(t.size[0])} × ${Math.round(t.size[1])} × ${Math.round(t.size[2])}`:`—`}function ct(e,t,n=String){if(e===t)return`<span class="dim">=</span>`;let r=t-e;return`<span class="delta ${r>0?`up`:`down`}">${r>0?`+`:`−`}${W(n(Math.abs(r)))}</span>`}function lt(e,t,n,r=``){return`<tr class="${t===n?``:`diff`}"><th scope="row">${W(e)}</th><td>${W(t)}</td><td>${W(n)}</td><td>${r}</td></tr>`}function ut(e,t=String,n=14){return e.length?`<table class="table cmp-table"><tbody>${e.slice(0,n).map(e=>`<tr><td><code>${W(e.name)}</code></td><td>${W(t(e.a))}</td><td>${W(t(e.b))}</td><td>${ct(e.a,e.b,t)}</td></tr>`).join(``)}</tbody></table>${e.length>n?`<p class="dim small">${W(C(`ent.more`,e.length-n))}</p>`:``}`:`<p class="dim small">${W(C(`cmp.noDiff`))}</p>`}function dt(e){return e.length?e.slice(0,40).map(e=>`<code>${W(e)}</code>`).join(` `):`<span class="dim small">—</span>`}function ft(e){let t=new Set(e.a.findings.map(([e])=>e)),n=new Set(e.b.findings.map(([e])=>e)),r=[...t].filter(e=>!n.has(e)),i=[...n].filter(e=>!t.has(e)),a=e=>e.length?e.map(e=>`<span class="pill">${W(D(e))}</span>`).join(` `):`<span class="dim small">—</span>`;return`
    <table class="table cmp-table facts-table">
      <thead><tr><th></th><th><code>${W(e.a.name)}</code></th><th><code>${W(e.b.name)}</code></th><th>Δ</th></tr></thead>
      <tbody>
        ${lt(C(`cmp.mode`),T(e.a.mode),T(e.b.mode))}
        ${lt(C(`detail.file`),z(e.a.file_size),z(e.b.file_size),ct(e.a.file_size,e.b.file_size,z))}
        ${lt(C(`cmp.version`),`v${e.a.bsp_version}`,`v${e.b.bsp_version}`)}
        ${lt(C(`cmp.spawns`),`${e.a.ct_spawns} CT · ${e.a.t_spawns} T`,`${e.b.ct_spawns} CT · ${e.b.t_spawns} T`)}
        ${lt(C(`cmp.entities`),String(e.a.entities),String(e.b.entities),ct(e.a.entities,e.b.entities))}
        ${lt(C(`detail.faces`),String(e.a.faces),String(e.b.faces),ct(e.a.faces,e.b.faces))}
        ${lt(C(`detail.vertices`),String(e.a.vertices),String(e.b.vertices),ct(e.a.vertices,e.b.vertices))}
        ${lt(C(`detail.texTotal`),String(e.a.textures),String(e.b.textures),ct(e.a.textures,e.b.textures))}
        ${lt(C(`detail.dimensions`),st(e.a),st(e.b))}
        ${lt(`fullbright`,e.a.fullbright?C(`common.yes`):C(`common.no`),e.b.fullbright?C(`common.yes`):C(`common.no`))}
      </tbody>
    </table>

    <div class="grid-2">
      <section><h3>${W(C(`cmp.fixed`))}</h3><p>${a(r)}</p></section>
      <section><h3>${W(C(`cmp.added`))}</h3><p>${a(i)}</p></section>
    </div>

    <section><h3>${W(C(`cmp.lumps`))}</h3>${ut(e.lumps,z)}</section>
    <section><h3>${W(C(`cmp.ents`))}</h3>${ut(e.entities)}</section>

    <div class="grid-2">
      <section><h3>${W(C(`cmp.texOnly`,e.a.name))}</h3><p class="chips">${dt(e.textures_only_a)}</p></section>
      <section><h3>${W(C(`cmp.texOnly`,e.b.name))}</h3><p class="chips">${dt(e.textures_only_b)}</p></section>
    </div>
    <div class="grid-2">
      <section><h3>${W(C(`cmp.wadOnly`,e.a.name))}</h3><p class="chips">${dt(e.wads_only_a)}</p></section>
      <section><h3>${W(C(`cmp.wadOnly`,e.b.name))}</h3><p class="chips">${dt(e.wads_only_b)}</p></section>
    </div>`}async function pt(e,n,r){let{body:i,alive:a}=ye(C(`cmp.title`,e.name,n.name));i.innerHTML=`<div class="loading">${W(C(`common.loading`))}</div>`;try{let o=await t(`compare_maps`,{a:e.path,b:n.path,slots:r});if(!a())return;i.innerHTML=ft(o)}catch(e){if(!a())return;i.innerHTML=`<div class="loading error">${W(String(e))}</div>`}}function mt(e,t,n){return[e,n,-t]}var ht=e=>e<0?0:e>1?1:e;function gt(e){let t=[26,42,71],n=[31,122,140],r=[242,193,78],i=ht(e),[a,o,s]=i<.5?[t,n,i*2]:[n,r,(i-.5)*2];return[(a[0]+(o[0]-a[0])*s)/255,(a[1]+(o[1]-a[1])*s)/255,(a[2]+(o[2]-a[2])*s)/255]}function _t(e,t){let n=e.texindex.length,r=e.lmUvs.length===n*6&&n>0,i=Math.max(1,e.zMax-e.zMin),a=new Map;for(let r=0;r<n;r++){let n=r*9,i=e.triFace[r]??-1,o=i>=0?e.faceModel?.[i]??0:0,s;if(o>0)s=`${e.texindex[r]}|m${o}`;else{let i=(e.positions[n]+e.positions[n+3]+e.positions[n+6])/3,a=(e.positions[n+1]+e.positions[n+4]+e.positions[n+7])/3;s=`${e.texindex[r]}|${Math.floor(i/t)}|${Math.floor(a/t)}`}let c=a.get(s);c?c.tris.push(r):a.set(s,{tex:e.texindex[r],model:Math.max(0,o),tris:[r]})}let o=!!e.faceStyles&&e.faceStyles.length>=4,s=[];for(let{tex:t,model:n,tris:c}of a.values()){let a=c.length,l=new Float32Array(a*9),u=new Float32Array(a*6),d=r?new Float32Array(a*6):new Float32Array,f=new Float32Array(a*9),p=new Int32Array(a),m=o&&c.some(t=>vt(e.faceStyles,e.triFace[t]??-1))?new Uint8Array(a*12):null,h=1/0,g=1/0,_=1/0,v=-1/0,y=-1/0,b=-1/0;c.forEach((t,n)=>{let a=e.triFace[t]??-1;if(p[n]=a,m){let t=a>=0;for(let r=0;r<3;r++){m[n*12+r*4]=t?e.faceStyles[a*4]:0;for(let i=1;i<4;i++)m[n*12+r*4+i]=t?e.faceStyles[a*4+i]:255}}for(let a=0;a<3;a++){let o=t*9+a*3,s=e.positions[o],c=e.positions[o+1],p=e.positions[o+2],[m,x,S]=mt(s,c,p),C=n*9+a*3;l[C]=m,l[C+1]=x,l[C+2]=S;let w=gt((p-e.zMin)/i);f[C]=w[0],f[C+1]=w[1],f[C+2]=w[2],u[n*6+a*2]=e.uvs[t*6+a*2],u[n*6+a*2+1]=e.uvs[t*6+a*2+1],r&&(d[n*6+a*2]=e.lmUvs[t*6+a*2],d[n*6+a*2+1]=e.lmUvs[t*6+a*2+1]),h=Math.min(h,m),v=Math.max(v,m),g=Math.min(g,x),y=Math.max(y,x),_=Math.min(_,S),b=Math.max(b,S)}});let x=[(h+v)/2,(g+y)/2,(_+b)/2],S=Math.hypot(v-h,y-g,b-_)/2;s.push({textureIndex:t,positions:l,uvs:u,lmUvs:d,colors:f,triFace:p,center:x,radius:S,model:n,styles:m??new Uint8Array})}return s}function vt(e,t){if(t<0||t*4+3>=e.length)return!1;let n=t*4,r=e[n];return r===255?!1:r!==0||e[n+1]!==255||e[n+2]!==255||e[n+3]!==255}function yt(e,t,n){let r=0;for(let i=0;i<e.length;i++){let a=e[i];if(t&&a>=0&&!t(a))continue;let o=i*3;n[r++]=o,n[r++]=o+1,n[r++]=o+2}return r}function bt(e){let t=e.bounds,n=t?t.mins[2]:0,r=t?t.maxs[2]:1,i=t?Math.max(t.size[0],t.size[1]):4096;return{input:{positions:e.positions,uvs:e.uvs,lmUvs:e.lm_uvs,texindex:e.texindex,triFace:e.tri_face,zMin:n,zMax:r,faceModel:xt(e),faceStyles:e.face_styles?.length?Uint8Array.from(e.face_styles):void 0},cellSize:function(e){return Math.max(1024,Math.ceil(e/6))}(i)}}function xt(e){let t=e.brush_models;if(!t?.length)return;let n=-1;for(let t of e.tri_face)t>n&&(n=t);for(let e of t)n=Math.max(n,e.first_face+e.num_faces-1);let r=new Int32Array(n+1);for(let e of t){let t=Math.min(e.first_face+e.num_faces,r.length);for(let n=Math.max(0,e.first_face);n<t;n++)r[n]=e.model}return r}var St=null,Ct=1;function wt(){if(typeof Worker>`u`)return null;if(St)return St;try{St=new Worker(new URL(new URL(`geometry.worker-BdVyWD3d.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{St=null}return St}function Tt(e){let{input:t,cellSize:n}=bt(e),r=wt();return r?new Promise(e=>{let i=Ct++,a=()=>e(_t(t,n)),o=t=>{t.data.id===i&&(r.removeEventListener(`message`,o),r.removeEventListener(`error`,s),t.data.chunks?e(t.data.chunks):a())},s=()=>{r.removeEventListener(`message`,o),r.removeEventListener(`error`,s),St=null,a()};r.addEventListener(`message`,o),r.addEventListener(`error`,s),r.postMessage({id:i,input:t,cellSize:n})}):Promise.resolve(_t(t,n))}var Et={entities:[],routes:[],counts:{},truncated:!1};function en(e){return e.face_styles??=[],e.lightmap_layers??=[],e.lightstyles??=[],e.texture_anims??=[],e.brush_models??=[],e.scene??=Et,e.scene.entities??=[],e.scene.routes??=[],e}var tn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},nn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rn=1e3,an=1001,on=1002,sn=1003,cn=1004,ln=1005,un=1006,dn=1007,fn=1008,pn=1009,mn=1010,hn=1011,gn=1012,_n=1013,vn=1014,yn=1015,bn=1016,xn=1017,Sn=1018,Cn=1020,wn=35902,Tn=35899,En=1021,er=1022,tr=1023,nr=1026,rr=1027,ir=1028,ar=1029,or=1030,sr=1031,cr=1033,lr=33776,ur=33777,dr=33778,fr=33779,pr=35840,mr=35841,hr=35842,gr=35843,_r=36196,vr=37492,yr=37496,br=37488,xr=37489,Sr=37490,Cr=37491,wr=37808,Tr=37809,Er=37810,ei=37811,ti=37812,ni=37813,ri=37814,ii=37815,ai=37816,oi=37817,si=37818,ci=37819,li=37820,ui=37821,di=36492,fi=36494,pi=36495,mi=36283,hi=36284,gi=36285,_i=36286,vi=2300,yi=2301,bi=2302,xi=2303,Si=2400,Ci=2401,wi=2402,Ti=3200,Ei=`srgb`,ea=`srgb-linear`,ta=`linear`,na=`srgb`,ra=7680,ia=35044,aa=35048,oa=2e3;function sa(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function ca(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function la(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ua(){let e=la(`canvas`);return e.style.display=`block`,e}var da={};function fa(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function pa(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function Y(...e){e=pa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ma(...e){e=pa(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ha(...e){let t=e.join(` `);t in da||(da[t]=!0,Y(...e))}function ga(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var _a={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},va=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ya=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ba=1234567,xa=Math.PI/180,Sa=180/Math.PI;function Ca(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ya[e&255]+ya[e>>8&255]+ya[e>>16&255]+ya[e>>24&255]+`-`+ya[t&255]+ya[t>>8&255]+`-`+ya[t>>16&15|64]+ya[t>>24&255]+`-`+ya[n&63|128]+ya[n>>8&255]+`-`+ya[n>>16&255]+ya[n>>24&255]+ya[r&255]+ya[r>>8&255]+ya[r>>16&255]+ya[r>>24&255]).toLowerCase()}function wa(e,t,n){return Math.max(t,Math.min(n,e))}function Ta(e,t){return(e%t+t)%t}function Ea(e,t,n){return(1-n)*e+n*t}function eo(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function to(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function no(e,t){if(t.constructor===Float32Array)return e;let n=to(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ro(e,t){if(t.constructor===Float32Array)return e;let n=to(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var io={DEG2RAD:xa,RAD2DEG:Sa,generateUUID:Ca,clamp:wa,euclideanModulo:Ta,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Ea,damp:function(e,t,n,r){return Ea(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Ta(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ba=e);let t=ba+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*xa},radToDeg:function(e){return e*Sa},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:eo,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:Y(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ro,denormalize:no},X=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wa(this.x,e.x,t.x),this.y=wa(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wa(this.x,e,t),this.y=wa(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ao=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Y(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wa(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(so.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(so.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wa(this.x,e.x,t.x),this.y=wa(this.y,e.y,t.y),this.z=wa(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wa(this.x,e,t),this.y=wa(this.y,e,t),this.z=wa(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return oo.copy(this).projectOnVector(e),this.sub(oo)}reflect(e){return this.sub(oo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oo=new Z,so=new ao,co=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ha(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(lo.makeScale(e,t)),this}rotate(e){return ha(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(lo.makeRotation(-e)),this}translate(e,t){return ha(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lo=new co,uo=new co().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fo=new co().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),po=function(){let e={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=mo(e.r),e.g=mo(e.g),e.b=mo(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ho(e.r),e.g=ho(e.g),e.b=ho(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ta:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ea]:{primaries:t,whitePoint:r,transfer:ta,toXYZ:uo,fromXYZ:fo,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:t,whitePoint:r,transfer:na,toXYZ:uo,fromXYZ:fo,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),e}();function mo(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ho(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var go,_o=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{go===void 0&&(go=la(`canvas`)),go.width=e.width,go.height=e.height;let t=go.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=go}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=la(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=mo(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(mo(t[e]/255)*255):t[e]=mo(t[e]);return{data:t,width:e.width,height:e.height}}return Y(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},vo=0,yo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(bo(r[t].image)):e.push(bo(r[t]))}else e=bo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function bo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_o.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Y(`Texture: Unable to serialize Texture.`),{})}var xo=0,So=new Z,Co=class e extends va{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=an,i=an,a=un,o=fn,s=tr,c=pn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=Ca(),this.name=``,this.source=new yo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new co,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(So).x}get height(){return this.source.getSize(So).y}get depth(){return this.source.getSize(So).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Y(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Y(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x-=Math.floor(e.x);break;case an:e.x=e.x<0?0:1;break;case on:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y-=Math.floor(e.y);break;case an:e.y=e.y<0?0:1;break;case on:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Co.DEFAULT_IMAGE=null,Co.DEFAULT_MAPPING=300,Co.DEFAULT_ANISOTROPY=1;var wo=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wa(this.x,e.x,t.x),this.y=wa(this.y,e.y,t.y),this.z=wa(this.z,e.z,t.z),this.w=wa(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wa(this.x,e,t),this.y=wa(this.y,e,t),this.z=wa(this.z,e,t),this.w=wa(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends va{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wo(0,0,e,t),this.scissorTest=!1,this.viewport=new wo(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Co({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new yo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class extends To{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},es=class extends Co{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ts=class extends Co{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ns=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rs.setFromMatrixColumn(e,0).length(),i=1/rs.setFromMatrixColumn(e,1).length(),a=1/rs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(as,e,os)}lookAt(e,t,n){let r=this.elements;return ls.subVectors(e,t),ls.lengthSq()===0&&(ls.z=1),ls.normalize(),ss.crossVectors(n,ls),ss.lengthSq()===0&&(Math.abs(n.z)===1?ls.x+=1e-4:ls.z+=1e-4,ls.normalize(),ss.crossVectors(n,ls)),ss.normalize(),cs.crossVectors(ls,ss),r[0]=ss.x,r[4]=cs.x,r[8]=ls.x,r[1]=ss.y,r[5]=cs.y,r[9]=ls.y,r[2]=ss.z,r[6]=cs.z,r[10]=ls.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rs.set(r[0],r[1],r[2]).length(),o=rs.set(r[4],r[5],r[6]).length(),s=rs.set(r[8],r[9],r[10]).length();i<0&&(a=-a),is.copy(this);let c=1/a,l=1/o,u=1/s;return is.elements[0]*=c,is.elements[1]*=c,is.elements[2]*=c,is.elements[4]*=l,is.elements[5]*=l,is.elements[6]*=l,is.elements[8]*=u,is.elements[9]*=u,is.elements[10]*=u,t.setFromRotationMatrix(is),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=oa,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=oa,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rs=new Z,is=new ns,as=new Z(0,0,0),os=new Z(1,1,1),ss=new Z,cs=new Z,ls=new Z,us=new ns,ds=new ao,fs=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wa(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wa(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wa(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wa(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wa(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wa(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Y(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return us.makeRotationFromQuaternion(e),this.setFromRotationMatrix(us,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ds.setFromEuler(this),this.setFromQuaternion(ds,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fs.DEFAULT_ORDER=`XYZ`;var ps=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ms=0,hs=new Z,gs=new ao,_s=new ns,vs=new Z,ys=new Z,bs=new Z,xs=new ao,Ss=new Z(1,0,0),Cs=new Z(0,1,0),ws=new Z(0,0,1),Ts={type:`added`},Es={type:`removed`},ec={type:`childadded`,child:null},tc={type:`childremoved`,child:null},nc=class e extends va{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=Ca(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new fs,r=new ao,i=new Z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ns},normalMatrix:{value:new co}}),this.matrix=new ns,this.matrixWorld=new ns,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(Ss,e)}rotateY(e){return this.rotateOnAxis(Cs,e)}rotateZ(e){return this.rotateOnAxis(ws,e)}translateOnAxis(e,t){return hs.copy(e).applyQuaternion(this.quaternion),this.position.add(hs.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ss,e)}translateY(e){return this.translateOnAxis(Cs,e)}translateZ(e){return this.translateOnAxis(ws,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_s.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vs.copy(e):vs.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_s.lookAt(ys,vs,this.up):_s.lookAt(vs,ys,this.up),this.quaternion.setFromRotationMatrix(_s),r&&(_s.extractRotation(r.matrixWorld),gs.setFromRotationMatrix(_s),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(ma(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ts),ec.child=e,this.dispatchEvent(ec),ec.child=null):ma(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Es),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_s.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_s.multiply(e.parent.matrixWorld)),e.applyMatrix4(_s),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ts),ec.child=e,this.dispatchEvent(ec),ec.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,bs),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,xs,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};nc.DEFAULT_UP=new Z(0,1,0),nc.DEFAULT_MATRIX_AUTO_UPDATE=!0,nc.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rc=class extends nc{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ic={type:`move`},ac=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ic)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new rc;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},oc={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},sc={h:0,s:0,l:0},cc={h:0,s:0,l:0};function lc(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,po.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=po.workingColorSpace){return this.r=e,this.g=t,this.b=n,po.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=po.workingColorSpace){if(e=Ta(e,1),t=wa(t,0,1),n=wa(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=lc(i,r,e+1/3),this.g=lc(i,r,e),this.b=lc(i,r,e-1/3)}return po.colorSpaceToWorking(this,r),this}setStyle(e,t=Ei){function n(t){t!==void 0&&parseFloat(t)<1&&Y(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Y(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Y(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ei){let n=oc[e.toLowerCase()];return n===void 0?Y(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ei){return po.workingToColorSpace(uc.copy(this),e),Math.round(wa(uc.r*255,0,255))*65536+Math.round(wa(uc.g*255,0,255))*256+Math.round(wa(uc.b*255,0,255))}getHexString(e=Ei){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=po.workingColorSpace){po.workingToColorSpace(uc.copy(this),t);let n=uc.r,r=uc.g,i=uc.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=po.workingColorSpace){return po.workingToColorSpace(uc.copy(this),t),e.r=uc.r,e.g=uc.g,e.b=uc.b,e}getStyle(e=Ei){po.workingToColorSpace(uc.copy(this),e);let t=uc.r,n=uc.g,r=uc.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(sc),this.setHSL(sc.h+e,sc.s+t,sc.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sc),e.getHSL(cc);let n=Ea(sc.h,cc.h,t),r=Ea(sc.s,cc.s,t),i=Ea(sc.l,cc.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},uc=new Q;Q.NAMES=oc;var dc=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fc=class extends nc{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fs,this.environmentIntensity=1,this.environmentRotation=new fs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pc=new Z,mc=new Z,hc=new Z,gc=new Z,_c=new Z,vc=new Z,yc=new Z,bc=new Z,xc=new Z,Sc=new Z,Cc=new wo,wc=new wo,Tc=new wo,Ec=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pc.subVectors(e,t),r.cross(pc);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pc.subVectors(r,t),mc.subVectors(n,t),hc.subVectors(e,t);let a=pc.dot(pc),o=pc.dot(mc),s=pc.dot(hc),c=mc.dot(mc),l=mc.dot(hc),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gc)!==null&&gc.x>=0&&gc.y>=0&&gc.x+gc.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gc)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gc.x),s.addScaledVector(a,gc.y),s.addScaledVector(o,gc.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Cc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Cc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Cc,i.x),a.addScaledVector(wc,i.y),a.addScaledVector(Tc,i.z),a}static isFrontFacing(e,t,n,r){return pc.subVectors(n,t),mc.subVectors(e,t),pc.cross(mc).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pc.subVectors(this.c,this.b),mc.subVectors(this.a,this.b),pc.cross(mc).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_c.subVectors(r,n),vc.subVectors(i,n),bc.subVectors(e,n);let s=_c.dot(bc),c=vc.dot(bc);if(s<=0&&c<=0)return t.copy(n);xc.subVectors(e,r);let l=_c.dot(xc),u=vc.dot(xc);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_c,a);Sc.subVectors(e,i);let f=_c.dot(Sc),p=vc.dot(Sc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_c,a).addScaledVector(vc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},el=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(nl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(nl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=nl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,nl):nl.fromBufferAttribute(r,t),nl.applyMatrix4(e.matrixWorld),this.expandByPoint(nl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),rl.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),rl.copy(e.boundingBox)),rl.applyMatrix4(e.matrixWorld),this.union(rl)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nl),nl.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ul),dl.subVectors(this.max,ul),il.subVectors(e.a,ul),al.subVectors(e.b,ul),ol.subVectors(e.c,ul),sl.subVectors(al,il),cl.subVectors(ol,al),ll.subVectors(il,ol);let t=[0,-sl.z,sl.y,0,-cl.z,cl.y,0,-ll.z,ll.y,sl.z,0,-sl.x,cl.z,0,-cl.x,ll.z,0,-ll.x,-sl.y,sl.x,0,-cl.y,cl.x,0,-ll.y,ll.x,0];return!ml(t,il,al,ol,dl)||(t=[1,0,0,0,1,0,0,0,1],!ml(t,il,al,ol,dl))?!1:(fl.crossVectors(sl,cl),t=[fl.x,fl.y,fl.z],ml(t,il,al,ol,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(tl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tl=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],nl=new Z,rl=new el,il=new Z,al=new Z,ol=new Z,sl=new Z,cl=new Z,ll=new Z,ul=new Z,dl=new Z,fl=new Z,pl=new Z;function ml(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pl.fromArray(e,a);let o=i.x*Math.abs(pl.x)+i.y*Math.abs(pl.y)+i.z*Math.abs(pl.z),s=t.dot(pl),c=n.dot(pl),l=r.dot(pl);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var hl=new Z,gl=new X,_l=0,vl=class extends va{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_l++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ia,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e===void 0?void 0:to(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix4(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyNormalMatrix(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.transformDirection(e),this.setXYZ(t,hl.x,hl.y,hl.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?no(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ro(e,this.array):Math.round(e*t)}},yl=class extends vl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},bl=class extends vl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},xl=class extends vl{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sl=new el,Cl=new Z,wl=new Z,Tl=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Sl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cl.subVectors(e,this.center);let t=Cl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Cl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cl.copy(e.center).add(wl)),this.expandByPoint(Cl.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},El=0,eu=new ns,tu=new nc,nu=new Z,ru=new el,iu=new el,au=new Z,ou=class e extends va{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:El++}),this.uuid=Ca(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(sa(e)?bl:yl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new co().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return eu.makeRotationFromQuaternion(e),this.applyMatrix4(eu),this}rotateX(e){return eu.makeRotationX(e),this.applyMatrix4(eu),this}rotateY(e){return eu.makeRotationY(e),this.applyMatrix4(eu),this}rotateZ(e){return eu.makeRotationZ(e),this.applyMatrix4(eu),this}translate(e,t,n){return eu.makeTranslation(e,t,n),this.applyMatrix4(eu),this}scale(e,t,n){return eu.makeScale(e,t,n),this.applyMatrix4(eu),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nu).negate(),this.translate(nu.x,nu.y,nu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new xl(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Y(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new el);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ma(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ru.setFromBufferAttribute(n),this.morphTargetsRelative?(au.addVectors(this.boundingBox.min,ru.min),this.boundingBox.expandByPoint(au),au.addVectors(this.boundingBox.max,ru.max),this.boundingBox.expandByPoint(au)):(this.boundingBox.expandByPoint(ru.min),this.boundingBox.expandByPoint(ru.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ma(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)ma(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(ru.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];iu.setFromBufferAttribute(n),this.morphTargetsRelative?(au.addVectors(ru.min,iu.min),ru.expandByPoint(au),au.addVectors(ru.max,iu.max),ru.expandByPoint(au)):(ru.expandByPoint(iu.min),ru.expandByPoint(iu.max))}ru.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)au.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(au));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)au.fromBufferAttribute(a,t),o&&(nu.fromBufferAttribute(e,t),au.add(nu)),r=Math.max(r,n.distanceToSquared(au))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ma(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ma(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new vl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Z,s[e]=new Z;let l=new Z,u=new Z,d=new Z,f=new X,p=new X,m=new X,h=new Z,g=new Z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Z,b=new Z,x=new Z,S=new Z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new vl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)au.fromBufferAttribute(e,t),au.normalize(),e.setXYZ(t,au.x,au.y,au.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vl(a,r,i)}if(this.index===null)return Y(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},su=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ia,this.updateRanges=[],this.version=0,this.uuid=Ca()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cu(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ca()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var lu=new Z,uu=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:to(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)lu.fromBufferAttribute(this,t),lu.applyMatrix4(e),this.setXYZ(t,lu.x,lu.y,lu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lu.fromBufferAttribute(this,t),lu.applyNormalMatrix(e),this.setXYZ(t,lu.x,lu.y,lu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lu.fromBufferAttribute(this,t),lu.transformDirection(e),this.setXYZ(t,lu.x,lu.y,lu.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){fa(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new vl(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){fa(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?no(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ro(e,this.data.array):Math.round(e*t)}},du=new Z,fu=new Z,pu=new co,mu=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=du.subVectors(n,t).cross(fu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(du),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pu.getNormalMatrix(e),r=this.coplanarPoint(du).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hu=0,gu=class extends va{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Ca(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Y(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Y(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new mu().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new X().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new X().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_u=class extends gu{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vu,yu=new Z,bu=new Z,xu=new Z,Su=new X,Cu=new X,wu=new ns,Tu=new Z,Eu=new Z,ed=new Z,td=new X,nd=new X,rd=new X,id=class extends nc{constructor(e=new _u){if(super(),this.isSprite=!0,this.type=`Sprite`,vu===void 0){vu=new ou;let e=new su(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);vu.setIndex([0,1,2,0,2,3]),vu.setAttribute(`position`,new uu(e,3,0,!1)),vu.setAttribute(`uv`,new uu(e,2,3,!1))}this.geometry=vu,this.material=e,this.center=new X(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ma(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),bu.setFromMatrixScale(this.matrixWorld),wu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xu.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bu.multiplyScalar(-xu.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ad(Tu.set(-.5,-.5,0),xu,a,bu,r,i),ad(Eu.set(.5,-.5,0),xu,a,bu,r,i),ad(ed.set(.5,.5,0),xu,a,bu,r,i),td.set(0,0),nd.set(1,0),rd.set(1,1);let o=e.ray.intersectTriangle(Tu,Eu,ed,!1,yu);if(o===null&&(ad(Eu.set(-.5,.5,0),xu,a,bu,r,i),nd.set(0,1),(o=e.ray.intersectTriangle(Tu,ed,Eu,!1,yu))===null))return;let s=e.ray.origin.distanceTo(yu);s<e.near||s>e.far||t.push({distance:s,point:yu.clone(),uv:Ec.getInterpolation(yu,Tu,Eu,ed,td,nd,rd,new X),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ad(e,t,n,r,i,a){Su.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Cu.copy(Su):(Cu.x=a*Su.x-i*Su.y,Cu.y=i*Su.x+a*Su.y),e.copy(t),e.x+=Cu.x,e.y+=Cu.y,e.applyMatrix4(wu)}var od=new Z,sd=new Z,cd=new Z,ld=new Z,ud=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,od)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=od.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(od.copy(this.origin).addScaledVector(this.direction,t),od.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){sd.copy(e).add(t).multiplyScalar(.5),cd.copy(t).sub(e).normalize(),ld.copy(this.origin).sub(sd);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cd),o=ld.dot(this.direction),s=-ld.dot(cd),c=ld.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sd).addScaledVector(cd,d),f}intersectSphere(e,t){if(e.radius<0)return null;od.subVectors(e.center,this.origin);let n=od.dot(this.direction),r=od.dot(od)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,od)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,z=O-P*A,B=k-F*A,V=j-P*N,H=M-F*N,ee=V*B-H*z,te=L*H-R*V,ne=z*R-B*L;if(r){if(ee<0||te<0||ne<0)return null}else if((ee<0||te<0||ne<0)&&(ee>0||te>0||ne>0))return null;let U=ee+te+ne;if(U===0)return null;let re=I*(ee*D+te*A+ne*N);return(U>0?re<0:re>0)?null:this.at(re/U,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dd=class extends gu{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=new ns,pd=new ud,md=new Tl,hd=new Z,gd=new Z,_d=new Z,vd=new Z,yd=new Z,bd=new Z,xd=new Z,Sd=new Z,Cd=class extends nc{constructor(e=new ou,t=new dd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){bd.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(yd.fromBufferAttribute(s,e),a?bd.addScaledVector(yd,r):bd.addScaledVector(yd.sub(t),r))}t.add(bd)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),md.copy(n.boundingSphere),md.applyMatrix4(i),pd.copy(e.ray).recast(e.near),md.containsPoint(pd.origin)===!1&&(pd.intersectSphere(md,hd)===null||pd.origin.distanceToSquared(hd)>(e.far-e.near)**2)||(fd.copy(i).invert(),pd.copy(e.ray).applyMatrix4(fd),(n.boundingBox===null||pd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,pd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Td(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Td(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Td(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Td(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wd(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Sd.copy(s),Sd.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sd);return c<n.near||c>n.far?null:{distance:c,point:Sd.clone(),object:e}}function Td(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,gd),e.getVertexPosition(c,_d),e.getVertexPosition(l,vd);let u=wd(e,t,n,r,gd,_d,vd,xd);if(u){let e=new Z;Ec.getBarycoord(xd,gd,_d,vd,e),i&&(u.uv=Ec.getInterpolatedAttribute(i,s,c,l,e,new X)),a&&(u.uv1=Ec.getInterpolatedAttribute(a,s,c,l,e,new X)),o&&(u.normal=Ec.getInterpolatedAttribute(o,s,c,l,e,new Z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Z,materialIndex:0};Ec.getNormal(gd,_d,vd,t.normal),u.face=t,u.barycoord=e}return u}var Ed=class extends Co{constructor(e=null,t=1,n=1,r,i,a,o,s,c=sn,l=sn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ef=class extends vl{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tf=new ns,nf=new ns,rf=[],af=new el,of=new ns,sf=new Cd,cf=new Tl,lf=class extends Cd{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ef(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,of)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new el),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tf),af.copy(e.boundingBox).applyMatrix4(tf),this.boundingBox.union(af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tl),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tf),cf.copy(e.boundingSphere).applyMatrix4(tf),this.boundingSphere.union(cf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sf.geometry=this.geometry,sf.material=this.material,sf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cf.copy(this.boundingSphere),cf.applyMatrix4(n),e.ray.intersectsSphere(cf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,tf),nf.multiplyMatrices(n,tf),sf.matrixWorld=nf,sf.raycast(e,rf);for(let e=0,n=rf.length;e<n;e++){let n=rf[e];n.instanceId=i,n.object=this,t.push(n)}rf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ef(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ed(new Float32Array(r*this.count),r,this.count,ir,yn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},uf=new Tl,df=new X(.5,.5),ff=new Z,pf=class{constructor(e=new mu,t=new mu,n=new mu,r=new mu,i=new mu,a=new mu){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oa,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uf)}intersectsSprite(e){return uf.center.set(0,0,0),uf.radius=.7071067811865476+df.distanceTo(e.center),uf.applyMatrix4(e.matrixWorld),this.intersectsSphere(uf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ff.x=r.normal.x>0?e.max.x:e.min.x,ff.y=r.normal.y>0?e.max.y:e.min.y,ff.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ff)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mf=new ns,hf=class e{constructor(){this.coordinateSystem=oa,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pf),n[e].setFromProjectionMatrix(mf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gf=class extends gu{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_f=new Z,vf=new Z,yf=new ns,bf=new ud,xf=new Tl,Sf=new Z,Cf=new Z,wf=class extends nc{constructor(e=new ou,t=new gf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)_f.fromBufferAttribute(t,e-1),vf.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=_f.distanceTo(vf);e.setAttribute(`lineDistance`,new xl(n,1))}else Y(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xf.copy(n.boundingSphere),xf.applyMatrix4(r),xf.radius+=i,e.ray.intersectsSphere(xf)===!1)return;yf.copy(r).invert(),bf.copy(e.ray).applyMatrix4(yf);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Tf(this,e,bf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Tf(this,e,bf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Tf(this,e,bf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Tf(this,e,bf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(_f.fromBufferAttribute(s,i),vf.fromBufferAttribute(s,a),n.distanceSqToSegment(_f,vf,Sf,Cf)>r)return;Sf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Sf);if(!(c<t.near||c>t.far))return{distance:c,point:Cf.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ef=new Z,ep=new Z,tp=class extends wf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ef.fromBufferAttribute(t,e),ep.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ef.distanceTo(ep);e.setAttribute(`lineDistance`,new xl(n,1))}else Y(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},np=class extends gu{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rp=new ns,ip=new ud,ap=new Tl,op=new Z,sp=class extends nc{constructor(e=new ou,t=new np){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ap.copy(n.boundingSphere),ap.applyMatrix4(r),ap.radius+=i,e.ray.intersectsSphere(ap)===!1)return;rp.copy(r).invert(),ip.copy(e.ray).applyMatrix4(rp);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);op.fromBufferAttribute(l,n),cp(op,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)op.fromBufferAttribute(l,a),cp(op,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cp(e,t,n,r,i,a,o){let s=ip.distanceSqToPoint(e);if(s<n){let n=new Z;ip.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lp=class extends Co{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},up=class extends Co{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dp=class extends Co{constructor(e,t,n=vn,r,i,a,o=sn,s=sn,c,l=nr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fp=class extends dp{constructor(e,t=vn,n=301,r,i,a=sn,o=sn,s,c=nr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pp=class extends Co{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mp=class e extends ou{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new xl(c,3)),this.setAttribute(`normal`,new xl(l,3)),this.setAttribute(`uv`,new xl(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hp=class e extends ou{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new Z,_=new Z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new xl(u,3)),this.setAttribute(`normal`,new xl(d,3)),this.setAttribute(`uv`,new xl(f,2));function _(n){let i=p,a=new X,m=new Z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gp=class e extends hp{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_p=new Z,vp=new Z,yp=new Z,bp=new Ec,xp=class extends ou{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(xa*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=bp;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),bp.getNormal(yp),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=bp[c[e]],o=bp[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(yp.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:yp.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;_p.fromBufferAttribute(a,t),vp.fromBufferAttribute(a,n),d.push(_p.x,_p.y,_p.z),d.push(vp.x,vp.y,vp.z)}this.setAttribute(`position`,new xl(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Sp=class e extends ou{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new xl(p,3)),this.setAttribute(`normal`,new xl(m,3)),this.setAttribute(`uv`,new xl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cp=class e extends ou{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Z,d=new Z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new xl(p,3)),this.setAttribute(`normal`,new xl(m,3)),this.setAttribute(`uv`,new xl(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wp=class e extends ou{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Z,f=new Z,p=new Z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new xl(c,3)),this.setAttribute(`normal`,new xl(l,3)),this.setAttribute(`uv`,new xl(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Tp(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(em(i))i.isRenderTargetTexture?(Y(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(em(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ep(e){let t={};for(let n=0;n<e.length;n++){let r=Tp(e[n]);for(let e in r)t[e]=r[e]}return t}function em(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:po.workingColorSpace}var rm={clone:Tp,merge:Ep},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,om=class extends gu{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tp(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new wo().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new co().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ns().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sm=class extends om{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cm=class extends gu{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lm=class extends gu{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ti,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},um=class extends gu{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},dm=class extends gu{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:``},this.type=`MeshMatcapMaterial`,this.color=new Q(0xffffff),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:``},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function fm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var mm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hm=class extends mm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Si,endingEnd:Si}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ci:i=e,o=2*t-n;break;case wi:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ci:a=e,s=2*n-t;break;case wi:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gm=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_m=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vm=class extends mm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xm(n,t,g,y,r);i[p]=ym(x,o,_,b,m)}return i}};function ym(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ym(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Sm=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fm(t,this.TimeBufferType),this.values=fm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fm(e.times,Array),values:fm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pm(e.settings)&&(n.settings={inTangents:fm(e.settings.inTangents,Array),outTangents:fm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _m(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vi:t=this.InterpolantFactoryMethodDiscrete;break;case yi:t=this.InterpolantFactoryMethodLinear;break;case bi:t=this.InterpolantFactoryMethodSmooth;break;case xi:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Y(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vi;case this.InterpolantFactoryMethodLinear:return yi;case this.InterpolantFactoryMethodSmooth:return bi;case this.InterpolantFactoryMethodBezier:return xi}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;pm(this.settings)&&(Cm(this.settings.inTangents,e),Cm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pm(this.settings)&&(wm(this.settings.inTangents,e),wm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ma(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(ma(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){ma(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){ma(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ca(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){ma(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bi,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,pm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function wm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Sm.prototype.ValueTypeName=``,Sm.prototype.TimeBufferType=Float32Array,Sm.prototype.ValueBufferType=Float32Array,Sm.prototype.DefaultInterpolation=yi;var Tm=class extends Sm{constructor(e,t,n){super(e,t,n)}};Tm.prototype.ValueTypeName=`bool`,Tm.prototype.ValueBufferType=Array,Tm.prototype.DefaultInterpolation=vi,Tm.prototype.InterpolantFactoryMethodLinear=void 0,Tm.prototype.InterpolantFactoryMethodSmooth=void 0;var Em=class extends Sm{constructor(e,t,n,r){super(e,t,n,r)}};Em.prototype.ValueTypeName=`color`;var eh=class extends Sm{constructor(e,t,n,r){super(e,t,n,r)}};eh.prototype.ValueTypeName=`number`;var th=class extends mm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ao.slerpFlat(i,0,a,c-o,a,c,s);return i}},nh=class extends Sm{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};nh.prototype.ValueTypeName=`quaternion`,nh.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends Sm{constructor(e,t,n){super(e,t,n)}};rh.prototype.ValueTypeName=`string`,rh.prototype.ValueBufferType=Array,rh.prototype.DefaultInterpolation=vi,rh.prototype.InterpolantFactoryMethodLinear=void 0,rh.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends Sm{constructor(e,t,n,r){super(e,t,n,r)}};ih.prototype.ValueTypeName=`vector`;var ah={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(oh(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!oh(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function oh(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var sh=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},ch=class{constructor(e){this.manager=e===void 0?sh:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ch.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var lh=new WeakMap,uh=class extends ch{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ah.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=lh.get(a);e===void 0&&(e=[],lh.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=la(`img`);function s(){l(),t&&t(this);let n=lh.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}lh.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ah.remove(`image:${e}`);let n=lh.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}lh.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ah.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},dh=class extends ch{constructor(e){super(e)}load(e,t,n,r){let i=new Co,a=new uh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},fh=class extends nc{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ph=class extends fh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(nc.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new ns,hh=new Z,gh=new Z,_h=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new X(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ns,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pf,this._frameExtents=new X(1,1),this._viewportCount=1,this._viewports=[new wo(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(hh),gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vh=new Z,yh=new ao,bh=new Z,xh=class extends nc{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ns,this.projectionMatrix=new ns,this.projectionMatrixInverse=new ns,this.coordinateSystem=oa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vh,yh,bh),bh.x===1&&bh.y===1&&bh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vh,yh,bh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vh,yh,bh),bh.x===1&&bh.y===1&&bh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vh,yh,bh.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sh=new Z,Ch=new X,wh=new X,Th=class extends xh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sh.x,Sh.y).multiplyScalar(-e/Sh.z),Sh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sh.x,Sh.y).multiplyScalar(-e/Sh.z)}getViewSize(e,t){return this.getViewBounds(e,Ch,wh),t.subVectors(wh,Ch)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eh=class extends xh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eg=class extends _h{constructor(){super(new Eh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tg=class extends fh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(nc.DEFAULT_UP),this.updateMatrix(),this.target=new nc,this.shadow=new eg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ng=class extends fh{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},rg=-90,ig=1,ag=class extends nc{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Th(rg,ig,e,t);r.layers=this.layers,this.add(r);let i=new Th(rg,ig,e,t);i.layers=this.layers,this.add(i);let a=new Th(rg,ig,e,t);a.layers=this.layers,this.add(a);let o=new Th(rg,ig,e,t);o.layers=this.layers,this.add(o);let s=new Th(rg,ig,e,t);s.layers=this.layers,this.add(s);let c=new Th(rg,ig,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},og=class extends Th{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},sg=RegExp(`[\\[\\]\\.:\\/]`,`g`),cg=`[^\\[\\]\\.:\\/]`,lg=`((?:WC+[\\/:])*)`.replace(`WC`,cg),ug=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cg),dg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cg),fg=RegExp(`^`+lg+`([^\\[\\]:\\/]+)?`+ug+dg+`$`),pg=[`material`,`materials`,`bones`,`map`],mg=class{constructor(e,t,n){let r=n||hg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sg,``)}static parseTrackName(e){let t=fg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Y(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){ma(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){ma(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){ma(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){ma(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){ma(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){ma(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){ma(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){ma(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){ma(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){ma(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hg.Composite=mg,hg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hg.prototype.GetterByBindingType=[hg.prototype._getValue_direct,hg.prototype._getValue_array,hg.prototype._getValue_arrayElement,hg.prototype._getValue_toArray],hg.prototype.SetterByBindingTypeAndVersioning=[[hg.prototype._setValue_direct,hg.prototype._setValue_direct_setNeedsUpdate,hg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hg.prototype._setValue_array,hg.prototype._setValue_array_setNeedsUpdate,hg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hg.prototype._setValue_arrayElement,hg.prototype._setValue_arrayElement_setNeedsUpdate,hg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hg.prototype._setValue_fromArray,hg.prototype._setValue_fromArray_setNeedsUpdate,hg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gg=new ns,_g=class{constructor(e,t,n=0,r=1/0){this.ray=new ud(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ma(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return gg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gg),this}intersectObject(e,t=!0,n=[]){return yg(e,this,n,t),n.sort(vg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)yg(e[r],this,n,t);return n.sort(vg),n}};function vg(e,t){return e.distance-t.distance}function yg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)yg(r[e],t,n,!0)}}var bg=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Y(`Clock: This module has been deprecated. Please use THREE.Timer instead.`)}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},xg=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=wa(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(wa(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Sg=class extends tp{constructor(e=10,t=10,n=4473924,r=8947848){n=new Q(n),r=new Q(r);let i=t/2,a=e/t,o=e/2,s=[],c=[];for(let e=0,l=0,u=-o;e<=t;e++,u+=a){s.push(-o,0,u,o,0,u),s.push(u,0,-o,u,0,o);let t=e===i?n:r;t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3,t.toArray(c,l),l+=3}let l=new ou;l.setAttribute(`position`,new xl(s,3)),l.setAttribute(`color`,new xl(c,3));let u=new gf({vertexColors:!0,toneMapped:!1});super(l,u),this.type=`GridHelper`}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Cg=new Z,wg,Tg,Eg=class extends nc{constructor(e=new Z(0,0,1),t=new Z(0,0,0),n=1,r=0xffff00,i=n*.2,a=i*.2){super(),this.type=`ArrowHelper`,wg===void 0&&((wg=new ou).setAttribute(`position`,new xl([0,0,0,0,1,0],3)),(Tg=new gp(.5,1,5,1)).translate(0,-.5,0)),this.position.copy(t),this.line=new wf(wg,new gf({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Cd(Tg,new dd({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,i,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Cg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Cg,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},e_=class extends tp{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new ou;r.setAttribute(`position`,new xl(t,3)),r.setAttribute(`color`,new xl(n,3));let i=new gf({vertexColors:!0,toneMapped:!1});super(r,i),this.type=`AxesHelper`}setColors(e,t,n){let r=new Q,i=this.geometry.attributes.color.array;return r.set(e),r.toArray(i,0),r.toArray(i,3),r.set(t),r.toArray(i,6),r.toArray(i,9),r.set(n),r.toArray(i,12),r.toArray(i,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},t_=class extends va{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function n_(e,t,n,r){let i=r_(r);switch(n){case En:return e*t;case ir:case ar:return e*t/i.components*i.byteLength;case or:case sr:return e*t*2/i.components*i.byteLength;case er:return e*t*3/i.components*i.byteLength;case tr:case cr:return e*t*4/i.components*i.byteLength;case lr:case ur:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mr:case gr:return Math.max(e,16)*Math.max(t,8)/4;case pr:case hr:return Math.max(e,8)*Math.max(t,8)/2;case _r:case vr:case br:case xr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yr:case Sr:case Cr:case wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Er:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ei:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ti:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ni:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ri:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ii:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ai:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case oi:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case si:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ci:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case li:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ui:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case di:case fi:case pi:return Math.ceil(e/4)*Math.ceil(t/4)*16;case mi:case hi:return Math.ceil(e/4)*Math.ceil(t/4)*8;case gi:case _i:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function r_(e){switch(e){case pn:case mn:return{byteLength:1,components:1};case gn:case hn:case bn:return{byteLength:2,components:1};case xn:case Sn:return{byteLength:2,components:4};case vn:case _n:case yn:return{byteLength:4,components:1};case wn:case Tn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?Y(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function i_(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function a_(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var o_={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new Q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new co},alphaMap:{value:null},alphaMapTransform:{value:new co},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new co}},envmap:{envMap:{value:null},envMapRotation:{value:new co},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new co}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new co}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new co},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new co},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new co},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new co}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new co}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new co}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new co},alphaTest:{value:0},uvTransform:{value:new co}},sprite:{diffuse:{value:new Q(0xffffff)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new co},alphaMap:{value:null},alphaMapTransform:{value:new co},alphaTest:{value:0}}},s_={basic:{uniforms:Ep([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:o_.meshbasic_vert,fragmentShader:o_.meshbasic_frag},lambert:{uniforms:Ep([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Q(0)},envMapIntensity:{value:1}}]),vertexShader:o_.meshlambert_vert,fragmentShader:o_.meshlambert_frag},phong:{uniforms:Ep([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:o_.meshphong_vert,fragmentShader:o_.meshphong_frag},standard:{uniforms:Ep([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:o_.meshphysical_vert,fragmentShader:o_.meshphysical_frag},toon:{uniforms:Ep([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Q(0)}}]),vertexShader:o_.meshtoon_vert,fragmentShader:o_.meshtoon_frag},matcap:{uniforms:Ep([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:o_.meshmatcap_vert,fragmentShader:o_.meshmatcap_frag},points:{uniforms:Ep([$.points,$.fog]),vertexShader:o_.points_vert,fragmentShader:o_.points_frag},dashed:{uniforms:Ep([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:o_.linedashed_vert,fragmentShader:o_.linedashed_frag},depth:{uniforms:Ep([$.common,$.displacementmap]),vertexShader:o_.depth_vert,fragmentShader:o_.depth_frag},normal:{uniforms:Ep([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:o_.meshnormal_vert,fragmentShader:o_.meshnormal_frag},sprite:{uniforms:Ep([$.sprite,$.fog]),vertexShader:o_.sprite_vert,fragmentShader:o_.sprite_frag},background:{uniforms:{uvTransform:{value:new co},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:o_.background_vert,fragmentShader:o_.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new co}},vertexShader:o_.backgroundCube_vert,fragmentShader:o_.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:o_.cube_vert,fragmentShader:o_.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:o_.equirect_vert,fragmentShader:o_.equirect_frag},distance:{uniforms:Ep([$.common,$.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:o_.distance_vert,fragmentShader:o_.distance_frag},shadow:{uniforms:Ep([$.lights,$.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:o_.shadow_vert,fragmentShader:o_.shadow_frag}};s_.physical={uniforms:Ep([s_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new co},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new co},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new co},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new co},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new co},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new co},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new co},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new co},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new co},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new co},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new co},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new co},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new co}}]),vertexShader:o_.meshphysical_vert,fragmentShader:o_.meshphysical_frag};var c_={r:0,b:0,g:0},l_=new ns,u_=new co;u_.set(-1,0,0,0,1,0,0,0,1);function d_(e,t,n,r,i,a){let o=new Q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(c_,nm(e)),n.buffers.color.setClear(c_.r,c_.g,c_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cd(new mp(1,1,1),new om({name:`BackgroundCubeMaterial`,uniforms:Tp(s_.backgroundCube.uniforms),vertexShader:s_.backgroundCube.vertexShader,fragmentShader:s_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(u_),l.material.toneMapped=po.getTransfer(i.colorSpace)!==na,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cd(new Sp(2,2),new om({name:`BackgroundMaterial`,uniforms:Tp(s_.background.uniforms),vertexShader:s_.background.vertexShader,fragmentShader:s_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=po.getTransfer(i.colorSpace)!==na,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function f_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function p_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function m_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(Y(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&Y(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&Y(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function h_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new mu,s=new co,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var g_=class extends Eo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new mp(5,5,5),i=new om({name:`CubemapFromEquirect`,uniforms:Tp(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cd(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=un),new ag(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},__=256,v_=3,y_=20,b_=256,x_=16,S_=3,C_=new Z,w_=new Q,T_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ag(1,10,null),this._boxMesh=new Cd(new mp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=C_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(w_));let h=new ag(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(__,eo(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?__:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=E_(e,!1,!1),n=Math.log2(e)-v_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=E_(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=a1()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i1()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t1(),this._integrationMaterial=n1());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/x_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-S_)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(b_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r1());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function E_(e,t,n){return new g_(e,{minFilter:fn,generateMipmaps:t,type:bn,colorSpace:ea,depthBuffer:n})}function e1(e,t,n){return new om({name:e,uniforms:t,vertexShader:o_.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function t1(){return e1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${b_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function n1(){return e1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:x_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function r1(){return e1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${y_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function i1(){return e1(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function a1(){return e1(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function o1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new g_(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new T_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new T_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function s1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ha(`WebGLRenderer: `+e+` extension not supported.`),t}}}function c1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?bl:yl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function l1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function u1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ma(`WebGLInfo: Unknown draw mode:`,r)}}}}function d1(e,t,n){let r=new WeakMap,i=new wo;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new es(h,p,m,u);g.type=yn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new X(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function f1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var p1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function m1(e,t,n,r,i,a){let o=new Eo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ou;u.setAttribute(`position`,new xl([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new xl([0,2,0,0,2,0],2));let d=new sm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Cd(u,d),p=new Eh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Eo(t,n,{type:bn,depthBuffer:!1,stencilBuffer:!1}),c=new Eo(t,n,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dp(t,n),a===!0&&(l.format=rr,l.type=Cn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},po.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=p1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var h1=new Co,g1=new dp(1,1),_1=new fp(1),v1=new es,y1=new ts,b1=new lp,x1=[],S1=[],C1=new Float32Array(16),w1=new Float32Array(9),T1=new Float32Array(4);function E1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=x1[i];if(a===void 0&&(a=new Float32Array(i),x1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function e0(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function t0(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function n0(e,t){let n=S1[t];n===void 0&&(n=new Int32Array(t),S1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function r0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e0(n,t))return;e.uniform2fv(this.addr,t),t0(n,t)}}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(e0(n,t))return;e.uniform3fv(this.addr,t),t0(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e0(n,t))return;e.uniform4fv(this.addr,t),t0(n,t)}}function s0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e0(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),t0(n,t)}else{if(e0(n,r))return;T1.set(r),e.uniformMatrix2fv(this.addr,!1,T1),t0(n,r)}}function c0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e0(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),t0(n,t)}else{if(e0(n,r))return;w1.set(r),e.uniformMatrix3fv(this.addr,!1,w1),t0(n,r)}}function l0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(e0(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),t0(n,t)}else{if(e0(n,r))return;C1.set(r),e.uniformMatrix4fv(this.addr,!1,C1),t0(n,r)}}function u0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function d0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e0(n,t))return;e.uniform2iv(this.addr,t),t0(n,t)}}function f0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e0(n,t))return;e.uniform3iv(this.addr,t),t0(n,t)}}function p0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e0(n,t))return;e.uniform4iv(this.addr,t),t0(n,t)}}function m0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function h0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(e0(n,t))return;e.uniform2uiv(this.addr,t),t0(n,t)}}function g0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(e0(n,t))return;e.uniform3uiv(this.addr,t),t0(n,t)}}function _0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(e0(n,t))return;e.uniform4uiv(this.addr,t),t0(n,t)}}function v0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function y0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?v0(g1):h1,n.setTexture2D(t||a,i)}function b0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||y1,i)}function x0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?v0(_1):b1,n.setTextureCube(t||a,i)}function S0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||v1,i)}function C0(e){switch(e){case 5126:return r0;case 35664:return i0;case 35665:return a0;case 35666:return o0;case 35674:return s0;case 35675:return c0;case 35676:return l0;case 5124:case 35670:return u0;case 35667:case 35671:return d0;case 35668:case 35672:return f0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return h0;case 36295:return g0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return S0}}function w0(e,t){e.uniform1fv(this.addr,t)}function T0(e,t){let n=E1(t,this.size,2);e.uniform2fv(this.addr,n)}function E0(e,t){let n=E1(t,this.size,3);e.uniform3fv(this.addr,n)}function ev(e,t){let n=E1(t,this.size,4);e.uniform4fv(this.addr,n)}function tv(e,t){let n=E1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nv(e,t){let n=E1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rv(e,t){let n=E1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function iv(e,t){e.uniform1iv(this.addr,t)}function av(e,t){e.uniform2iv(this.addr,t)}function ov(e,t){e.uniform3iv(this.addr,t)}function sv(e,t){e.uniform4iv(this.addr,t)}function cv(e,t){e.uniform1uiv(this.addr,t)}function lv(e,t){e.uniform2uiv(this.addr,t)}function uv(e,t){e.uniform3uiv(this.addr,t)}function dv(e,t){e.uniform4uiv(this.addr,t)}function fv(e,t,n){let r=this.cache,i=t.length,a=n0(n,i),o;e0(r,a)||(e.uniform1iv(this.addr,a),t0(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?v0(g1):h1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pv(e,t,n){let r=this.cache,i=t.length,a=n0(n,i);e0(r,a)||(e.uniform1iv(this.addr,a),t0(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||y1,a[e])}function mv(e,t,n){let r=this.cache,i=t.length,a=n0(n,i),o;e0(r,a)||(e.uniform1iv(this.addr,a),t0(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?v0(_1):b1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hv(e,t,n){let r=this.cache,i=t.length,a=n0(n,i);e0(r,a)||(e.uniform1iv(this.addr,a),t0(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||v1,a[e])}function gv(e){switch(e){case 5126:return w0;case 35664:return T0;case 35665:return E0;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return rv;case 5124:case 35670:return iv;case 35667:case 35671:return av;case 35668:case 35672:return ov;case 35669:case 35673:return sv;case 5125:return cv;case 36294:return lv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return hv}}var _v=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C0(t.type)}},vv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gv(t.type)}},yv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bv=/(\w+)(\])?(\[|\.)?/g;function xv(e,t){e.seq.push(t),e.map[t.id]=t}function Sv(e,t,n){let r=e.name,i=r.length;for(bv.lastIndex=0;;){let a=bv.exec(r),o=bv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xv(n,l===void 0?new _v(s,e,t):new vv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yv(s),xv(n,e)),n=e}}}var Cv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Tv=37297,Ev=0;function ey(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ty=new co;function ny(e){po._getMatrix(ty,po.workingColorSpace,e);let t=`mat3( ${ty.elements.map(e=>e.toFixed(4))} )`;switch(po.getTransfer(e)){case ta:return[t,`LinearTransferOETF`];case na:return[t,`sRGBTransferOETF`];default:return Y(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function ry(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ey(e.getShaderSource(t),r)}return i}var iy={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ay=new Z;function oy(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function sy(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cy(e){return e!==``}function ly(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function uy(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function fy(e){return e.replace(dy,py)}function py(e,t){let n=o_[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return fy(n)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hy(e){return e.replace(my,gy)}function gy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function _y(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var vy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},yy={302:`ENVMAP_MODE_REFRACTION`},by={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return vy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:yy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:by[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cy).join(`
`),p=oy(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cy).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(cy).join(`
`)).length>0&&(g+=`
`)):(h=[_y(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cy).join(`
`),g=[_y(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:o_.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=iy[t];return n===void 0?(Y(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,o_.colorspace_pars_fragment,function(e,t){let n=ny(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(po.getLuminanceCoefficients(ay),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ay.x.toFixed(4)}, ${ay.y.toFixed(4)}, ${ay.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cy).join(`
`)),o=fy(o),o=ly(o,n),o=uy(o,n),s=fy(s),s=ly(s,n),s=uy(s,n),o=hy(o),s=hy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wv(i,i.VERTEX_SHADER,v),x=wv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ry(i,b,`vertex`),n=ry(i,x,`fragment`);ma(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Y(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Cv(i,m),w=sy(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Tv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ev++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sy=0,Cy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wy(e),t.set(e,n)),n}},wy=class{constructor(e){this.id=Sy++,this.code=e,this.usedTimes=0}};function Ty(e,t,n,r,i,a){let o=new ps,s=new Cy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&Y(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=s_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,z=!!i.aoMap,B=!!i.lightMap,V=!!i.bumpMap&&i.wireframe===!1,H=!!i.normalMap,ee=!!i.displacementMap,te=!!i.emissiveMap,ne=!!i.metalnessMap,U=!!i.roughnessMap,re=i.anisotropy>0,ie=i.clearcoat>0,ae=i.diffuseRoughness>0,oe=i.dispersion>0,se=i.retroreflectivity>0,ce=i.iridescence>0,le=i.sheen>0,ue=i.transmission>0,de=re&&!!i.anisotropyMap,fe=ie&&!!i.clearcoatMap,W=ie&&!!i.clearcoatNormalMap,G=ie&&!!i.clearcoatRoughnessMap,K=ae&&!!i.diffuseRoughnessMap,pe=ce&&!!i.iridescenceMap,me=ce&&!!i.iridescenceThicknessMap,he=le&&!!i.sheenColorMap,q=le&&!!i.sheenRoughnessMap,ge=!!i.specularMap,J=!!i.specularColorMap,_e=!!i.specularIntensityMap,ve=ue&&!!i.transmissionMap,ye=ue&&!!i.thicknessMap,be=!!i.gradientMap,xe=!!i.alphaMap,Se=i.alphaTest>0,Ce=!!i.alphaHash,we=!!i.extensions,Te=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Te=e.toneMapping);let Ee=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,et={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:po.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?Ee.length-1:null,envMapSize:R?Ee[0].width:null,aoMap:z,lightMap:B,bumpMap:V,normalMap:H,displacementMap:ee,emissiveMap:te,normalMapObjectSpace:H&&i.normalMapType===1,normalMapTangentSpace:H&&i.normalMapType===0,packedNormalMap:H&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ne,roughnessMap:U,anisotropy:re,anisotropyMap:de,clearcoat:ie,clearcoatMap:fe,clearcoatNormalMap:W,clearcoatRoughnessMap:G,diffuseRoughness:ae,diffuseRoughnessMap:K,dispersion:oe,retroreflection:se,iridescence:ce,iridescenceMap:pe,iridescenceThicknessMap:me,sheen:le,sheenColorMap:he,sheenRoughnessMap:q,specularMap:ge,specularColorMap:J,specularIntensityMap:_e,transmission:ue,transmissionMap:ve,thicknessMap:ye,gradientMap:be,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:Ce,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:z&&p(i.aoMap.channel),lightMapUv:B&&p(i.lightMap.channel),bumpMapUv:V&&p(i.bumpMap.channel),normalMapUv:H&&p(i.normalMap.channel),displacementMapUv:ee&&p(i.displacementMap.channel),emissiveMapUv:te&&p(i.emissiveMap.channel),metalnessMapUv:ne&&p(i.metalnessMap.channel),roughnessMapUv:U&&p(i.roughnessMap.channel),anisotropyMapUv:de&&p(i.anisotropyMap.channel),clearcoatMapUv:fe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:W&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(i.sheenRoughnessMap.channel),specularMapUv:ge&&p(i.specularMap.channel),specularColorMapUv:J&&p(i.specularColorMap.channel),specularIntensityMapUv:_e&&p(i.specularIntensityMap.channel),transmissionMapUv:ve&&p(i.transmissionMap.channel),thicknessMapUv:ye&&p(i.thicknessMap.channel),alphaMapUv:xe&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(H||re),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||xe),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&H===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Te,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&po.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:te&&i.emissiveMap.isVideoTexture===!0&&po.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:we&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(we&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=s_[t];n=rm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new xy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Ey(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t2(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n2(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e2),r.length>1&&r.sort(t||t2),i.length>1&&i.sort(t||t2)}}}function r2(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n2,e.set(t,[i])):n>=r.length?(i=new n2,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Z,color:new Q};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new Q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new Q,groundColor:new Q};break;case`RectAreaLight`:n={color:new Q,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}function a2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var o2=0;function s2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c2(e){let t=new i2,n=a2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Z);let i=new Z,a=new ns,o=new ns;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(s2);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=o2++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l2(e){let t=new c2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l2(e),t.set(n,[a])):r>=i.length?(a=new l2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var d2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,p2=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],m2=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],h2=new ns,g2=new Z,_2=new Z;function v2(e,t,n){let r=new pf,i=new X,a=new X,o=new wo,s=new lm,c=new um,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new om({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:d2,fragmentShader:f2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ou;m.setAttribute(`position`,new vl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Cd(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(Y(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){Y(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){Y(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Eo(i.x,i.y,{format:or,type:bn,minFilter:un,magFilter:un,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new dp(i.x,i.y,yn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=nr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=sn,d.map.depthTexture.magFilter=sn}else l.isPointLight?(d.map=new g_(i.x),d.map.depthTexture=new fp(i.x,vn)):(d.map=new Eo(i.x,i.y),d.map.depthTexture=new dp(i.x,i.y,vn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=nr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=un,d.map.depthTexture.magFilter=un):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=sn,d.map.depthTexture.magFilter=sn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),g2.setFromMatrixPosition(l.matrixWorld),e.position.copy(g2),_2.copy(e.position),_2.add(p2[t]),e.up.copy(m2[t]),e.lookAt(_2),e.updateMatrixWorld(),n.makeTranslation(-g2.x,-g2.y,-g2.z),h2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(h2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Eo(i.x,i.y,{format:or,type:bn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function y2(e,t){let n=new function(){let t=!1,n=new wo,r=null,i=new wo(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?V(e.DEPTH_TEST):H(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=_a[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?V(e.STENCIL_TEST):H(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new wo().fromArray(F),R=new wo().fromArray(I);function z(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let B={};B[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),B[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),B[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),V(e.DEPTH_TEST),r.setFunc(3),U(!1),re(1),V(e.CULL_FACE),ne(0);function V(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function H(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ee={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ee[103]=e.MIN,ee[104]=e.MAX;let te={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ne(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(H(e.BLEND),p=!1);else if(p===!1&&(V(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ma(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ma(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ma(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ma(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ee[n],ee[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(te[r],te[i],te[o],te[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function U(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function re(t){t===0?H(e.CULL_FACE):(V(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ie(t,n,i){t?(V(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):H(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:V,disable:H,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ne,setMaterial:function(t,a){t.side===2?H(e.CULL_FACE):V(e.CULL_FACE);let o=t.side===1;a&&(o=!o),U(o),t.blending===1&&t.transparent===!1?ne(0):ne(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ie(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?V(e.SAMPLE_ALPHA_TO_COVERAGE):H(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:U,setCullFace:re,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ie,setScissorTest:function(t){t?V(e.SCISSOR_TEST):H(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||B[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){ma(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){ma(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){ma(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){ma(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){ma(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){ma(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){ma(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){ma(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ma(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ma(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function b2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new X,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):la(`canvas`)}function v(e,t,n){let r=1,i=de(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Y(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Y(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Y(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||Y(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ta:po.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Y(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Y(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Y(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ne(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?U(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let R={[rn]:e.REPEAT,[an]:e.CLAMP_TO_EDGE,[on]:e.MIRRORED_REPEAT},z={[sn]:e.NEAREST,[cn]:e.NEAREST_MIPMAP_NEAREST,[ln]:e.NEAREST_MIPMAP_LINEAR,[un]:e.LINEAR,[dn]:e.LINEAR_MIPMAP_NEAREST,[fn]:e.LINEAR_MIPMAP_LINEAR},B={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function V(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Y(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,R[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,R[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,R[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,z[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,z[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,B[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function H(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ee(e,t,n){return Math.floor(Math.floor(e/n)/t)}function te(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ee(n.start,r.width,4),c=ee(t.start,r.width,4);n.start<=i+1&&a===c&&ee(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ne(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=H(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=po.getPrimaries(po.workingColorSpace),r=o.colorSpace===``?null:po.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=ue(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);V(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===rr,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&te(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=n_(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=n_(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=de(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=de(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function U(t,o,s){if(o.image.length!==6)return;let c=H(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=po.getPrimaries(po.workingColorSpace),r=o.colorSpace===``?null:po.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ue(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(V(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===rr,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?Y(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=de(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function re(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),le(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ie(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;le(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);le(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ae(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)le(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)le(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function oe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ae(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ae(i.__webglFramebuffer[0],t,0):ae(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ie(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ie(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let se=[];function ce(e){return Math.min(i.maxSamples,e.samples)}function le(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ue(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(po.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Y(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ma(`WebGLTextures: Unsupported texture color space:`,n)),t}function de(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&Y(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ne(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ne(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&re(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&oe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&le(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ie(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),V(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)re(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else re(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),V(c,a),re(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),V(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)re(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else re(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&oe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(le(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(se.length=0,se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=le,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function x2(e,t){return{convert:function(n,r=``){let i,a=po.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var S2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,w2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new om({vertexShader:S2,fragmentShader:C2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cd(new Sp(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T2=class extends va{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new w2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new X,C=null,w=null,T=new Th;T.viewport=new wo;let E=new Th;E.viewport=new wo;let D=[T,E],O=new og,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ac,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Y(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Y(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?rr:nr,a=_.stencil?Cn:vn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Eo(d.textureWidth,d.textureHeight,{format:tr,type:pn,depthTexture:new dp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Eo(f.framebufferWidth,f.framebufferHeight,{format:tr,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Sa*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null,L=new i_;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Th,o.layers.enable(n),o.viewport=new wo,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new pp,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},E2=new ns,e4=new co;e4.set(-1,0,0,0,1,0,0,0,1);function t4(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(E2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e4),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function n4(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Y(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Y(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i4=null;function a4(){return i4===null&&(i4=new Ed(r4,16,16,or,bn),i4.name=`DFG_LUT`,i4.minFilter=un,i4.magFilter=un,i4.wrapS=an,i4.wrapT=an,i4.generateMipmaps=!1,i4.needsUpdate=!0),i4}var o4=class{constructor(e={}){let{canvas:t=ua(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([cr,sr,ar]),g=new Set([pn,vn,gn,Cn,xn,Sn]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Ei;let j=0,M=0,N=null,P=-1,F=null,I=new wo,L=new wo,R=null,z=new Q(0),B=0,V=t.width,H=t.height,ee=1,te=null,ne=null,U=new wo(0,0,V,H),re=new wo(0,0,V,H),ie=!1,ae=new pf,oe=new hf,se=!1,ce=!1,le=new ns,ue=new Z,de=new wo,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function G(){return N===null?ee:1}let K=n;function pe(e,n){return t.getContext(e,n)}let me,he,q,ge,J,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,st;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),K===null){let t=`webgl2`;if((K=pe(t,e))===null)throw pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ct()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),ma(`WebGLRenderer: `+e.message),e}function ct(){me=new s1(K),me.init(),at=new x2(K,me),he=new m_(K,me,e,at),q=new y2(K,me),he.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),O=K.createFramebuffer(),k=K.createFramebuffer(),A=K.createFramebuffer(),ge=new u1(K),J=new Ey,_e=new b2(K,me,q,J,he,at,ge),ve=new o1(T),ye=new a_(K),ot=new f_(K,ye),be=new c1(K,ye,ge,ot),xe=new f1(K,be,ye,ot,ge),nt=new d1(K,he,_e),Ee=new h_(J),Se=new Ty(T,ve,me,he,ot,Ee),Ce=new t4(T,J),we=new r2,Te=new u2(me),tt=new d_(T,ve,q,xe,p,s),et=new v2(T,xe,he),st=new n4(K,ge,he,q),rt=new p_(K,me,ge),it=new l1(K,me,ge),ge.programs=Se.programs,T.capabilities=he,T.extensions=me,T.properties=J,T.renderLists=we,T.shadowMap=et,T.state=q,T.info=ge}m!==1009&&(w=new m1(m,t.width,t.height,o,r,i));let lt=new T2(T,K);this.xr=lt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let e=me.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=me.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(e){e!==void 0&&(ee=e,this.setSize(V,H,!1))},this.getSize=function(e){return e.set(V,H)},this.setSize=function(e,n,r=!0){lt.isPresenting?Y(`WebGLRenderer: Can't change size while VR device is presenting.`):(V=e,H=n,t.width=Math.floor(e*ee),t.height=Math.floor(n*ee),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(V*ee,H*ee).floor()},this.setDrawingBufferSize=function(e,n,r){V=e,H=n,ee=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)ma(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Y(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(U)},this.setViewport=function(e,t,n,r){e.isVector4?U.set(e.x,e.y,e.z,e.w):U.set(e,t,n,r),q.viewport(I.copy(U).multiplyScalar(G()).round())},this.getScissor=function(e){return e.copy(re)},this.setScissor=function(e,t,n,r){e.isVector4?re.set(e.x,e.y,e.z,e.w):re.set(e,t,n,r),q.scissor(L.copy(re).multiplyScalar(G()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(e){q.setScissorTest(ie=e)},this.setOpaqueSort=function(e){te=e},this.setTransparentSort=function(e){ne=e},this.getClearColor=function(e){return e.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=tt.getClearColor(),r=tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,K.clearBufferuiv(K.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,K.clearBufferiv(K.COLOR,0,v))}else r|=K.COLOR_BUFFER_BIT}t&&(r|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&K.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),tt.dispose(),we.dispose(),Te.dispose(),_e.dispose(),J.dispose(),ve.dispose(),xe.dispose(),be.dispose(),ot.dispose(),st.dispose(),Se.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,gt),lt.removeEventListener(`sessionend`,_t),vt.stop()};function ut(e){e.preventDefault(),fa(`WebGLRenderer: Context Lost.`),E=!0}function dt(){fa(`WebGLRenderer: Context Restored.`),E=!1;let e=ge.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;ct(),ge.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function ft(e){ma(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),function(e){(function(e){let t=J.get(e).programs;t!==void 0&&(t.forEach(function(e){Se.releaseProgram(e)}),e.isShaderMaterial&&Se.releaseShaderCache(e))})(e),J.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=fe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=nn(e,t,n,r,i);q.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=be.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ot.setup(i,r,s,n,c);let h,g=rt;if(c!==null&&(h=ye.get(c),(g=it).setIndex(h)),i.isMesh)r.wireframe===!0?(q.setLineWidth(r.wireframeLinewidth*G()),g.setMode(K.LINES)):g.setMode(K.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),q.setLineWidth(e*G()),i.isLineSegments?g.setMode(K.LINES):i.isLineLoop?g.setMode(K.LINE_LOOP):g.setMode(K.LINE_STRIP)}else i.isPoints?g.setMode(K.POINTS):i.isSprite&&g.setMode(K.TRIANGLES);if(i.isBatchedMesh){if(me.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ye.get(c).bytesPerElement:1,o=J.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(K,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function mt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),se===!0&&Ee.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Te.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ce=this.localClippingEnabled,(se=Ee.init(this.clippingPlanes,ce))===!0&&Ee.setGlobalState(this.clippingPlanes,t),D!==null&&et.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mt(o,n,t,e),r.add(o)}else mt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=J.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}me.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ht=null;function gt(){vt.stop()}function _t(){vt.start()}let vt=new i_;vt.setAnimationLoop(function(e){ht&&ht(e)}),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){ht=e,lt.setAnimationLoop(e),e===null?vt.stop():vt.start()},lt.addEventListener(`sessionstart`,gt),lt.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ma(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Te.get(e,C.length),x.init(t),x.state.textureUnits=_e.getTextureUnits(),C.push(x),le.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?oe.setFromArrayCamera(t):ae.setFromProjectionMatrix(le,oa,t.reversedDepth),ce=this.localClippingEnabled,se=Ee.init(this.clippingPlanes,ce),b=we.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,T.sortObjects)}yt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(te,ne),(W=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1)&&tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),se===!0&&Ee.beginShadows();let i=x.state.shadowsArray;if(et.render(i,e,t),se===!0&&Ee.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xt(n,r,e,i[t]);W&&tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(b,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),W&&tt.render(e),bt(b,e,t)}N!==null&&M===0&&(_e.updateMultisampleRenderTarget(N),_e.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ot.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],_e.setTextureUnits(x.state.textureUnits),se===!0&&Ee.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?oe:ae;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&de.setFromMatrixPosition(e.matrixWorld).applyMatrix4(le);let i=xe.update(e),a=e.material;a.visible&&b.push(e,i,a,n,de.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?oe:ae;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=xe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),de.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),de.copy(e.boundingSphere.center)),de.applyMatrix4(e.matrixWorld).applyMatrix4(le)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,de.z,s,t)}}else a.visible&&b.push(e,i,a,n,de.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),se===!0&&Ee.setGlobalState(T.clippingPlanes,n),r&&q.viewport(I.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=me.has(`EXT_color_buffer_half_float`)||me.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Eo(1,1,{generateMipmaps:!0,type:e?bn:pn,minFilter:fn,samples:Math.max(4,he.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:po.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(z),(B=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),W&&tt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),se===!0&&Ee.setGlobalState(T.clippingPlanes,r),St(e,n,r),_e.updateMultisampleRenderTarget(a),_e.updateRenderTargetMipmap(a),me.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(_e.updateMultisampleRenderTarget(a),_e.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(z,B),d!==void 0&&(r.viewport=d),T.toneMapping=u}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=fe);let r=J.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Se.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Se.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ve.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tn(e,s),d}else s.uniforms=Se.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Se.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ee.uniform),tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=J.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function en(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Cv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tn(e,t){let n=J.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nn(e,t,n,r,i){t.isScene!==!0&&(t=fe),_e.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:po.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ve.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=J.get(r),b=x.state.lights;if(se===!0&&(ce===!0||e!==F)){let t=e===F&&r.id===P;Ee.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ee.numPlanes||v.numIntersection!==Ee.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Et(r,t,i,s,h):Tt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(q.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){q.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(K,`projectionMatrix`,e.projectionMatrix),A.setValue(K,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(K,ue.setFromMatrixPosition(e.matrixWorld)),he.logarithmicDepthBuffer&&A.setValue(K,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(K,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(K,`sunShadowMap`,b.state.sunShadowMap,_e),b.state.directionalShadowMap.length>0&&A.setValue(K,`directionalShadowMap`,b.state.directionalShadowMap,_e),b.state.spotShadowMap.length>0&&A.setValue(K,`spotShadowMap`,b.state.spotShadowMap,_e),b.state.pointShadowMap.length>0&&A.setValue(K,`pointShadowMap`,b.state.pointShadowMap,_e)),i.isSkinnedMesh){A.setOptional(K,i,`bindMatrix`),A.setOptional(K,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(K,`boneTexture`,e.boneTexture,_e))}i.isBatchedMesh&&(A.setOptional(K,i,`batchingTexture`),A.setValue(K,`batchingTexture`,i._matricesTexture,_e),A.setOptional(K,i,`batchingIdTexture`),A.setValue(K,`batchingIdTexture`,i._indirectTexture,_e),A.setOptional(K,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(K,`batchingColorTexture`,i._colorsTexture,_e));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&nt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(K,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=a4()),O){if(A.setValue(K,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&rn(j,k),a&&r.fog===!0&&Ce.refreshFogUniforms(j,a),Ce.refreshMaterialUniforms(j,r,ee,H,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Cv.upload(K,en(v),j,_e)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Cv.upload(K,en(v),j,_e),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(K,`center`,i.center),A.setValue(K,`modelViewMatrix`,i.modelViewMatrix),A.setValue(K,`normalMatrix`,i.normalMatrix),A.setValue(K,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];st.update(n,w),st.bind(n,w)}}return w}function rn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=J.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),J.get(e.texture).__webglTexture=t,J.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=J.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=J.get(e);if(o.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(K.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,q.viewport(I),q.scissor(L),q.setScissorTest(R),P=-1;return}if(o.__webglFramebuffer===void 0)_e.setupRenderTarget(e);else if(o.__hasExternalTextures)_e.rebindTextures(e,J.get(e.texture).__webglTexture,J.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&J.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);_e.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=J.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&_e.useMultisampledRTT(e)===!1?J.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else I.copy(U).multiplyScalar(ee).floor(),L.copy(re).multiplyScalar(ee).floor(),R=ie;if(n!==0&&(r=O),q.bindFramebuffer(K.FRAMEBUFFER,r)&&q.drawBuffers(e,r),q.viewport(I),q.scissor(L),q.setScissorTest(R),i){let r=J.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=J.get(e.textures[t]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=J.get(e.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,t.__webglTexture,n)}P=-1};function an(e){let t=J.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=he.textureFormatReadable(e.format),t.__typeReadable=he.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ma(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){q.bindFramebuffer(K.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let u=an(o);if(u.__formatReadable===!1){ma(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ma(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&K.readPixels(t,n,r,i,at.convert(c),at.convert(l),a)}finally{let e=N===null?null:J.get(N).__webglFramebuffer;q.bindFramebuffer(K.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=J.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){q.bindFramebuffer(K.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+s);let d=an(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.bufferData(K.PIXEL_PACK_BUFFER,a.byteLength,K.STREAM_READ),K.readPixels(t,n,r,i,at.convert(l),at.convert(u),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let p=N===null?null:J.get(N).__webglFramebuffer;q.bindFramebuffer(K.FRAMEBUFFER,p);let m=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await ga(K,m,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,f),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,a),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(f),K.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;_e.setTexture2D(e,0),K.copyTexSubImage2D(K.TEXTURE_2D,n,0,0,o,s,i,a),q.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=at.convert(t.format),_=at.convert(t.type),v;t.isData3DTexture?(_e.setTexture3D(t,0),v=K.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(_e.setTexture2DArray(t,0),v=K.TEXTURE_2D_ARRAY):(_e.setTexture2D(t,0),v=K.TEXTURE_2D),q.activeTexture(K.TEXTURE0),q.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,t.flipY),q.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),q.pixelStorei(K.UNPACK_ALIGNMENT,t.unpackAlignment);let y=q.getParameter(K.UNPACK_ROW_LENGTH),b=q.getParameter(K.UNPACK_IMAGE_HEIGHT),x=q.getParameter(K.UNPACK_SKIP_PIXELS),S=q.getParameter(K.UNPACK_SKIP_ROWS),C=q.getParameter(K.UNPACK_SKIP_IMAGES);q.pixelStorei(K.UNPACK_ROW_LENGTH,h.width),q.pixelStorei(K.UNPACK_IMAGE_HEIGHT,h.height),q.pixelStorei(K.UNPACK_SKIP_PIXELS,l),q.pixelStorei(K.UNPACK_SKIP_ROWS,u),q.pixelStorei(K.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=J.get(e),r=J.get(t),h=J.get(n.__renderTarget),g=J.get(r.__renderTarget);q.bindFramebuffer(K.READ_FRAMEBUFFER,h.__webglFramebuffer),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,J.get(e).__webglTexture,i,d+n),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,J.get(t).__webglTexture,a,m+n)),K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.DEPTH_BUFFER_BIT,K.NEAREST);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||J.has(e)){let n=J.get(e),r=J.get(t);q.bindFramebuffer(K.READ_FRAMEBUFFER,k),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,n.__webglTexture,i),T?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,r.__webglTexture,a),i===0?T?K.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):K.copyTexSubImage2D(v,a,f,p,l,u,o,s):K.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,K.COLOR_BUFFER_BIT,K.NEAREST);q.bindFramebuffer(K.READ_FRAMEBUFFER,null),q.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?K.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):K.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):K.texSubImage2D(K.TEXTURE_2D,a,f,p,o,s,g,_,h);q.pixelStorei(K.UNPACK_ROW_LENGTH,y),q.pixelStorei(K.UNPACK_IMAGE_HEIGHT,b),q.pixelStorei(K.UNPACK_SKIP_PIXELS,x),q.pixelStorei(K.UNPACK_SKIP_ROWS,S),q.pixelStorei(K.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&K.generateMipmap(v),q.unbindTexture()},this.initRenderTarget=function(e){J.get(e).__webglFramebuffer===void 0&&_e.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?_e.setTextureCube(e,0):e.isData3DTexture?_e.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_e.setTexture2DArray(e,0):_e.setTexture2D(e,0),q.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,q.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return oa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=po._getDrawingBufferColorSpace(e),t.unpackColorSpace=po._getUnpackColorSpace()}},s4={type:`change`},c4={type:`start`},l4={type:`end`},u4=new ud,d4=new mu,f4=Math.cos(70*io.DEG2RAD),p4=new Z,m4=2*Math.PI,h4={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},g4=1e-6,_4=class extends t_{constructor(e,t=null){super(e,t),this.state=h4.NONE,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:tn.ROTATE,MIDDLE:tn.DOLLY,RIGHT:tn.PAN},this.touches={ONE:nn.ROTATE,TWO:nn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new ao,this._lastTargetPosition=new Z,this._quat=new ao().setFromUnitVectors(e.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new xg,this._sphericalDelta=new xg,this._scale=1,this._panOffset=new Z,this._rotateStart=new X,this._rotateEnd=new X,this._rotateDelta=new X,this._panStart=new X,this._panEnd=new X,this._panDelta=new X,this._dollyStart=new X,this._dollyEnd=new X,this._dollyDelta=new X,this._dollyDirection=new Z,this._mouse=new X,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=y4.bind(this),this._onPointerDown=v4.bind(this),this._onPointerUp=b4.bind(this),this._onContextMenu=e3.bind(this),this._onMouseWheel=C4.bind(this),this._onKeyDown=w4.bind(this),this._onTouchStart=T4.bind(this),this._onTouchMove=E4.bind(this),this._onMouseDown=x4.bind(this),this._onMouseMove=S4.bind(this),this._interceptControlDown=t3.bind(this),this._interceptControlUp=n3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=h4.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(s4),this.update(),this.state=h4.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;p4.copy(t).sub(this.target),p4.applyQuaternion(this._quat),this._spherical.setFromVector3(p4),this.autoRotate&&this.state===h4.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=m4:n>Math.PI&&(n-=m4),r<-Math.PI?r+=m4:r>Math.PI&&(r-=m4),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(p4.setFromSpherical(this._spherical),p4.applyQuaternion(this._quatInverse),t.copy(this.target).add(p4),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=p4.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new Z(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new Z(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=p4.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(u4.origin.copy(this.object.position),u4.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(u4.direction))<f4?this.object.lookAt(this.target):(d4.setFromNormalAndCoplanarPoint(this.object.up,this.target),u4.intersectPlane(d4,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>g4||8*(1-this._lastQuaternion.dot(this.object.quaternion))>g4||this._lastTargetPosition.distanceToSquared(this.target)>g4?(this.dispatchEvent(s4),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?m4/60/60*this.autoRotateSpeed:m4/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){p4.setFromMatrixColumn(t,0),p4.multiplyScalar(-e),this._panOffset.add(p4)}_panUp(e,t){this.screenSpacePanning===!0?p4.setFromMatrixColumn(t,1):(p4.setFromMatrixColumn(t,0),p4.crossVectors(this.object.up,p4)),p4.multiplyScalar(e),this._panOffset.add(p4)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;p4.copy(r).sub(this.target);let i=p4.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(m4*this._rotateDelta.x/t.clientHeight),this._rotateUp(m4*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(m4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-m4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(m4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-m4*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(m4*this._rotateDelta.x/t.clientHeight),this._rotateUp(m4*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new X,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function v4(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function y4(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function b4(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(l4),this.state=h4.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function x4(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case tn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=h4.DOLLY;break;case tn.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=h4.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=h4.ROTATE}break;case tn.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=h4.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=h4.PAN}break;default:this.state=h4.NONE}this.state!==h4.NONE&&this.dispatchEvent(c4)}function S4(e){switch(this.state){case h4.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case h4.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case h4.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function C4(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===h4.NONE&&(e.preventDefault(),this.dispatchEvent(c4),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(l4))}function w4(e){this.enabled!==!1&&this._handleKeyDown(e)}function T4(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case nn.ROTATE:if(this.enableRotate===!1){this.state=h4.NONE;break}this._handleTouchStartRotate(e),this.state=h4.TOUCH_ROTATE;break;case nn.PAN:if(this.enablePan===!1){this.state=h4.NONE;break}this._handleTouchStartPan(e),this.state=h4.TOUCH_PAN;break;default:this.state=h4.NONE}break;case 2:switch(this.touches.TWO){case nn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=h4.TOUCH_DOLLY_PAN;break;case nn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=h4.TOUCH_DOLLY_ROTATE;break;default:this.state=h4.NONE}break;default:this.state=h4.NONE}this.state!==h4.NONE&&this.dispatchEvent(c4)}function E4(e){switch(this._trackPointer(e),this.state){case h4.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case h4.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case h4.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case h4.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=h4.NONE}}function e3(e){this.enabled!==!1&&e.preventDefault()}function t3(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function n3(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var r3=264;function i3(e){let t=[];for(let n=0;n<Math.min(e.length,256);n++){let r=e.charCodeAt(n);t.push(r>=97&&r<=122?(r-97)*22/r3:1)}return t}function a3(e,t){let n=e.values&&e.values.length?e.values:i3(e.pattern??``);if(!n.length||!Number.isFinite(t))return 1;let r=e.fps&&e.fps>0?e.fps:10;return n[Math.floor(Math.max(0,t)*r)%n.length]}var o3=.1;function s3(e,t,n=o3){return e<=1||!Number.isFinite(t)||!(n>0)?0:Math.floor(Math.max(0,t)/n)%e}function c3(e,t,n){if(!(n>0)||!Number.isFinite(e)||!Number.isFinite(t))return 0;let r=-e*t/n,i=r-Math.floor(r);return i>=1?0:i}function l3(e,t){let n=e=>Math.sin(t*e);switch(e){case 1:return .7+.3*n(2);case 2:return .7+.3*n(8);case 3:return .5+.5*n(2);case 4:return .5+.5*n(8);case 9:return n(4)>0?1:.08;case 10:return n(16)>0?1:.08;case 11:return n(36)>0?1:.08;case 12:return .8+.2*n(13)*n(31);case 13:return .75+.25*n(37)*n(53);default:return 1}}var u3=.6,d3=3,f3=.4,p3=8,m3=(e,t,n)=>e<t?t:e>n?n:e,h3=e=>Math.hypot(e[0]??0,e[1]??0,e[2]??0);function g3(e,t,n){let r=2*(e+t);if(!(r>0)||!Number.isFinite(n))return 0;let i=(n%r+r)%r;return i<e?i/e:i<e+t?1:i<2*e+t?1-(i-e-t)/e:0}var _3=[0,0,0];function v3(e,t){if(e.kind===`rotating`){let n=e.rot_delta??_3;return{offset:_3,rot:[n[0]*t,n[1]*t,n[2]*t]}}let n=e.speed>0?e.speed:100,r=m3(e.wait,u3,d3);if(e.open_offset){let i=g3(m3(h3(e.open_offset)/n,f3,p3),r,t)*(e.start_open?-1:1);return{offset:[e.open_offset[0]*i,e.open_offset[1]*i,e.open_offset[2]*i],rot:_3}}if(e.rot_delta){let i=g3(m3(h3(e.rot_delta)/n,f3,p3),r,t)*(e.start_open?-1:1);return{offset:_3,rot:[e.rot_delta[0]*i,e.rot_delta[1]*i,e.rot_delta[2]*i]}}return{offset:_3,rot:_3}}function y3(e,t,n){let r=e.points;if(!r.length)return _3;if(r.length===1)return r[0];let i=r.map((e,t)=>t);if(e.looped)i.push(0);else for(let e=r.length-2;e>=0;e--)i.push(e);let a=t>0?t:100,o=[],s=0;for(let t=0;t+1<i.length;t++){let n=i[t],c=i[t+1],l=e.speeds[c];l&&l>0&&(a=l);let u=m3(b3(r[n],r[c])/a,.05,60),d=m3(e.waits[c]??0,0,d3);o.push({from:n,to:c,travel:u,wait:d}),s+=u+d}if(!(s>0)||!Number.isFinite(n))return r[0];let c=(n%s+s)%s;for(let e of o){if(c<e.travel){let t=c/e.travel,n=r[e.from],i=r[e.to];return[n[0]+(i[0]-n[0])*t,n[1]+(i[1]-n[1])*t,n[2]+(i[2]-n[2])*t]}if((c-=e.travel)<e.wait)return r[e.to];c-=e.wait}return r[0]}function b3(e,t){return Math.hypot((t[0]??0)-(e[0]??0),(t[1]??0)-(e[1]??0),(t[2]??0)-(e[2]??0))}function x3(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}function S3(e,t,n){let r=new Uint8Array(n),i=0,a=t;for(;i<n;){let t=e[a++];if(t===void 0)return null;if(t!==0){r[i++]=t;continue}let o=e[a++];if(o===void 0||o===0)return null;i+=Math.min(o,n-i)}return r}var C3=class{d;vis;leafCount;cache=new Map;constructor(e){this.d=e,this.vis=x3(e.visibility),this.leafCount=Math.floor(e.leaves.length/4)}leafAt(e,t,n){let{nodes:r,planes:i}=this.d,a=Math.floor(r.length/3),o=this.d.headnode;for(let s=0;s<=a;s++){if(o<0){let e=-1-o;return e<this.leafCount?e:-1}if(o>=a)return-1;let s=r[o*3],c=s*4;if(c+3>=i.length||s<0)return-1;let l=i[c]*e+i[c+1]*t+i[c+2]*n-i[c+3];o=r[o*3+(l<0?2:1)]}return-1}contentsOf(e){return this.d.leaves[e*4]??-2}facesVisibleFrom(e){if(e<0)return null;if(this.cache.has(e))return this.cache.get(e);let t=this.compute(e);return this.cache.size>96&&this.cache.delete(this.cache.keys().next().value),this.cache.set(e,t),t}compute(e){let{leaves:t,marksurfaces:n,visleafs:r,world_face_count:i,world_first_face:a}=this.d,o=t[e*4+1];if(e===0||o<0||r<=0||this.vis.length===0||r+1>this.leafCount)return null;let s=S3(this.vis,o,Math.ceil(r/8));if(!s)return null;let c=new Uint8Array(Math.max(0,i)),l=e=>{let r=t[e*4+2],i=t[e*4+3];for(let e=0;e<i;e++){let t=n[r+e];if(t===void 0)continue;let i=t-a;i>=0&&i<c.length&&(c[i]=1)}};l(e);for(let e=0;e<r;e++)s[e>>3]&1<<(e&7)&&l(e+1);return c}predicate(e){if(!e)return null;let t=this.d.world_first_face;return n=>{let r=n-t;return r<0||r>=e.length||e[r]===1}}},w3=1e5,T3=4e5;function E3(e,t=w3,n=T3,r=12){let i=[],a=Math.min(Math.max(0,e),n),o=0;for(;o<a&&i.length<r;){let e=Math.min(t,a-o);i.push({offset:o,limit:e}),o+=e}return i}var e6=class{windowSize;maxTriangles;maxWindows;loaded=0;total=0;windows=0;cursor=0;finished=!1;capped=!1;truncated=!1;constructor(e=w3,t=T3,n=12){this.windowSize=e,this.maxTriangles=t,this.maxWindows=n}next(){return this.finished||this.cursor===null?null:this.windows>=this.maxWindows||this.loaded>=this.maxTriangles?(this.finished=!0,this.capped=!0,null):{offset:this.cursor,limit:Math.min(this.windowSize,this.maxTriangles-this.loaded)}}accept(e){this.windows++,this.loaded+=Math.max(0,e.triangles),this.total=Math.max(this.total,e.total_triangles),this.truncated||=e.truncated;let t=e.next_offset!==null&&e.next_offset>e.offset;e.next_offset===null||!t||e.triangles<=0?(this.cursor=null,this.finished=!0):this.cursor=e.next_offset}cancel(){this.finished=!0,this.cursor=null}progress(){let e=this.total,t=Math.min(e,this.maxTriangles);return{loaded:this.loaded,total:e,windows:this.windows,planned:e>0?E3(e,this.windowSize,this.maxTriangles,this.maxWindows).length:0,done:this.finished,capped:this.capped,truncated:this.truncated,fraction:this.finished&&!this.capped?1:t>0?Math.min(1,this.loaded/t):0}}};function t6(e){let t=new Float32Array(e.length-e.length%3);for(let n=0;n+2<e.length;n+=3)t[n]=e[n],t[n+1]=e[n+2],t[n+2]=-e[n+1];return t}var n6=67108864;function r6(e){return mt(e.origin[0],e.origin[1],e.origin[2])}function i6(e){let t=(e??``).trim();if(!t)return{ok:!1,reason:`noFile`};if(t.startsWith(`!`)||t.startsWith(`#`))return{ok:!1,reason:`sentence`};let n=t.replace(/\\/g,`/`).replace(/^\/+/,``);return{ok:!0,rel:/^sound\//i.test(n)?n:`sound/${n}`}}var a6=.06;function o6(e){let t=Math.max(2,e);return{refDistance:Math.max(1,t*a6),maxDistance:t,rolloffFactor:1}}function s6(e,t){return t===null||e<t}function c6(e,t){return Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])}function l6(e){if(e.silenced)return 0;let t=e.radius===null?1:function(e,t){let n=Math.min(Math.max(e,t.refDistance),t.maxDistance),r=t.maxDistance-t.refDistance;return r<=0?1:Math.min(1,Math.max(0,1-t.rolloffFactor*(n-t.refDistance)/r))}(e.distance,o6(e.radius));return u6(e.volume)*t*u6(e.master)}var u6=e=>Number.isFinite(e)?Math.min(1,Math.max(0,e)):0;function d6(e,t=-60){return e>0?u6((20*Math.log10(e)-t)/-t):0}function f6(e){if(!e.length)return 0;let t=0;for(let n=0;n<e.length;n++){let r=((e[n]??128)-128)/128;t+=r*r}return Math.sqrt(t/e.length)}function p6(e,t){return t.preview===null?t.muteAll?!1:t.solo.size>0?t.solo.has(e):!t.muted.has(e):e===t.preview}function m6(e,t){return t<=0?[]:[...e].sort((e,t)=>e.distance-t.distance||e.id-t.id).slice(0,t).map(e=>e.id)}function h6(e,t,n){let r=e[0];if(!r||!(t>0))return null;let i=r.start_sample/t;if(!(i>=0)||n>0&&i>=n)return null;if(r.end_sample===null)return{start:i,end:0};let a=r.end_sample/t;return a>i?{start:i,end:n>0?Math.min(a,n):a}:{start:i,end:0}}var g6=class{maxBytes;map=new Map;clock=0;constructor(e){this.maxBytes=e}get size(){return this.map.size}get bytes(){let e=0;for(let t of this.map.values())e+=t.bytes;return e}has(e){return this.map.has(e)}get(e){let t=this.map.get(e);if(t)return t.used=++this.clock,t.value}put(e,t,n,r=()=>!1){return this.map.set(e,{value:t,bytes:n,used:++this.clock}),this.trim(r,e)}trim(e=()=>!1,t){let n=[],r=this.bytes;if(r<=this.maxBytes)return n;let i=[...this.map.entries()].sort((e,t)=>e[1].used-t[1].used);for(let[a,o]of i){if(r<=this.maxBytes)break;a===t||e(a)||(this.map.delete(a),r-=o.bytes,n.push(a))}return n}clear(){this.map.clear()}};function _6(e){let t=e.indexOf(`,`);if(!e.startsWith(`data:`)||t<0)throw Error(`data URL inválida`);let n=atob(e.slice(t+1)),r=new Uint8Array(n.length);for(let e=0;e<n.length;e++)r[e]=n.charCodeAt(e);return r.buffer}function v6(e){return e*137.508%360}var y6=e=>e instanceof Error?e.message:typeof e==`string`?e:JSON.stringify(e),b6=class{sources;backend;ctx=null;master=null;disposed=!1;masterVolume=.8;muteAll=!1;repeatAll=!0;maxVoices=16;mutes=new Set;solos=new Set;preview=null;byId=new Map;rt=new Map;probes=new Map;cache;loading=new Map;failed=new Map;pending=[];activeLoads=0;probeAbort=!1;listener={pos:[0,0,0],fwd:[0,0,-1],up:[0,1,0]};lastSelect=-1/0;changed=null;constructor(e,t,n=n6){this.sources=e,this.backend=t,this.cache=new g6(n);for(let t of e){this.byId.set(t.id,t),this.rt.set(t.id,{voice:null,done:!1,loading:!1,level:0});let e=i6(t.file);e.ok||this.failed.set(this.keyOf(t),{code:e.reason})}}get enabled(){return this.ctx!==null&&!this.disposed}get contextState(){return this.ctx?.state??null}onChange(e){this.changed=e}async enable(){if(!this.disposed){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)throw Error(`Web Audio indisponível`);this.ctx=new e({latencyHint:`interactive`}),this.master=this.ctx.createGain(),this.master.gain.value=this.muteAll?0:this.masterVolume,this.master.connect(this.ctx.destination)}this.probe(),this.ctx.state===`suspended`&&await this.ctx.resume(),this.lastSelect=-1/0,this.changed?.()}}async pause(){this.ctx&&this.ctx.state===`running`&&await this.ctx.suspend(),this.changed?.()}dispose(){if(this.disposed)return;this.disposed=!0,this.probeAbort=!0;for(let e of[...this.rt.keys()])this.stopVoice(e,!0);this.pending.length=0,this.cache.clear(),this.loading.clear(),this.probes.clear(),this.master?.disconnect();let e=this.ctx;this.ctx=null,this.master=null,e&&e.state!==`closed`&&e.close().catch(()=>void 0),this.changed=null}setMasterVolume(e){this.masterVolume=u6(e),this.applyMaster()}getMasterVolume(){return this.masterVolume}setMuteAll(e){this.muteAll=e,this.applyMaster(),this.lastSelect=-1/0}isMuteAll(){return this.muteAll}setRepeatAll(e){this.repeatAll=e;for(let e of this.rt.values())e.done=!1;for(let e of this.rt.keys())this.stopVoice(e);this.lastSelect=-1/0}isRepeatAll(){return this.repeatAll}setMaxVoices(e){this.maxVoices=Math.max(1,Math.floor(e)),this.lastSelect=-1/0}setMuted(e,t){t?this.mutes.add(e):this.mutes.delete(e),this.lastSelect=-1/0}setSolo(e,t){t?this.solos.add(e):this.solos.delete(e),this.lastSelect=-1/0}setPreview(e){if(this.preview===e)return;let t=this.preview;if(this.preview=e,t!==null&&this.stopVoice(t),e!==null){let t=this.rt.get(e);t&&(t.done=!1),this.stopVoice(e)}this.lastSelect=-1/0}getPreview(){return this.preview}isMuted(e){return this.mutes.has(e)}isSolo(e){return this.solos.has(e)}applyMaster(){this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.muteAll?0:this.masterVolume,this.ctx.currentTime,.02)}mix(){return{muted:this.mutes,solo:this.solos,preview:this.preview,muteAll:this.muteAll}}update(e,t,n,r){this.listener={pos:e,fwd:t,up:n};let i=this.ctx;if(!i||this.disposed)return;let a=i.listener;if(a.positionX)a.positionX.value=e[0],a.positionY.value=e[1],a.positionZ.value=e[2],a.forwardX.value=t[0],a.forwardY.value=t[1],a.forwardZ.value=t[2],a.upX.value=n[0],a.upY.value=n[1],a.upZ.value=n[2];else{let r=a;r.setPosition(e[0],e[1],e[2]),r.setOrientation(t[0],t[1],t[2],n[0],n[1],n[2])}r-this.lastSelect>=100&&(this.lastSelect=r,this.reselect())}distanceTo(e){return c6(this.listener.pos,r6(e))}reselect(){if(!this.ctx||this.ctx.state!==`running`)return;let e=this.mix(),t=[];for(let n of this.sources){if(this.unavailableOf(n))continue;let r=this.preview===n.id;if(!p6(n.id,e)||n.startSilent&&!r&&!this.solos.has(n.id)||this.rt.get(n.id).done&&!r)continue;let i=r||n.radius===null?0:this.distanceTo(n);(r||s6(i,n.radius))&&t.push({id:n.id,distance:i})}let n=new Set(m6(t,this.maxVoices));for(let e of this.rt.keys())n.has(e)||this.stopVoice(e);for(let e of n)this.ensureVoice(e)}ensureVoice(e){let t=this.byId.get(e),n=this.rt.get(e);if(n.voice||n.loading)return;let r=i6(t.file);if(!r.ok)return;let i=this.cache.get(r.rel);i?this.startVoice(t,n,r.rel,i):(n.loading=!0,this.load(r.rel).then(e=>{n.loading=!1,this.disposed||(this.changed?.(),`buffer`in e&&(this.lastSelect=-1/0))}))}startVoice(e,t,n,r){let i=this.ctx,a=this.master;if(!i||!a||t.voice)return;let o=e.radius===null||this.preview===e.id,s=i.createBufferSource();s.buffer=r.buffer;let c=h6(r.info.loops,r.info.sample_rate,r.info.duration_secs);(c!==null||this.repeatAll||this.preview===e.id)&&(s.loop=!0,c&&(s.loopStart=c.start,s.loopEnd=c.end));let l=i.createGain();l.gain.value=0;let u=i.createAnalyser();u.fftSize=256;let d=null;if(s.connect(l),o)l.connect(u);else{let t=o6(e.radius);d=i.createPanner(),d.panningModel=`HRTF`,d.distanceModel=`linear`,d.refDistance=t.refDistance,d.maxDistance=t.maxDistance,d.rolloffFactor=t.rolloffFactor;let[n,r,a]=r6(e);d.positionX.value=n,d.positionY.value=r,d.positionZ.value=a,l.connect(d),d.connect(u)}u.connect(a);let f={src:s,gain:l,panner:d,analyser:u,data:new Uint8Array(u.fftSize),flat:o,rel:n,ended:!1};s.onended=()=>{f.ended=!0,t.voice===f&&(t.voice=null,t.done=!s.loop,this.disconnect(f),this.changed?.())},t.voice=f,l.gain.setTargetAtTime(u6(e.volume),i.currentTime,.03),s.start(),this.changed?.()}stopVoice(e,t=!1){let n=this.rt.get(e),r=n?.voice;if(!n||!r)return;n.voice=null,n.level=0;let i=this.ctx;if(r.src.onended=null,i&&!t){r.gain.gain.cancelScheduledValues(i.currentTime),r.gain.gain.setTargetAtTime(0,i.currentTime,.015);try{r.src.stop(i.currentTime+.08)}catch{}r.src.onended=()=>this.disconnect(r)}else{try{r.src.stop()}catch{}this.disconnect(r)}}disconnect(e){e.src.onended=null;try{e.src.disconnect(),e.gain.disconnect(),e.panner?.disconnect(),e.analyser.disconnect()}catch{}}keyOf(e){let t=i6(e.file);return t.ok?t.rel:`#${e.id}`}unavailableOf(e){let t=i6(e.file);return t.ok?this.failed.get(t.rel)??this.probes.get(t.rel)?.fail:{code:t.reason}}enqueue(e){return new Promise((t,n)=>{let r=()=>{this.activeLoads++,e().then(t,n).finally(()=>{this.activeLoads--,this.pending.shift()?.()})};this.activeLoads<2?r():this.pending.push(r)})}async inspect(e){let t=this.probes.get(e),n;if(t)return t;try{let t=await this.backend.analyze(e);n=t.playable?{info:t}:{info:t,fail:{code:`codec`,detail:t.codec}}}catch(e){n={fail:{code:`missing`,detail:y6(e)}}}return this.disposed||(this.probes.set(e,n),n.fail&&this.failed.set(e,n.fail)),n}probe(){this.probeStarted||this.disposed||(this.probeStarted=!0,this.probeAll())}probeStarted=!1;async probeAll(){let e=[];for(let t of this.sources){let n=i6(t.file);if(n.ok&&!e.includes(n.rel)&&e.push(n.rel),e.length>=400)break}for(let t of e){if(this.probeAbort||this.disposed)return;this.probes.has(t)||await this.enqueue(()=>this.inspect(t)),this.changed?.()}}load(e){let t=this.loading.get(e);if(t)return t;let n=this.enqueue(async()=>{let t=await this.inspect(e);if(t.fail||!t.info)return t.fail??{code:`missing`};let n=this.ctx,r;if(!n||this.disposed)return{code:`decode`};try{r=await this.backend.read(e)}catch(t){let n={code:/grande|large|exceed|limite/i.test(y6(t))?`tooBig`:`missing`,detail:y6(t)};return this.failed.set(e,n),n}try{let i=await n.decodeAudioData(r),a={buffer:i,info:t.info};return this.disposed||this.cache.put(e,a,i.length*i.numberOfChannels*4,e=>this.isPlaying(e)),a}catch(t){let n={code:`decode`,detail:y6(t)};return this.failed.set(e,n),n}});return this.loading.set(e,n),n.finally(()=>this.loading.delete(e)),n}isPlaying(e){for(let t of this.rt.values())if(t.voice?.rel===e)return!0;return!1}states(){let e=this.mix(),t=[];for(let n of this.sources){let r=this.rt.get(n.id),i=this.unavailableOf(n),a=i6(n.file),o=a.ok?this.probes.get(a.rel):void 0,s=this.distanceTo(n),c=this.preview===n.id,l=!p6(n.id,e)||n.startSilent&&!c&&!this.solos.has(n.id),u=l6({volume:n.volume,distance:c?0:s,radius:c?null:n.radius,master:this.masterVolume,silenced:l}),d=0;r.voice&&!r.voice.ended&&(r.voice.analyser.getByteTimeDomainData(r.voice.data),d=d6(f6(r.voice.data))),r.level=d;let f=i?`unavailable`:r.voice?`playing`:r.loading?`loading`:r.done?`done`:`idle`;t.push({id:n.id,status:f,reason:i,distance:s,inRange:s6(s,n.radius),gain:u,muted:this.mutes.has(n.id),solo:this.solos.has(n.id),silenced:l,previewing:c,level:d,loops:o?.info?h6(o.info.loops,o.info.sample_rate,o.info.duration_secs)!==null:!1,duration:o?.info?.duration_secs??null})}return t}activeCount(){let e=0;for(let t of this.rt.values())t.voice&&e++;return e}cacheBytes(){return this.cache.bytes}},x6={1:4176208,2:5012723,3:0xf0883e},S6=e=>new Q().setRGB((e[0]??0)/255,(e[1]??0)/255,(e[2]??0)/255,Ei);function C6(e){let t=document.createElement(`canvas`);t.width=64,t.height=64;let n=t.getContext(`2d`);n&&e(n);let r=new up(t);return r.colorSpace=Ei,r}function w6(e,t){e.fillStyle=`rgba(13,17,23,0.82)`,e.beginPath(),e.arc(32,32,29,0,Math.PI*2),e.fill(),e.lineWidth=3,e.strokeStyle=t,e.stroke()}function T6(){return C6(e=>{w6(e,`#58a6ff`),e.fillStyle=`#e6edf3`,e.beginPath(),e.moveTo(17,27),e.lineTo(26,27),e.lineTo(36,19),e.lineTo(36,45),e.lineTo(26,37),e.lineTo(17,37),e.closePath(),e.fill(),e.strokeStyle=`#e6edf3`,e.lineWidth=3,e.beginPath(),e.arc(37,32,8,-.9,.9),e.stroke(),e.beginPath(),e.arc(37,32,14,-.9,.9),e.stroke()})}function E6(){return C6(e=>{e.lineWidth=4,e.strokeStyle=`#ffffff`,e.beginPath(),e.arc(32,32,28,0,Math.PI*2),e.stroke()})}function eb(){return C6(e=>{w6(e,`#d29922`),e.strokeStyle=`#e6edf3`,e.lineWidth=3,e.strokeRect(20,20,24,24),e.beginPath(),e.moveTo(20,32),e.lineTo(44,32),e.moveTo(32,20),e.lineTo(32,44),e.stroke()})}function tb(){return C6(e=>{w6(e,`#f2c14e`),e.strokeStyle=`#f2c14e`,e.lineWidth=3,e.beginPath();for(let t=0;t<4;t++){let n=t*Math.PI/4;e.moveTo(32-Math.cos(n)*18,32-Math.sin(n)*18),e.lineTo(32+Math.cos(n)*18,32+Math.sin(n)*18)}e.stroke()})}var nb=e=>e.map(e=>Math.round(e)).join(` `),rb=class{group=new rc;unit;hullGroups=new Map;hullShared={fill:new Map,wire:new Map};volumeGroup=null;volumeMaterials=[];categories=new Map;volumesTruncated=!1;volumesVisible=!1;groups={lights:new rc,sprites:new rc,sounds:new rc,decals:new rc,routes:new rc};lightMesh=null;lights=[];lightColors=[];lightStyleIdx=[];lastLightFrame=-1;styleDefsSeen=null;styleById=new Map;spriteInsts=[];spriteBanks=new Map;spriteRequested=new Set;icons;disposables=[];pickables=[];visibility={lights:!1,sprites:!1,sounds:!1,decals:!1,routes:!1,volumes:!1};ambients=[];soundGroup=null;soundMarkers=[];soundVisible=!1;radiusBall;counts={lights:0,sprites:0,sounds:0,decals:0,routes:0,volumes:0};constructor(e,t){this.unit=t,this.group.name=`overlays`,this.icons={speaker:T6(),decal:eb(),spark:tb()},this.disposables.push(this.icons.speaker,this.icons.decal,this.icons.spark);for(let e of Object.values(this.groups))e.visible=!1,this.group.add(e);let n=new dd({color:5809919,wireframe:!0,transparent:!0,opacity:.35,depthWrite:!1,fog:!1});this.radiusBall=new Cd(new Cp(1,24,14),n),this.radiusBall.visible=!1,this.disposables.push(this.radiusBall.geometry,n),this.group.add(this.radiusBall),this.buildScene(e)}buildScene(e){let t=e.scene.entities,n=[],r=0;for(let e of t)e.type===`light`?n.length<4e3&&n.push(e):e.type===`ambient`?(this.ambients.length<300&&this.ambients.push(e),r++<1500&&this.addIconMarker(`sounds`,this.icons.speaker,e,e.origin,2.2)):e.type===`decal`?r++<1500&&this.addIconMarker(`decals`,this.icons.decal,e,e.origin,1.6):e.type===`sprite`&&this.spriteInsts.length<600&&this.addSprite(e);this.buildLights(n),this.buildRoutes(e),this.counts.lights=n.length,this.counts.sprites=this.spriteInsts.length,this.counts.sounds=this.groups.sounds.children.length,this.counts.decals=this.groups.decals.children.length,this.counts.routes=e.scene.routes.filter(e=>e.points.length>1).length}buildLights(e){if(!e.length)return;this.lights=e;let t=new Cp(1,10,8),n=new dd({color:0xffffff,fog:!1}),r=new lf(t,n,e.length);r.instanceMatrix.setUsage(ia);let i=new ns,a=new ao,o=new Z;e.forEach((e,t)=>{let[n,s,c]=mt(e.origin[0],e.origin[1],e.origin[2]),l=this.unit*Math.max(.7,Math.min(1.8,Math.sqrt(Math.max(e.brightness,1)/200)));i.compose(new Z(n,s,c),a,o.set(l,l,l)),r.setMatrixAt(t,i);let u=S6(e.color);this.lightColors.push(u),r.setColorAt(t,u),this.lightStyleIdx.push(e.style)}),r.instanceMatrix.needsUpdate=!0,r.instanceColor&&r.instanceColor.setUsage(aa),r.frustumCulled=!1,this.lightMesh=r,this.groups.lights.add(r),this.disposables.push(t,n,r),this.pickables.push(r)}addIconMarker(e,t,n,r,i){let a=new _u({map:t,depthTest:!1,transparent:!0,fog:!1}),o=new id(a),[s,c,l]=mt(r[0]??0,r[1]??0,r[2]??0);o.position.set(s,c,l),o.scale.setScalar(this.unit*i*2),o.renderOrder=20,o.userData.pick=n,this.groups[e].add(o),this.disposables.push(a),this.pickables.push(o)}addSprite(e){let t=new _u({map:this.icons.spark,transparent:!0,depthWrite:!1,fog:!1}),n=new id(t),[r,i,a]=mt(e.origin[0],e.origin[1],e.origin[2]);n.position.set(r,i,a),n.scale.setScalar(this.unit*3),n.renderOrder=15,n.userData.pick=e,this.groups.sprites.add(n),this.spriteInsts.push({ent:e,sprite:n,material:t,frameCount:1}),this.disposables.push(t),this.pickables.push(n),e.model&&this.spriteRequested.add(e.model)}buildRoutes(e){for(let t of e.scene.routes){if(t.points.length<2)continue;let e=[];for(let n of t.points)e.push(...mt(n[0],n[1],n[2]));t.looped&&e.push(...mt(t.points[0][0],t.points[0][1],t.points[0][2]));let n=new ou;n.setAttribute(`position`,new xl(e,3));let r=t.broken?0xf85149:0xf2c14e,i=new gf({color:r,depthTest:!1,transparent:!0,opacity:.9,fog:!1}),a=new wf(n,i);a.renderOrder=18,a.frustumCulled=!1;let o=new ou;o.setAttribute(`position`,new xl(e.slice(0,t.points.length*3),3));let s=new np({color:r,size:Math.max(4,this.unit*1.4),sizeAttenuation:!0,depthTest:!1,fog:!1}),c=new sp(o,s);c.renderOrder=19,c.frustumCulled=!1,this.groups.routes.add(a,c),this.disposables.push(n,i,o,s)}}spriteModels(){return[...this.spriteRequested]}setSpriteInfo(e,t){if(!t)return;let n=[];for(let e of t.frames)for(let t of e.images){if(n.length>=64)break;let e=new dh().load(t.png);e.colorSpace=Ei,n.push({tex:e,w:t.width,h:t.height}),this.disposables.push(e)}if(!n.length)return;let r=t.total_duration>0?n.length/t.total_duration:10;this.spriteBanks.set(e,{frames:n,additive:t.additive||t.tex_format===`additive`,alphaTest:t.tex_format===`alpha_test`,fps:r});for(let t of this.spriteInsts){if(t.ent.model!==e)continue;let n=this.spriteBanks.get(e),r=n.frames[0],i=t.ent,a=i.render.mode,o=n.additive||a===5||a===3;t.material.map=r.tex,t.material.blending=o?2:1,t.material.alphaTest=n.alphaTest?.5:0,t.material.opacity=a!==0&&i.render.amount>0?i.render.amount/255:1;let s=i.render.color;a!==0&&(s[0]||s[1]||s[2])&&t.material.color.copy(S6(s));let c=i.scale>0?i.scale:1;t.sprite.scale.set(r.w*c,r.h*c,1),t.frameCount=n.frames.length,t.material.needsUpdate=!0}}setVisible(e,t){this.visibility[e]=t,e===`volumes`?(this.volumesVisible=t,this.refreshVolumeVisibility()):this.groups[e].visible=t,t||(this.radiusBall.visible=!1)}isVisible(e){return this.visibility[e]}update(e,t,n,r){if(this.groups.sprites.visible)for(let t of this.spriteInsts){if(t.frameCount<2)continue;let n=this.spriteBanks.get(t.ent.model??``);if(!n)continue;let r=t.ent.framerate>0?t.ent.framerate:n.fps,i=Math.floor(e*r)%n.frames.length,a=n.frames[i];t.material.map!==a.tex&&(t.material.map=a.tex)}if(this.lightMesh&&this.groups.lights.visible){let i=Math.floor(e*10);i!==this.lastLightFrame&&(this.lastLightFrame=i,this.refreshLightColors(e,t,n,r))}this.radiusBall.visible&&this.radiusBall.scale.setScalar(this.radiusBall.userData.radius*(1+Math.sin(e*3)*.015))}invalidateLights(){this.lastLightFrame=-1}refreshLightColors(e,t,n,r){let i=this.lightMesh;this.styleDefsSeen!==t&&(this.styleDefsSeen=t,this.styleById=new Map(t.map(e=>[e.id,e])));let a=this.styleById,o=new Q;for(let t=0;t<this.lights.length;t++){let s=this.lightStyleIdx[t],c=1;if(r.has(s))c=.12;else if(n&&s!==0){let t=a.get(s);t&&(c=Math.min(1,a3(t,e)))}o.copy(this.lightColors[t]).multiplyScalar(.25+.75*c),i.setColorAt(t,o)}i.instanceColor&&(i.instanceColor.needsUpdate=!0)}addHullWindow(e,t){if(!t.indices.length||!t.positions.length)return;let n=this.hullGroups.get(e);n||(n=new rc,n.name=`hull${e}`,this.hullGroups.set(e,n),this.group.add(n));let r=x6[e]??0xffffff,i=this.hullShared.fill.get(e),a=this.hullShared.wire.get(e);i&&a||(i=new dd({color:r,transparent:!0,opacity:.1,side:2,depthWrite:!1,fog:!1}),a=new dd({color:r,wireframe:!0,transparent:!0,opacity:.5,depthWrite:!1,fog:!1}),this.hullShared.fill.set(e,i),this.hullShared.wire.set(e,a),this.disposables.push(i,a));let o=new ou;o.setAttribute(`position`,new vl(t6(t.positions),3)),o.setIndex(new vl(Uint32Array.from(t.indices),1)),o.computeBoundingSphere();let s=new Cd(o,i),c=new Cd(o,a);s.renderOrder=5,c.renderOrder=6,n.add(s,c),this.disposables.push(o)}clearHull(e){let t=this.hullGroups.get(e);if(!t)return;let n=new Set;for(let e of t.children)n.add(e.geometry);for(let e of n)e.dispose();this.group.remove(t),this.hullGroups.delete(e)}setHullVisible(e,t){let n=this.hullGroups.get(e);n&&(n.visible=t)}hullTriangles(e){let t=0;for(let n of this.hullGroups.get(e)?.children??[]){let r=n;r.material===this.hullShared.fill.get(e)&&(t+=(r.geometry.index?.count??0)/3)}return t}setVolumes(e){this.clearVolumes();let t=new rc;t.name=`volumes`,t.visible=this.volumesVisible,this.volumeGroup=t,this.group.add(t);let n=new Map(e.legend.map(e=>[e.kind,e])),r=new Map,i=(e,t)=>{let n=r.get(e);if(!n){let i=new Q(t);n={fill:new dd({color:i,transparent:!0,opacity:.2,side:2,depthWrite:!1,fog:!1}),edge:new gf({color:i,transparent:!0,opacity:.85,fog:!1})},r.set(e,n),this.volumeMaterials.push(n.fill,n.edge)}return n},a=(e,t,n)=>{let r=this.categories.get(e);return r||(r={key:e,label:t,color:n,count:0,on:!0,objects:[]},this.categories.set(e,r)),r},o=0;this.volumesTruncated=e.truncated;let s=(e,n,r,s,c)=>{let l=Math.floor(s.length/9);if(!l)return;if(o+l>2e5){this.volumesTruncated=!0;return}o+=l;let u=a(e,n,r),d=i(e,r),f=new Float32Array(l*9);for(let e=0;e<l*3;e++){let t=mt(s[e*3],s[e*3+1],s[e*3+2]);f[e*3]=t[0],f[e*3+1]=t[1],f[e*3+2]=t[2]}let p=new ou;p.setAttribute(`position`,new vl(f,3)),p.computeBoundingSphere();let m=new Cd(p,d.fill);if(m.renderOrder=7,c&&(m.userData.pick=c),m.userData.cat=e,t.add(m),u.objects.push(m),u.count++,this.disposables.push(p),l<=120){let e=new xp(p,25),n=new tp(e,d.edge);n.renderOrder=8,t.add(n),u.objects.push(n),this.disposables.push(e)}c&&this.pickables.push(m)};for(let t of e.volumes){let e=n.get(t.kind),r=e?.color??t.color,i=sb(t.kind,e?.label??t.kind_label),a=[`${i} · ${t.classname}`];t.targetname&&a.push(C(`vw.tip.name`,t.targetname)),t.target&&a.push(C(`vw.tip.target`,t.target)),t.message&&a.push(C(`vw.tip.message`,t.message)),s(`zone:${t.kind}`,i,r,t.positions,{title:t.label||t.classname,lines:a})}for(let t of e.invisible)s(`inv:${t.texture}`,t.texture,t.color,t.positions,{title:t.texture,lines:[C(`vw.tip.invisible`,t.faces)]});this.counts.volumes=[...this.categories.values()].reduce((e,t)=>e+t.count,0),this.refreshVolumeVisibility(),this.rebuildPickables()}volumeCategories(){return[...this.categories.values()].map(({key:e,label:t,color:n,count:r,on:i})=>({key:e,label:t,color:n,count:r,on:i}))}get volumesWereTruncated(){return this.volumesTruncated}setVolumeCategory(e,t){let n=this.categories.get(e);if(n){n.on=t;for(let e of n.objects)e.visible=t}}refreshVolumeVisibility(){this.volumeGroup&&(this.volumeGroup.visible=this.volumesVisible)}clearVolumes(){this.volumeGroup&&=(this.group.remove(this.volumeGroup),null);for(let e of this.categories.values())for(let t of e.objects)t.geometry?.dispose();for(let e of this.volumeMaterials)e.dispose();this.volumeMaterials.length=0,this.categories.clear(),this.counts.volumes=0,this.rebuildPickables()}rebuildPickables(){let e=e=>{let t=e;for(;t;){if(t===this.group)return!0;t=t.parent}return!1};for(let t=this.pickables.length-1;t>=0;t--)e(this.pickables[t])||this.pickables.splice(t,1)}pick(e){let t=this.pickables.filter(e=>ab(e,this.group)&&this.categories.get(e.userData.cat)?.on!==!1),n=t.filter(e=>e.userData.cat===void 0),r=t.filter(e=>e.userData.cat!==void 0),i=(n.length?e.intersectObjects(n,!1)[0]:void 0)??(r.length?e.intersectObjects(r,!1)[0]:void 0);if(!i)return null;if(i.object===this.lightMesh&&i.instanceId!==void 0){let e=this.lights[i.instanceId];return e?{kind:`light`,light:e,info:cb(e)}:null}let a=i.object.userData.pick;if(!a)return null;if(ib(a))return{kind:`volume`,info:a};let o=a;return o.type===`ambient`?{kind:`ambient`,ambient:o,info:lb(o)}:o.type===`sprite`?{kind:`sprite`,info:ub(o)}:{kind:`decal`,info:{title:o.classname,lines:[C(`vw.tip.decal`,o.texture??`—`),o.brush?C(`vw.tip.decalBrush`):C(`vw.tip.decalPoint`)]}}}showRadius(e){if(!e||e.radius===null||!(e.radius>0)){this.radiusBall.visible=!1;return}let[t,n,r]=mt(e.origin[0],e.origin[1],e.origin[2]);this.radiusBall.position.set(t,n,r),this.radiusBall.userData.radius=e.radius,this.radiusBall.scale.setScalar(e.radius),this.radiusBall.visible=!0}ambientSources(){return this.ambients}setSoundVisuals(e){this.soundVisible=e,e&&!this.soundGroup&&this.buildSoundVisuals(),this.soundGroup&&(this.soundGroup.visible=e)}buildSoundVisuals(){let e=new rc;e.name=`sound3d`,this.group.add(e),this.soundGroup=e;let t=new Cp(1,28,16),n=E6();this.disposables.push(t,n),this.ambients.forEach((r,i)=>{let a=new Q().setHSL(v6(i)/360,.75,.58),[o,s,c]=mt(r.origin[0],r.origin[1],r.origin[2]),l=null,u=null;if(r.radius!==null&&r.radius>0){l=new dd({color:a,transparent:!0,opacity:.045,side:1,depthWrite:!1,fog:!1}),u=new dd({color:a,wireframe:!0,transparent:!0,opacity:.22,depthWrite:!1,fog:!1});let n=new Cd(t,l),i=new Cd(t,u);for(let t of[n,i])t.position.set(o,s,c),t.scale.setScalar(r.radius),t.renderOrder=5,t.raycast=()=>void 0,e.add(t);this.disposables.push(l,u)}let d=new _u({map:this.icons.speaker,color:a,depthTest:!1,transparent:!0,fog:!1}),f=new id(d),p=this.unit*2.2*2;f.position.set(o,s,c),f.scale.setScalar(p),f.renderOrder=22,f.userData.pick=r;let m=new _u({map:n,color:a,depthTest:!1,transparent:!0,opacity:0,fog:!1}),h=new id(m);h.position.set(o,s,c),h.scale.setScalar(p),h.renderOrder=21,h.visible=!1,e.add(f,h),this.pickables.push(f),this.disposables.push(d,m),this.soundMarkers.push({src:r,icon:f,iconMat:d,ring:h,ringMat:m,fill:l,wire:u,baseScale:p})})}updateSoundVisuals(e,t){this.soundVisible&&this.soundMarkers.forEach((n,r)=>{let i=e[r],a=!!i?.playing,o=!!i&&(i.unavailable||i.silenced);if(n.iconMat.opacity=i?.unavailable?.4:o?.55:1,n.icon.scale.setScalar(n.baseScale*(i?.selected?1.35:1)),n.wire&&(n.wire.opacity=i?.selected?.6:a?.32:.18),n.fill&&(n.fill.opacity=i?.selected?.12:a?.075:.04),n.ring.visible=a,a){let e=(t*1.1+r*.37)%1,a=i?i.level:0;n.ring.scale.setScalar(n.baseScale*(1+e*2.4)),n.ringMat.opacity=(1-e)*(.35+.65*a),n.icon.scale.setScalar(n.baseScale*(i?.selected?1.35:1)*(1+a*.35))}})}dispose(){for(let e of this.categories.values())for(let t of e.objects)t.geometry?.dispose();for(let e of this.disposables)e.dispose();this.disposables.length=0;for(let e of this.volumeMaterials)e.dispose();this.volumeMaterials.length=0,this.categories.clear(),this.pickables.length=0,this.spriteInsts.length=0,this.soundMarkers.length=0,this.soundGroup=null,this.spriteBanks.clear(),this.hullGroups.clear(),this.group.removeFromParent()}};function ib(e){return typeof e==`object`&&!!e&&`title`in e&&`lines`in e}function ab(e,t){for(let n=e;n&&n!==t.parent;n=n.parent)if(!n.visible)return!1;return!0}var ob=new Set([`trigger`,`buy_zone`,`bomb_target`,`hostage_rescue`,`vip_safety`,`escape_zone`,`ladder`,`water`]);function sb(e,t){return ob.has(e)?C(`vw.zone.${e}`):t}function cb(e){let t=[C(`vw.tip.lightColor`,nb(e.color),Math.round(e.brightness))];return e.style!==0&&t.push(C(`vw.tip.lightStyle`,e.style,e.pattern??`—`)),e.switchable&&t.push(C(`vw.tip.lightSwitch`)),{title:e.spot?C(`vw.tip.spot`):C(`vw.tip.light`),lines:e.targetname?[C(`vw.tip.name`,e.targetname),...t]:t}}function lb(e){return{title:C(`vw.tip.sound`),lines:[C(`vw.tip.soundFile`,e.sound??`—`),e.radius===null?C(`vw.tip.radiusAll`):C(`vw.tip.radius`,Math.round(e.radius)),C(`vw.tip.volume`,Math.round(e.volume*100)),...e.start_silent?[C(`vw.tip.silent`)]:[]]}}function ub(e){return{title:e.glow?`env_glow`:`env_sprite`,lines:[C(`vw.tip.spriteFile`,e.model??`—`),C(`vw.tip.spriteRender`,e.render.mode_name,Math.round(e.render.amount))]}}var db=2*Math.PI;function fb(e){return e.textures.map(e=>{if(!e.png)return null;let t=new dh().load(e.png);return function(e){e.colorSpace=Ei,e.flipY=!1,e.wrapS=rn,e.wrapT=rn,e.minFilter=fn}(t),t})}function pb(e){let t=new dh().load(e);return t.colorSpace=``,t.flipY=!1,t.channel=1,t.minFilter=un,t.magFilter=un,t.generateMipmaps=!1,t}function mb(e,t){e.customProgramCacheKey=()=>`bsp-lightstyles`,e.onBeforeCompile=e=>{Object.assign(e.uniforms,t),e.vertexShader=e.vertexShader.replace(`#include <uv_pars_vertex>`,`#include <uv_pars_vertex>
attribute vec4 lmStyles;
varying vec4 vLmStyles;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
	vLmStyles = lmStyles;`),e.fragmentShader=e.fragmentShader.replace(`#include <lightmap_pars_fragment>`,`#include <lightmap_pars_fragment>
#ifdef USE_LIGHTMAP
varying vec4 vLmStyles;
uniform float uStyleVal[64];
uniform sampler2D uLayer1;
uniform sampler2D uLayer2;
uniform sampler2D uLayer3;
uniform float uAnimOn;
float styleMult( float id ) {
	int i = int( id + 0.5 );
	return i < 64 ? uStyleVal[ i ] : 0.0;
}
vec4 styledLightmap( vec2 uv, vec4 st ) {
	vec3 c = texture2D( lightMap, uv ).rgb * ( st.x > 254.5 ? 1.0 : styleMult( st.x ) );
	if ( uAnimOn > 0.5 ) {
		if ( st.y < 254.5 ) c += texture2D( uLayer1, uv ).rgb * styleMult( st.y );
		if ( st.z < 254.5 ) c += texture2D( uLayer2, uv ).rgb * styleMult( st.z );
		if ( st.w < 254.5 ) c += texture2D( uLayer3, uv ).rgb * styleMult( st.w );
	}
	return vec4( c, 1.0 );
}
#endif`).replace(`vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );`,`vec4 lightMapTexel = styledLightmap( vLightMapUv, vLmStyles );`)}}var hb=new Set([`rotating`,`door_rotating`,`rot_button`]),gb=e=>!e[0]&&!e[1]&&!e[2];function _b(e,t){let n=Math.PI/180,r=new ao().setFromAxisAngle(new Z(0,1,0),e[1]*n),i=new ao().setFromAxisAngle(new Z(0,0,-1),e[0]*n),a=new ao().setFromAxisAngle(new Z(1,0,0),e[2]*n);return t.copy(r).multiply(i).multiply(a)}function vb(e,t,n){let r=typeof n==`boolean`?{textured:n}:n,i=r.chunks??(()=>{let{input:e,cellSize:n}=bt(t);return _t(e,n)})(),a=new o4({antialias:!0});a.setPixelRatio(Math.min(window.devicePixelRatio,2)),a.outputColorSpace=Ei,e.appendChild(a.domElement);let o=new fc;o.background=new Q(856343);let s=new Th(60,1,.5,1e5),c=new _4(s,a.domElement);c.enableDamping=!0,c.dampingFactor=.08;let l=new ng(0xffffff,.6),u=new ph(0xbfd9ff,3356477,.6);o.add(l,u);let d=new tg(0xffffff,.9);d.position.set(1,2,1.4),o.add(d);let f=new tg(8952251,.25);f.position.set(-1,-.5,-1),o.add(f);let p=new cm({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0,side:2}),m=fb(t),h=[...m.filter(e=>e!==null)],g=null;t.lightmap&&t.lm_uvs.length&&(g=pb(t.lightmap),h.push(g));let _=new Float32Array(64).fill(1),v=null,y=e=>{let n=t.lightmap_layers.find(t=>t.slot===e);if(n){let e=pb(n.png);return h.push(e),e}return v||(v=new Ed(new Uint8Array([0,0,0,255]),1,1),v.needsUpdate=!0,h.push(v)),v},b=g&&i.some(e=>e.styles.length)?{uStyleVal:{value:_},uLayer1:{value:y(1)},uLayer2:{value:y(2)},uLayer3:{value:y(3)},uAnimOn:{value:1}}:null,x=new Map;for(let e of t.brush_models)x.set(e.model,e);let S=new Map;for(let e of t.scene.entities)e.type===`mover`&&e.model!==null&&!S.has(e.model)&&S.set(e.model,e);let C=new Map;for(let e of t.scene.routes)C.set(e.train,e);let w=new Map;for(let e of t.texture_anims){let t=e=>e.filter(e=>e>=0&&m[e]).map(e=>m[e]),n={frames:t(e.frame_slots),alt:t(e.alt_slots),interval:e.interval>0?e.interval:o3};if(!(n.frames.length<2&&n.alt.length<2))for(let t of[...e.frame_slots,...e.alt_slots])t>=0&&w.set(t,n)}let T=new rc;o.add(T);let E=new Map,D=e=>{let t=E.get(e);if(t)return t;let n=x.get(e),r=S.get(e)??null,i=n?.origin??[0,0,0],a=[0,0,0];n&&r&&hb.has(r.kind)&&gb(i)&&(a=[(n.mins[0]+n.maxs[0])/2,(n.mins[1]+n.maxs[1])/2,(n.mins[2]+n.maxs[2])/2]);let s=new rc,c=new rc;return s.add(c),s.position.set(...mt(i[0]+a[0],i[1]+a[1],i[2]+a[2])),c.position.set(...mt(-a[0],-a[1],-a[2])),o.add(s),t={model:e,outer:s,holder:c,origin:i,pivot:a,mover:r,route:r?C.get(r.entity)??null:null},E.set(e,t),t},O=[],k=0;for(let e of i){let n=new ou;n.setAttribute(`position`,new vl(e.positions,3)),n.setAttribute(`uv`,new vl(e.uvs,2)),e.lmUvs.length&&n.setAttribute(`uv1`,new vl(e.lmUvs,2)),n.setAttribute(`color`,new vl(e.colors,3));let r=e.styles.length>0&&b!==null;r&&n.setAttribute(`lmStyles`,new vl(e.styles,4));let i=e.triFace.length;k+=i;let a=new Uint32Array(i*3);yt(e.triFace,null,a);let o=new vl(a,1);o.setUsage(aa),n.setIndex(o),n.boundingSphere=new Tl(new Z(...e.center),e.radius);let s=e.textureIndex<m.length?m[e.textureIndex]??null:null,c=new dd({color:s?0xffffff:9148581,side:2,map:s,lightMap:g,lightMapIntensity:db});r&&mb(c,b);let l=e.model>0?x.get(e.model):void 0,u=(t.textures[e.textureIndex]?.name??``).toLowerCase(),d=l?.scroll&&l.scroll.textures.some(e=>e.toLowerCase()===u)?l.scroll:null,f=new Cd(n,p);e.model>0?D(e.model).holder.add(f):T.add(f),O.push({mesh:f,chunk:e,indices:a,drawn:i,texMaterial:c,baseMap:s,render:l?.render??null,scroll:d,scrollTex:null,anim:d?null:w.get(e.textureIndex)??null,styled:r,baseOpacity:1})}let A=new rc;for(let e of t.spawns){let[n,r,i]=mt(e.position[0],e.position[1],e.position[2]),a=e.team===`CT`?5012723:e.team===`T`?0xf0883e:4176208,o=new Cd(new Cp(J(t),10,10),new dd({color:a}));o.position.set(n,r,i),A.add(o)}o.add(A);let{center:j,size:M}=yb(t),N=j[1]-M[1]/2-64,P=Math.max(M[0],M[1],M[2],1),F=P/2/Math.tan(s.fov*Math.PI/360)*1.4;s.position.set(j[0]+F*.8,j[1]+F*.7,j[2]+F),s.near=Math.max(.5,F/1e3),s.far=Math.max(1e4,F*20),s.updateProjectionMatrix(),c.target.set(j[0],j[1],j[2]),c.update(),c.minDistance=Math.max(4,F/8),c.maxDistance=F*6;let I=bb(j,P,t.skybox);o.add(I);let L=new rb(t,Math.max(4,Math.min(16,P/400)));o.add(L.group);let R=new rc,z=new Cd(new wp(1,.08,8,40),new dd({color:0xf2c14e,depthTest:!1,transparent:!0}));z.rotation.x=Math.PI/2;let B=new Cd(new gp(.35,1.4,12),new dd({color:0xf2c14e,depthTest:!1,transparent:!0}));B.rotation.x=Math.PI,B.position.y=1.6,R.add(z,B),R.visible=!1,R.renderOrder=10,o.add(R);let V=t.pvs?new C3(t.pvs):null,H=V!==null,ee=-2,te=-1,ne=!1,U=e=>{let t=V?.predicate(e)??null;for(let e of O){let n=yt(e.chunk.triFace,t,e.indices),r=e.mesh.geometry;r.setDrawRange(0,n),r.index.needsUpdate=!0,e.drawn=n/3,e.mesh.visible=n>0}ne=e!==null},re=()=>{if(!V)return;let e=H?V.leafAt(s.position.x,-s.position.z,s.position.y):-1;te=e,e!==ee&&(ee=e,U(H&&e>=0?V.facesVisibleFrom(e):null))},ie=`orbit`,ae=0,oe=0,se=new Set,ce=.0022,le=e=>Math.max(-1.55,Math.min(1.55,e));function ue(){document.pointerLockElement!==a.domElement&&ie===`fps`&&(ie=`orbit`,c.enabled=!0,c.target.set(j[0],j[1],j[2]),c.update())}function de(e){ie===`fps`&&document.pointerLockElement===a.domElement&&(ae-=e.movementX*ce,oe=le(oe-e.movementY*ce))}let fe=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`KeyC`,`Space`,`ShiftLeft`,`ShiftRight`,`ControlLeft`,`ControlRight`]);function W(e){ie===`fps`&&(fe.has(e.code)&&e.preventDefault(),se.add(e.code))}function G(e){se.delete(e.code)}document.addEventListener(`pointerlockchange`,ue),document.addEventListener(`mousemove`,de),document.addEventListener(`keydown`,W),document.addEventListener(`keyup`,G);let K=new bg,pe=new Z,me=new Z,he=new Z;function q(e){let t=340*(se.has(`ShiftLeft`)||se.has(`ShiftRight`)?3.2:1)*e;pe.set(-Math.sin(ae)*Math.cos(oe),Math.sin(oe),-Math.cos(ae)*Math.cos(oe)),me.set(Math.cos(ae),0,-Math.sin(ae)),he.set(0,0,0),se.has(`KeyW`)&&he.add(pe),se.has(`KeyS`)&&he.sub(pe),se.has(`KeyD`)&&he.add(me),se.has(`KeyA`)&&he.sub(me),he.lengthSq()>0&&he.normalize().multiplyScalar(t),se.has(`Space`)&&(he.y+=t),(se.has(`ControlLeft`)||se.has(`ControlRight`)||se.has(`KeyC`))&&(he.y-=t),s.position.add(he),s.position.y<N&&(s.position.y=N),s.rotation.order=`YXZ`,s.rotation.set(oe,ae,0)}function ge(){ie===`fps`&&(ie=`orbit`,se.clear(),document.pointerLockElement===a.domElement&&document.exitPointerLock(),c.enabled=!0,c.target.set(j[0],j[1],j[2]),c.update())}function J(e){let t=e.bounds?e.bounds.size:[256,256,128];return Math.max(2,Math.min(t[0],t[1],t[2])/40)}let _e=()=>{let t=e.clientWidth||1,n=e.clientHeight||1;a.setSize(t,n,!1),s.aspect=t/n,s.updateProjectionMatrix()};_e();let ve=new ResizeObserver(_e);ve.observe(e);let ye=new pf,be=new ns,xe=new Tl,Se=()=>{s.updateMatrixWorld(),be.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),ye.setFromProjectionMatrix(be);let e=0;for(let t of O){if(!t.mesh.visible)continue;let n=t.chunk.model>0?xe.copy(t.mesh.geometry.boundingSphere).applyMatrix4(t.mesh.matrixWorld):t.mesh.geometry.boundingSphere;ye.intersectsSphere(n)&&(e+=t.drawn)}return e},Ce=r.textured,we=!0,Te=!1,Ee={renderModes:!0,scroll:!0,texAnim:!0,texAlt:!1,lightAnim:!0,movers:!1,fog:!1,sun:!1,sky:!0,lights:!1,sprites:!1,sounds:!1,sound3d:!1,decals:!1,routes:!1,volumes:!1},et=new Set(t.lightstyles.filter(e=>e.switchable&&e.start_off).map(e=>e.id)),tt=e=>{let t=e.texMaterial,n=Ee.renderModes?e.render:null,r=n?.mode??0;t.map=e.scrollTex??e.baseMap,t.color.set(e.baseMap?0xffffff:9148581),t.transparent=Te,t.depthWrite=!Te,t.alphaTest=0,t.blending=1,e.baseOpacity=1;let i=!0;if(n&&r!==0){let a=Math.max(0,Math.min(1,n.amount/255));switch(r){case 1:t.map=null,t.color.copy(S6(n.color)),t.transparent=!0,t.depthWrite=!1,e.baseOpacity=a,i=!1;break;case 2:case 3:t.transparent=!0,t.depthWrite=!1,e.baseOpacity=a;break;case 4:t.alphaTest=.5,t.transparent=!1,t.depthWrite=!0;break;case 5:t.blending=2,t.transparent=!0,t.depthWrite=!1,e.baseOpacity=a}}t.opacity=e.baseOpacity,t.lightMap=we&&i?g:null,t.needsUpdate=!0,e.mesh.renderOrder=n&&r!==0&&t.transparent?3:0},nt=()=>{for(let e of O)e.mesh.material=Ce?e.texMaterial:p,tt(e);st()},rt=0,it=0,at=-1,ot=-1,st=()=>{at=-1,ot=-1},ct=new Set([1,2,3,4,9,10,11,12,13]),lt=O.filter(e=>e.render&&ct.has(e.render.fx)),ut=O.filter(e=>e.scroll),dt=O.filter(e=>e.anim),ft=t.lightstyles,pt=()=>{for(let e of ut)e.scrollTex&&(e.scrollTex.offset.x=0)},ht=()=>{for(let e of ut){if(!e.scrollTex){if(!e.baseMap?.image)continue;e.scrollTex=e.baseMap.clone(),h.push(e.scrollTex),e.render?.mode!==1&&(e.texMaterial.map=e.scrollTex)}let t=e.baseMap?.image;e.scrollTex.offset.x=c3(e.scroll.speed,rt,t?.width??64)}},gt=()=>{let e=Math.floor(rt/o3);if(e!==at){at=e;for(let e of dt){if(e.render?.mode===1&&Ee.renderModes)continue;let t=e.anim,n=Ee.texAlt&&t.alt.length>1?t.alt:t.frames;e.texMaterial.map=Ee.texAnim&&n.length>1?n[s3(n.length,rt,t.interval)]:e.baseMap}}},vt=()=>{let e=Math.floor(rt*10);e!==ot&&(ot=e,function(e,t,n,r,i){e.fill(1);for(let a of t)a.id<0||a.id>=e.length||(i?.has(a.id)?e[a.id]=0:r&&(e[a.id]=a3(a,n)))}(_,ft,rt,Ee.lightAnim,et),b&&(b.uAnimOn.value=+!!Ee.lightAnim))},xt=()=>{if(Ee.renderModes)for(let e of lt){let t=e.render.mode;t!==0&&t!==4&&(e.texMaterial.opacity=e.baseOpacity*l3(e.render.fx,rt))}},St=new ao,Ct=(e,t,n)=>{e.outer.position.set(...mt(e.origin[0]+e.pivot[0]+t[0],e.origin[1]+e.pivot[1]+t[1],e.origin[2]+e.pivot[2]+t[2])),e.outer.quaternion.copy(_b(n,St))},wt=()=>{for(let e of E.values())Ct(e,[0,0,0],[0,0,0])},Tt=()=>{for(let e of E.values()){let t=e.mover;if(t){if((t.kind===`train`||t.kind===`track_train`)&&e.route&&e.route.points.length>0){let n=[(t.mins[0]+t.maxs[0])/2,(t.mins[1]+t.maxs[1])/2,(t.mins[2]+t.maxs[2])/2],r=y3(e.route,t.speed,it);Ct(e,[r[0]-n[0]-e.origin[0],r[1]-n[1]-e.origin[1],r[2]-n[2]-e.origin[2]],[0,0,0])}else{let n=v3(t,it);Ct(e,n.offset,n.rot)}}}},Et=[...E.values()].filter(e=>e.mover).length,en=t.scene.entities.find(e=>e.type===`env_fog`),tn=t.scene.entities.find(e=>e.type===`light_environment`),nn=()=>{for(let e of O)e.texMaterial.needsUpdate=!0;p.needsUpdate=!0},rn=e=>{en&&(o.fog=e?new dc(S6(en.color),en.start,Math.max(en.end,en.start+1)):null,nn())},an=null,on=e=>{if(!tn)return;let t=new Z(...mt(tn.direction[0],tn.direction[1],tn.direction[2])).normalize();if(e){if(d.color.copy(S6(tn.color)),d.position.copy(t).multiplyScalar(-1),d.intensity=1.6,l.intensity=.25,u.intensity=.25,f.intensity=.05,!an){let e=Math.max(40,P/6);an=new Eg(t,new Z(j[0],j[1]+M[1]/2+e,j[2]).addScaledVector(t,-e),e,d.color.getHex(),e*.3,e*.16),o.add(an)}}else d.color.set(0xffffff),d.position.set(1,2,1.4),d.intensity=.9,l.intensity=.6,u.intensity=.6,f.intensity=.25,an&&=(o.remove(an),an.dispose(),null)},sn=document.createElement(`div`);sn.className=`v3-tip`,sn.hidden=!0,e.appendChild(sn);let cn=(t,n,r,i)=>{sn.replaceChildren();let a=document.createElement(`strong`);a.textContent=t.title,sn.append(a);for(let e of t.lines){let t=document.createElement(`div`);t.textContent=e,sn.append(t)}sn.classList.toggle(`pinned`,i),sn.hidden=!1;let o=e.getBoundingClientRect(),s=Math.min(Math.max(4,n-o.left+14),Math.max(4,o.width-sn.offsetWidth-4)),c=Math.min(Math.max(4,r-o.top+14),Math.max(4,o.height-sn.offsetHeight-4));sn.style.left=`${s}px`,sn.style.top=`${c}px`};function ln(){sn.hidden=!0}let un=new _g,dn=new X,fn=null,pn=!1,mn=null,hn=!1,gn=e=>{let t=a.domElement.getBoundingClientRect();dn.set((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1),un.setFromCamera(dn,s)},_n=()=>Ee.lights||Ee.sprites||Ee.sounds||Ee.sound3d||Ee.decals||Ee.volumes,vn=e=>{ie===`fps`||e.buttons!==0?hn||ln():(fn={x:e.clientX,y:e.clientY},pn=!0)},yn=()=>{fn=null,pn=!1,hn||ln()},bn=e=>{mn={x:e.clientX,y:e.clientY,t:performance.now()}},xn=e=>{let t=mn;if(mn=null,!t||ie===`fps`||!_n()||Math.hypot(e.clientX-t.x,e.clientY-t.y)>5||performance.now()-t.t>600)return;gn(e);let n=L.pick(un);if(hn=!1,L.showRadius(null),!n)ln();else{if(n.kind===`light`&&n.light?.switchable){let e=n.light.style;et.has(e)?et.delete(e):et.add(e),st(),L.invalidateLights()}n.kind===`ambient`&&n.ambient&&(L.showRadius(n.ambient),hn=!0),cn(n.info,e.clientX,e.clientY,hn)}};a.domElement.addEventListener(`pointermove`,vn),a.domElement.addEventListener(`pointerleave`,yn),a.domElement.addEventListener(`pointerdown`,bn),a.domElement.addEventListener(`pointerup`,xn);let Sn=null,Cn=0,wn=0,Tn=[],En=null,er=new Z,tr=new Z,nr=()=>{wn=requestAnimationFrame(nr);let e=Math.min(K.getDelta(),.1);if(rt+=e,ie===`fps`?q(e):c.update(),R.visible&&(z.rotation.z+=e*1.5,B.position.y=1.6+Math.sin(performance.now()/300)*.25),ut.length&&Ee.scroll&&Ce&&ht(),dt.length&&Ce&&gt(),b&&vt(),lt.length&&Ce&&xt(),Ee.movers&&E.size&&(it+=e,Tt()),L.update(rt,ft,Ee.lightAnim,et),Ee.sound3d&&L.updateSoundVisuals(Tn,rt),En&&(s.updateMatrixWorld(),s.getWorldDirection(er),tr.set(0,1,0).applyQuaternion(s.quaternion),En({pos:[s.position.x,s.position.y,s.position.z],forward:[er.x,er.y,er.z],up:[tr.x,tr.y,tr.z]},performance.now())),pn&&fn&&!hn&&_n()){pn=!1;let e=a.domElement.getBoundingClientRect();dn.set((fn.x-e.left)/e.width*2-1,-((fn.y-e.top)/e.height)*2+1),un.setFromCamera(dn,s);let t=L.pick(un);t?cn(t.info,fn.x,fn.y,!1):ln()}re(),a.render(o,s);let t=performance.now();Sn&&t-Cn>400&&(Cn=t,s.getWorldDirection(er),Sn({drawn:Se(),total:k,leaf:te,pvsActive:ne,cam:function(e,t){let[n,r,i]=e,[a,,o]=t,s=Math.atan2(-o,a)*180/Math.PI;return s<0&&(s+=360),Object.is(s,-0)&&(s=0),{x:n,y:i===0?0:-i,z:r,yaw:s}}([s.position.x,s.position.y,s.position.z],[er.x,er.y,er.z])}))};nt(),nr();let rr=b!==null,ir=(e,t)=>({count:e,on:Ee[t]}),ar=e=>new Set(e).size;return{setTextured(e){Ce=e,nt()},setTransparent(e){Te=e,nt()},setLightmaps(e){we=e,nt()},setPvs(e){H=e&&V!==null,ee=-2},focusOn:function(e){let[t,n,r]=mt(e[0],e[1],e[2]),i=Math.min(700,Math.max(200,P/10));ie===`fps`&&ge(),c.target.set(t,n,r),s.position.set(t+i*.9,n+i*.7,r+i*.9),c.update(),R.position.set(t,n,r),R.scale.setScalar(Math.max(8,i/8)),R.visible=!0,ee=-2},enterFirstPerson:function(){if(ie===`fps`)return;ie=`fps`,c.enabled=!1,ln(),document.activeElement?.blur();let e=t.spawns[0],n=e?mt(e.position[0],e.position[1],e.position[2]):[j[0],j[1],j[2]];s.position.set(n[0],n[1],n[2]),s.rotation.order=`YXZ`,s.lookAt(j[0],j[1],j[2]),ae=s.rotation.y,oe=s.rotation.x,a.domElement.requestPointerLock()},exitFirstPerson:ge,setFullscreen:function(t){t?e.requestFullscreen?.():document.fullscreenElement&&document.exitFullscreen?.()},onStats(e){Sn=e},setLayer(e,t){switch(Ee[e]=t,e){case`renderModes`:case`texAnim`:case`texAlt`:nt();break;case`scroll`:t||pt();break;case`lightAnim`:st();break;case`movers`:t||(it=0,wt());break;case`fog`:rn(t);break;case`sun`:on(t);break;case`sky`:I.visible=t;break;case`sound3d`:L.setSoundVisuals(t),!t&&!_n()&&(ln(),hn=!1);break;default:L.setVisible(e,t),!t&&!_n()&&(ln(),hn=!1)}},layers(){return{renderModes:ir(ar(O.filter(e=>e.render).map(e=>e.chunk.model)),`renderModes`),scroll:ir(ar(ut.map(e=>e.chunk.model)),`scroll`),texAnim:ir(ar(dt.map(e=>e.anim)),`texAnim`),texAlt:ir(ar(dt.filter(e=>e.anim.alt.length>1).map(e=>e.anim)),`texAlt`),lightAnim:ir(rr?t.lightstyles.filter(e=>e.id!==0).length:0,`lightAnim`),movers:ir(Et,`movers`),fog:ir(+!!en,`fog`),sun:ir(+!!tn,`sun`),sky:ir(1,`sky`),lights:ir(L.counts.lights,`lights`),sprites:ir(L.counts.sprites,`sprites`),sounds:ir(L.counts.sounds,`sounds`),sound3d:ir(L.ambientSources().length,`sound3d`),decals:ir(L.counts.decals,`decals`),routes:ir(L.counts.routes,`routes`),volumes:ir(L.counts.volumes,`volumes`)}},addHullWindow:(e,t)=>L.addHullWindow(e,t),clearHull:e=>L.clearHull(e),setHullVisible:(e,t)=>L.setHullVisible(e,t),setVolumes:e=>L.setVolumes(e),volumeCategories:()=>L.volumeCategories(),setVolumeCategory:(e,t)=>L.setVolumeCategory(e,t),volumesTruncated:()=>L.volumesWereTruncated,spriteModels:()=>L.spriteModels(),setSpriteInfo:(e,t)=>L.setSpriteInfo(e,t),soundSources:()=>L.ambientSources(),setSoundVisuals(e){Tn=e},onFrame(e){En=e},dispose(){cancelAnimationFrame(wn),En=null,Tn=[],ve.disconnect(),document.removeEventListener(`pointerlockchange`,ue),document.removeEventListener(`mousemove`,de),document.removeEventListener(`keydown`,W),document.removeEventListener(`keyup`,G),a.domElement.removeEventListener(`pointermove`,vn),a.domElement.removeEventListener(`pointerleave`,yn),a.domElement.removeEventListener(`pointerdown`,bn),a.domElement.removeEventListener(`pointerup`,xn),sn.remove(),document.pointerLockElement===a.domElement&&document.exitPointerLock(),c.dispose();for(let e of O)e.mesh.removeFromParent(),e.mesh.geometry.dispose(),e.texMaterial.dispose();for(let e of E.values())e.outer.removeFromParent();for(let e of h)e.dispose();h.length=0,L.dispose(),an&&=(o.remove(an),an.dispose(),null),p.dispose(),o.remove(I),Sb(I);for(let e of A.children)e.geometry.dispose(),e.material.dispose();z.geometry.dispose(),B.geometry.dispose(),z.material.dispose(),B.material.dispose(),a.dispose(),a.forceContextLoss(),a.domElement.remove()}}}function yb(e){let t=e.bounds;if(!t)return{center:[0,0,0],size:[100,100,100]};let n=mt(t.mins[0],t.mins[1],t.mins[2]),r=mt(t.maxs[0],t.maxs[1],t.maxs[2]),i=Math.min(n[0],r[0]),a=Math.max(n[0],r[0]),o=Math.min(n[1],r[1]),s=Math.max(n[1],r[1]),c=Math.min(n[2],r[2]),l=Math.max(n[2],r[2]);return{center:[(i+a)/2,(o+s)/2,(c+l)/2],size:[a-i,s-o,l-c]}}function bb(e,t,n){let r=Math.max(t*12,600);if(n){let t=[n.right,n.left,n.up,n.down,n.front,n.back].map(e=>new dd({map:function(e){let t=new dh().load(e);return t.colorSpace=Ei,t}(e),side:1,depthWrite:!1,fog:!1})),i=new Cd(new mp(r*2,r*2,r*2),t);return i.position.set(e[0],e[1],e[2]),i.renderOrder=-1,i.frustumCulled=!1,i.name=`skybox`,i}return xb(e,r)}function xb(e,t){let n=document.createElement(`canvas`);n.width=2,n.height=256;let r=n.getContext(`2d`);if(r){let e=r.createLinearGradient(0,0,0,256);e.addColorStop(0,`#3a6ea5`),e.addColorStop(.55,`#9cc4e8`),e.addColorStop(1,`#e3edf6`),r.fillStyle=e,r.fillRect(0,0,2,256)}let i=new up(n);i.colorSpace=Ei;let a=new dd({map:i,side:1,depthWrite:!1,fog:!1}),o=new Cd(new Cp(t,32,16),a);return o.position.set(e[0],e[1],e[2]),o.renderOrder=-1,o.frustumCulled=!1,o.name=`sky-dome`,o}function Sb(e){e.geometry.dispose();let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t){let t=e;t.map?.dispose(),t.dispose()}}function Cb(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function wb(e){let n=t=>({modRoot:e,valveRoot:null,rel:t,origin:null});return{async analyze(e){let r=await t(`analyze_mod_file`,n(e));if(r.analysis.type!==`audio`)throw Error(`não é um arquivo de áudio`);return r.analysis},async read(e){return _6((await t(`read_mod_audio`,n(e))).data_url)}}}var Tb=e=>e>=1048576?`${(e/1024/1024).toFixed(1)} MB`:`${Math.round(e/1024)} KB`;function Eb(e){let{holder:t,viewer:n,modDir:r}=e,i=n.soundSources().map((e,t)=>({id:t,entity:e.entity,targetname:e.targetname,file:e.sound,origin:e.origin,radius:e.radius,volume:e.volume,startSilent:e.start_silent})),a=new b6(i,wb(r)),o=!1,s=!1,c=null,l=0,u=0,d=!1,f=Cb(`section`,`snd-panel`);f.hidden=!0,f.setAttribute(`aria-label`,C(`snd.title`));for(let e of[`pointerdown`,`pointerup`,`wheel`,`dblclick`])f.addEventListener(e,e=>e.stopPropagation());let p=Cb(`div`,`snd-head`),m=Cb(`strong`,void 0,C(`snd.title`)),h=Cb(`button`,`snd-fold`,`–`);h.type=`button`,h.title=C(`snd.collapse`),h.setAttribute(`aria-label`,C(`snd.collapse`)),h.setAttribute(`aria-expanded`,`true`),p.append(m,h);let g=Cb(`div`,`snd-body`);h.addEventListener(`click`,()=>{g.hidden=!g.hidden,h.textContent=g.hidden?`+`:`–`;let e=g.hidden?C(`snd.expand`):C(`snd.collapse`);h.title=e,h.setAttribute(`aria-label`,e),h.setAttribute(`aria-expanded`,String(!g.hidden))});let _=Cb(`div`,`snd-enable`),v=Cb(`button`,`snd-enable-btn`,C(`snd.enable`));v.type=`button`;let y=Cb(`span`,`dim small`,C(`snd.enableHint`));y.setAttribute(`aria-live`,`polite`),_.append(v,y);let b=Cb(`div`,`snd-controls`);b.hidden=!0;let x=Cb(`label`,`snd-master`),S=Cb(`input`);S.className=`snd-slider`,S.type=`range`,S.min=`0`,S.max=`100`,S.value=String(Math.round(a.getMasterVolume()*100)),S.setAttribute(`aria-label`,C(`snd.master`)),x.append(Cb(`span`,`dim small`,C(`snd.master`)),S);let w=Cb(`label`,`chk`),T=Cb(`input`);T.type=`checkbox`,w.append(T,document.createTextNode(` ${C(`snd.muteAll`)}`));let E=Cb(`label`,`chk`),D=Cb(`input`);D.type=`checkbox`,D.checked=a.isRepeatAll(),E.title=C(`snd.repeatHint`),E.append(D,document.createTextNode(` ${C(`snd.repeat`)}`));let O=Cb(`label`,`snd-sort`),k=Cb(`select`);k.append(new Option(C(`snd.sort.map`),`map`),new Option(C(`snd.sort.dist`),`dist`)),O.append(Cb(`span`,void 0,`${C(`snd.sort`)}: `),k);let A=Cb(`div`,`snd-row-master`);A.append(x,w),b.append(A,E);let j=Cb(`div`,`dim small snd-summary`);j.setAttribute(`aria-live`,`off`),j.title=C(`snd.summaryHint`);let M=Cb(`ul`,`snd-list`);M.setAttribute(`role`,`list`);let N=Cb(`div`,`snd-sumrow`);N.append(j,O);let P=Cb(`li`,`dim small snd-note`,C(`snd.note`));g.append(_,b,N,M),f.append(p,g),t.append(f);let F=i.map(e=>{let t=Cb(`li`,`snd-row`);t.dataset.id=String(e.id);let r=Cb(`div`,`snd-main`),i=Cb(`span`,`snd-dot`);i.style.background=function(e){return`hsl(${Math.round(v6(e))} 75% 58%)`}(e.id);let o=Cb(`button`,`snd-name`,function(e){let t=(e??``).trim().replace(/\\/g,`/`);return t?t.slice(t.lastIndexOf(`/`)+1):`—`}(e.file));o.type=`button`,o.title=`${e.file??`—`} · ${C(`snd.focus`)}`,o.addEventListener(`click`,()=>{c=e.id,n.focusOn([e.origin[0],e.origin[1],e.origin[2]])}),r.append(i,o);let s=Cb(`div`,`snd-tags dim small`);s.append(Cb(`span`,void 0,e.radius===null?C(`snd.everywhere`):C(`snd.radius`,Math.round(e.radius))));let l=Cb(`span`,`snd-loop`,C(`snd.loop`));l.hidden=!0,s.append(l),e.startSilent&&s.append(Cb(`span`,void 0,C(`snd.silent`)));let u=Cb(`div`,`snd-meta small`),d=Cb(`span`,`snd-dist`),f=Cb(`span`,`snd-vol`),p=Cb(`span`,`snd-state dim`);u.append(d,f,p);let m=Cb(`div`,`snd-meter`);m.setAttribute(`role`,`meter`),m.setAttribute(`aria-label`,C(`snd.level`)),m.setAttribute(`aria-valuemin`,`0`),m.setAttribute(`aria-valuemax`,`100`),m.setAttribute(`aria-valuenow`,`0`);let h=Cb(`div`,`snd-meter-fill`);m.append(h);let g=Cb(`div`,`snd-btns`),_=Cb(`button`,`snd-btn`,C(`snd.mute`));_.type=`button`,_.title=C(`snd.muteTitle`),_.setAttribute(`aria-pressed`,`false`),_.addEventListener(`click`,()=>{a.setMuted(e.id,!a.isMuted(e.id)),V(!0)});let v=Cb(`button`,`snd-btn`,C(`snd.solo`));v.type=`button`,v.title=C(`snd.soloTitle`),v.setAttribute(`aria-pressed`,`false`),v.addEventListener(`click`,()=>{a.setSolo(e.id,!a.isSolo(e.id)),V(!0)});let y=Cb(`button`,`snd-btn snd-listen`,C(`snd.listen`));return y.type=`button`,y.title=C(`snd.listenTitle`),y.setAttribute(`aria-pressed`,`false`),y.addEventListener(`click`,()=>{c=e.id,R(()=>{a.setPreview(a.getPreview()===e.id?null:e.id),V(!0)})}),g.append(_,v,y),t.append(r,g,s,u,m),M.append(t),{src:e,li:t,name:o,dist:d,vol:f,state:p,fill:h,meter:m,mute:_,solo:v,listen:y,shown:0,last:``}});F.length||M.append(Cb(`li`,`dim small`,C(`snd.empty`))),M.append(P);let I=!1,L=async()=>{if(!(I||a.enabled)){I=!0,v.disabled=!0,y.textContent=C(`snd.starting`);try{if(await a.enable(),s)return;_.hidden=!0,b.hidden=!1}catch(e){v.disabled=!1,y.textContent=C(`snd.error`,e instanceof Error?e.message:String(e))}finally{I=!1}V(!0)}};v.addEventListener(`click`,()=>void L());let R=async e=>{a.enabled||await L(),a.enabled&&e()};S.addEventListener(`input`,()=>a.setMasterVolume(Number(S.value)/100)),T.addEventListener(`change`,()=>{a.setMuteAll(T.checked),V(!0)}),D.addEventListener(`change`,()=>a.setRepeatAll(D.checked)),k.addEventListener(`change`,()=>{d=k.value===`dist`,u=0,V(!0)});let z=e=>{if(e.reason)return C(`snd.un.${e.reason.code}`,e.reason.detail??``);if(e.muted&&!e.solo)return C(`snd.st.muted`);switch(e.status){case`playing`:return C(`snd.st.playing`);case`loading`:return C(`snd.st.loading`);case`done`:return C(`snd.st.done`);default:return e.inRange?C(`snd.st.near`):C(`snd.st.idle`)}},B=Array(i.length);function V(e=!1){if(s)return;let t=performance.now();if(!e&&t-l<90)return;l=t;let r=a.states(),i=0;for(let e of r){let t=F[e.id];if(!t)continue;e.status===`playing`&&i++,t.shown=Math.max(e.level,t.shown*.82);let n=Math.round(t.shown*100),r=[e.status,e.reason?.code,e.muted,e.solo,e.previewing,e.loops,Math.round(e.distance),Math.round(e.gain*100),n>>2,c===e.id].join(`|`);if(B[e.id]={playing:e.status===`playing`,level:t.shown,unavailable:e.status===`unavailable`,silenced:e.silenced,selected:c===e.id},r===t.last)continue;t.last=r,t.li.dataset.status=e.status,t.li.classList.toggle(`is-unavailable`,e.status===`unavailable`),t.li.classList.toggle(`is-playing`,e.status===`playing`),t.li.classList.toggle(`is-selected`,c===e.id),t.dist.textContent=C(`snd.dist`,Math.round(e.distance).toLocaleString(C(`locale`))),t.vol.textContent=C(`snd.vol`,Math.round(e.gain*100)),t.state.textContent=z(e),t.fill.style.width=`${n}%`,t.meter.setAttribute(`aria-valuenow`,String(n)),t.meter.hidden=e.status!==`playing`,t.mute.setAttribute(`aria-pressed`,String(e.muted)),t.solo.setAttribute(`aria-pressed`,String(e.solo)),t.listen.setAttribute(`aria-pressed`,String(e.previewing)),t.listen.textContent=e.previewing?C(`snd.listenStop`):C(`snd.listen`),t.listen.disabled=e.status===`unavailable`;let a=t.li.querySelector(`.snd-loop`);a&&(a.hidden=!e.loops)}if(n.setSoundVisuals(B),j.textContent=C(`snd.summary`,i,16,Tb(a.cacheBytes())),d&&(e||t-u>1e3)){u=t;let e=[...r].sort((e,t)=>e.distance-t.distance||e.id-t.id),n=null;for(let t of e){let e=F[t.id].li;e.previousElementSibling!==n&&(n?n.after(e):M.prepend(e)),n=e}M.append(P)}else if(!d&&e&&k.value===`map`){for(let e of F)M.append(e.li);M.append(P)}}return a.onChange(()=>V(!0)),n.onFrame((e,t)=>{o&&(a.update(e.pos,e.forward,e.up,t),V())}),{setOpen(e){s||e===o||(o=e,f.hidden=!e,e?(a.probe(),a.enabled&&a.enable(),V(!0)):(a.pause(),c=null,n.setSoundVisuals([])))},dispose(){s||(s=!0,n.onFrame(null),a.dispose(),f.remove())}}}function e8(e){let t=e.split(/[\\/]/);t.pop(),t.pop();let n=e.includes(`\\`)&&!e.includes(`/`)?`\\`:`/`;return t.join(n)}function t8(e,t){let n=e.includes(`\\`)&&!e.includes(`/`)?`\\`:`/`;return`${e}${n}${t.replace(/[\\/]/g,n)}`}function n8(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}var r8=new Set([`lights`,`sprites`,`sounds`,`sound3d`,`decals`,`routes`]);function i8(e){let{holder:n,viewer:r,detail:i,textured:a}=e,o=!1,s=i.summary.path,c=n8(`div`,`layers`),l=n8(`button`,`layers-btn`,C(`vw.layers`));l.type=`button`,l.setAttribute(`aria-expanded`,`false`);let u=n8(`div`,`layers-panel`);u.hidden=!0,u.setAttribute(`role`,`group`),u.setAttribute(`aria-label`,C(`vw.layers`)),l.addEventListener(`click`,()=>{u.hidden=!u.hidden,l.setAttribute(`aria-expanded`,String(!u.hidden))}),c.append(l,u),n.append(c);let d=r.layers(),f=(e,t,n)=>{if(d[e].count<=0)return null;let i=n8(`label`,`chk`),a=n8(`input`);return a.type=`checkbox`,a.checked=d[e].on,a.addEventListener(`change`,()=>r.setLayer(e,a.checked)),i.append(a,document.createTextNode(` ${t} `)),(r8.has(e)||d[e].count>1)&&i.append(n8(`span`,`dim`,`(${d[e].count})`)),n&&(i.title=n),i},p=(e,t,n=!1)=>{let r=n8(`details`,`layers-sec`);return r.open=n,r.append(n8(`summary`,void 0,e),...t),r},m=(e,t,n=!1)=>{let r=t.filter(e=>e!==null);return r.length?p(e,r,n):null},h=a?m(C(`vw.sec.surface`),[f(`renderModes`,C(`vw.l.renderModes`)),f(`scroll`,C(`vw.l.scroll`)),f(`texAnim`,C(`vw.l.texAnim`)),f(`texAlt`,C(`vw.l.texAlt`),C(`vw.l.texAltHint`)),f(`lightAnim`,C(`vw.l.lightAnim`))],!0):null,g=n8(`div`,`hull-btns`),_=n8(`div`,`dim small hull-status`);_.setAttribute(`aria-live`,`polite`);let v=i.extra?.hulls??[],y=new Map,b=n8(`progress`,`hull-progress`);b.hidden=!0,b.max=1;let x=async(e,n,i)=>{let a=y.get(e)??{loaded:!1,on:!1,pager:null};if(y.set(e,a),a.on=n,i.setAttribute(`aria-pressed`,String(n)),!n){a.pager?.cancel(),r.setHullVisible(e,!1);return}if(a.loaded){r.setHullVisible(e,!0);return}if(a.pager)return;let c=new e6;a.pager=c,b.hidden=!1;try{for(let n=c.next();n&&!o&&a.on;n=c.next()){let i=await t(`map_hulls`,{path:s,hull:e,model:0,offset:n.offset,limit:n.limit});if(o||!a.on)break;r.addHullWindow(e,i),c.accept(i);let l=c.progress();b.value=l.fraction,_.textContent=C(`vw.hull.progress`,e,l.loaded.toLocaleString(C(`locale`)),l.total.toLocaleString(C(`locale`)),l.windows,Math.max(l.planned,l.windows))}if(o)return;let n=c.progress();a.on&&n.done?(a.loaded=!0,_.textContent=(n.capped?C(`vw.hull.capped`,e,n.loaded.toLocaleString(C(`locale`))):C(`vw.hull.done`,e,n.loaded.toLocaleString(C(`locale`))))+(n.truncated?` · ${C(`vw.hull.truncated`)}`:``)):a.on||(r.clearHull(e),_.textContent=``)}catch(t){o||(r.clearHull(e),_.textContent=C(`vw.hull.error`,e,String(t)),i.setAttribute(`aria-pressed`,`false`),a.on=!1)}finally{a.pager=null,o||(b.hidden=!0)}};for(let e of[1,2,3]){let t=v.find(t=>t.hull===e),n=n8(`button`,`ghost2 hull-btn`,C(`vw.hull.btn`,e));if(n.type=`button`,n.setAttribute(`aria-pressed`,`false`),t){let r=Math.round(t.maxs[0]-t.mins[0]),i=Math.round(t.maxs[1]-t.mins[1]),a=Math.round(t.maxs[2]-t.mins[2]);n.title=C(`vw.hull.size`,C(`vw.hull.n${e}`),`${r}×${i}×${a}`),t.available||(n.disabled=!0,n.title=C(`vw.hull.unavailable`))}n.addEventListener(`click`,()=>void x(e,n.getAttribute(`aria-pressed`)!==`true`,n)),g.append(n)}let S=p(C(`vw.sec.collision`),[g,b,_]),w=n8(`label`,`chk`),T=n8(`input`);T.type=`checkbox`,w.append(T,document.createTextNode(` ${C(`vw.l.volumes`)}`));let E=n8(`div`,`vol-legend`),D=n8(`div`,`dim small`),O=p(C(`vw.sec.volumes`),[w,E,D]),k=!1,A=!1,j=()=>{E.replaceChildren();let e=r.volumeCategories();if(!e.length)D.textContent=C(`vw.vol.empty`);else{for(let t of e){let e=n8(`button`,`vol-chip`);e.type=`button`,e.setAttribute(`aria-pressed`,String(t.on)),e.title=C(`vw.vol.legendHint`);let n=n8(`span`,`vol-sw`);n.style.background=t.color,e.append(n,document.createTextNode(`${t.key.startsWith(`zone:`)?sb(t.key.slice(5),t.label):t.label} `),n8(`span`,`dim`,String(t.count))),e.addEventListener(`click`,()=>{let n=e.getAttribute(`aria-pressed`)!==`true`;e.setAttribute(`aria-pressed`,String(n)),r.setVolumeCategory(t.key,n)}),E.append(e)}D.textContent=r.volumesTruncated()?C(`vw.vol.truncated`):``}};T.addEventListener(`change`,async()=>{if(r.setLayer(`volumes`,T.checked),!(!T.checked||k||A)){A=!0,D.textContent=C(`common.loading`);try{let e=await t(`map_volumes`,{path:s});if(o)return;r.setVolumes(e),r.setLayer(`volumes`,T.checked),k=!0,j()}catch(e){o||(D.textContent=C(`vw.vol.error`,String(e)))}finally{A=!1}}});let M=n8(`div`,`dim small`),N=!1,P=async()=>{if(N)return;N=!0;let e=r.spriteModels().slice(0,48),n=e8(s),i=0,a=0;for(let s of e){if(o)return;M.textContent=C(`vw.sprite.loading`,i,e.length);try{let e=await t(`load_sprite`,{path:t8(n,s)});if(o)return;r.setSpriteInfo(s,e)}catch{a++,r.setSpriteInfo(s,null)}i++}M.textContent=a?C(`vw.sprite.missing`,a):``},F=f(`sprites`,C(`vw.l.sprites`));F?.querySelector(`input`)?.addEventListener(`change`,e=>{e.target.checked&&P()});let I=null,L=f(`sound3d`,C(`vw.l.sound3d`),C(`vw.l.sound3dHint`));L?.querySelector(`input`)?.addEventListener(`change`,e=>{let t=e.target.checked;t&&!I&&!o&&(I=Eb({holder:n,viewer:r,modDir:e8(s)})),I?.setOpen(t)});let R=m(C(`vw.sec.scene`),[f(`lights`,C(`vw.l.lights`),C(`vw.l.lightsHint`)),F,f(`sounds`,C(`vw.l.sounds`),C(`vw.l.soundsHint`)),L,f(`decals`,C(`vw.l.decals`)),f(`routes`,C(`vw.l.routes`)),f(`movers`,C(`vw.l.movers`)),f(`fog`,C(`vw.l.fog`)),f(`sun`,C(`vw.l.sun`)),f(`sky`,C(`vw.l.sky`))]);R&&R.append(M);let z=i.extra,B=!z?.hulls||z.hulls.some(e=>e.available),V=!z?.zones||Object.keys(z.zones).length>0||z.invisible_faces>0;return h&&u.append(h),B&&u.append(S),V&&u.append(O),R&&u.append(R),u.append(n8(`p`,`dim small layers-note`,C(`vw.note`))),{dispose(){o=!0;for(let e of y.values())e.pager?.cancel();I?.dispose(),I=null}}}var a8={critical:`✖`,warn:`▲`,info:`•`},o8=3,s8=new Map;function c8(e,t){for(s8.delete(e),s8.set(e,t);s8.size>o8;)s8.delete(s8.keys().next().value)}var l8=null,u8=null,d8=null;function f8(){d8?.(),d8=null,u8?.dispose(),u8=null,l8?.dispose(),l8=null}function p8(e){let t=e.resources,n=t.items.map(e=>{let t=e.found?e.shared?`shared`:`download`:`missing`,n=e.found?e.shared?C(`res.state.shared`):C(`res.state.download`):C(`res.state.missing`);return`<tr class="res-${t}"><td>${W(function(e){return C(`res.kind.${e}`)}(e.kind))}</td><td><code>${W(e.path)}</code></td><td>${e.found?z(e.size):`—`}</td><td><span class="pill ${t}">${W(n)}</span></td></tr>`}).join(``);return`
    <section>
      <h3>${W(C(`res.title`))}</h3>
      <p class="dim small">${W(C(`res.summary`,t.download_count,z(t.download_size),t.missing))}</p>
      <div class="table-wrap"><table class="table res-table"><tbody>${n}</tbody></table></div>
      <button id="export-fastdl" class="ghost2">${W(C(`res.export`))}</button>
    </section>`}function m8(e,t){var n;let r=e.summary,i=tt(t),a=r.bounds?`${Math.round(r.bounds.size[0])} × ${Math.round(r.bounds.size[1])} × ${Math.round(r.bounds.size[2])} ${C(`detail.units`)}`:`—`,o=e.histogram.slice(0,14).map(([e,t])=>`<tr><td><code>${W(e)}</code></td><td>${t}</td></tr>`).join(``),s=e.lumps.filter(e=>e.length>0).slice(0,8).map(e=>`<tr>
        <td>${W(e.name)}</td>
        <td>${z(e.length)}</td>
        <td><div class="bar" style="width:${Math.max(2,e.percent).toFixed(1)}%"></div>${e.percent.toFixed(1)}%</td>
      </tr>`).join(``);return`
    <header class="detail-head">
      <h2>${W(r.name)}</h2>
      <span class="chip mode-${r.mode}">${W(T(r.mode))}</span>
      ${r.bsp_version===29?`<span class="chip">Quake BSP v29</span>`:``}
      <button id="fav" class="ghost2 fav" aria-pressed="${i.favorite}" title="${W(C(`note.favorite`))}">${i.favorite?`★`:`☆`}</button>
      <button id="export" class="ghost">${W(C(`detail.exportSvg`))}</button>
    </header>
    ${r.title?`<p class="title">“${W(r.title)}”</p>`:``}

    <div class="plan-toolbar">
      <div class="seg" role="group" aria-label="${W(C(`view.label`))}">
        <button type="button" data-view="plan" class="active" aria-pressed="true">${W(C(`view.plan`))}</button>
        <button type="button" data-view="3d" aria-pressed="false">${W(C(`view.3d`))}</button>
        <button type="button" data-view="tex" aria-pressed="false">${W(C(`view.tex`))}</button>
      </div>
      <span class="dim">${W(C(`detail.polygons`,e.polygons))}</span>
    </div>
    <div class="viewer-controls" id="viewer-controls" hidden>
      <label class="chk" id="lm-wrap"><input type="checkbox" id="lm-toggle" checked /> ${W(C(`viewer.lightmaps`))}</label>
      <label class="chk" id="pvs-wrap"><input type="checkbox" id="pvs-toggle" checked /> ${W(C(`viewer.pvs`))}</label>
      <label class="chk"><input type="checkbox" id="tex-alpha" /> ${W(C(`viewer.alpha`))}</label>
      <button id="fps" class="ghost2">${W(C(`viewer.fps`))}</button>
      <button id="fullscreen" class="ghost2">${W(C(`viewer.fullscreen`))}</button>
      <code id="camera-label" class="hintc">${W(C(`viewer.orbitHint`))}</code>
    </div>
    <div class="plan" id="plan-holder">${e.svg}</div>
    <div class="viewer3d" id="viewer3d" hidden><div class="hud" id="hud" aria-live="off"></div></div>
    <p class="legend">
      <span class="key ct"></span> ${W(C(`legend.ct`))}
      <span class="key t"></span> ${W(C(`legend.t`))}
      <span class="key grad"></span> ${W(C(`legend.height`))}
      <span class="dim">${W(C(`viewer.orbitHint`))}</span>
    </p>

    <section>
      <h3>${W(C(`detail.diagnosis`))}</h3>
      <ul class="findings">${(n=e.findings).length?n.map(e=>{let t=E(e);return`
      <li class="finding ${e.severity}">
        <div class="finding-head">${a8[e.severity]} ${W(t.title)} <code>${W(e.id)}</code></div>
        <p>${W(t.detail)}</p>
        <p class="hint">→ ${W(t.hint)}</p>
      </li>`}).join(``):`<li class="finding ok">✔ ${W(C(`detail.noIssues`))}</li>`}</ul>
    </section>

    <section class="notes">
      <h3>${W(C(`note.title`))}</h3>
      <div class="tags" id="tags"></div>
      <div class="tag-add">
        <input id="tag-input" type="text" maxlength="32" placeholder="${W(C(`note.tagPlaceholder`))}" aria-label="${W(C(`note.tagPlaceholder`))}" />
        <button id="tag-add" class="ghost2">${W(C(`note.addTag`))}</button>
      </div>
      <label class="sr-only" for="note-text">${W(C(`note.note`))}</label>
      <textarea id="note-text" rows="3" placeholder="${W(C(`note.notePlaceholder`))}">${W(i.note)}</textarea>
    </section>

    <section class="grid-2">
      <div>
        <h3>${W(C(`detail.geometry`))}</h3>
        <dl class="facts col">
          <div><dt>${W(C(`detail.dimensions`))}</dt><dd>${a}</dd></div>
          <div><dt>${W(C(`detail.faces`))}</dt><dd>${e.face_count.toLocaleString(C(`locale`))}</dd></div>
          <div><dt>${W(C(`detail.vertices`))}</dt><dd>${e.vertex_count.toLocaleString(C(`locale`))}</dd></div>
          <div><dt>${W(C(`detail.models`))}</dt><dd>${e.model_count}</dd></div>
          <div><dt>${W(C(`detail.file`))}</dt><dd>${z(r.file_size)}</dd></div>
        </dl>
      </div>
      <div>
        <h3>${W(C(`detail.textures`))}</h3>
        <dl class="facts col">
          <div><dt>${W(C(`detail.texTotal`))}</dt><dd>${e.texture_count}</dd></div>
          <div><dt>${W(C(`detail.texEmbedded`))}</dt><dd>${e.embedded_textures}</dd></div>
          <div><dt>${W(C(`detail.sky`))}</dt><dd>${e.sky?W(e.sky):`—`}</dd></div>
          <div><dt>${W(C(`detail.wads`))}</dt><dd>${e.wads.length?W(e.wads.join(`, `)):W(C(`detail.none`))}</dd></div>
        </dl>
      </div>
    </section>

    <section class="grid-2">
      <div>
        <h3>${W(C(`detail.topEntities`))}</h3>
        <table class="table"><tbody>${o}</tbody></table>
      </div>
      <div>
        <h3>${W(C(`detail.lumps`))}</h3>
        <table class="table lumps"><tbody>${s}</tbody></table>
      </div>
    </section>

    ${p8(e)}

    <section>
      <h3>${W(C(`ent.title`))}</h3>
      <details id="ent-panel" class="panel">
        <summary>${W(C(`ent.open`,e.summary.entity_count))}</summary>
        <div class="ent-tools">
          <input id="ent-search" type="search" placeholder="${W(C(`ent.search`))}" aria-label="${W(C(`ent.search`))}" />
          <span class="dim small" id="ent-count"></span>
        </div>
        <div id="ent-list" class="ent-list"></div>
      </details>
    </section>

    <section>
      <h3>${W(C(`radar.title`))}</h3>
      <p class="dim small">${W(C(`radar.desc`))}</p>
      <div class="radar-actions">
        <button id="radar-preview" class="ghost2">${W(C(`radar.preview`))}</button>
        <button id="radar-export" class="ghost2" disabled>${W(C(`radar.export`))}</button>
      </div>
      <div id="radar-holder" class="radar-holder" hidden></div>
    </section>

    <details class="texlist">
      <summary>${W(C(`detail.texUsed`,e.textures.length))}</summary>
      <p>${e.textures.map(e=>`<code>${W(e)}</code>`).join(` `)}</p>
    </details>`}function h8(e,n,a,o){let s=G(e,`#plan-holder`),c=G(e,`#viewer3d`),l=G(e,`#viewer-controls`),u=G(e,`#tex-alpha`),d=G(e,`#lm-toggle`),f=G(e,`#pvs-toggle`),p=G(e,`#fps`),m=G(e,`#fullscreen`),h=G(e,`#camera-label`),g=Array.from(e.querySelectorAll(`[data-view]`)),_=null,v=0;G(e,`#export`).addEventListener(`click`,async()=>{let e=await i({defaultPath:`${n.summary.name}.svg`,filters:[{name:`SVG`,extensions:[`svg`]}]});e&&(await t(`export_text`,{target:e,content:n.svg}),o.setStatus(C(`status.exported`,e)))});let y=e=>h.textContent=C(e);u.addEventListener(`change`,()=>l8?.setTransparent(u.checked)),d.addEventListener(`change`,()=>l8?.setLightmaps(d.checked)),f.addEventListener(`change`,()=>l8?.setPvs(f.checked));let b=()=>{p.dataset.on=`0`,p.textContent=C(`viewer.fps`),y(`viewer.orbitHint`)};p.addEventListener(`click`,()=>{l8&&(p.dataset.on===`1`?(l8.exitFirstPerson(),b()):(l8.enterFirstPerson(),p.dataset.on=`1`,p.textContent=C(`viewer.fpsExit`),y(`viewer.fpsHint`)))});let x=()=>{document.pointerLockElement||b()};document.addEventListener(`pointerlockchange`,x),m.addEventListener(`click`,()=>l8?.setFullscreen(!document.fullscreenElement));let S=()=>{m.textContent=document.fullscreenElement?C(`viewer.fullscreenExit`):C(`viewer.fullscreen`)};document.addEventListener(`fullscreenchange`,S);let w=async r=>{let i=++v;u8?.dispose(),u8=null,l8?.dispose(),l8=null,s.hidden=r!==`plan`,c.hidden=r===`plan`;for(let e of g){let t=e.dataset.view===r;e.classList.toggle(`active`,t),e.setAttribute(`aria-pressed`,String(t))}if(l.hidden=r===`plan`,G(e,`#lm-wrap`).hidden=r!==`tex`,r===`plan`){u.checked=!1,b();return}y(`viewer.orbitHint`);let a=s8.get(n.summary.path);if(!a){c.innerHTML=`<div class="loading">${W(C(`viewer.loading`))}</div>`;try{let e=en(await t(`map_mesh`,{path:n.summary.path}));a={mesh:e,chunks:await Tt(e)},c8(n.summary.path,a)}catch(e){if(i!==v)return;c.innerHTML=`<div class="loading error">${W(String(e))}</div>`;return}}if(i!==v)return;c.replaceChildren(),_=document.createElement(`div`),_.className=`hud`,c.append(_);let{mesh:o,chunks:p}=a;G(e,`#lm-wrap`).hidden=r!==`tex`||!o.lightmap,G(e,`#pvs-wrap`).hidden=!o.pvs,(l8=vb(c,o,{textured:r===`tex`,chunks:p})).setLightmaps(d.checked),l8.setPvs(f.checked),l8.setTransparent(u.checked),u8=i8({holder:c,viewer:l8,detail:n,textured:r===`tex`}),l8.onStats(e=>{if(!_)return;let t=e.leaf>=0?` · ${C(`viewer.leaf`,e.leaf)}`:``,n=function(e){let t=e=>String(Math.round(e));return{pos:`${t(e.x)} ${t(e.y)} ${t(e.z)}`,yaw:t(e.yaw)}}(e.cam);_.textContent=`${C(`viewer.tris`,e.drawn.toLocaleString(C(`locale`)),e.total.toLocaleString(C(`locale`)))}${t}${e.pvsActive?` · PVS`:``} · ${C(`viewer.cam`,n.pos,n.yaw)}`})};for(let e of g)e.addEventListener(`click`,()=>void w(e.dataset.view));let T=G(e,`#fav`),E=G(e,`#tags`),D=G(e,`#tag-input`),O=G(e,`#note-text`),k=()=>{E.replaceChildren();for(let e of tt(a).tags){let t=document.createElement(`span`);t.className=`tag`,t.textContent=e;let n=document.createElement(`button`);n.type=`button`,n.className=`tag-x`,n.textContent=`×`,n.setAttribute(`aria-label`,C(`note.removeTag`,e)),n.addEventListener(`click`,async()=>{await nt(a,{tags:tt(a).tags.filter(t=>t!==e)}),k(),o.onAnnotationChange()}),t.append(n),E.append(t)}},A=async()=>{let e=D.value.toLowerCase().replace(/[,;]+/g,` `).trim().replace(/\s+/g,`-`).slice(0,32).replace(/-+$/,``);D.value=``,e&&!tt(a).tags.includes(e)&&(await nt(a,{tags:[...tt(a).tags,e]}),k(),o.onAnnotationChange())};G(e,`#tag-add`).addEventListener(`click`,()=>void A()),D.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),A())}),T.addEventListener(`click`,async()=>{let e=!tt(a).favorite;await nt(a,{favorite:e}),T.textContent=e?`★`:`☆`,T.setAttribute(`aria-pressed`,String(e)),o.onAnnotationChange()}),O.addEventListener(`change`,async()=>{await nt(a,{note:O.value}),o.onAnnotationChange()}),k(),G(e,`#export-fastdl`).addEventListener(`click`,async()=>{let e=await i({defaultPath:`${n.summary.name}-fastdl.txt`,filters:[{name:`TXT`,extensions:[`txt`]}]});e&&(await t(`export_text`,{target:e,content:n.resources.items.filter(e=>e.found&&!e.shared).map(e=>e.path).join(`
`).concat(`
`)}),o.setStatus(C(`status.exported`,e)))});let j=G(e,`#ent-panel`),M=G(e,`#ent-list`),N=G(e,`#ent-search`),P=G(e,`#ent-count`),F=null,I=async e=>{e.origin&&(l8||await w(`tex`),l8?.focusOn(e.origin),c.scrollIntoView({block:`center`,behavior:`smooth`}))},L=()=>{if(!F)return;let e=N.value.trim().toLowerCase(),t=F.filter(t=>!e||t.classname.toLowerCase().includes(e)||(t.targetname??``).toLowerCase().includes(e)||t.keys.some(([t,n])=>t.toLowerCase().includes(e)||n.toLowerCase().includes(e)));P.textContent=C(`ent.count`,t.length,F.length),M.replaceChildren();for(let e of t.slice(0,300)){let t=document.createElement(`div`);t.className=`ent-row`;let n=e.origin?e.origin.map(e=>Math.round(e)).join(` `):`—`;t.innerHTML=`
        <div class="ent-main">
          <code class="ent-class">${W(e.classname)}</code>
          ${e.targetname?`<span class="ent-name">${W(e.targetname)}</span>`:``}
          <span class="dim small">${W(n)}</span>
          <button class="ghost2 ent-go" ${e.origin?``:`disabled`}>${W(C(`ent.go`))}</button>
        </div>
        <details class="ent-keys"><summary>${W(C(`ent.keys`,e.keys.length))}</summary>
          <table class="table"><tbody>${e.keys.map(([e,t])=>`<tr><td><code>${W(e)}</code></td><td>${W(t)}</td></tr>`).join(``)}</tbody></table>
        </details>`,t.querySelector(`.ent-go`).addEventListener(`click`,()=>void I(e)),M.append(t)}if(t.length>300){let e=document.createElement(`p`);e.className=`dim small`,e.textContent=C(`ent.more`,t.length-300),M.append(e)}};j.addEventListener(`toggle`,async()=>{if(j.open&&!F){M.innerHTML=`<div class="loading">${W(C(`common.loading`))}</div>`;try{F=await t(`map_entities`,{path:n.summary.path}),L()}catch(e){M.innerHTML=`<div class="loading error">${W(String(e))}</div>`}}});let R=0;N.addEventListener(`input`,()=>{window.clearTimeout(R),R=window.setTimeout(L,120)});let z=G(e,`#radar-preview`),B=G(e,`#radar-export`),V=G(e,`#radar-holder`);z.addEventListener(`click`,async()=>{V.hidden=!1,V.innerHTML=`<div class="loading">${W(C(`common.loading`))}</div>`;try{let e=await t(`map_radar`,{path:n.summary.path});V.innerHTML=`<img alt="${W(C(`radar.alt`,n.summary.name))}" src="${e}" />`,B.disabled=!1}catch(e){V.innerHTML=`<div class="loading error">${W(String(e))}</div>`}}),B.addEventListener(`click`,async()=>{let e=await r({directory:!0,multiple:!1,title:C(`radar.pickDir`)});if(typeof e==`string`)try{let r=await t(`export_radar`,{path:n.summary.path,outDir:e});o.setStatus(C(`radar.done`,r.length,e))}catch(e){o.setStatus(String(e),`error`)}}),d8=()=>{v++,document.removeEventListener(`pointerlockchange`,x),document.removeEventListener(`fullscreenchange`,S),window.clearTimeout(R)}}var g8=e=>e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase();function _8(e,t){let n=g8(e).replace(/\s+/g,``),r=g8(t);if(!n)return 0;let i=0,a=0,o=-2;for(let e of n){let t=r.indexOf(e,a);if(t<0)return-1;let n=t===0||/[\s_\-./]/.test(r[t-1]??``);i+=1+(t===o+1?4:0)+(n?3:0)+(t===0?4:0),o=t,a=t+1}return r.includes(g8(e).trim())&&(i+=10),i-(r.length-n.length)*.05}function v8(e,t,n=40){if(!t.trim())return e.slice(0,n);let r=[];for(let n of e){let e=_8(t,n.label),i=Math.max(_8(t,n.hint??``),_8(t,n.keywords??``))-6,a=Math.max(e,i);a>=0&&r.push({item:n,score:a+(n.group===`action`?.5:0)})}return r.sort((e,t)=>t.score-e.score||e.item.label.localeCompare(t.item.label)),r.slice(0,n).map(e=>e.item)}function y8(e,t=`pt-BR`){if(!Number.isFinite(e)||e<0)return`–`;let n=[`B`,`KB`,`MB`,`GB`,`TB`],r=e,i=0;for(;r>=1024&&i<n.length-1;)r/=1024,i++;if(i===0)return`${Math.round(r)} B`;let a=+(r<10);return`${r.toLocaleString(t,{minimumFractionDigits:a,maximumFractionDigits:a})} ${n[i]}`}function b8(e){if(!Number.isFinite(e)||e<0)return`–`;let t=Math.round(e*100),n=t%100,r=Math.floor(t/100)%60,i=Math.floor(t/6e3)%60,a=Math.floor(t/36e4),o=e=>String(e).padStart(2,`0`);return a>0?`${a}:${o(i)}:${o(r)}`:`${i}:${o(r)}.${o(n)}`}function x8(e){return e.replace(/[^\w.-]+/g,`_`)||`arquivo`}function S8(e){let t=e.replace(/[\\/]+$/,``),n=/^(.*)[\\/]maps$/i.exec(t);return n&&n[1]?n[1]:t}function C8(e,t){let n=e.includes(`\\`)?`\\`:`/`,r=e.replace(/[\\/]+$/,``),i=t.replace(/^[\\/]+/,``);return`${r}${n}${n===`\\`?i.replace(/\//g,`\\`):i}`}function w8(e){return e.split(/[\\/]/).pop()??e}function T8(e){let t=e.lastIndexOf(`/`);return t<0?``:e.slice(0,t)}function E8(e){let t=e.lastIndexOf(`.`);return t<=0?``:e.slice(t+1).toLowerCase()}function ex(e){switch(E8(e)){case`bsp`:return`map`;case`wad`:return`wad`;case`mdl`:return`model`;case`spr`:return`sprite`;case`wav`:case`mp3`:case`ogg`:return`sound`;case`bmp`:case`tga`:case`png`:case`jpg`:case`jpeg`:case`gif`:case`pcx`:case`dds`:case`lmp`:return`image`;case`nav`:return`nav`;case`dem`:return`demo`;case`txt`:case`res`:case`lst`:case`log`:case`html`:case`htm`:case`xml`:case`md`:case`json`:case`csv`:case`inf`:return`text`;case`pak`:return`pak`;case`dll`:case`so`:case`dylib`:case`exe`:return`dll`;case`cfg`:case`rc`:case`ini`:case`gam`:case`scr`:case`vdf`:return`cfg`;default:return`other`}}function tx(e){return e.kind===`other`?ex(e.name):e.kind}function nx(e){return`${e.origin}:${e.layer}:${e.pak??``}:${e.path}`}var rx={query:``,kind:``,layer:``,sort:`path`,desc:!1};function ix(e,t){let n=t.toLowerCase().split(/\s+/).filter(Boolean);if(!n.length)return!0;let r=(e.pak?`${e.pak}/${e.path}`:e.path).toLowerCase();return n.every(e=>r.includes(e))}var ax={mod:0,valve:1,pak:2};function ox(e,t,n=!1){let r=(e,t)=>e.localeCompare(t,`en`,{numeric:!0,sensitivity:`base`}),i=(e,t)=>r(e.path,t.path)||ax[e.layer]-ax[t.layer]||r(e.pak??``,t.pak??``),a=(e,n)=>{switch(t){case`name`:return r(e.name,n.name)||i(e,n);case`size`:return e.size-n.size||i(e,n);case`kind`:return r(tx(e),tx(n))||i(e,n);default:return i(e,n)}},o=[...e].sort(a);return n?o.reverse():o}function sx(e){let t=new Map;for(let n of e){let e=tx(n),r=t.get(e)??{count:0,bytes:0};r.count++,r.bytes+=n.size,t.set(e,r)}return t}function cx(e){let t={name:``,path:``,isDir:!0,size:0,fileCount:0,entry:null,children:[]},n=new Map([[``,t]]),r=e=>{let t=n.get(e);if(t)return t;let i=r(T8(e)),a={name:w8(e),path:e,isDir:!0,size:0,fileCount:0,entry:null,children:[]};return i.children.push(a),n.set(e,a),a};for(let i of e){let e=i.pak?`${i.pak}/${i.path}`:i.path,a=r(T8(e));a.children.push({name:i.name,path:e,isDir:!1,size:i.size,fileCount:1,entry:i,children:[]});let o=a;for(;o.size+=i.size,o.fileCount++,o!==t;)o=n.get(T8(o.path))??t}let i=e=>{e.children.sort((e,t)=>Number(t.isDir)-Number(e.isDir)||e.name.localeCompare(t.name,`en`,{numeric:!0,sensitivity:`base`})),e.children.forEach(i)};return i(t),t}function lx(e,t,n=!1){let r=[],i=(e,a)=>{for(let o of e.children)r.push({node:o,depth:a}),o.isDir&&(n||t.has(o.path))&&i(o,a+1)};return i(e,0),r}function ux(e,t,n,r,i=6){if(r<=0||n<=0)return[0,0];let a=Math.min(r,Math.ceil((e+t)/n)+i);return[Math.min(a,Math.max(0,Math.floor(e/n)-i)),a]}function dx(e,t){let n=e.length,r=Math.max(1,Math.floor(t));if(n<=r)return e.map(([e,t])=>[e,t]);let i=[];for(let t=0;t<r;t++){let a=Math.floor(t*n/r),o=Math.max(a+1,Math.floor((t+1)*n/r)),s=1,c=-1;for(let t=a;t<o&&t<n;t++){let[n,r]=e[t];n<s&&(s=n),r>c&&(c=r)}i.push([s,c])}return i}function fx(e,t,n,r=1){if(!e.length||t<=0||n<=0)return[];let i=dx(e,Math.max(1,Math.floor(t))),a=n/2,o=e=>Math.max(-1,Math.min(1,e*r)),s=e=>i.length===1?0:e*t/(i.length-1),c=i.map(([,e],t)=>[s(t),a-o(e)*a]),l=i.map(([e],t)=>[s(t),a-o(e)*a]).reverse();return[...c,...l]}function px(e,t,n){return t>0?Math.max(0,Math.min(1,e/t))*n:0}function mx(e,t,n){return t>0?e.map(e=>({start:e.start_sample/t,end:e.end_sample==null?n:e.end_sample/t,source:e.source})):[]}var hx=.1;function gx(e,t){let n=1/Math.max(.1,t),r=[],i=0;return e.forEach((e,t)=>{e.kind===`group`?e.images.forEach((n,a)=>{let o=e.durations[a],s=o!=null&&o>0?o:hx;r.push({frame:t,image:a,start:i,duration:s}),i+=s}):(r.push({frame:t,image:0,start:i,duration:n}),i+=n)}),r}function _x(e){let t=e[e.length-1];return t?t.start+t.duration:0}function vx(e,t,n=!0){if(!e.length)return-1;let r=_x(e);if(!(r>0))return 0;let i=t;i=n?(t%r+r)%r:Math.max(0,Math.min(t,r-1e-9));let a=0,o=e.length-1;for(;a<o;){let t=a+o+1>>1;e[t].start<=i?a=t:o=t-1}return a}function yx(e,t=16,n=0){let r=[];for(let i=0;i<e.length;i+=t){let a=e.subarray(i,i+t),o=Array.from(a,e=>e.toString(16).padStart(2,`0`));for(;o.length<t;)o.push(`  `);let s=Array.from(a,e=>e>=32&&e<127?String.fromCharCode(e):`.`).join(``),c=t/2;r.push(`${(n+i).toString(16).padStart(8,`0`)}  ${o.slice(0,c).join(` `)}  ${o.slice(c).join(` `)}  |${s}|`)}return r.join(`
`)}function bx(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}var xx=[{id:`maps`,title:`claude.group.maps`,tools:[{name:`list_maps`,desc:[`Lista os .bsp de uma pasta com resumo barato.`,`Lists the .bsp files in a folder with a cheap summary.`]},{name:`map_summary`,desc:[`Detalhe completo do mapa: modo, spawns, céu, WADs, lumps, achados.`,`Full map detail: mode, spawns, sky, WADs, lumps, findings.`]},{name:`map_diagnostics`,desc:[`Todas as regras do diagnóstico, por gravidade.`,`Every diagnostic rule, by severity.`]},{name:`map_entities`,desc:[`Entidades com chaves e posição; filtra por classe ou texto.`,`Entities with keys and position; filter by class or text.`]},{name:`map_resources`,desc:[`O que o mapa precisa para rodar: FastDL, ausentes, tamanhos.`,`What the map needs to run: FastDL, missing files, sizes.`]},{name:`map_textures`,desc:[`Texturas da tabela do BSP e de onde vêm (embutida, WAD, ausente).`,`BSP texture table and where each comes from (embedded, WAD, missing).`]},{name:`map_scene`,desc:[`Fog, céu, luzes, decals, sprites, sons, movers e rotas de trem.`,`Fog, sky, lights, decals, sprites, sounds, movers and train paths.`]},{name:`map_volumes`,desc:[`Zonas e gatilhos com caixa; superfícies invisíveis por contagem.`,`Zones and triggers with boxes; invisible surfaces by count.`]},{name:`map_hulls_info`,desc:[`Contagens de colisão: hulls 1 a 3, planos, nós, folhas.`,`Collision counts: hulls 1-3, planes, nodes, leaves.`]},{name:`map_nearby`,desc:[`Entidades e superfícies perto de um ponto do mapa.`,`Entities and surfaces near a point in the map.`]},{name:`compare_maps`,desc:[`Compara dois mapas: lumps, entidades, texturas, WADs e achados.`,`Compares two maps: lumps, entities, textures, WADs and findings.`]},{name:`audit_folder`,desc:[`Auditoria da pasta inteira, com duplicados.`,`Whole-folder audit, with duplicates.`]},{name:`server_checklist`,desc:[`Auditoria, ausentes, FastDL total e próximos passos.`,`Audit, missing files, total FastDL and next steps.`]}]},{id:`files`,title:`claude.group.files`,tools:[{name:`list_roots`,desc:[`Pastas que o servidor pode ler. Comece por aqui.`,`Folders the server may read. Start here.`]},{name:`mod_files`,desc:[`Arquivos do mod, inclusive dentro de .pak.`,`Mod files, including those inside .pak.`]},{name:`mod_file_analyze`,desc:[`Análise por formato: áudio, nav, demo, pak, liblist, texto.`,`Per-format analysis: audio, nav, demo, pak, liblist, text.`]},{name:`wad_list`,desc:[`Diretório de um WAD2/WAD3: nome, tipo, dimensões.`,`Directory of a WAD2/WAD3: name, type, size.`]},{name:`wad_usage`,desc:[`Quais mapas usam cada textura de um WAD.`,`Which maps use each texture of a WAD.`]},{name:`texture_usage`,desc:[`Em quais mapas e WADs uma textura aparece.`,`Which maps and WADs a texture appears in.`]},{name:`model_info`,desc:[`Bones, sequências, bodyparts, hitboxes e texturas de um .mdl.`,`Bones, sequences, bodyparts, hitboxes and textures of a .mdl.`]},{name:`sprite_info`,image:!0,desc:["Cabeçalho e quadros de um .spr; com `frame`, a imagem.","Header and frames of a .spr; with `frame`, the image."]},{name:`audio_info`,desc:[`Metadados de WAV/MP3: codec, taxa, duração, loops.`,`WAV/MP3 metadata: codec, rate, duration, loops.`]},{name:`nav_info`,desc:[`Áreas, conexões e lugares de um .nav dos bots.`,`Areas, connections and places of a bot .nav.`]},{name:`demo_info`,desc:[`Cabeçalho e diretório de uma demo .dem.`,`Header and directory of a .dem demo.`]}]},{id:`visual`,title:`claude.group.visual`,tools:[{name:`map_view`,image:!0,desc:[`Render 3D do mapa com texturas e lightmap: visão geral, planta, spawn ou câmera livre.`,`3D render of the map with textures and lightmap: overview, plan, spawn or free camera.`]},{name:`map_radar`,image:!0,desc:[`Radar verde do mapa; grava overviews/ só com --allow-write.`,`Green radar of the map; writes overviews/ only with --allow-write.`]},{name:`map_texture_sheet`,image:!0,desc:[`Folha com as texturas que o mapa usa.`,`Contact sheet of the textures the map uses.`]},{name:`map_skybox`,image:!0,desc:[`Os 6 lados do céu do mapa numa imagem.`,`The map's 6 sky sides in one image.`]},{name:`map_lightmap`,image:!0,desc:[`Atlas de lightmaps do mapa.`,`The map's lightmap atlas.`]},{name:`model_view`,image:!0,desc:[`Modelo .mdl com skin, em repouso ou num quadro de sequência.`,`A .mdl model with skin, at rest or on a sequence frame.`]},{name:`model_turnaround`,image:!0,desc:[`O modelo visto de vários ângulos numa imagem.`,`The model seen from several angles in one image.`]},{name:`model_filmstrip`,image:!0,desc:[`Quadros de uma sequência lado a lado.`,`Frames of a sequence side by side.`]},{name:`model_texture`,image:!0,desc:[`Textura (skin) de um modelo.`,`A model's texture (skin).`]},{name:`sprite_sheet`,image:!0,desc:[`Todos os quadros de um .spr numa folha.`,`All frames of a .spr on one sheet.`]},{name:`wad_texture`,image:!0,desc:[`Uma textura de WAD como imagem.`,`A WAD texture as an image.`]},{name:`wad_sheet`,image:!0,desc:[`Folha de contato das texturas de um WAD.`,`Contact sheet of a WAD's textures.`]},{name:`image_view`,image:!0,desc:[`TGA, BMP ou LMP decodificado (céu, spray, HUD).`,`Decoded TGA, BMP or LMP (sky, spray, HUD).`]},{name:`audio_waveform`,image:!0,desc:[`Forma de onda de um WAV como imagem.`,`A WAV's waveform as an image.`]}]}];function Sx(e,t){let n=e=>e.normalize(`NFD`).replace(/[̀-ͯ]/g,``).toLowerCase(),r=n(e.trim());return r?xx.map(e=>({...e,tools:e.tools.filter(e=>n(e.name).includes(r)||n(e.desc[t]).includes(r))})).filter(e=>e.tools.length):xx}function Cx(e){let t=e&&e.trim()?e.trim():`/caminho/cstrike`;return`claude mcp add bsp-museum -- /caminho/bsp-museum-mcp serve --root ${/\s/.test(t)?`"${t}"`:t}`}function wx(e){let t=e&&e.trim()?e.trim():`/caminho/cstrike`;return JSON.stringify({mcpServers:{"bsp-museum":{command:`/caminho/bsp-museum-mcp`,args:[`serve`,`--root`,t]}}},null,2)}var Tx=(e=C(`common.loading`))=>`<div class="exp-state"><div class="spinner" aria-hidden="true"></div><span>${W(e)}</span></div>`,Ex=e=>`<div class="exp-state exp-error" role="alert">${W(e)}</div>`,e5=e=>`<div class="exp-state exp-empty">${W(e)}</div>`,t5=(e,t=`warn`)=>`<div class="exp-notice" data-tone="${t}" role="note">${W(e)}</div>`,n5={map:`BSP`,wad:`WAD`,model:`MDL`,sprite:`SPR`,sound:`SND`,image:`IMG`,nav:`NAV`,demo:`DEM`,text:`TXT`,pak:`PAK`,dll:`BIN`,cfg:`CFG`,other:`···`};function r5(e){return`<span class="kbadge" data-kind="${e}" title="${W(C(`exp.kind.${e}`))}" aria-hidden="true">${n5[e]}</span>`}function i5(e){return`<span class="chip layer-chip" data-layer="${e}">${W(C(`exp.layer.${e}`))}</span>`}var a5=e=>y8(e,C(`locale`));function o5(e){return`<dl class="exp-facts">${e.filter(([,e])=>e!==``).map(([e,t])=>`<div><dt>${W(e)}</dt><dd>${t}</dd></div>`).join(``)}</dl>`}function s5(e){return e.length?`<details class="exp-warnings"><summary>${W(C(`exp.warnings`,e.length))}</summary><ul>${e.map(e=>`<li>${W(e)}</li>`).join(``)}</ul></details>`:``}function c5(e,t){let n=document.createElement(`a`);n.href=e,n.download=t,document.body.append(n),n.click(),n.remove()}async function l5(e){try{return await navigator.clipboard.writeText(e),!0}catch{return!1}}async function u5(e,t){let n=await l5(t),r=e.textContent;e.textContent=C(n?`exp.copied`:`exp.copyFail`),window.setTimeout(()=>{e.textContent=r},1200)}var d5=1e5,f5={modRoot:null,mapsDir:null,listing:null,loading:!1,error:null},p5=new Set,m5=0;function h5(){for(let e of[...p5])e()}function g5(e){return typeof e==`string`?e:e instanceof Error?e.message:String(e)}async function _5(e){let n=++m5;if(f5.modRoot=e,f5.mapsDir=e?C8(e,`maps`):null,f5.listing=null,f5.error=null,f5.loading=!!e,h5(),e){try{let r=await t(`list_mod_files`,{modRoot:e,includePaks:!0,maxEntries:d5});if(n!==m5)return;f5.listing=r}catch(e){if(n!==m5)return;f5.error=g5(e)}f5.loading=!1,h5()}}async function v5(){let e=await r({directory:!0,multiple:!1,title:C(`exp.pickTitle`)});return typeof e==`string`?e:null}function y5(){return f5.listing?.entries??[]}function b5(e){let t=f5.listing;if(!t||e.layer===`pak`)return null;let n=e.origin===`valve`?t.valve_root:t.mod_root;return n?C8(n,e.path):null}function x5(e){let t=f5.listing;return{modRoot:t?.mod_root??f5.modRoot??``,valveRoot:t?.valve_root??null,rel:e.pak?`${e.pak}/${e.path}`:e.path,origin:e.origin}}var S5=xx.reduce((e,t)=>e+t.tools.length,0),C5=[`p`,`v`,`w`,`tr`,`ct`,`zombie`],w5=[`terror`,`terrorist`,`leet`,`arctic`,`guerilla`,`militia`,`phoenix`,`anarch`],T5=[`urban`,`gign`,`gsg9`,`sas`,`vip`,`spetsnaz`,`seal`,`swat`,`fbi`,`nighthawk`],E5=[`zomb`,`zumb`,`zp`,`zclass`],e7=/(^|[\\/])models[\\/]player([\\/]|$)/i;function t7(e){let t=e.split(/[\\/]/).pop()??e,n=t.lastIndexOf(`.`);return(n>0?t.slice(0,n):t).toLowerCase()}function n7(e){let t=t7(e);return t.startsWith(`v_`)?`v`:t.startsWith(`w_`)?`w`:t.startsWith(`p_`)?`p`:null}function r7(e,t){return n7(t)===`p`||e7.test(e.replace(/\\/g,`/`))}function i7(e,t){return e.some(e=>t.some(t=>e.startsWith(t)))}function a7(e,t){let n=function(e,t){return[t7(t),...T8(e).split(`/`)].flatMap(e=>e.toLowerCase().split(/[^a-z0-9]+/)).filter(e=>e.length>1)}(e,t);return i7(n,E5)?`zombie`:i7(n,T5)?`ct`:i7(n,w5)?`tr`:null}function o7(e,t){switch(e){case`p`:return r7(t.path,t.name);case`v`:case`w`:return n7(t.name)===e;default:return a7(t.path,t.name)===e}}function s7(e,t){return e.filter(e=>tx(e)===`model`&&e.layer!==`pak`&&(t===null||o7(t,e)))}function c7(e){let t=new Intl.Collator(`en`,{numeric:!0,sensitivity:`base`}),n=new Map;for(let t of e){let e=T8(t.path),r=n.get(e);r?r.push(t):n.set(e,[t])}for(let e of n.values())e.sort((e,n)=>t.compare(e.name,n.name));return new Map([...n].sort((e,n)=>t.compare(e[0],n[0])))}function l7(e){let t=s7(e,null),n={p:0,v:0,w:0,tr:0,ct:0,zombie:0};for(let e of C5)n[e]=t.filter(t=>o7(e,t)).length;return n}var u7=[`up`,`dn`,`lf`,`rt`,`ft`,`bk`],d7=/^(.+?)(up|dn|lf|rt|ft|bk)\.(tga|bmp)$/i;function f7(e){return/(^|[\\/])gfx[\\/]env[\\/][^\\/]+$/i.test(e)}function p7(e){if(!f7(e))return null;let t=Math.max(e.lastIndexOf(`/`),e.lastIndexOf(`\\`)),n=e.slice(0,t+1),r=d7.exec(e.slice(t+1));if(!r)return null;let i=r[2];return{dir:n,prefix:r[1],ext:r[3],face:i.toLowerCase(),upper:i===i.toUpperCase()&&i!==i.toLowerCase()}}function m7(e,t,n=e.ext){return`${e.dir}${e.prefix}${e.upper?t.toUpperCase():t}.${n}`}function h7(e){let t=e.toLowerCase(),n=t===`tga`?`bmp`:`tga`;return[e,t===e?n:n.toUpperCase()]}var g7=140;function _7(e,t){return getComputedStyle(document.documentElement).getPropertyValue(e).trim()||t}function v7(e){var t=e.peak;let n=t==null||!(t>0)?null:20*Math.log10(Math.min(t,1)),r=`${b8(e.duration_secs)}${e.duration_approx?` ≈`:``}`,i=[[C(`exp.aud.container`),`${W(e.container.toUpperCase())} · ${W(e.codec)}`],[C(`exp.aud.channels`),e.channels===1?C(`exp.aud.mono`):e.channels===2?C(`exp.aud.stereo`):String(e.channels)],[C(`exp.aud.rate`),`${e.sample_rate.toLocaleString(C(`locale`))} Hz`],[C(`exp.aud.bits`),e.bits_per_sample?`${e.bits_per_sample} bit`:``],[C(`exp.aud.bitrate`),e.bitrate_kbps?`${e.bitrate_kbps} kbps`:``],[C(`exp.aud.duration`),r],[C(`exp.aud.frames`),e.sample_frames==null?``:e.sample_frames.toLocaleString(C(`locale`))],[C(`exp.aud.peak`),e.peak==null?``:`${(e.peak*100).toFixed(1)}%${n==null?``:` (${n.toFixed(1)} dBFS)`}`],[C(`exp.aud.size`),a5(e.size_bytes)]],a=e.tags.length?`<h4>${W(C(`exp.aud.tags`))}</h4>${o5(e.tags.map(e=>[e.key,W(e.value)]))}`:``,o=mx(e.loops,e.sample_rate,e.duration_secs),s=o.length?`<h4>${W(C(`exp.aud.loops`))}</h4><ul class="exp-list-plain">${o.map(e=>`<li><span class="dot loop"></span>${W(b8(e.start))} → ${W(b8(e.end))} <small class="dim">(${W(e.source)})</small></li>`).join(``)}</ul>`:``,c=e.cue_points.length?`<h4>${W(C(`exp.aud.cues`))}</h4><ul class="exp-list-plain">${e.cue_points.map(t=>`<li><span class="dot cue"></span>#${t.id} · ${W(b8(t.sample_offset/(e.sample_rate||1)))}</li>`).join(``)}</ul>`:``;return`${o5(i)}${s}${c}${a}${s5(e.warnings)}`}function y7(e,n){let r=!1,i=0,a=null,o=[];e.innerHTML=Tx(C(`exp.aud.loading`));let s=x5(n);Promise.all([t(`analyze_mod_file`,s),t(`read_mod_audio`,s).then(e=>({ok:!0,v:e}),e=>({ok:!1,e:g5(e)}))]).then(([t,n])=>{r||(t.analysis.type===`audio`?c(t.analysis,n):e.innerHTML=e5(C(`exp.aud.unsupported`)))},t=>{r||(e.innerHTML=Ex(g5(t)))});function c(t,s){let c=t.duration_secs,l=mx(t.loops,t.sample_rate,c);e.innerHTML=`
      <div class="aud-player">
        <h3 class="exp-title">${W(n.name)}</h3>
        <div class="aud-wave-wrap"><canvas class="aud-wave" height="${g7}" aria-label="${W(C(`exp.aud.waveAria`))}"></canvas></div>
        <div class="aud-legend">
          <span><span class="dot loop"></span>${W(C(`exp.aud.legend.loop`))}</span>
          <span><span class="dot cue"></span>${W(C(`exp.aud.legend.cue`))}</span>
          <span><span class="dot head"></span>${W(C(`exp.aud.legend.head`))}</span>
          ${l.length?`<label class="chk"><input type="checkbox" class="aud-honor" /> ${W(C(`exp.aud.honorLoop`))}</label>`:``}
          <label class="chk"><input type="checkbox" class="aud-boost" checked /> ${W(C(`exp.aud.boost`))}</label>
        </div>
        ${s.ok&&t.playable?`<audio class="aud-el" controls preload="auto" src="${s.v.data_url}"></audio>`:`<div class="exp-notice" data-tone="warn">${W(s.ok?C(`exp.aud.notPlayable`,t.codec):`${C(`exp.aud.readFail`)}: ${s.e}`)}</div>`}
        <div class="aud-time"><output class="aud-pos">0:00.00</output> / <span>${W(b8(c))}</span></div>
        <div class="aud-meta">${v7(t)}</div>
      </div>`;let u=e.querySelector(`.aud-wave`);a=e.querySelector(`.aud-el`);let d=e.querySelector(`.aud-pos`),f=e.querySelector(`.aud-honor`),p=e.querySelector(`.aud-boost`),m=0;function h(){let e=window.devicePixelRatio||1,n=Math.max(200,Math.floor(u.parentElement.clientWidth));m=n,(u.width!==Math.round(n*e)||u.height!==Math.round(g7*e))&&(u.width=Math.round(n*e),u.height=Math.round(g7*e),u.style.width=`${n}px`,u.style.height=`${g7}px`);let r=u.getContext(`2d`);r.setTransform(e,0,0,e,0,0),r.clearRect(0,0,n,g7),r.fillStyle=_7(`--well`,`#0a0e14`),r.fillRect(0,0,n,g7);for(let e of l){let t=px(e.start,c,n),i=px(e.end,c,n);r.fillStyle=`rgba(242, 193, 78, 0.14)`,r.fillRect(t,0,Math.max(1,i-t),g7)}if(r.strokeStyle=_7(`--line`,`#232c38`),r.beginPath(),r.moveTo(0,70.5),r.lineTo(n,70.5),r.stroke(),t.envelope&&t.envelope.length){let e=fx(t.envelope,n,g7,p.checked?function(e){return e==null||!(e>0)?1:Math.max(1,Math.min(8,.9/e))}(t.peak):1);r.beginPath(),e.forEach(([e,t],n)=>n?r.lineTo(e,t):r.moveTo(e,t)),r.closePath(),r.fillStyle=_7(`--accent`,`#1f7a8c`),r.fill()}else r.fillStyle=_7(`--dim`,`#8b98a5`),r.font=`12px ui-sans-serif, system-ui, sans-serif`,r.textAlign=`center`,r.fillText(C(`exp.aud.noWave`),n/2,g7/2-8);for(let e of l){r.strokeStyle=_7(`--warm`,`#f2c14e`),r.lineWidth=2;for(let t of[e.start,...e.end<c?[e.end]:[]]){let e=Math.round(px(t,c,n))+.5;r.beginPath(),r.moveTo(e,0),r.lineTo(e,g7),r.stroke()}}r.lineWidth=1,r.strokeStyle=_7(`--t`,`#f0883e`);for(let e of t.cue_points){let i=Math.round(px(e.sample_offset/(t.sample_rate||1),c,n))+.5;r.beginPath(),r.setLineDash([3,3]),r.moveTo(i,0),r.lineTo(i,g7),r.stroke(),r.setLineDash([])}let i=a?.currentTime??0,o=Math.round(px(i,c,n))+.5;r.strokeStyle=_7(`--text`,`#e6edf3`),r.lineWidth=1.5,r.beginPath(),r.moveTo(o,0),r.lineTo(o,g7),r.stroke(),d.textContent=b8(i)}function g(){if(i=0,!r&&a){if(f?.checked&&!a.paused){let e=l[0];e&&a.currentTime>=e.end-.005&&(a.currentTime=e.start)}h(),!a.paused&&!a.ended&&(i=requestAnimationFrame(g))}}let _=()=>{!i&&!r&&(i=requestAnimationFrame(g))};if(a)for(let e of[`play`,`playing`,`seeking`,`seeked`,`timeupdate`,`pause`,`ended`])a.addEventListener(e,_);p.addEventListener(`change`,h);let v=!1,y=e=>{if(!a)return;let t=u.getBoundingClientRect();a.currentTime=function(e,t,n){return n>0?Math.max(0,Math.min(1,e/n))*t:0}(e.clientX-t.left,c||a.duration||0,m||t.width),h()};u.addEventListener(`pointerdown`,e=>{v=!0,u.setPointerCapture(e.pointerId),y(e)}),u.addEventListener(`pointermove`,e=>{v&&y(e)}),u.addEventListener(`pointerup`,()=>{v=!1});let b=new ResizeObserver(h);b.observe(u.parentElement);let x=new MutationObserver(h);x.observe(document.documentElement,{attributes:!0,attributeFilter:[`data-theme`]}),o.push(()=>{b.disconnect(),x.disconnect()}),h()}return()=>{r=!0,i&&cancelAnimationFrame(i),a&&(a.pause(),a.removeAttribute(`src`),a.load());for(let e of o)e()}}async function b7(e,n){for(let r of h7(e.ext))try{return(await t(`load_image`,{path:m7(e,n,r)})).png}catch{}return null}function x7(e,t,n){let r=W(C(`exp.sky.face.${e}`));return t?`<div class="${n} sky-face sky-${e}" title="${r}"><img src="${t}" alt="${r}" draggable="false" /><i>${W(e)}</i></div>`:`<div class="${n} sky-face sky-${e} is-missing" title="${r}"><span>${W(C(`exp.sky.missing`))}</span><i>${W(e)}</i></div>`}function S7(e,t){let n=!0;e.innerHTML=`<section class="sky-block" aria-label="${W(C(`exp.sky.title`))}">
    <header class="sky-head"><h4>${W(C(`exp.sky.title`))} <code>${W(t.prefix)}</code></h4><span class="sky-count dim">${W(C(`exp.sky.loading`))}</span></header>
  </section>`;let r=e.querySelector(`.sky-block`);return Promise.all(u7.map(e=>b7(t,e))).then(e=>{if(!n)return;let i=Object.fromEntries(u7.map((t,n)=>[t,e[n]??null])),a=function(e){return u7.filter(t=>e[t]).length}(Object.fromEntries(u7.map(e=>[e,i[e]!==null]))),o=a===6;r.innerHTML=`
      <header class="sky-head">
        <h4>${W(C(`exp.sky.title`))} <code>${W(t.prefix)}</code></h4>
        <span class="sky-count ${o?`ok`:`warn`}">${W(C(`exp.sky.found`,a))}</span>
      </header>
      <div class="sky-body">
        <div class="sky-scene" role="img" aria-label="${W(C(`exp.sky.cube`))}">
          <div class="sky-cube">${u7.map(e=>x7(e,i[e],`sky-cface`)).join(``)}</div>
        </div>
        <div class="sky-net" role="group" aria-label="${W(C(`exp.sky.net`))}">
          <span></span>${x7(`up`,i.up,`sky-nface`)}<span></span><span></span>
          ${x7(`lf`,i.lf,`sky-nface`)}${x7(`ft`,i.ft,`sky-nface`)}${x7(`rt`,i.rt,`sky-nface`)}${x7(`bk`,i.bk,`sky-nface`)}
          <span></span>${x7(`dn`,i.dn,`sky-nface`)}<span></span><span></span>
        </div>
      </div>
      <p class="sky-note ${o?`ok`:`warn`}">${W(o?C(`exp.sky.complete`,t.prefix):C(`exp.sky.incomplete`))}</p>`}),()=>{n=!1}}var C7=Math.PI/180,w7=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],T7=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],E7=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],e9=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],t9=e=>Math.hypot(e[0],e[1],e[2]);function n9(e,t=[1,0,0]){let n=t9(e);return n>1e-9?[e[0]/n,e[1]/n,e[2]/n]:t}function r9(e,t,n){let r=Math.sin(n*C7),i=Math.cos(n*C7);return{right:w7(E7(e,i),E7(t,r)),up:w7(E7(e,-r),E7(t,i))}}function i9(e,t,n=0){let r=n9(T7(t,e)),i=n9(e9(r,[0,0,1]),[0,-1,0]),a=e9(i,r);if(!n)return{forward:r,right:i,up:a};let o=r9(i,a,n);return{forward:r,right:o.right,up:o.up}}function a9(e,t,n,r){let i=Math.cos(n*C7);return[e[0]+r*i*Math.cos(t*C7),e[1]+r*i*Math.sin(t*C7),e[2]+r*Math.sin(n*C7)]}function o9(e,t=89.5){return Math.max(-t,Math.min(t,e))}function s9(e){let t=Math.sin(e[0]*C7),n=Math.cos(e[0]*C7),r=Math.sin(e[1]*C7),i=Math.cos(e[1]*C7),a=Math.sin(e[2]*C7),o=Math.cos(e[2]*C7);return{forward:[n*i,n*r,-t],right:[-a*t*i+o*r,-a*t*r-o*i,-a*n],up:[o*t*i+a*r,o*t*r-a*i,o*n]}}function c9(e,t,n,r=[0,0,0]){let i=[0,0,0];switch(e){case`parallel_upright`:{let e=t.basis.forward;return e[2]>.999848||e[2]<-.999848?{right:[0,-1,0],up:[0,0,1],offset:i,valid:!1}:{right:n9([e[1],-e[0],0],[0,-1,0]),up:[0,0,1],offset:i,valid:!0}}case`facing_upright`:{let e=n[0]-t.eye[0],r=n[1]-t.eye[1];return Math.hypot(e,r)<1e-6?{right:[0,-1,0],up:[0,0,1],offset:i,valid:!1}:{right:n9([r,-e,0],[0,-1,0]),up:[0,0,1],offset:i,valid:!0}}case`oriented`:{let e=s9(r);return{right:e.right,up:e.up,offset:E7(e.forward,-.01),valid:!0}}case`parallel_oriented`:{let e=r9(t.basis.right,t.basis.up,r[2]);return{right:e.right,up:e.up,offset:i,valid:!0}}default:return{right:t.basis.right,up:t.basis.up,offset:i,valid:!0}}}function l9(e,t,n,r=1){let i=w7(t,e.offset),a=n.origin_x*r,o=(n.origin_x+n.width)*r,s=(n.origin_y-n.height)*r,c=n.origin_y*r,l=(t,n)=>w7(i,w7(E7(e.right,t),E7(e.up,n)));return[l(a,s),l(o,s),l(o,c),l(a,c)]}function u9(e,t=`auto`,n=1){let r=t===`additive`?`additive`:t===`normal`&&e===`additive`?`normal`:e,i=n<1;switch(r){case`additive`:return{mode:`additive`,additive:!0,transparent:!0,depthWrite:!1,depthTest:!1,alphaTest:0};case`index_alpha`:return{mode:`alpha`,additive:!1,transparent:!0,depthWrite:!1,depthTest:!0,alphaTest:0};case`alpha_test`:return{mode:`alphaTest`,additive:!1,transparent:i,depthWrite:!i,depthTest:!0,alphaTest:.5};default:return{mode:`opaque`,additive:!1,transparent:i,depthWrite:!i,depthTest:!0,alphaTest:0}}}var d9=e=>Math.max(0,Math.min(255,e))/255,f9={dark:[4872812,2502973],light:[7043205,0xb4bec8],sky:[0xeaf2fa,0x9bb7d0]},p9={dark:725014,light:0xe9edf1},m9=48,h9=24;function g9(){let e=document.createElement(`canvas`);e.width=2,e.height=256;let t=e.getContext(`2d`);if(t){let e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,`#4f88c6`),e.addColorStop(1,`#d3e6f5`),t.fillStyle=e,t.fillRect(0,0,2,256)}let n=new up(e);return n.colorSpace=Ei,n}function _9(e,t,n,r,i,a){return`<label class="spr-ctl"><span>${W(t)}</span>
    <input type="range" class="${e}" min="${n}" max="${r}" step="${i}" value="${a}" aria-label="${W(t)}" />
    <output class="${e}-out">${a}</output></label>`}function v9(e){let t=e.sprite_type,n=t===`oriented`?[C(`exp.spr3d.pitch`),C(`exp.spr3d.yaw`),C(`exp.spr3d.roll`)]:t===`parallel_oriented`?[null,null,C(`exp.spr3d.roll`)]:null,r=(e,t)=>t===null?``:_9(`s3d-angle s3d-angle${e}`,t,-180,180,1,0);return`
    <div class="spr-controls s3d-row">
      <label class="spr-ctl"><span>${W(C(`exp.spr3d.view`))}</span>
        <select class="s3d-view">
          <option value="observer">${W(C(`exp.spr3d.view.observer`))}</option>
          <option value="game">${W(C(`exp.spr3d.view.game`))}</option>
        </select></label>
      <label class="spr-ctl chk"><input type="checkbox" class="s3d-auto" /> <span>${W(C(`exp.spr3d.autoRotate`))}</span></label>
      ${_9(`s3d-roll`,C(`exp.spr3d.camRoll`),-180,180,1,0)}
      <label class="spr-ctl chk"><input type="checkbox" class="s3d-showcam" checked /> <span>${W(C(`exp.spr3d.showCamera`))}</span></label>
      <label class="spr-ctl chk"><input type="checkbox" class="s3d-sphere" checked /> <span>${W(C(`exp.spr3d.showSphere`))}</span></label>
      <button type="button" class="s3d-reset">${W(C(`exp.spr3d.resetCamera`))}</button>
    </div>
    <div class="spr-controls s3d-row">
      ${_9(`s3d-scale`,C(`exp.spr3d.scale`),.25,4,.05,1)}
      ${_9(`s3d-amt`,C(`exp.spr3d.renderamt`),0,255,1,255)}
      <label class="spr-ctl"><span>${W(C(`exp.spr3d.rendercolor`))}</span>
        <input type="color" class="s3d-color" value="#ffffff" aria-label="${W(C(`exp.spr3d.rendercolor`))}" /></label>
      <label class="spr-ctl"><span>${W(C(`exp.spr3d.bg`))}</span>
        <select class="s3d-bg">
          <option value="dark">${W(C(`exp.spr3d.bg.dark`))}</option>
          <option value="light">${W(C(`exp.spr3d.bg.light`))}</option>
          <option value="sky">${W(C(`exp.spr3d.bg.sky`))}</option>
        </select></label>
      ${n?`<span class="spr-ctl s3d-angles" title="${W(C(t===`oriented`?`exp.spr3d.angles`:`exp.spr3d.anglesRollOnly`))}"><b>${W(C(`exp.spr3d.angles`))}</b>
          ${n.map((e,t)=>r(t,e)).join(``)}</span>`:``}
    </div>
    <p class="s3d-rule dim">${W(C(`exp.spr3d.rule.${t}`))}</p>
    <p class="s3d-note dim">${W(C(`exp.spr3d.legend`,String(e.bounding_radius),`1.00×`))}</p>
    <p class="s3d-warn" hidden>${W(C(`exp.spr3d.degenerate`))}</p>`}function y9(e,t,n,r,i){let a=n.tex_format===`additive`?`dark`:`sky`;t.innerHTML=v9(n);let o=e=>t.querySelector(e),s=e=>o(e),c;try{c=new o4({antialias:!0,powerPreference:`low-power`})}catch{return e.innerHTML=`<p class="dim">${W(C(`exp.spr3d.noWebgl`))}</p>`,{setActive(){},setSegment(){},setBlend(){},dispose(){}}}c.setPixelRatio(Math.min(window.devicePixelRatio||1,2));let l=c.domElement;l.className=`s3d-canvas`,l.tabIndex=0,l.setAttribute(`role`,`img`),l.setAttribute(`aria-label`,C(`exp.spr3d.stageAria`)),e.replaceChildren(l);let u=Math.max(1,n.max_width,n.max_height),d=[0,0,Math.round(u*.75)],f={game:{yaw:210,pitch:16,dist:u*2.6},observer:{yaw:168,pitch:22,dist:u*4.2}},p={game:{...f.game},observer:{...f.observer}},m={view:`observer`,autoRotate:!1,camRoll:0,showCam:!0,showSphere:!0,scale:1,amt:255,color:`#ffffff`,bg:a,angles:[0,0,0],blend:i};s(`.s3d-bg`).value=a,s(`.s3d-view`).value=m.view;let h=new fc,g=null,_=new Th(50,1,.5,6e4);_.up.set(0,0,1);let v=null;function y(){m.bg===`sky`?(g??=g9(),h.background=g):h.background=new Q(p9[m.bg]),v&&(h.remove(v),v.geometry.dispose(),v.material.dispose());let{size:e,divisions:t}=function(e){let t=Math.max(128,Math.ceil(Math.max(1,e)*4/64)*64);return{size:t,divisions:Math.min(64,Math.max(4,Math.round(t/16)))}}(u);v=new Sg(e,t,f9[m.bg][0],f9[m.bg][1]),v.rotation.x=Math.PI/2,h.add(v)}let b=new e_(u*.6);b.position.set(...d),h.add(b);let x=new ou().setFromPoints([new Z(d[0],d[1],0),new Z(...d)]),S=new gf({color:9147550,transparent:!0,opacity:.6}),w=new wf(x,S);h.add(w);let T=new Cp(1,16,12),E=new dd({color:5809919,wireframe:!0,transparent:!0,opacity:.22,depthWrite:!1}),D=new Cd(T,E);D.position.set(...d),D.renderOrder=5,h.add(D);let O=new Float32Array(12),k=new ou;k.setAttribute(`position`,new vl(O,3).setUsage(aa)),k.setAttribute(`uv`,new vl(new Float32Array([0,0,1,0,1,1,0,1]),2)),k.setIndex([0,1,2,0,2,3]);let A=new dd({side:2,toneMapped:!1}),j=new Cd(k,A);j.frustumCulled=!1,j.renderOrder=10,j.visible=!1,h.add(j);let M=new Float32Array(72),N=new ou;N.setAttribute(`position`,new vl(M,3).setUsage(aa));let P=new gf({color:0xf0883e}),F=new tp(N,P);F.frustumCulled=!1,F.renderOrder=6,h.add(F);function I(e,t){let n=u*.35,r=n*1.2,i=n*.6,a=n*.45,o=(n,o)=>[e[0]+t.forward[0]*r+t.right[0]*i*n+t.up[0]*a*o,e[1]+t.forward[1]*r+t.right[1]*i*n+t.up[1]*a*o,e[2]+t.forward[2]*r+t.right[2]*i*n+t.up[2]*a*o],s=[o(-1,-1),o(1,-1),o(1,1),o(-1,1)],c=o(0,1),l=[c[0]+t.up[0]*a*.6,c[1]+t.up[1]*a*.6,c[2]+t.up[2]*a*.6],f=o(-.35,1),p=o(.35,1);[e,s[0],e,s[1],e,s[2],e,s[3],s[0],s[1],s[1],s[2],s[2],s[3],s[3],s[0],f,l,l,p,p,f,e,d].forEach((e,t)=>M.set(e,t*3)),N.attributes.position.needsUpdate=!0}let L=new Map,R,z=``;function B(e,t){let n=L.get(t);if(n)return n;let i=r[e.frame]?.[e.image];if(!i||!i.complete||!i.naturalWidth)return null;let a=new Co(i);if(a.colorSpace=Ei,a.magFilter=sn,a.minFilter=sn,a.generateMipmaps=!1,a.needsUpdate=!0,L.set(t,a),L.size>m9){for(let[e,n]of L)if(e!==t){n.dispose(),L.delete(e);break}}return a}let V=``;function H(){let e=d9(m.amt),t=u9(n.tex_format,m.blend,e);A.opacity=e,A.color.set(m.color);let r=`${t.mode}|${t.transparent}|${t.depthWrite}|${t.depthTest}|${t.alphaTest}`;r!==V&&(V=r,A.transparent=t.transparent,A.blending=t.additive?2:1,A.depthWrite=t.depthWrite,A.depthTest=t.depthTest,A.alphaTest=t.alphaTest,A.needsUpdate=!0)}let ee=!1,te=!1,ne=0,U=0,re=s(`.s3d-warn`),ie=s(`.s3d-note`),ae=!1;function oe(){if(te||!ee)return;let e=a9(d,p.game.yaw,p.game.pitch,p.game.dist),t=i9(e,d,m.camRoll),r=c9(n.sprite_type,{eye:e,basis:t},d,m.angles),i=R?n.frames[R.frame]?.images[R.image]:void 0,a=!!i&&!!A.map;j.visible=a&&r.valid,a&&i&&r.valid&&(l9(r,d,i,m.scale).forEach((e,t)=>O.set(e,t*3)),k.attributes.position.needsUpdate=!0),ae===r.valid&&(ae=!r.valid,re.hidden=r.valid),D.visible=m.showSphere&&n.bounding_radius>0,D.scale.setScalar(Math.max(.001,n.bounding_radius*m.scale));let o=e,s=t;m.view===`observer`&&(o=a9(d,p.observer.yaw,p.observer.pitch,p.observer.dist),s=i9(o,d),I(e,t)),F.visible=m.view===`observer`&&m.showCam,_.position.set(...o),_.up.set(...s.up),_.lookAt(d[0],d[1],d[2]),c.render(h,_)}function se(e){if(ne=0,!te&&ee){if(m.autoRotate){let t=U?Math.min(.1,(e-U)/1e3):0;U=e,p.game.yaw=(p.game.yaw+h9*t)%360}else U=0;oe(),m.autoRotate&&(ne=requestAnimationFrame(se))}}function ce(){ne||te||!ee||(ne=requestAnimationFrame(se))}function le(){let t=e.clientWidth,n=e.clientHeight;t<2||n<2||(c.setSize(t,n,!1),_.aspect=t/n,_.updateProjectionMatrix(),ce())}let ue=new ResizeObserver(le);ue.observe(e);let de=()=>p[m.view],fe=null;l.addEventListener(`pointerdown`,e=>{fe={id:e.pointerId,x:e.clientX,y:e.clientY},l.setPointerCapture(e.pointerId),l.focus({preventScroll:!0})}),l.addEventListener(`pointermove`,e=>{if(!fe||fe.id!==e.pointerId)return;let t=de();t.yaw-=(e.clientX-fe.x)*.4,t.pitch=o9(t.pitch+(e.clientY-fe.y)*.4),fe.x=e.clientX,fe.y=e.clientY,ce()});let G=e=>{fe&&fe.id===e.pointerId&&(fe=null)};l.addEventListener(`pointerup`,G),l.addEventListener(`pointercancel`,G);let K=e=>{let t=de();t.dist=Math.max(u*.5,Math.min(u*40,t.dist*e)),ce()};l.addEventListener(`wheel`,e=>{e.preventDefault(),K(Math.exp(e.deltaY*.001))},{passive:!1}),l.addEventListener(`keydown`,e=>{let t=de();if(e.key===`ArrowLeft`)t.yaw+=5;else if(e.key===`ArrowRight`)t.yaw-=5;else if(e.key===`ArrowUp`)t.pitch=o9(t.pitch+5);else if(e.key===`ArrowDown`)t.pitch=o9(t.pitch-5);else if(e.key===`+`||e.key===`=`)K(.9);else if(e.key===`-`)K(1.1);else return;e.preventDefault(),ce()});let pe=(e,t,n)=>{let r=o(e);r&&r.addEventListener(t,()=>n(r))},me=(e,t)=>{let n=o(`${e}-out`);n&&(n.textContent=t)};pe(`.s3d-view`,`change`,e=>{m.view=e.value,ce()}),pe(`.s3d-auto`,`change`,e=>{m.autoRotate=e.checked,U=0,ce()}),pe(`.s3d-roll`,`input`,e=>{m.camRoll=Number(e.value),me(`.s3d-roll`,`${m.camRoll}°`),ce()}),pe(`.s3d-showcam`,`change`,e=>{m.showCam=e.checked,ce()}),pe(`.s3d-sphere`,`change`,e=>{m.showSphere=e.checked,ce()}),pe(`.s3d-reset`,`click`,()=>{p.game={...f.game},p.observer={...f.observer},ce()}),pe(`.s3d-scale`,`input`,e=>{m.scale=Number(e.value),me(`.s3d-scale`,`${m.scale.toFixed(2)}×`),ie.textContent=C(`exp.spr3d.legend`,String(n.bounding_radius),`${m.scale.toFixed(2)}×`),ce()}),pe(`.s3d-amt`,`input`,e=>{m.amt=Number(e.value),me(`.s3d-amt`,String(m.amt)),H(),ce()}),pe(`.s3d-color`,`input`,e=>{m.color=e.value,H(),ce()}),pe(`.s3d-bg`,`change`,e=>{m.bg=e.value,y(),ce()});for(let e=0;e<3;e++)pe(`.s3d-angle${e}`,`input`,t=>{m.angles[e]=Number(t.value),me(`.s3d-angle${e}`,`${m.angles[e]}°`),ce()});me(`.s3d-roll`,`0°`),me(`.s3d-scale`,`1.00×`);for(let e=0;e<3;e++)me(`.s3d-angle${e}`,`0°`);return y(),H(),{setActive(e){te||e===ee||(ee=e,U=0,e?(le(),ce()):ne&&=(cancelAnimationFrame(ne),0))},setSegment(e){R=e;let t=e?`${e.frame}:${e.image}`:``;if(t===``||t!==z){if(e&&t){let n=B(e,t);n&&(A.map||(A.needsUpdate=!0),A.map=n,z=t)}else e||(z=``);ce()}},setBlend(e){m.blend=e,H(),ce()},dispose(){if(!te){te=!0,ne&&cancelAnimationFrame(ne),ue.disconnect();for(let e of L.values())e.dispose();L.clear(),g?.dispose(),v&&(v.geometry.dispose(),v.material.dispose()),b.dispose();for(let e of[x,T,k,N])e.dispose();for(let e of[S,E,A,P])e.dispose();c.dispose(),c.forceContextLoss(),l.remove()}}}}var b9={dark:`#05080c`,light:`#f1f3f5`,gray:`#7a8793`,green:`#2b6b3a`};function x9(e,t,n,r){if(r!==`checker`)e.fillStyle=b9[r],e.fillRect(0,0,t,n);else for(let r=0;r<n;r+=8)for(let n=0;n<t;n+=8)e.fillStyle=(n/8+r/8)%2==0?`#2a323c`:`#39434f`,e.fillRect(n,r,8,8)}function S9(e){return C(`exp.spr.tex.${e}`)}function C9(e,t,n){let r=t.frames.filter(e=>e.kind===`group`).length;e.innerHTML=`
    <div class="spr-player">
      <h3 class="exp-title">${W(n)}</h3>
      <div class="spr-controls">
        <span class="spr-mode" role="group" aria-label="${W(C(`exp.spr3d.mode`))}">
          <button type="button" class="spr-mode-btn active" data-mode="2d" aria-pressed="true">${W(C(`exp.spr3d.2d`))}</button><button type="button" class="spr-mode-btn" data-mode="3d" aria-pressed="false">${W(C(`exp.spr3d.3d`))}</button>
        </span>
        <button type="button" class="spr-play" aria-label="${W(C(`exp.spr.pause`))}">${W(C(`exp.spr.pause`))}</button>
        <label class="spr-ctl"><span>${W(C(`exp.spr.frame`))}</span>
          <input type="range" class="spr-scrub" min="0" max="0" step="1" value="0" aria-label="${W(C(`exp.spr.frame`))}" />
          <output class="spr-frame-label">–</output></label>
        <label class="spr-ctl"><span>${W(C(`exp.spr.fps`))}</span>
          <input type="range" class="spr-fps" min="1" max="60" step="1" value="10" aria-label="${W(C(`exp.spr.fps`))}" />
          <output class="spr-fps-label">10</output></label>
        <label class="spr-ctl only-2d"><span>${W(C(`exp.spr.zoom`))}</span>
          <select class="spr-zoom">
            <option value="1">1×</option><option value="2" selected>2×</option><option value="4">4×</option><option value="8">8×</option>
          </select></label>
        <label class="spr-ctl only-2d"><span>${W(C(`exp.spr.bg`))}</span>
          <select class="spr-bg">
            <option value="checker">${W(C(`exp.spr.bg.checker`))}</option>
            <option value="dark">${W(C(`exp.spr.bg.dark`))}</option>
            <option value="light">${W(C(`exp.spr.bg.light`))}</option>
            <option value="gray">${W(C(`exp.spr.bg.gray`))}</option>
            <option value="green">${W(C(`exp.spr.bg.green`))}</option>
          </select></label>
        <label class="spr-ctl"><span>${W(C(`exp.spr.blend`))}</span>
          <select class="spr-blend">
            <option value="auto">${W(C(`exp.spr.blend.auto`,S9(t.tex_format)))}</option>
            <option value="normal">${W(C(`exp.spr.blend.normal`))}</option>
            <option value="additive">${W(C(`exp.spr.blend.additive`))}</option>
          </select></label>
        <label class="spr-ctl chk only-2d"><input type="checkbox" class="spr-origin" /> <span>${W(C(`exp.spr.origin`))}</span></label>
      </div>
      <div class="spr-stage"><canvas class="spr-canvas" aria-label="${W(n)}"></canvas></div>
      <div class="spr3d-stage" hidden></div>
      <div class="spr3d-panel" role="group" aria-label="${W(C(`exp.spr3d.panelAria`))}" hidden></div>
      <div class="spr-strip" role="group" aria-label="${W(C(`exp.spr.strip`))}"></div>
      ${o5([[C(`exp.spr.version`),String(t.version)],[C(`exp.spr.type`),W(function(e){return C(`exp.spr.type.${e}`)}(t.sprite_type))],[C(`exp.spr.texFormat`),`${W(S9(t.tex_format))} <code>${W(t.tex_format)}</code>`],[C(`exp.spr.size`),`${t.max_width} × ${t.max_height}`],[C(`exp.spr.frames`),`${t.frame_count}${r?` (${W(C(`exp.spr.groups`,r))})`:``}`],[C(`exp.spr.duration`),t.total_duration>0?`${t.total_duration.toFixed(2)} s`:``],[C(`exp.spr.radius`),String(t.bounding_radius)],[C(`exp.spr.sync`),W(C(`exp.spr.sync.${t.sync_type}`))],[C(`exp.spr.palette`),String(t.palette_colors)],[C(`exp.spr.beam`),t.beam_length?String(t.beam_length):``]])}
    </div>`;let i=t=>e.querySelector(t),a=i(`.spr-canvas`),o=a.getContext(`2d`),s=i(`.spr-play`),c=i(`.spr-scrub`),l=i(`.spr-frame-label`),u=i(`.spr-fps`),d=i(`.spr-fps-label`),f=i(`.spr-zoom`),p=i(`.spr-bg`),m=i(`.spr-blend`),h=i(`.spr-origin`),g=i(`.spr-strip`),_=i(`.spr-stage`),v=i(`.spr3d-stage`),y=i(`.spr3d-panel`),b=[...e.querySelectorAll(`.spr-mode-btn`)],x=i(`.spr-player`),S=t.frames.map(e=>e.images.map(e=>{let t=new Image;return t.src=e.png,t.addEventListener(`load`,()=>I()),t})),w=10,T=[],E=0,D=0,O=t.frame_count>1||t.frames.some(e=>e.images.length>1),k=0,A=0,j=!1,M=`2d`,N=null;p.value=t.tex_format===`additive`?`dark`:`checker`;function P(){T=gx(t.frames,w),E=_x(T),c.max=String(Math.max(0,T.length-1)),T.length||(O=!1)}function F(){return Math.max(0,vx(T,D,!0))}function I(){if(j)return;if(M===`3d`){N?.setSegment(T[F()]),L();return}let e=Number(f.value)||1,n=Math.max(64,t.max_width+16),r=Math.max(64,t.max_height+16);(a.width!==n*e||a.height!==r*e)&&(a.width=n*e,a.height=r*e),o.setTransform(1,0,0,1,0,0),o.imageSmoothingEnabled=!1,x9(o,a.width,a.height,p.value);let i=T[F()];if(!i)return;let s=t.frames[i.frame]?.images[i.image],c=S[i.frame]?.[i.image],l=Math.floor(n/2)*e,u=Math.floor(r/2)*e;s&&c?.complete&&c.naturalWidth&&(o.globalCompositeOperation=function(){let e=m.value;return e===`additive`||e===`auto`&&t.additive}()?`lighter`:`source-over`,o.drawImage(c,l+s.origin_x*e,u-s.origin_y*e,s.width*e,s.height*e),o.globalCompositeOperation=`source-over`),h.checked&&(o.strokeStyle=`rgba(255, 80, 80, 0.9)`,o.lineWidth=1,o.beginPath(),o.moveTo(l-6*e,u+.5),o.lineTo(l+6*e,u+.5),o.moveTo(l+.5,u-6*e),o.lineTo(l+.5,u+6*e),o.stroke()),L()}function L(){let e=T[F()];if(!e)return;c.value=String(F());let n=e.frame+1,r=t.frames[e.frame]?.kind===`group`;l.textContent=r?`${n}/${t.frames.length} · ${e.image+1}/${t.frames[e.frame].images.length}`:`${n}/${t.frames.length}`;for(let[e,t]of[...g.children].entries())t.classList.toggle(`active`,e===F())}function R(e){k=0,j||O&&E>0&&(D+=A?(e-A)/1e3:0,A=e,I(),k=requestAnimationFrame(R))}function z(e){O=e&&T.length>0,s.textContent=C(O?`exp.spr.pause`:`exp.spr.play`),s.setAttribute(`aria-label`,s.textContent),A=0,O&&!k&&(k=requestAnimationFrame(R))}function B(){g.replaceChildren();let e=T.slice(0,96);for(let[n,r]of e.entries()){let e=t.frames[r.frame]?.images[r.image];if(!e)continue;let i=document.createElement(`button`);i.type=`button`,i.className=`spr-thumb`,i.title=`${r.frame+1}${t.frames[r.frame].kind===`group`?`.${r.image+1}`:``} — ${e.width}×${e.height}`,i.innerHTML=`<img alt="" src="${e.png}" />`,i.addEventListener(`click`,()=>{z(!1),D=T[n].start+1e-6,I()}),g.append(i)}if(T.length>e.length){let t=document.createElement(`span`);t.className=`dim`,t.textContent=C(`exp.spr.more`,T.length-e.length),g.append(t)}}s.addEventListener(`click`,()=>z(!O)),c.addEventListener(`input`,()=>{z(!1);let e=T[Number(c.value)];e&&(D=e.start+1e-6),I()}),u.addEventListener(`input`,()=>{w=Number(u.value)||10,d.textContent=String(w);let e=F(),t=T[e];P();let n=T[e];t&&n&&(D=n.start+1e-6),B(),I()});for(let e of[f,p,h])e.addEventListener(`change`,I);m.addEventListener(`change`,()=>{N?.setBlend(m.value),I()});function V(e){if(e===M)return;M=e;let n=e===`3d`;n&&!N&&(N=y9(v,y,t,S,m.value)),x.dataset.mode=e,_.hidden=n,v.hidden=!n,y.hidden=!n;for(let t of b){let n=t.dataset.mode===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-pressed`,String(n))}N?.setActive(n),I()}for(let e of b)e.addEventListener(`click`,()=>V(e.dataset.mode===`3d`?`3d`:`2d`));return P(),B(),z(O),I(),()=>{j=!0,k&&cancelAnimationFrame(k),N?.dispose(),N=null}}function w9(e){let t=document.createElement(`div`);t.className=`vlist`,t.tabIndex=0,t.setAttribute(`role`,`listbox`),t.setAttribute(`aria-label`,e.ariaLabel);let n=document.createElement(`div`);n.className=`vlist-spacer`,t.append(n),e.host.replaceChildren(t);let r=[],i=-1,a=0,o=new Map;function s(){a=0;let[s,c]=ux(t.scrollTop,t.clientHeight,e.rowHeight,r.length);for(let[e,t]of o)(e<s||e>=c)&&(t.remove(),o.delete(e));for(let t=s;t<c;t++){if(o.has(t))continue;let a=e.render(r[t],t,t===i);a.classList.add(`vrow`),a.style.position=`absolute`,a.style.top=`${t*e.rowHeight}px`,a.style.height=`${e.rowHeight}px`,a.setAttribute(`role`,`option`),a.setAttribute(`aria-selected`,String(t===i)),a.dataset.index=String(t),n.append(a),o.set(t,a)}}function c(){a||=requestAnimationFrame(s)}function l(){for(let e of o.values())e.remove();o.clear(),s()}function u(n){let r=n*e.rowHeight;r<t.scrollTop?t.scrollTop=r:r+e.rowHeight>t.scrollTop+t.clientHeight&&(t.scrollTop=r+e.rowHeight-t.clientHeight)}function d(t,n){t<0||t>=r.length||(i=t,u(t),e.onSelect(r[t],t,n),r[t]&&l())}t.addEventListener(`scroll`,c,{passive:!0}),t.addEventListener(`click`,e=>{let t=e.target.closest(`.vrow`);t&&d(Number(t.dataset.index),`click`)}),t.addEventListener(`keydown`,n=>{let a=Math.max(1,Math.floor(t.clientHeight/e.rowHeight)-1),o={ArrowDown:1,ArrowUp:-1,PageDown:a,PageUp:-a};n.key in o?(n.preventDefault(),d(Math.max(0,Math.min(r.length-1,(i<0?0:i)+(i<0?0:o[n.key]))),`key`)):n.key===`Home`||n.key===`End`?(n.preventDefault(),d(n.key===`Home`?0:r.length-1,`key`)):n.key===`Enter`&&i>=0&&(n.preventDefault(),e.onSelect(r[i],i,`key`))});let f=new ResizeObserver(c);return f.observe(t),{setItems(a,o=!1){r=a,n.style.height=`${a.length*e.rowHeight}px`,o||(t.scrollTop=0),i>=a.length&&(i=-1),l()},setActive(e){i=e,e>=0&&u(e),l()},refresh:l,items:()=>r,dispose(){a&&cancelAnimationFrame(a),f.disconnect(),t.remove(),o.clear()}}}var T9=262144,E9=4096,eS=65536,tS=8388608,nS=300,rS={png:`image/png`,jpg:`image/jpeg`,jpeg:`image/jpeg`,gif:`image/gif`,bmp:`image/bmp`};function iS(e){let t=e.toLowerCase();return y5().find(e=>!e.pak&&e.path.toLowerCase()===t)}function aS(e,t,n){let r=tx(t),i=[],a=!1,o=()=>!a,s=t.pak?`${t.pak} › ${t.path}`:t.path;e.innerHTML=`
    <header class="exp-fhead">
      ${r5(r)}
      <div class="exp-fhead-main">
        <h3 class="exp-title" title="${W(s)}">${W(t.name)}</h3>
        <div class="dim exp-path">${W(s)}</div>
      </div>
      <div class="exp-fhead-chips">${i5(t.layer)}<span class="chip">${W(a5(t.size))}</span></div>
    </header>
    <div class="exp-actions">
      <button type="button" class="ghost2 act-copy">${W(C(`exp.copyPath`))}</button>
      <button type="button" class="ghost2 act-raw" aria-expanded="false">${W(C(`exp.viewBytes`))}</button>
    </div>
    <div class="exp-fbody"></div>
    <div class="exp-raw" hidden></div>`;let c=e.querySelector(`.exp-fbody`),l=e.querySelector(`.exp-raw`),u=e.querySelector(`.act-copy`),d=e.querySelector(`.act-raw`);u.addEventListener(`click`,()=>void u5(u,b5(t)??s)),d.addEventListener(`click`,()=>{let e=l.hidden;l.hidden=!e,d.setAttribute(`aria-expanded`,String(e)),e&&!l.dataset.loaded&&(l.dataset.loaded=`1`,dS(l,t,o))});let f=e=>{e&&i.push(e)},p=b5(t);switch(r){case`image`:oS(c,t,p,o,f);break;case`sprite`:p?sS(c,t,p,o,f):c.innerHTML=t5(C(`exp.view.inPakUnsupported`));break;case`sound`:f(y7(c,t));break;case`model`:cS(c,t,n);break;case`wad`:lS(c,t,p,n);break;case`map`:c.innerHTML=t5(C(`exp.view.map`),`info`);break;case`pak`:case`nav`:case`demo`:case`text`:case`cfg`:fS(c,t,n,o,f);break;default:uS(c,t,o)}return()=>{a=!0;for(let e of i)e()}}async function oS(e,n,r,i,a){e.innerHTML=Tx();let o=E8(n.name);try{let s,c=[],l=``;if(o in rS&&o!==`bmp`){let e=await t(`read_mod_file`,{...x5(n),maxBytes:tS});if(!i())return;if(e.truncated||!e.base64)throw Error(C(`exp.view.imageTooBig`));s=`data:${rS[o]};base64,${e.base64}`}else if(r&&[`bmp`,`tga`,`lmp`].includes(o)){let e=await t(`load_image`,{path:r});if(!i())return;s=e.png,c=[[C(`exp.img.format`),W(e.format.toUpperCase())],[C(`exp.img.size`),`${e.width} × ${e.height}`],[C(`exp.img.bpp`),`${e.bits_per_pixel} bit`],[C(`exp.img.alpha`),W(e.has_alpha?C(`common.yes`):C(`common.no`))],[C(`exp.img.rle`),W(e.rle?C(`common.yes`):C(`common.no`))],[C(`exp.img.palette`),W(C(`exp.img.palette.${e.palette}`))]],e.palette===`grayscale`&&(l=t5(C(`exp.img.grayNote`),`info`))}else if(o===`bmp`){let e=await t(`read_mod_file`,{...x5(n),maxBytes:tS});if(!i())return;if(e.truncated||!e.base64)throw Error(C(`exp.view.imageTooBig`));s=`data:image/bmp;base64,${e.base64}`}else{e.innerHTML=t5(n.layer===`pak`?C(`exp.view.inPakUnsupported`):C(`exp.view.noPreview`,o.toUpperCase()));return}e.innerHTML=`
      <div class="img-tools">
        <label class="spr-ctl"><span>${W(C(`exp.spr.zoom`))}</span>
          <select class="img-zoom"><option value="fit">${W(C(`exp.img.fit`))}</option><option value="1">1×</option><option value="2">2×</option><option value="4">4×</option></select></label>
      </div>
      ${l}
      <div class="img-stage checker"><img class="img-el fit" alt="${W(n.name)}" src="${s}" /></div>
      ${o5(c)}
      <div class="sky-host"></div>`;let u=r&&n.layer!==`pak`&&f7(n.path)?p7(r):null;u&&a(S7(e.querySelector(`.sky-host`),u));let d=e.querySelector(`.img-el`);e.querySelector(`.img-zoom`).addEventListener(`change`,e=>{let t=e.target.value;d.classList.toggle(`fit`,t===`fit`),d.style.width=t===`fit`?``:`${d.naturalWidth*Number(t)}px`}),c.length||d.addEventListener(`load`,()=>{e.insertAdjacentHTML(`beforeend`,o5([[C(`exp.img.size`),`${d.naturalWidth} × ${d.naturalHeight}`]]))})}catch(t){i()&&(e.innerHTML=Ex(g5(t)))}}async function sS(e,n,r,i,a){e.innerHTML=Tx();try{let o=await t(`load_sprite`,{path:r});if(!i())return;a(C9(e,o,n.name))}catch(t){i()&&(e.innerHTML=Ex(g5(t)))}}function cS(e,t,n){e.innerHTML=`${t5(t.layer===`pak`?C(`exp.view.model.inPak`):C(`exp.view.model.hint`),`info`)}
    <button type="button" class="act-res">${W(C(`exp.view.model.open`))}</button>`,e.querySelector(`.act-res`).addEventListener(`click`,n.gotoResources)}function lS(e,t,n,r){n?(e.innerHTML=`${t5(C(`exp.view.wad`),`info`)}
    <button type="button" class="act-wad">${W(C(`exp.view.wad.open`))}</button>`,e.querySelector(`.act-wad`).addEventListener(`click`,()=>r.gotoWad(t))):e.innerHTML=t5(C(`exp.view.inPakUnsupported`))}async function uS(e,t,n){e.innerHTML=`<div class="exp-raw-inline"></div>`,await dS(e.firstElementChild,t,n)}async function dS(e,n,r,i=E9){e.innerHTML=Tx();try{let a=await t(`read_mod_file`,{...x5(n),maxBytes:tx(n)===`text`||tx(n)===`cfg`?T9:i});if(!r())return;let o=a.truncated?t5(C(`exp.raw.truncated`,a5(a.bytes_read),a5(a.size)),`info`):``;if(a.is_text&&a.text!=null){e.innerHTML=`${o}<pre class="exp-pre" tabindex="0">${W(a.text)}</pre>`;return}e.innerHTML=`${o}<pre class="exp-pre hex" tabindex="0">${W(yx(bx(a.base64??``)))}</pre>
      ${a.truncated&&i<eS?`<button type="button" class="ghost2 act-more">${W(C(`exp.raw.more`))}</button>`:``}`,e.querySelector(`.act-more`)?.addEventListener(`click`,()=>void dS(e,n,r,eS))}catch(t){r()&&(e.innerHTML=Ex(g5(t)))}}async function fS(e,n,r,i,a){e.innerHTML=Tx();try{let o=await t(`analyze_mod_file`,x5(n));if(!i())return;pS(e,n,o.analysis,r,a)}catch(t){i()&&(e.innerHTML=Ex(g5(t)))}}function pS(e,t,n,r,i){switch(n.type){case`nav`:e.innerHTML=_S(n);return;case`demo`:e.innerHTML=vS(n);return;case`pak`:SS(e,t,n,r,i);return;case`liblist`:e.innerHTML=yS(n);return;case`hud_sprites`:e.innerHTML=bS(n),xS(e,r);return;case`detail_textures`:e.innerHTML=`<h4>${W(C(`exp.an.detail`,n.entries.length))}</h4>${hS([C(`exp.an.texture`),C(`exp.an.detailTex`),C(`exp.an.scale`)],n.entries.map(e=>[`<code>${W(e.texture)}</code>`,`<code>${W(e.detail_path)}</code>`,`${e.x_scale} × ${e.y_scale}`]))}${mS(n.skipped)}${s5(n.warnings)}`;return;case`map_cycle`:e.innerHTML=`<h4>${W(C(`exp.an.mapcycle`,n.entries.length))}</h4>${hS([C(`exp.an.map`),C(`exp.an.minPlayers`),C(`exp.an.maxPlayers`)],n.entries.map(e=>[`<code>${W(e.map)}</code>`,e.min_players==null?`–`:String(e.min_players),e.max_players==null?`–`:String(e.max_players)]))}${s5(n.warnings)}`;return;case`text`:e.innerHTML=`${o5([[C(`exp.an.lines`),String(n.line_count)],[C(`exp.an.bytes`),a5(n.bytes)]])}${n.truncated?t5(C(`exp.an.textTruncated`),`info`):``}<pre class="exp-pre" tabindex="0">${W(n.text)}</pre>`;return;case`audio`:e.innerHTML=e5(C(`exp.view.noAnalysis`));return;default:e.innerHTML=e5(C(`exp.view.noAnalysis`))}}var mS=e=>e>0?t5(C(`exp.an.skipped`,e),`info`):``;function hS(e,t){return t.length?`<div class="table-wrap"><table class="table exp-table"><thead><tr>${e.map(e=>`<th>${W(e)}</th>`).join(``)}</tr></thead><tbody>${t.map(e=>`<tr>${e.map(e=>`<td>${e}</td>`).join(``)}</tr>`).join(``)}</tbody></table></div>`:e5(C(`exp.an.noRows`))}function gS(e){let t=[];return e&1&&t.push(C(`exp.nav.crouch`)),e&2&&t.push(C(`exp.nav.jump`)),e&4&&t.push(C(`exp.nav.precise`)),e&8&&t.push(C(`exp.nav.noJump`)),t.join(`, `)}function _S(e){let t=e.bsp_size_matches==null?``:e.bsp_size_matches?C(`exp.nav.bspMatch`):C(`exp.nav.bspMismatch`),n=e.bounds,r=o5([[C(`exp.nav.version`),String(e.version)],[C(`exp.nav.areas`),e.area_count.toLocaleString(C(`locale`))],[C(`exp.nav.connections`),e.connection_count.toLocaleString(C(`locale`))],[C(`exp.nav.hiding`),e.hiding_spot_count.toLocaleString(C(`locale`))],[C(`exp.nav.approach`),String(e.approach_count)],[C(`exp.nav.encounters`),String(e.encounter_count)],[C(`exp.nav.bspSize`),e.bsp_size==null?``:`${a5(e.bsp_size)} ${t?`<span class="${e.bsp_size_matches?`ok`:`bad`}">${W(t)}</span>`:``}`],[C(`exp.nav.bounds`),n?`<code>${n[0].toFixed(0)}, ${n[1].toFixed(0)}, ${n[2].toFixed(0)}</code> → <code>${n[3].toFixed(0)}, ${n[4].toFixed(0)}, ${n[5].toFixed(0)}</code>`:``]]),i=e.places.length?`<h4>${W(C(`exp.nav.places`,e.places.length))}</h4><ul class="exp-chips">${e.places.map(e=>`<li class="chip">${W(e)}</li>`).join(``)}</ul>`:``,a=e.parsed?``:t5(C(`exp.nav.unparsed`)),o=e.areas.slice(0,nS).map(e=>[String(e.id),W(e.place??``),W(gS(e.attributes)),`${(e.max[0]-e.min[0]).toFixed(0)} × ${(e.max[1]-e.min[1]).toFixed(0)}`,String(e.connections.filter(e=>e>0).length),String(e.hiding_spots)]);return`${a}${r}${i}${e.areas.length?`<h4>${W(C(`exp.nav.areaList`))}</h4>${hS([C(`exp.nav.id`),C(`exp.nav.place`),C(`exp.nav.attrs`),C(`exp.nav.extent`),C(`exp.nav.links`),C(`exp.nav.hidingShort`)],o)}${e.areas.length>nS||e.areas_truncated?t5(C(`exp.nav.areasCut`,nS,e.area_count),`info`):``}`:``}${s5(e.warnings)}`}function vS(e){let t=o5([[C(`exp.demo.map`),`<code>${W(e.map_name)}</code>`],[C(`exp.demo.gameDir`),`<code>${W(e.game_dir)}</code>`],[C(`exp.demo.protocol`),`demo ${e.demo_protocol} · net ${e.network_protocol}${e.network_version_hint?` (${W(e.network_version_hint)})`:``}`],[C(`exp.demo.duration`),W(b8(e.duration_secs))],[C(`exp.demo.frames`),e.frames.toLocaleString(C(`locale`))],[C(`exp.demo.crc`),`<code>${(e.map_crc>>>0).toString(16).padStart(8,`0`)}</code>`],[C(`exp.demo.size`),a5(e.file_size)]]),n=e.entries.map(e=>[String(e.index+1),W(e.title||`–`),W(C(`exp.demo.kind.${e.kind_name}`)),W(b8(e.duration_secs)),String(e.frames)]);return`${t}<h4>${W(C(`exp.demo.segments`,e.entries.length))}</h4>${hS([`#`,C(`exp.demo.title`),C(`exp.demo.type`),C(`exp.demo.duration`),C(`exp.demo.frames`)],n)}${s5(e.warnings)}`}function yS(e){return`${o5([[C(`exp.lib.game`),W(e.game??``)],[C(`exp.lib.type`),W(e.game_type??``)],[C(`exp.lib.version`),W(e.version??``)],[C(`exp.lib.startmap`),e.startmap?`<code>${W(e.startmap)}</code>`:``],[C(`exp.lib.trainmap`),e.trainmap?`<code>${W(e.trainmap)}</code>`:``],[C(`exp.lib.gamedll`),e.gamedll?`<code>${W(e.gamedll)}</code>`:``],[C(`exp.lib.gamedllLinux`),e.gamedll_linux?`<code>${W(e.gamedll_linux)}</code>`:``],[C(`exp.lib.urlInfo`),W(e.url_info??``)],[C(`exp.lib.urlDl`),W(e.url_dl??``)]])}<h4>${W(C(`exp.lib.all`,e.entries.length))}</h4>${hS([C(`exp.an.key`),C(`exp.an.value`)],e.entries.map(e=>[`<code>${W(e.key)}</code>`,W(e.value)]))}${s5(e.warnings)}`}function bS(e){let t=e.entries.map(e=>{let t=iS(e.sprite_path)?`<button type="button" class="link act-open" data-path="${W(e.sprite_path)}">${W(e.sprite_path)}</button>`:`<span class="dim" title="${W(C(`exp.an.spriteMissing`))}">${W(e.sprite_path)}</span>`;return[`<code>${W(e.name)}</code>`,String(e.resolution),t,`${e.x}, ${e.y}`,`${e.width} × ${e.height}`]});return`${e.declared_count==null?``:`<p class="dim">${W(C(`exp.an.hudDeclared`,e.declared_count,e.entries.length))}</p>`}${hS([C(`exp.an.name`),C(`exp.an.res`),C(`exp.an.sprite`),C(`exp.an.pos`),C(`exp.an.rect`)],t)}${mS(e.skipped)}${s5(e.warnings)}`}function xS(e,t){for(let n of e.querySelectorAll(`.act-open`))n.addEventListener(`click`,()=>{let e=iS(n.dataset.path??``);e&&t.open(e)})}function SS(e,t,n,r,i){let a=n.entries.reduce((e,t)=>e+t.size,0);e.innerHTML=`
    ${o5([[C(`exp.pak.members`),n.entries.length.toLocaleString(C(`locale`))],[C(`exp.pak.content`),a5(a)],[C(`exp.pak.file`),a5(n.file_size)]])}
    ${n.skipped?t5(C(`exp.an.skipped`,n.skipped),`info`):``}
    ${s5(n.warnings)}
    <input type="search" class="pak-search" placeholder="${W(C(`exp.pak.search`))}" aria-label="${W(C(`exp.pak.search`))}" autocomplete="off" />
    <div class="pak-list"></div>
    <div class="dim pak-count"></div>`;let o=e.querySelector(`.pak-search`),s=e.querySelector(`.pak-count`),c=n.entries,l=w9({host:e.querySelector(`.pak-list`),rowHeight:28,ariaLabel:C(`exp.pak.members`),render:(e,t,n)=>{let r=document.createElement(`div`);return r.className=`frow${n?` selected`:``}`,r.innerHTML=`${r5(ex(w8(e.name)))}<span class="fname"><b>${W(w8(e.name))}</b><small>${W(T8(e.name))}</small></span><span class="fsize">${W(a5(e.size))}</span>`,r},onSelect:e=>r.open(function(e,t,n){return{path:t,name:w8(t),kind:ex(w8(t)),size:n,layer:`pak`,origin:e.origin,pak:e.pak?`${e.pak}/${e.path}`:e.path}}(t,e.name,e.size))});i(()=>l.dispose());let u=()=>{c=n.entries.filter(e=>ix({path:e.name,pak:null},o.value)),l.setItems(c),s.textContent=C(`exp.pak.count`,c.length,n.entries.length)},d=0;o.addEventListener(`input`,()=>{window.clearTimeout(d),d=window.setTimeout(u,120)}),u()}var CS=[`map`,`wad`,`model`,`sprite`,`sound`,`image`,`nav`,`demo`,`text`,`cfg`,`pak`,`dll`,`other`],wS=[`mod`,`valve`,`pak`],TS=[`path`,`name`,`size`,`kind`],ES=3e3,eC={...rx},tC=`list`,nC=new Set,rC=null;function iC(e,t){let n=f5.listing;if(f5.loading)return e.innerHTML=Tx(C(`exp.files.loading`)),()=>{};if(f5.error)return e.innerHTML=Ex(f5.error),()=>{};if(!n)return e.innerHTML=e5(C(`exp.needFolder`)),()=>{};let r=n.entries.length;e.innerHTML=`
    <div class="exp-split">
      <section class="exp-listpane" aria-label="${W(C(`exp.files.listAria`))}">
        <div class="exp-chips-row" role="group" aria-label="${W(C(`exp.files.kindChips`))}"></div>
        ${n.truncated?t5(C(`exp.files.truncated`,r.toLocaleString(C(`locale`)))):``}
        ${s5(n.warnings)}
        <div class="exp-filters">
          <input type="search" class="f-query" placeholder="${W(C(`exp.files.search`))}" aria-label="${W(C(`exp.files.search`))}" autocomplete="off" value="${W(eC.query)}" />
          <select class="f-kind" aria-label="${W(C(`exp.files.kind`))}">
            <option value="">${W(C(`exp.files.allKinds`))}</option>
            ${CS.map(e=>`<option value="${e}">${W(C(`exp.kind.${e}`))}</option>`).join(``)}
          </select>
          <select class="f-layer" aria-label="${W(C(`exp.files.layer`))}">
            <option value="">${W(C(`exp.files.allLayers`))}</option>
            ${wS.map(e=>`<option value="${e}">${W(C(`exp.layer.${e}`))}</option>`).join(``)}
          </select>
          <select class="f-sort" aria-label="${W(C(`exp.files.sort`))}">
            ${TS.map(e=>`<option value="${e}">${W(C(`exp.sort.${e}`))}</option>`).join(``)}
          </select>
          <button type="button" class="ghost2 f-desc" aria-pressed="false" title="${W(C(`exp.files.desc`))}">↓</button>
          <div class="seg f-mode" role="group" aria-label="${W(C(`exp.files.mode`))}">
            <button type="button" data-mode="list">${W(C(`exp.files.modeList`))}</button>
            <button type="button" data-mode="tree">${W(C(`exp.files.modeTree`))}</button>
          </div>
        </div>
        <div class="exp-list"></div>
        <div class="exp-nomatch" hidden>${e5(C(`exp.files.noMatch`))}</div>
        <div class="exp-count dim" aria-live="polite"></div>
      </section>
      <section class="exp-viewer" aria-live="polite" aria-label="${W(C(`exp.files.viewerAria`))}">
        <div class="exp-state exp-empty">${W(C(`exp.files.pick`))}</div>
      </section>
    </div>`;let i=t=>e.querySelector(t),a=i(`.exp-chips-row`),o=i(`.f-query`),s=i(`.f-kind`),c=i(`.f-layer`),l=i(`.f-sort`),u=i(`.f-desc`),d=e.querySelectorAll(`.f-mode button`),f=i(`.exp-count`),p=i(`.exp-viewer`),m=i(`.exp-nomatch`),h=!1;s.value=eC.kind,c.value=eC.layer,l.value=eC.sort;let g=null,_={...t,open:e=>v(e,!0)};function v(e,t=!1){g?.(),rC=nx(e),p.scrollTop=0,g=aS(p,e,_),t&&y(e)}function y(e){let t=nx(e),n=b.items().findIndex(e=>(e.type===`file`||e.type===`treefile`)&&nx(e.entry)===t);b.setActive(n)}let b=w9({host:i(`.exp-list`),rowHeight:30,ariaLabel:C(`exp.files.listAria`),render:(e,t,n)=>{let r=document.createElement(`div`),i=e.type===`dir`?null:e.entry;if(r.className=`frow${(i?nx(i)===rC:n)?` selected`:``}`,e.type===`dir`){let t=e.row.node,n=nC.has(t.path)||h;return r.style.paddingLeft=`${8+e.row.depth*16}px`,r.innerHTML=`<span class="caret" aria-hidden="true">${n?`▾`:`▸`}</span><span class="fname"><b>${W(t.name)}</b></span><span class="dim fcount">${W(C(`exp.files.nFiles`,t.fileCount))}</span><span class="fsize">${W(a5(t.size))}</span>`,r.setAttribute(`aria-expanded`,String(n)),r}let a=e.entry,o=e.type===`treefile`?e.row.depth:0;o&&(r.style.paddingLeft=`${8+o*16+14}px`);let s=e.type===`treefile`?``:T8(a.pak?`${a.pak}/${a.path}`:a.path);return r.innerHTML=`${r5(tx(a))}<span class="fname"><b>${W(a.name)}</b>${s?`<small>${W(s)}</small>`:``}</span>${i5(a.layer)}<span class="fsize">${W(a5(a.size))}</span>`,r},onSelect:e=>{if(e.type===`dir`){let t=e.row.node.path;nC.has(t)?nC.delete(t):nC.add(t),x(!0)}else v(e.entry)}});function x(e=!1){let t=function(e,t){return ox(function(e,t){return e.filter(e=>(!t.kind||tx(e)===t.kind)&&(!t.layer||e.layer===t.layer)&&ix(e,t.query))}(e,t),t.sort,t.desc)}(n.entries,eC),i=!!(eC.query.trim()||eC.kind||eC.layer),a;tC===`tree`?(h=i&&t.length<=ES,a=lx(cx(t),nC,h).map(e=>e.node.isDir?{type:`dir`,row:e}:{type:`treefile`,row:e,entry:e.node.entry})):(h=!1,a=t.map(e=>({type:`file`,entry:e}))),b.setItems(a,e);let o=t.reduce((e,t)=>e+t.size,0);f.textContent=t.length?C(`exp.files.count`,t.length.toLocaleString(C(`locale`)),r.toLocaleString(C(`locale`)),a5(o)):``,m.hidden=t.length>0,S();for(let e of d)e.classList.toggle(`active`,e.dataset.mode===tC),e.setAttribute(`aria-pressed`,String(e.dataset.mode===tC))}function S(){let e=sx(n.entries);a.innerHTML=CS.filter(t=>e.has(t)).map(t=>{let n=e.get(t);return`<button type="button" class="chip-btn${eC.kind===t?` active`:``}" data-kind="${t}" aria-pressed="${eC.kind===t}" title="${W(a5(n.bytes))}">${W(C(`exp.kind.${t}`))} <b>${n.count.toLocaleString(C(`locale`))}</b></button>`}).join(``)}let w=0;o.addEventListener(`input`,()=>{window.clearTimeout(w),w=window.setTimeout(()=>{eC.query=o.value,x()},120)}),s.addEventListener(`change`,()=>{eC.kind=s.value,x()}),c.addEventListener(`change`,()=>{eC.layer=c.value,x()}),l.addEventListener(`change`,()=>{eC.sort=l.value,x()}),u.setAttribute(`aria-pressed`,String(eC.desc)),u.textContent=eC.desc?`↑`:`↓`,u.addEventListener(`click`,()=>{eC.desc=!eC.desc,u.setAttribute(`aria-pressed`,String(eC.desc)),u.textContent=eC.desc?`↑`:`↓`,x()});for(let e of d)e.addEventListener(`click`,()=>{tC=e.dataset.mode===`tree`?`tree`:`list`,x()});if(a.addEventListener(`click`,e=>{let t=e.target.closest(`[data-kind]`);t&&(eC.kind=eC.kind===t.dataset.kind?``:t.dataset.kind,s.value=eC.kind,x())}),x(),rC){let e=y5().find(e=>nx(e)===rC);e&&(v(e),y(e))}return()=>{window.clearTimeout(w),g?.(),b.dispose()}}var aC={sprite:[`sprite`],sound:[`sound`],image:[`image`],map:[`map`],data:[`nav`,`demo`,`text`,`cfg`]};function oC(e){return y5().filter(t=>aC[e].includes(t.kind)&&(e!==`sprite`||t.layer!==`pak`)).length}var sC=30,cC=new Intl.Collator(`en`,{numeric:!0,sensitivity:`base`});function lC(e){let t=e.pak?`${e.pak}/${e.path}`:e.path;return{key:nx(e),name:e.name,dir:T8(t),layer:e.layer,size:e.size,entry:e,abs:b5(e)}}function uC(e,t){if(f5.loading)return e.innerHTML=Tx(C(`exp.files.loading`)),()=>{};if(!f5.listing&&!t.extras.length)return e.innerHTML=f5.error?Ex(f5.error):e5(C(`exp.needFolder`)),()=>{};let n=()=>{let e=y5().filter(e=>aC[t.kind].includes(e.kind)&&(t.kind!==`sprite`||e.layer!==`pak`)).map(lC);return[...t.extras,...e]},i=n();e.innerHTML=`
    <div class="exp-split">
      <section class="exp-listpane" aria-label="${W(C(`exp.${t.kind}.listAria`))}">
        ${f5.listing?.truncated?t5(C(`exp.files.truncated`,f5.listing.entries.length.toLocaleString(C(`locale`)))):``}
        <div class="exp-filters">
          <input type="search" class="m-query" placeholder="${W(C(`exp.${t.kind}.search`))}" aria-label="${W(C(`exp.${t.kind}.search`))}" autocomplete="off" value="${W(t.mem.query)}" />
          <select class="m-layer" aria-label="${W(C(`exp.files.layer`))}">
            <option value="">${W(C(`exp.files.allLayers`))}</option>
            <option value="mod">${W(C(`exp.layer.mod`))}</option>
            <option value="valve">${W(C(`exp.layer.valve`))}</option>
            ${t.kind===`sprite`?``:`<option value="pak">${W(C(`exp.layer.pak`))}</option>`}
          </select>
          ${t.browse?`<button type="button" class="ghost2 m-browse">${W(t.browse.label)}</button>`:``}
        </div>
        <div class="exp-list"></div>
        <div class="exp-count dim" aria-live="polite"></div>
      </section>
      <section class="exp-viewer" aria-live="polite" aria-label="${W(C(`exp.files.viewerAria`))}">
        <div class="exp-state exp-empty">${W(C(`exp.${t.kind}.pick`))}</div>
      </section>
    </div>`;let a=t=>e.querySelector(t),o=a(`.m-query`),s=a(`.m-layer`),c=a(`.exp-count`),l=a(`.exp-viewer`);s.value=t.mem.layer;let u=null,d=0,f=i;function p(e){u?.(),t.mem.selected=e.key;let n=++d;l.scrollTop=0,u=t.mountViewer(l,e,()=>n===d)}let m=w9({host:a(`.exp-list`),rowHeight:sC,ariaLabel:C(`exp.${t.kind}.listAria`),render:e=>{let n=document.createElement(`div`);return n.className=`frow${e.key===t.mem.selected?` selected`:``}`,n.innerHTML=`${r5(e.entry?.kind??aC[t.kind][0])}<span class="fname"><b>${W(e.name)}</b>${e.dir?`<small>${W(e.dir)}</small>`:``}</span>${e.layer?i5(e.layer):``}<span class="fsize">${e.size==null?``:W(a5(e.size))}</span>`,n},onSelect:e=>p(e)});function h(){let e=n();f=[...e].sort((e,t)=>Number(!!e.entry)-Number(!!t.entry)||(e.entry?cC.compare(`${e.dir}/${e.name}`,`${t.dir}/${t.name}`):0)).filter(e=>(!t.mem.layer||e.layer===t.mem.layer)&&(e.entry?ix(e.entry,t.mem.query):t.mem.query.split(/\s+/).every(t=>e.name.toLowerCase().includes(t.toLowerCase())))),m.setItems(f),c.textContent=f.length?C(`exp.${t.kind}.count`,f.length.toLocaleString(C(`locale`)),e.length.toLocaleString(C(`locale`))):C(`exp.${t.kind}.none`)}let g=0;o.addEventListener(`input`,()=>{window.clearTimeout(g),g=window.setTimeout(()=>{t.mem.query=o.value,h()},120)}),s.addEventListener(`change`,()=>{t.mem.layer=s.value,h()}),e.querySelector(`.m-browse`)?.addEventListener(`click`,async()=>{if(!t.browse)return;let e=await r({multiple:!1,directory:!1,title:t.browse.label,filters:[{name:t.browse.label,extensions:t.browse.extensions}]});if(typeof e!=`string`)return;let n={key:`abs:${e}`,name:w8(e),dir:``,layer:null,size:null,entry:null,abs:e};t.extras.some(e=>e.key===n.key)||t.extras.unshift(n),t.mem.query=``,o.value=``,h(),m.setActive(0),p(n)}),h();let _=f.findIndex(e=>e.key===t.mem.selected);return _>=0&&(m.setActive(_),p(f[_])),()=>{window.clearTimeout(g),d++,u?.(),m.dispose()}}var dC={kind:`sprite`,extras:[],browse:null,mem:{query:``,layer:``,selected:null},mountViewer(e,n,r){if(!n.abs)return e.innerHTML=e5(C(`exp.view.inPakUnsupported`)),()=>{};e.innerHTML=Tx();let i=null;return t(`load_sprite`,{path:n.abs}).then(t=>{r()&&(i=C9(e,t,n.name))},t=>{r()&&(e.innerHTML=Ex(g5(t)))}),()=>i?.()}};function fC(e){return dC.browse={label:C(`exp.sprite.browse`),extensions:[`spr`]},uC(e,dC)}var pC={kind:`sound`,extras:[],browse:null,mem:{query:``,layer:``,selected:null},mountViewer(e,t){return t.entry?t.name.toLowerCase().split(`.`).pop()===`ogg`?(e.innerHTML=e5(C(`exp.sound.ogg`)),()=>{}):y7(e,t.entry):(e.innerHTML=e5(C(`exp.view.noPreview`,`WAV`)),()=>{})}};function mC(e){return uC(e,pC)}var hC=new Map;function gC(e,t,n){let r=hC.get(t);return r||hC.set(t,r={query:``,layer:``,selected:null}),uC(e,{kind:t,extras:[],browse:null,mem:r,mountViewer(e,t){if(!t.entry)return()=>{};let r=aS(e,t.entry,{...n,open:t=>{r(),r=aS(e,t,{...n,open:()=>{}})}});return()=>r()}})}var _C=(e,t)=>gC(e,`image`,t),vC=(e,t)=>gC(e,`map`,t),yC=(e,t)=>gC(e,`data`,t),bC=6,xC=3e3,SC=null,CC=``,wC=!1,TC=!1,EC=``,ew=[],tw=new Map,nw=new Map;function rw(e){return`${e} ${f5.mapsDir??``}`}function iw(){let e=[],t=new Set;for(let n of y5()){if(n.kind!==`wad`||n.layer===`pak`)continue;let r=b5(n);r&&!t.has(r)&&(t.add(r),e.push({label:`${n.name}${n.layer===`valve`?` (${C(`exp.layer.valve`)})`:``}`,path:r}))}let n=[`halflife.wad`,`cstrike.wad`,`decals.wad`,`liquids.wad`,`xeno.wad`];e.sort((e,t)=>{let r=n.indexOf(w8(e.path).toLowerCase()),i=n.indexOf(w8(t.path).toLowerCase());return(r<0?99:r)-(i<0?99:i)||e.label.localeCompare(t.label)});for(let n of ew)t.has(n.path)||e.push(n);return e}function aw(e){if(f5.loading)return e.innerHTML=Tx(C(`exp.files.loading`)),()=>{};if(!f5.listing&&!ew.length)return e.innerHTML=f5.error?Ex(f5.error):e5(C(`exp.needFolder`)),()=>{};let n=iw();SC&&n.some(e=>e.path===SC)||(SC=n[0]?.path??null),e.innerHTML=`
    <div class="wad-toolbar">
      <label class="spr-ctl"><span>${W(C(`exp.wad.file`))}</span>
        <select class="wad-pick" ${n.length?``:`disabled`} aria-label="${W(C(`exp.wad.file`))}">
          ${n.map(e=>`<option value="${W(e.path)}">${W(e.label)}</option>`).join(``)}
        </select></label>
      <button type="button" class="ghost2 wad-browse">${W(C(`exp.wad.browse`))}</button>
      <input type="search" class="wad-q" placeholder="${W(C(`exp.wad.search`))}" aria-label="${W(C(`exp.wad.search`))}" autocomplete="off" value="${W(CC)}" />
      <select class="wad-kind" aria-label="${W(C(`exp.wad.kind`))}"></select>
      <label class="chk"><input type="checkbox" class="wad-transp" ${wC?`checked`:``} /> ${W(C(`exp.wad.onlyTransp`))}</label>
      <label class="chk wad-unused-wrap"><input type="checkbox" class="wad-unused" ${TC?`checked`:``} disabled /> ${W(C(`exp.wad.onlyUnused`))}</label>
      <button type="button" class="ghost2 wad-usage-btn" title="${W(C(`exp.wad.usageTitle`))}">${W(C(`exp.wad.usageRun`))}</button>
      <span class="wad-usage-state dim" role="status" aria-live="polite"></span>
    </div>
    <div class="wad-info dim"></div>
    <div class="wad-grid-wrap"><div class="wad-grid" role="list"></div></div>`;let i=t=>e.querySelector(t),a=i(`.wad-pick`),o=i(`.wad-q`),s=i(`.wad-kind`),c=i(`.wad-transp`),l=i(`.wad-unused`),u=i(`.wad-usage-btn`),d=i(`.wad-usage-state`),f=i(`.wad-info`),p=i(`.wad-grid-wrap`),m=i(`.wad-grid`);SC&&(a.value=SC);let h=!1,g=0,_=null,v=null,y=new Map,b=[],x=0,S=null;function w(e){return nw.get(rw(e))}function T(e){return e?new Map(e.textures.map(e=>[e.name.toLowerCase(),e])):null}function E(e){let n=rw(e),r=tw.get(n);if(!r){if(!f5.mapsDir)return Promise.reject(Error(C(`exp.wad.noMapsDir`)));r=t(`wad_usage`,{wadPath:e,mapsDir:f5.mapsDir}),tw.set(n,r),r.then(e=>nw.set(n,e),()=>tw.delete(n))}return r}function D(){let e=SC;if(!e)return;let t=w(e);l.disabled=!t,t||(l.checked=!1,TC=!1),t&&(u.textContent=C(`exp.wad.usageDone`),d.textContent=C(`exp.wad.usageSummary`,t.maps_scanned,t.unused_count)+(t.truncated?` — ${C(`exp.wad.usageTruncated`)}`:``))}u.addEventListener(`click`,async()=>{let e=SC;if(e){u.disabled=!0,d.innerHTML=`<span class="spinner inline" aria-hidden="true"></span> ${W(C(`exp.wad.usageRunning`,f5.mapsDir??``))}`;try{if(await E(e),h||e!==SC)return;D(),N()}catch(e){h||(d.textContent=`${C(`exp.wad.usageFail`)}: ${g5(e)}`)}finally{h||(u.disabled=!1)}}});function O(){for(;x<bC&&b.length;){let e=b.shift(),n=e.dataset.name,r=SC,i=g;if(!r||!e.isConnected)continue;let a=y.get(n);a?k(e,a):(x++,t(`wad_texture`,{path:r,name:n,withMips:!1}).then(t=>{i===g&&(y.set(n,t.png),k(e,t.png))}).catch(t=>{i===g&&(e.classList.add(`failed`),e.title=g5(t))}).finally(()=>{x--,h||O()}))}}function k(e,t){let n=e.querySelector(`.wad-thumb`);n.innerHTML=`<img alt="" src="${t}" />`,e.classList.add(`loaded`)}function A(e){(v||=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(v.unobserve(t.target),b.push(t.target));O()},{root:p,rootMargin:`300px`})).observe(e)}function j(){return[...new Set((_?.entries??[]).map(e=>e.kind))]}function M(){if(!_)return[];let e=CC.toLowerCase().split(/\s+/).filter(Boolean),t=TC?T(w(_.path)):null;return _.entries.filter(n=>(!EC||n.kind===EC)&&(!wC||n.transparent)&&e.every(e=>n.name.toLowerCase().includes(e))&&(!t||(t.get(n.name.toLowerCase())?.map_count??0)===0))}function N(){if(v?.disconnect(),v=null,b=[],m.replaceChildren(),!_)return;let e=M(),t=e.slice(0,xC),n=T(w(_.path)),r=document.createDocumentFragment();for(let e of t){let t=document.createElement(`button`);t.type=`button`,t.className=`wad-tile${e.decodable?``:` disabled`}${e.transparent?` transp`:``}`,t.dataset.name=e.name,t.setAttribute(`role`,`listitem`);let i=n?.get(e.name.toLowerCase()),a=e.width&&e.height?`${e.width}×${e.height}`:C(`exp.wad.k.${e.kind}`);t.innerHTML=`
        <span class="wad-thumb checker" style="aspect-ratio:${e.width&&e.height?Math.min(2,Math.max(.5,e.width/e.height)):1}">${e.decodable?`<span class="spinner" aria-hidden="true"></span>`:`<span class="dim">${W(C(`exp.wad.k.${e.kind}`))}</span>`}</span>
        <span class="wad-name" title="${W(e.name)}">${W(e.name)}</span>
        <span class="wad-dims dim">${W(a)}${i?` · <span class="${i.map_count?``:`bad`}">${W(C(`exp.wad.maps`,i.map_count))}</span>`:``}</span>`,t.setAttribute(`aria-label`,`${e.name}, ${a}`),e.decodable?(t.addEventListener(`click`,()=>void I(e)),A(t)):(t.disabled=!0,t.title=e.compressed?C(`exp.wad.compressed`):C(`exp.wad.notDecodable`)),r.append(t)}m.append(r),f.innerHTML=P(e.length,t.length),e.length||(m.innerHTML=e5(C(`exp.wad.noMatch`)))}function P(e,t){return _?C(`exp.wad.summary`,W(_.name),W(_.magic),_.texture_count.toLocaleString(C(`locale`)),_.lump_count.toLocaleString(C(`locale`)),W(a5(_.file_size)))+(e>t?` · ${W(C(`exp.wad.cut`,t,e))}`:e===_.entries.length?``:` · ${W(C(`exp.wad.matching`,e))}`):``}async function F(e){let n=++g;y.clear(),b=[],_=null,v?.disconnect(),v=null,m.innerHTML=Tx(C(`exp.wad.loading`)),f.textContent=``,d.textContent=``,u.textContent=C(`exp.wad.usageRun`);try{let r=await t(`list_wad`,{path:e});if(n!==g||h)return;_=r,s.replaceChildren(new Option(C(`exp.wad.allKinds`),``));for(let e of j())s.append(new Option(C(`exp.wad.k.${e}`),e));j().includes(EC)||(EC=``),s.value=EC,D(),N()}catch(e){n===g&&!h&&(m.innerHTML=Ex(g5(e)))}}async function I(e){let n=SC;if(!n)return;let r=ye(e.name);S=r,r.body.innerHTML=Tx();try{let i=await t(`wad_texture`,{path:n,name:e.name,withMips:!0});if(!r.alive())return;let a=`${x8(i.name)}.png`;r.body.innerHTML=`
        <div class="wad-big">
          <div class="wad-big-main">
            <div class="img-tools">
              <label class="spr-ctl"><span>${W(C(`exp.spr.zoom`))}</span>
                <select class="big-zoom"><option value="fit">${W(C(`exp.img.fit`))}</option><option value="1">1×</option><option value="2" selected>2×</option><option value="4">4×</option></select></label>
              <button type="button" class="act-dl">${W(C(`exp.wad.exportPng`))}</button>
              <button type="button" class="ghost2 act-copyname">${W(C(`exp.wad.copyName`))}</button>
            </div>
            <div class="img-stage checker"><img class="big-img" alt="${W(i.name)}" src="${i.png}" /></div>
            ${i.mips.length?`<h4>${W(C(`exp.wad.mips`))}</h4><div class="wad-mips">${i.mips.map(e=>`<figure class="checker"><img alt="" src="${e.png}" style="width:${e.width*2}px" /><figcaption>mip ${e.level} · ${e.width}×${e.height}</figcaption></figure>`).join(``)}</div>`:``}
          </div>
          <div class="wad-big-side">
            ${o5([[C(`exp.wad.name`),`<code>${W(i.name)}</code>`],[C(`exp.wad.dims`),`${i.width} × ${i.height}`],[C(`exp.wad.type`),W(C(`exp.wad.k.${i.kind}`))],[C(`exp.wad.transp`),W(i.transparent?C(`common.yes`):C(`common.no`))],[C(`exp.wad.lump`),W(a5(e.size))]])}
            <h4>${W(C(`exp.wad.usedBy`))}</h4>
            <div class="wad-usedby" aria-live="polite"></div>
          </div>
        </div>`;let o=r.body.querySelector(`.big-img`),s=e=>{o.classList.toggle(`fit`,e===`fit`),o.style.width=e===`fit`?``:`${i.width*Number(e)}px`};s(`2`),r.body.querySelector(`.big-zoom`).addEventListener(`change`,e=>s(e.target.value)),r.body.querySelector(`.act-dl`).addEventListener(`click`,()=>c5(i.png,a));let c=r.body.querySelector(`.act-copyname`);c.addEventListener(`click`,()=>void u5(c,i.name)),L(r.body.querySelector(`.wad-usedby`),i.name,n,r.alive)}catch(e){r.alive()&&(r.body.innerHTML=Ex(g5(e)))}}async function L(e,t,n,r){let i=n=>{let r=n.textures.find(e=>e.name.toLowerCase()===t.toLowerCase());e.innerHTML=!r||r.map_count===0?`<p class="dim">${W(C(`exp.wad.unused`,n.maps_scanned))}</p>`:`<p>${W(C(`exp.wad.usedIn`,r.map_count,n.maps_scanned))}</p>
        <ul class="exp-chips">${r.maps.map(e=>`<li class="chip">${W(e)}</li>`).join(``)}</ul>
        ${r.map_count>r.maps.length?`<p class="dim">${W(C(`exp.wad.usedCut`,r.maps.length))}</p>`:``}
        ${n.truncated?t5(C(`exp.wad.usageTruncated`)):``}`},a=w(n);a?i(a):(e.innerHTML=`<button type="button" class="act-usage">${W(C(`exp.wad.usageRun`))}</button><p class="dim">${W(C(`exp.wad.usageHint`,f5.mapsDir??`–`))}</p>`,e.querySelector(`.act-usage`).addEventListener(`click`,async()=>{e.innerHTML=Tx(C(`exp.wad.usageRunning`,f5.mapsDir??``));try{let e=await E(n);if(!r()){!h&&n===SC&&(D(),N());return}i(e),!h&&n===SC&&(D(),N())}catch(t){r()&&(e.innerHTML=Ex(g5(t)))}}))}a.addEventListener(`change`,()=>{SC=a.value,F(a.value)}),i(`.wad-browse`).addEventListener(`click`,async()=>{let e=await r({multiple:!1,directory:!1,title:C(`exp.wad.browse`),filters:[{name:`WAD`,extensions:[`wad`]}]});typeof e==`string`&&(!ew.some(t=>t.path===e)&&!iw().some(t=>t.path===e)&&ew.push({label:w8(e),path:e}),SC=e,a.replaceChildren(...iw().map(e=>new Option(e.label,e.path))),a.disabled=!1,a.value=e,F(e))});let R=0;return o.addEventListener(`input`,()=>{window.clearTimeout(R),R=window.setTimeout(()=>{CC=o.value,N()},120)}),s.addEventListener(`change`,()=>{EC=s.value,N()}),c.addEventListener(`change`,()=>{wC=c.checked,N()}),l.addEventListener(`change`,()=>{TC=l.checked,N()}),SC?F(SC):m.innerHTML=e5(C(`exp.wad.none`)),()=>{h=!0,g++,window.clearTimeout(R),v?.disconnect(),S?.alive()&&be()}}function ow(e,t){let n=Cw(t);if(sw(e)){let t=Math.min(n/64,1);return(1-t)*e.start+t*e.end}if(e.wrap)return n*1.40625+e.start;let r=Math.min(Math.max(n/255,0),1);return(1-r)*e.start+r*e.end}function sw(e){return e.index>3}function cw(e){return e.wrap&&!sw(e)?255:Math.max(1,e.input_max)}function lw(e,t){return Math.min(Math.max(0,Math.round(t)),cw(e))}function uw(e,t){let n=ow(e,t),r=Math.abs(n)<.05?`0`:n.toFixed(1).replace(/\.0$/,``);return e.unit===`deg`?`${r}°`:r}function dw(e){let t=[,,,,,].fill(0);for(let n of e)n.index>=0&&n.index<5&&(t[n.index]=Cw(n.rest));return t}function fw(e,t){let n=dw(e),r=!1,i=n.map((n,i)=>{let a=e.some(e=>e.index===i)?Cw(t[i]??n):0;return a!==n&&(r=!0),a});return r?i:void 0}function pw(e,t){if(e<=1)return[];let n=[];if(t)for(let e of[0,1])t.blend_type[e]!==0&&n.push({which:e,axis:t.blend_axis[e]??``,start:t.blend_start[e],end:t.blend_end[e]});return n.length===0&&n.push({which:0,axis:``,start:0,end:255}),n}function mw(e,t){if(!e||e.blend_type[t.which]===0)return 0;let n=Math.min(t.start,t.end),r=Math.max(t.start,t.end);return n<0&&r>0?Math.trunc(255*(0-t.start)/(t.end-t.start)):0}function hw(e,t,n,r){let i=t??[0,0];return`${e}|${i[0]},${i[1]}|${n?n.join(`,`):`-`}|${r?`h`:`-`}`}var gw=class{max;map=new Map;constructor(e){this.max=e}get(e){return this.map.get(e)}set(e,t){for(this.map.delete(e),this.map.set(e,t);this.map.size>this.max;){let e=this.map.keys().next().value;if(e===void 0)break;this.map.delete(e)}}get size(){return this.map.size}};function _w(e){if(!e)return{shade:`lit`,flat:!1,blend:`masked`};let t=e.chrome?`matcap`:e.fullbright?`basic`:`lit`,n=e.additive?`additive`:e.masked?`masked`:`opaque`;return{shade:t,flat:e.flatshade,blend:n}}var vw=[0x9aa5b1,0xff5c5c,0xffb347,0xf4e04d,7266926,5231045,5020415,0xb084ff];function yw(e){let t=Math.max(0,Math.trunc(e));return t<vw.length?vw[t]:bw(t*47%360/360,.7,.62)}function bw(e,t,n){let r=r=>{let i=(r+e*12)%12;return n-t*Math.min(n,1-n)*Math.max(-1,Math.min(i-3,9-i,1))},i=e=>Math.round(e*255);return i(r(0))<<16|i(r(8))<<8|i(r(4))}function xw(e,t,n,r,i,a=10){if(t<=0||n<=0)return;let o=Math.max(0,Math.min(Math.floor(r),t-1)),s=Math.min(o+1,t-1),c=Math.max(0,Math.min(r-o,1));for(let t=0;t<n;t++){let r=(o*n+t)*a,l=(s*n+t)*a,u=t*a;for(let t=0;t<6&&t<a;t++)i[u+t]=e[r+t]+(e[l+t]-e[r+t])*c;if(a>=10){let t=e[r+6]*e[l+6]+e[r+7]*e[l+7]+e[r+8]*e[l+8]+e[r+9]*e[l+9]<0?-1:1,n=e[r+6]+(t*e[l+6]-e[r+6])*c,a=e[r+7]+(t*e[l+7]-e[r+7])*c,o=e[r+8]+(t*e[l+8]-e[r+8])*c,s=e[r+9]+(t*e[l+9]-e[r+9])*c,d=Math.hypot(n,a,o,s)||1;n/=d,a/=d,o/=d,s/=d,i[u+6]=n,i[u+7]=a,i[u+8]=o,i[u+9]=s}}}function Sw(e,t){return t<2?0:Math.max(0,Math.min(100,e/(t-1)*100))}function Cw(e){return Math.min(255,Math.max(0,Math.round(Number.isFinite(e)?e:0)))}function ww(e,t){let n,r=(...r)=>{n!==void 0&&clearTimeout(n),n=setTimeout(()=>{n=void 0,e(...r)},t)};return r.cancel=()=>{n!==void 0&&clearTimeout(n),n=void 0},r}function Tw(e,t,n){return[e,n,-t]}var Ew=.5;function eT(e){return{textures:Array(e).fill(null),dispose(){}}}async function tT(e){let t=await Promise.all(e.textures.map(async e=>{if(!e.png)return null;let t=new Image;t.src=e.png;try{await t.decode()}catch{return null}let n=new Co(t);return n.colorSpace=Ei,n.flipY=!1,n.wrapS=rn,n.wrapT=rn,n.needsUpdate=!0,n}));return{textures:t,dispose(){for(let e of t)e?.dispose()}}}function nT(e,t){let n;return n=e.shade===`matcap`&&t?new dm({matcap:t,side:2,flatShading:e.flat}):e.shade===`basic`?new dd({map:t,color:t?0xffffff:9148581,side:2}):new cm({map:t,color:t?0xffffff:9148581,roughness:.9,metalness:0,side:2,flatShading:e.flat}),e.blend===`masked`?n.alphaTest=.5:e.blend===`additive`&&(n.transparent=!0,n.blending=2,n.depthWrite=!1),n}function rT(e){let t=[new ng(0xffffff,.7),new ph(0xbfd9ff,3356477,.6),new tg(0xffffff,.9),new tg(8952251,.3)];t[2].position.set(1,2,1.4),t[3].position.set(-1,-.5,-1);for(let n of t)n.layers.enable(1),e.add(n)}function iT(e){let t=new el,n=e.positions,r=new Z;for(let e=0;e+2<n.length;e+=3)t.expandByPoint(r.set(...Tw(n[e],n[e+1],n[e+2])));return t.isEmpty()&&t.set(new Z(-50,-50,-50),new Z(50,50,50)),t}var aT=class{model;root=new rc;buckets=[];looks=new Set;cornerGroup;groupStart;groupCorners;normals=new Float32Array;faceCross=new Float32Array;faceUnit=new Float32Array;flat;highlight;highlighted=[];raycaster=new _g;constructor(e){this.model=e;let t=new Map;for(let n=0;n<e.texindex.length;n++){let r=e.texindex[n],i=t.get(r);i||t.set(r,i={tris:[],uvs:[]}),i.tris.push(n);for(let t=0;t<6;t++)i.uvs.push(e.uvs[n*6+t])}for(let[e,n]of t){let t=new ou;t.setAttribute(`position`,new vl(new Float32Array(n.tris.length*9),3)),t.setAttribute(`normal`,new vl(new Float32Array(n.tris.length*9),3)),t.setAttribute(`uv`,new xl(n.uvs,2)),this.buckets.push({textureIndex:e,tris:n.tris,geometry:t})}({cornerGroup:this.cornerGroup,groupStart:this.groupStart,groupCorners:this.groupCorners}=oT(e.positions)),this.flat=e.positions;let n=new ou;n.setAttribute(`position`,new vl(new Float32Array,3)),this.highlight=new Cd(n,new dd({color:0xffd24a,transparent:!0,opacity:.55,depthTest:!1,side:2})),this.highlight.frustumCulled=!1,this.highlight.renderOrder=9,this.highlight.visible=!1,this.highlight.layers.enable(1),this.root.add(this.highlight),this.setVertexPositions(e.positions)}addLook(e,t,n=0){let r=new rc,i=[];for(let n of this.buckets){let a=e[n.textureIndex]??n.textureIndex,o=nT(_w(this.model.texture_info?.[a]),t.textures[a]??null);i.push(o);let s=new Cd(n.geometry,o);s.frustumCulled=!1,s.renderOrder=+(o.blending===2),s.userData.bucket=n,r.add(s)}let a={group:r,setLayer:e=>r.children.forEach(t=>t.layers.set(e)),dispose:()=>{if(this.looks.delete(a)){this.root.remove(r);for(let e of i)e.dispose()}}};return a.setLayer(n),this.looks.add(a),this.root.add(r),a}setVertexPositions(e){this.flat=e;let t=Math.floor(this.model.positions.length/9);this.faceCross.length!==t*3&&(this.faceCross=new Float32Array(t*3),this.faceUnit=new Float32Array(t*3),this.normals=new Float32Array(t*9));let{faceCross:n,faceUnit:r,normals:i}=this;for(let i=0;i<t;i++){let t=i*9,a=e[t+3]-e[t],o=e[t+4]-e[t+1],s=e[t+5]-e[t+2],c=e[t+6]-e[t],l=e[t+7]-e[t+1],u=e[t+8]-e[t+2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=Math.hypot(d,f,p);n[i*3]=d,n[i*3+1]=f,n[i*3+2]=p,r[i*3]=m>1e-9?d/m:0,r[i*3+1]=m>1e-9?f/m:0,r[i*3+2]=m>1e-9?p/m:1}let{cornerGroup:a,groupStart:o,groupCorners:s}=this;for(let e=0;e<t*3;e++){let t=e/3|0,c=r[t*3],l=r[t*3+1],u=r[t*3+2],d=a[e],f=0,p=0,m=0;for(let e=o[d];e<o[d+1];e++){let t=s[e]/3|0;c*r[t*3]+l*r[t*3+1]+u*r[t*3+2]>=Ew&&(f+=n[t*3],p+=n[t*3+1],m+=n[t*3+2])}let h=Math.hypot(f,p,m);i[e*3]=h>1e-9?f/h:c,i[e*3+1]=h>1e-9?p/h:l,i[e*3+2]=h>1e-9?m/h:u}for(let t of this.buckets){let n=t.geometry.getAttribute(`position`),r=t.geometry.getAttribute(`normal`);for(let a=0;a<t.tris.length;a++){let o=t.tris[a];for(let t=0;t<3;t++){let s=o*9+t*3,[c,l,u]=Tw(e[s],e[s+1],e[s+2]);n.setXYZ(a*3+t,c,l,u);let[d,f,p]=Tw(i[o*9+t*3],i[o*9+t*3+1],i[o*9+t*3+2]);r.setXYZ(a*3+t,d,f,p)}}n.needsUpdate=!0,r.needsUpdate=!0,t.geometry.boundingSphere=null,t.geometry.boundingBox=null}this.highlighted.length>0&&this.refreshHighlight()}bounds(){let e=new el,t=this.flat,n=new Z;for(let r=0;r+2<t.length;r+=3)e.expandByPoint(n.set(...Tw(t[r],t[r+1],t[r+2])));return e.isEmpty()&&e.set(new Z(-50,-50,-50),new Z(50,50,50)),e}pick(e,t,n,r=0){this.raycaster.setFromCamera(new X(e,t),n),this.raycaster.layers.set(r);let i=[...this.looks].filter(e=>e.group.visible&&e.group.children[0]?.layers.isEnabled(r)),a=this.raycaster.intersectObjects(i.flatMap(e=>e.group.children),!1);for(let e of a){let t=e.object.userData.bucket;if(t&&e.faceIndex!=null)return t.tris[e.faceIndex]??-1}return-1}setHighlight(e){this.highlighted=e,this.refreshHighlight()}refreshHighlight(){let e=this.highlighted,t=e.length;if(this.highlight.visible=t>0,t===0)return;let n=this.highlight.geometry,r=n.getAttribute(`position`);r.count<t*3&&(r=new vl(new Float32Array(Math.max(t,16)*9),3),n.setAttribute(`position`,r));let i=0;for(let t of e)for(let e=0;e<3;e++){let n=t*9+e*3,[a,o,s]=Tw(this.flat[n]??0,this.flat[n+1]??0,this.flat[n+2]??0);r.setXYZ(i++,a,o,s)}r.needsUpdate=!0,n.setDrawRange(0,t*3),n.boundingSphere=null}dispose(){for(let e of[...this.looks])e.dispose();for(let e of this.buckets)e.geometry.dispose();this.highlight.geometry.dispose(),this.highlight.material.dispose(),this.root.removeFromParent()}};function oT(e){let t=Math.floor(e.length/3),n=new Map,r=new Uint32Array(t),i=[];for(let a=0;a<t;a++){let t=`${Math.round(e[a*3]*50)},${Math.round(e[a*3+1]*50)},${Math.round(e[a*3+2]*50)}`,o=n.get(t);o===void 0&&(o=i.length,n.set(t,o),i.push(0)),r[a]=o,i[o]++}let a=new Uint32Array(i.length+1);for(let e=0;e<i.length;e++)a[e+1]=a[e]+i[e];let o=a.slice(0,i.length),s=new Uint32Array(t);for(let e=0;e<t;e++)s[o[r[e]]++]=e;return{cornerGroup:r,groupStart:a,groupCorners:s}}var sT=(()=>{let e=[];for(let t=0;t<8;t++)for(let n=1;n<8;n<<=1)t&n||e.push([t,t|n]);return e})();function cT(e,t,n,r,i){let a=e[t],o=e[t+1],s=e[t+2],c=e[t+3],l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);return[n+c*l+(o*d-s*u),r+c*u+(s*l-a*d),i+c*d+(a*u-o*l)]}function lT(e){let t=document.createElement(`canvas`);t.width=256,t.height=64;let n=t.getContext(`2d`);n&&(n.font=`bold 34px system-ui, sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.lineWidth=6,n.strokeStyle=`rgba(13,17,23,0.9)`,n.strokeText(e,128,32),n.fillStyle=`#ffd24a`,n.fillText(e,128,32));let r=new up(t);r.colorSpace=Ei;let i=new id(new _u({map:r,depthTest:!1,transparent:!0}));return i.renderOrder=12,i}function uT(e,t){let n=new o4({antialias:!0});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.outputColorSpace=Ei,e.appendChild(n.domElement);let r=new fc;r.background=new Q(856343),rT(r);let i=new aT(t);r.add(i.root);let a=eT(t.textures.length),o=i.addLook([],a),s=[],c=!1,l=0,u=null,d=[],f=0,p=new Map,m=new Set,h=e=>i.setVertexPositions(e);function g(){o.dispose(),o=i.addLook(s,a),o.group.visible=u===null}let _=e=>{s=e,g()};tT(t).then(e=>{c||i.model!==t?e.dispose():(a=e,g(),u&&ce())});let v=new Th(60,1,.5,1e5),y=new _4(v,n.domElement);y.enableDamping=!0,y.dampingFactor=.08;let b={center:new Z,radius:40},x=80,S={hero:[1,.22,.55],front:[1,0,0],side:[0,0,1],back:[-1,0,0],top:[0,1,1e-4]};function w(){let e=i.bounds(),t=e.getSize(new Z);b.center.copy(e.getCenter(new Z)),b.radius=Math.max(t.length()/2,1),x=Math.max(t.x,t.y,t.z,1),y.minDistance=b.radius*.35,y.maxDistance=b.radius*12}function T(){return b.radius/Math.sin(v.fov*Math.PI/360)*1.1}function E(e,t=T()){let n=new Z(e[0],e[1],e[2]).normalize();v.up.set(0,1,0),y.target.copy(b.center),v.position.copy(b.center).addScaledVector(n,Math.max(t,b.radius*.6)),v.near=Math.max(.1,t/200),v.far=Math.max(1e3,t*40),v.updateProjectionMatrix(),y.update()}w(),E(S.hero);let D=document.createElement(`div`);D.className=`mdl-views`,D.setAttribute(`role`,`group`),D.setAttribute(`aria-label`,C(`mdl.viewsAria`));for(let[e,t]of[[`hero`,`mdl.view.hero`],[`front`,`mdl.view.front`],[`side`,`mdl.view.side`],[`back`,`mdl.view.back`],[`top`,`mdl.view.top`],[`fit`,`mdl.view.fit`]]){let n=document.createElement(`button`);n.type=`button`,n.className=`mdl-view-btn`,n.dataset.view=e,n.textContent=C(t),n.title=C(`${t}.hint`),n.addEventListener(`click`,()=>{e===`fit`?O():E(S[e],e===`hero`?T():v.position.distanceTo(y.target))}),D.append(n)}e.append(D);function O(){w(),E(S.hero)}let k=new tp(new ou,new gf({vertexColors:!0,depthTest:!1,transparent:!0,opacity:.95}));k.frustumCulled=!1,k.renderOrder=10,k.visible=!1,k.layers.enable(1),r.add(k);let A=-1,j=``,M=(e,t=[])=>{if(!e||e.length<10){k.visible=!1;return}let n=Math.floor(e.length/10),r=t.join(`,`),i=new Float32Array(n*sT.length*6);if(n!==A||r!==j){let e=new Float32Array(n*sT.length*6),i=new Q;for(let r=0;r<n;r++){i.setHex(yw(t[r]??0));for(let t=0;t<sT.length*2;t++)e.set([i.r,i.g,i.b],(r*sT.length*2+t)*3)}k.geometry.dispose(),k.geometry=new ou,k.geometry.setAttribute(`color`,new vl(e,3)),A=n,j=r}let a=Array(8);for(let t=0;t<n;t++){let n=t*10;for(let t=0;t<8;t++){let r=(t&1?1:-1)*e[n+3],i=(t&2?1:-1)*e[n+4],o=(t&4?1:-1)*e[n+5],[s,c,l]=cT(e,n+6,r,i,o);a[t]=Tw(e[n]+s,e[n+1]+c,e[n+2]+l)}sT.forEach(([e,n],r)=>i.set([...a[e],...a[n]],(t*sT.length+r)*6))}k.geometry.setAttribute(`position`,new vl(i,3)),k.visible=!0},N=new rc;N.visible=!1,r.add(N);let P=``,F=()=>x*.025,I=()=>{for(let e of[...N.children])N.remove(e),e instanceof id?(e.material.map?.dispose(),e.material.dispose()):e instanceof tp&&(e.geometry.dispose(),e.material.dispose())},L=(e,t=[])=>{if(!e||e.length<3){N.visible=!1;return}let n=Math.floor(e.length/3),r=t.slice(0,n).join(`\0`)+`#${n}`;if(r!==P){I();for(let e=0;e<n;e++){let n=F(),r=new tp(new ou().setAttribute(`position`,new xl([-n,0,0,n,0,0,0,-n,0,0,n,0,0,0,-n,0,0,n],3)),new gf({color:0xffd24a,depthTest:!1,transparent:!0}));r.renderOrder=11,r.frustumCulled=!1;let i=lT(t[e]||`#${e}`);i.scale.set(x*.16,x*.04,1),i.frustumCulled=!1,r.layers.enable(1),i.layers.enable(1),N.add(r,i)}P=r}for(let t=0;t<n;t++){let[n,r,i]=Tw(e[t*3],e[t*3+1],e[t*3+2]);N.children[t*2].position.set(n,r,i),N.children[t*2+1].position.set(n,r+x*.04,i)}N.visible=!0},R=document.createElement(`div`);R.className=`skin-cmp`,R.hidden=!0;let z=document.createElement(`div`);z.className=`skin-cmp-divider`;let B=document.createElement(`div`);B.className=`skin-cmp-handle`,B.setAttribute(`role`,`separator`),B.tabIndex=0,z.append(B);let V=document.createElement(`span`),H=document.createElement(`span`);V.className=`skin-cmp-tag a`,H.className=`skin-cmp-tag b`,R.append(z,V,H),e.appendChild(R);function ee(){if(!u)return;let e=u.mode===`split`?u.pos??.5:.5;z.style.left=`${e*100}%`,z.classList.toggle(`fixed`,u.mode===`side`),V.textContent=u.labels[0],H.textContent=u.labels[1],V.style.left=`0.5rem`,H.style.left=u.mode===`side`?`calc(50% + 0.5rem)`:``,H.style.right=u.mode===`side`?``:`0.5rem`,B.setAttribute(`aria-orientation`,`vertical`),B.setAttribute(`aria-valuenow`,String(Math.round(e*100)))}let te=new AbortController,ne={signal:te.signal},U=!1,re=t=>{if(!u||u.mode!==`split`)return;let n=e.getBoundingClientRect();u.pos=Math.min(.95,Math.max(.05,(t-n.left)/Math.max(1,n.width))),ee()};B.addEventListener(`pointerdown`,e=>{u&&u.mode===`split`&&(U=!0,B.setPointerCapture(e.pointerId),e.preventDefault())},ne),B.addEventListener(`pointermove`,e=>U&&re(e.clientX),ne);let ie=()=>U=!1;B.addEventListener(`pointerup`,ie,ne),B.addEventListener(`pointercancel`,ie,ne),B.addEventListener(`keydown`,e=>{!u||u.mode!==`split`||e.key!==`ArrowLeft`&&e.key!==`ArrowRight`||(u.pos=Math.min(.95,Math.max(.05,(u.pos??.5)+(e.key===`ArrowLeft`?-.03:.03))),ee(),e.preventDefault())},ne);function ae(e){if(!e.model||e.model===i.model)return Promise.resolve(a);let t=p.get(e.model);return t||p.set(e.model,t=tT(e.model)),t}function oe(){for(let e of d)e.dispose();d=[]}function se(e){for(let[t,n]of[...p])e.includes(t)||(p.delete(t),n.then(e=>e.dispose()))}async function ce(){let e=++f,t=u;if(!t)return;let[n,r]=await Promise.all([ae(t.a),ae(t.b)]);c||e!==f||u!==t||(oe(),d=[i.addLook(t.a.map,n,0),i.addLook(t.b.map,r,1)],o.group.visible=!1,R.hidden=!1,ee())}let le=async e=>{(u=e?{...e,pos:e.pos??.5}:null)?(se([u.a.model,u.b.model]),await ce()):(f++,oe(),se([]),R.hidden=!0,o.group.visible=!0)},ue=null,de=n.domElement;de.addEventListener(`pointerdown`,e=>ue={x:e.clientX,y:e.clientY},ne),de.addEventListener(`pointerup`,e=>{let t=ue;if(ue=null,!t||m.size===0||Math.hypot(e.clientX-t.x,e.clientY-t.y)>4)return;let n=de.getBoundingClientRect(),r=(e.clientX-n.left)/Math.max(1,n.width),a=(e.clientY-n.top)/Math.max(1,n.height),o=0,s=n.width/Math.max(1,n.height);u&&d.length===2&&(u.mode===`side`?(o=+(r>=.5),r=(r-o*.5)*2,s=n.width/2/Math.max(1,n.height)):o=+(r>=(u.pos??.5)));let c=v.aspect;v.aspect=s,v.updateProjectionMatrix();let l=i.pick(r*2-1,-(a*2-1),v,o);if(v.aspect=c,v.updateProjectionMatrix(),l>=0)for(let e of m)e(l)},ne);let fe=async e=>{let t=++l,n=await tT(e);if(c||t!==l){n.dispose();return}let d=a,f=p;o.dispose(),oe(),i.dispose(),i=new aT(e),r.add(i.root),w(),a=n,p=new Map,o=i.addLook(s,a),o.group.visible=u===null,d.dispose();for(let e of f.values())e.then(e=>e.dispose());u&&ce()},W=1,G=1,K=()=>{W=e.clientWidth||1,G=e.clientHeight||1,n.setSize(W,G,!1),v.aspect=W/G,v.updateProjectionMatrix()};K();let pe=new ResizeObserver(K);pe.observe(e);function me(e,t,i){n.setViewport(e,0,t,G),n.setScissor(e,0,t,G),v.layers.set(i),v.aspect=t/G,v.updateProjectionMatrix(),n.render(r,v)}let he=()=>{if(!u||d.length<2)n.setScissorTest(!1),n.setViewport(0,0,W,G),v.layers.set(0),v.aspect=W/G,v.updateProjectionMatrix(),n.render(r,v);else{if(n.setScissorTest(!0),u.mode===`side`){let e=Math.floor(W/2);me(0,e,0),me(e,W-e,1)}else{let e=Math.round(W*(u.pos??.5));n.setViewport(0,0,W,G),v.aspect=W/G,v.updateProjectionMatrix(),v.layers.set(0),n.setScissor(0,0,e,G),n.render(r,v),v.layers.set(1),n.setScissor(e,0,W-e,G),n.render(r,v)}n.setScissorTest(!1),v.layers.set(0),v.aspect=W/G,v.updateProjectionMatrix()}},q=0,ge=()=>{q=requestAnimationFrame(ge),y.update(),he()};return ge(),{setVertexPositions:h,frame:O,setTextureMap:_,setModel:fe,setHitboxes:M,setAttachments:L,setCompare:le,setHighlight:e=>i.setHighlight(e),onPick(e){return m.add(e),()=>m.delete(e)},dispose(){c=!0,cancelAnimationFrame(q),pe.disconnect(),te.abort(),y.dispose(),f++,oe(),o.dispose(),i.dispose(),a.dispose(),se([]),m.clear(),R.remove(),D.remove(),k.geometry.dispose(),k.material.dispose(),I(),n.dispose(),n.forceContextLoss(),n.domElement.remove()}}}function dT(e,t){let n=0;return e.forEach((e,r)=>{if(e.models.length===0)return;let i=Math.min(Math.max(0,t[r]??0),e.models.length-1);n+=i*Math.max(1,e.base|0)}),n}var fT=class{size;renderer;scene=new fc;camera=new Th(32,1,.1,1e4);rig=null;textures=eT(0);looks=new Map;center=new Z;distance=100;swap=0;disposed=!1;constructor(e=128){this.size=e,this.renderer=new o4({antialias:!0,alpha:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=Ei,this.renderer.setClearColor(0,0),this.renderer.setSize(e,e,!1),rT(this.scene)}get pixels(){return this.renderer.domElement.width}async setModel(e,t){let n=++this.swap,r=await tT(e);if(this.disposed||n!==this.swap){r.dispose();return}this.clear();let i=new aT(e);t&&i.setVertexPositions(t),this.scene.add(i.root),this.rig=i,this.textures=r;let a=iT(e);a.getCenter(this.center);let o=Math.max(a.getSize(new Z).length()/2,1);this.distance=o/Math.sin(this.camera.fov*Math.PI/360)*1.05,this.camera.near=Math.max(.05,this.distance/200),this.camera.far=this.distance*20,this.camera.updateProjectionMatrix()}get ready(){return this.rig!==null}draw(e,t,n){let r=this.rig;if(!r||this.disposed)return;let i=t.join(`,`),a=this.looks.get(i);a||(a=r.addLook(t,this.textures),this.looks.set(i,a));for(let e of this.looks.values())e.group.visible=e===a;let o=.32;this.camera.position.set(this.center.x+this.distance*Math.sin(n)*Math.cos(o),this.center.y+this.distance*Math.sin(o),this.center.z+this.distance*Math.cos(n)*Math.cos(o)),this.camera.lookAt(this.center),this.renderer.render(this.scene,this.camera);let s=e.getContext(`2d`);s&&(s.clearRect(0,0,e.width,e.height),s.drawImage(this.renderer.domElement,0,0,e.width,e.height))}get lookCount(){return this.looks.size}clear(){for(let e of this.looks.values())e.dispose();this.looks.clear(),this.rig?.dispose(),this.rig=null,this.textures.dispose(),this.textures=eT(0)}dispose(){this.disposed=!0,this.swap++,this.clear(),this.renderer.dispose(),this.renderer.forceContextLoss()}};function pT(e,t,n){let r=e[t>=0&&t<e.length?t:0];return r?[...r]:function(e){return Array.from({length:Math.max(0,e)},(e,t)=>t)}(n)}function mT(e,t,n){let r=e[n];return r===void 0?-1:t[r]??r}function hT(e,t){let n=new Map;for(let r=0;r<e.length;r++){let i=mT(e,t,r),a=n.get(i);a||n.set(i,a=[]),a.push(r)}return new Map([...n].sort((e,t)=>e[0]-t[0]))}function gT(e){let t=new Set,n=[];return e.forEach((e,r)=>{let i=e.join(`,`);t.has(i)||(t.add(i),n.push(r))}),n}function _T(e,t){let n=e[0]??[],r=e[t]??[],i=[];for(let e=0;e<Math.max(n.length,r.length);e++)(r[e]??e)!==(n[e]??e)&&i.push(e);return i}function vT(e){if(!e)return[];let t=[];return e.chrome&&t.push(`chrome`),e.additive&&t.push(`additive`),e.masked&&t.push(`masked`),e.fullbright&&t.push(`fullbright`),e.flatshade&&t.push(`flatshade`),e.nomips&&t.push(`nomips`),e.alpha&&t.push(`alpha`),e.remap&&t.push(`remap`),t}var yT=[{id:`blue`,label:`skins.team.blue`,top:140,bottom:140},{id:`red`,label:`skins.team.red`,top:0,bottom:0}],bT=.05;function xT(e,t,n,r,i){return[i.ox+e*n*i.scale,i.oy+t*r*i.scale]}function ST(e,t,n,r,i=12){let a=Math.max(1,e),o=Math.max(1,t),s=CT(Math.min(Math.max(1,n-i*2)/a,Math.max(1,r-i*2)/o));return{scale:s,ox:(n-a*s)/2,oy:(r-o*s)/2}}function CT(e){return Math.min(256,Math.max(bT,e))}function wT(e,t,n,r){let i=CT(e.scale*t),a=i/e.scale;return{scale:i,ox:n-(n-e.ox)*a,oy:r-(r-e.oy)*a}}function TT(e,t,n,r,i,a,o,s){let c=(a-s)*(n-o)+(o-i)*(r-s);if(Math.abs(c)<1e-12)return null;let l=((a-s)*(e-o)+(o-i)*(t-s))/c,u=((s-r)*(e-o)+(n-o)*(t-s))/c;return[l,u,1-l-u]}function ET(e,t,n,r,i=0){let a=t*6;if(a+5>=e.length)return!1;let o=TT(n,r,e[a],e[a+1],e[a+2],e[a+3],e[a+4],e[a+5]);return!!o&&o[0]>=-i&&o[1]>=-i&&o[2]>=-i}function eE(e,t,n,r,i=0){for(let a=t.length-1;a>=0;a--){let o=t[a];if(ET(e,o,n,r,i))return o}return-1}function tE(e){for(let t=0;t<e.length;t+=4){let n=e[t+3];e[t]=n,e[t+1]=n,e[t+2]=n,e[t+3]=255}}function nE(e){for(let t=3;t<e.length;t+=4)if(e[t]<255)return!0;return!1}function rE(e,t=`textura`){return`${e.replace(/\.(bmp|png|tga)$/i,``).replace(/[^\p{L}\p{N}._-]+/gu,`_`).replace(/^[._]+|[._]+$/g,``)||t}.png`}var iE=8;function aE(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function oE(e){let t=new AbortController,n={signal:t.signal},r=aE(`div`,`uv`),i=aE(`ul`,`uv-list`),a=aE(`div`,`uv-stage`),o=aE(`div`,`uv-tools`),s=aE(`div`,`uv-canvas-wrap`),c=aE(`canvas`,`uv-canvas`),l=aE(`div`,`uv-info`);s.append(c),a.append(o,s,l),r.append(i,a);let u=-1,d=null,f=0,p={ox:0,oy:0,scale:1},m=!1,h=!0,g=!0,_=!1,v=-1,y=-1,b=[],x=new Map,S=[],w=1,T=1,E=1,D=(()=>{let e=aE(`canvas`);e.width=e.height=16;let t=e.getContext(`2d`);return t&&(t.fillStyle=`#3a424d`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#2a3039`,t.fillRect(0,0,iE,iE),t.fillRect(iE,iE,iE,iE)),e})();function O(t){let n=x.get(t);return n||(n=(async()=>{let n=e.model().textures[t]?.png;if(!n)return null;let r=new Image;r.src=n;try{await r.decode()}catch{return null}let i=aE(`canvas`);i.width=r.naturalWidth,i.height=r.naturalHeight;let a=i.getContext(`2d`,{willReadFrequently:!0}),o=!1;return a&&(a.drawImage(r,0,0),o=nE(a.getImageData(0,0,i.width,i.height).data)),{img:r,w:r.naturalWidth,h:r.naturalHeight,alpha:null,transparent:o}})(),x.set(t,n)),n}function k(e){if(e.alpha)return e.alpha;let t=aE(`canvas`);t.width=e.w,t.height=e.h;let n=t.getContext(`2d`,{willReadFrequently:!0});if(!n)return null;n.drawImage(e.img,0,0);let r=n.getImageData(0,0,e.w,e.h);return tE(r.data),n.putImageData(r,0,0),e.alpha=t}function A(){d&&(p=ST(d.w,d.h,w,T)),m=!1}function j(t,n,r){let i=e.model().uvs;for(let e of n){let n=e*6,[a,o]=xT(i[n],i[n+1],r.w,r.h,p),[s,c]=xT(i[n+2],i[n+3],r.w,r.h,p),[l,u]=xT(i[n+4],i[n+5],r.w,r.h,p);t.moveTo(a,o),t.lineTo(s,c),t.lineTo(l,u),t.closePath()}}function M(){let e=c.getContext(`2d`);if(!e)return;e.setTransform(E,0,0,E,0,0),e.clearRect(0,0,w,T);let t=d;if(!t)return;let n=p.ox,r=p.oy,i=t.w*p.scale,a=t.h*p.scale;g&&(e.save(),e.beginPath(),e.rect(n,r,i,a),e.clip(),e.fillStyle=e.createPattern(D,`repeat`)??`#333`,e.fillRect(n,r,i,a),e.restore()),e.imageSmoothingEnabled=p.scale<1;let o=_?k(t)??t.img:t.img;e.drawImage(o,n,r,i,a),e.strokeStyle=`rgba(255,255,255,0.35)`,e.lineWidth=1,e.strokeRect(n-.5,r-.5,i+1,a+1),h&&b.length>0&&(e.beginPath(),j(e,b,t),e.strokeStyle=`rgba(76, 201, 240, 0.85)`,e.lineWidth=1,e.stroke());for(let[n,r,i]of[[y,`rgba(255, 140, 40, 0.30)`,`#ff8c28`],[v,`rgba(255, 210, 74, 0.35)`,`#ffd24a`]])n<0||(e.beginPath(),j(e,[n],t),e.fillStyle=r,e.fill(),e.strokeStyle=i,e.lineWidth=2,e.stroke())}let N=new ResizeObserver(function(){w=s.clientWidth||1,T=s.clientHeight||1,E=Math.min(window.devicePixelRatio||1,2),c.width=Math.round(w*E),c.height=Math.round(T*E),m||A(),M()});N.observe(s);function P(){return hT(e.model().texindex,e.map())}function F(){let t=v>=0?v:y;e.highlight(t>=0?[t]:[])}async function I(e){let t=++f;u=e,v=-1,y=-1,b=P().get(e)??[],S.forEach((t,n)=>t.classList.toggle(`on`,n===e)),F();let n=await O(e);t===f&&(d=n,n?.transparent||(_=!1),H(),ee(),A(),M())}function L(){let t=e.model(),r=P();S=[],i.replaceChildren(),t.textures.forEach((a,o)=>{let s=r.get(o)?.length??0,c=aE(`li`),l=aE(`button`,`uv-item`);l.type=`button`,l.classList.toggle(`unused`,s===0),l.classList.toggle(`on`,o===u);let d=aE(`img`,`uv-thumb`);d.alt=``,a.png&&(d.src=a.png);let f=aE(`span`,`uv-item-body`),p=aE(`span`,`uv-name`,a.name);p.title=a.name;let m=aE(`span`,`uv-meta`),h=aE(`span`,`uv-size`,`…`);O(o).then(e=>{h.textContent=e?`${e.w}×${e.h}`:`–`}),m.append(h,aE(`span`,`uv-tris`,s>0?C(`skins.uv.tris`,s):C(`skins.uv.unused`))),f.append(p,m);let g=vT(t.texture_info?.[o]);if(g.length>0){let e=aE(`span`,`uv-flags`);for(let t of g){let n=aE(`span`,`uv-flag f-${t}`,C(`skins.flag.${t}`));n.title=C(`skins.flagHint.${t}`),e.append(n)}f.append(e)}l.append(d,f),l.addEventListener(`click`,()=>void I(o),n),l.addEventListener(`mouseenter`,()=>e.highlight(r.get(o)??[]),n),l.addEventListener(`mouseleave`,F,n),l.addEventListener(`focus`,()=>e.highlight(r.get(o)??[]),n),l.addEventListener(`blur`,F,n),c.append(l),i.append(c),S.push(l)})}function R(e,t,r,i){let a=aE(`label`,`uv-check`);i&&(a.title=i);let o=aE(`input`);return o.type=`checkbox`,o.checked=t(),o.addEventListener(`change`,()=>{r(o.checked),M()},n),a.append(o,aE(`span`,void 0,e)),a}function z(e,t,r){let i=aE(`button`,`mdl-mini`,e);return i.type=`button`,i.title=t,i.setAttribute(`aria-label`,t),i.addEventListener(`click`,r,n),i}function B(e){m=!0,p=wT(p,e,w/2,T/2),M()}function V(){let t=e.model().textures[u];if(!t?.png)return;let n=document.createElement(`a`);n.href=t.png,n.download=rE(t.name,`textura-${u}`),document.body.append(n),n.click(),n.remove()}function H(){o.replaceChildren(),u<0||(o.append(R(C(`skins.uv.wire`),()=>h,e=>h=e),R(C(`skins.uv.checker`),()=>g,e=>g=e)),d?.transparent&&o.append(R(C(`skins.uv.alpha`),()=>_,e=>_=e,C(`skins.uv.alphaHint`))),o.append(z(`+`,C(`skins.uv.zoomIn`),()=>B(1.25)),z(`−`,C(`skins.uv.zoomOut`),()=>B(.8)),z(C(`skins.uv.fit`),C(`skins.uv.fitHint`),()=>{A(),M()}),z(C(`skins.uv.export`),C(`skins.uv.exportHint`),V)))}function ee(){let t=e.model().textures[u];if(!t){l.textContent=C(`skins.uv.pick`);return}let n=d?`${d.w}×${d.h}`:`–`;l.textContent=`${t.name} · ${n} · ${C(`skins.uv.tris`,b.length)} · ${C(`skins.uv.hint`)}`}function te(e){let t=c.getBoundingClientRect();return[e.clientX-t.left,e.clientY-t.top]}function ne(t,n){if(!d)return-1;let[r,i]=function(e,t,n,r,i){let a=Math.max(1,n)*i.scale,o=Math.max(1,r)*i.scale;return[(e-i.ox)/a,(t-i.oy)/o]}(t,n,d.w,d.h,p);return eE(e.model().uvs,b,r,i,function(e,t,n,r){return e/(Math.max(1,Math.min(t,n))*r.scale)}(2,d.w,d.h,p))}let U=null;c.addEventListener(`pointerdown`,e=>{U={x:e.clientX,y:e.clientY,moved:0},c.setPointerCapture(e.pointerId)},n),c.addEventListener(`pointermove`,e=>{if(U){let t=e.clientX-U.x,n=e.clientY-U.y;U.moved+=Math.abs(t)+Math.abs(n),U.x=e.clientX,U.y=e.clientY,U.moved>4&&(m=!0,p=function(e,t,n){return{...e,ox:e.ox+t,oy:e.oy+n}}(p,t,n),c.classList.add(`panning`),M());return}let[t,n]=te(e),r=ne(t,n);r!==v&&(v=r,F(),M())},n);let re=e=>{let t=U;if(U=null,c.classList.remove(`panning`),t&&t.moved<=4&&e.type===`pointerup`){let[t,n]=te(e);y=ne(t,n),F(),M()}};c.addEventListener(`pointerup`,re,n),c.addEventListener(`pointercancel`,re,n),c.addEventListener(`pointerleave`,()=>{v<0||(v=-1,F(),M())},n),c.addEventListener(`wheel`,e=>{e.preventDefault();let[t,n]=te(e);m=!0,p=wT(p,Math.exp(-e.deltaY*.0015),t,n),M()},{...n,passive:!1}),c.addEventListener(`dblclick`,()=>{A(),M()},n);function ie(){let t=P();for(let n of t.keys())if(n<e.model().textures.length)return n;return e.model().textures.length>0?0:-1}function ae(){x=new Map,d=null;let t=u>=0&&u<e.model().textures.length?u:ie();u=-1,L(),t>=0?I(t):(o.replaceChildren(),l.textContent=C(`skins.uv.none`),M())}return ae(),{el:r,setModel:ae,setMap(){if(u<0)return;L();let e=u;u=-1,I(e)},selectTri(t){let n=e.model(),r=mT(n.texindex,e.map(),t);r<0||r>=n.textures.length||I(r).then(()=>{y=t,F(),M(),S[r]?.scrollIntoView({block:`nearest`})})},refresh(){L(),H(),ee()},dispose(){t.abort(),N.disconnect(),f++,e.highlight([]),r.remove()}}}var sE=24,cE=6,lE=.9;function uE(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function dE(e){let t=new AbortController,n={signal:t.signal},r=uE(`section`,`skins-dock`);e.anchor.append(r);let i=e.model(),a=e.skin(),o=()=>(i.texture_info??[]).some(e=>e.remap),s=()=>i.skin_families,c=null,l=!1,u=[],d=0,f=0,p=0,m=!1,h=`side`,g={skin:0,team:`model`},_={skin:0,team:`model`},v=new Map,y=0,b=``,x=null,S=!1,w=e.viewer.onPick(e=>{x&&S&&x.selectTri(e)});function T(t){let n=yT.find(e=>e.id===t);if(!n)return null;let r=function(e,t,n){return`${e}|${t??`-`}|${n??`-`}`}(i.selection?.body??0,n.top,n.bottom),a=v.get(r);return a||v.set(r,a=e.loadVariant(n.top,n.bottom)),a}async function E(e){let t=pT(s(),e.skin,i.textures.length),n=T(e.team),r=C(`mdl.skinN`,e.skin+1);if(!n)return{spec:{map:t},label:r};let a=yT.find(t=>t.id===e.team);return r+=` · ${C(a.label)}`,{spec:{map:t,model:await n},label:r}}async function D(){let t=++y;if(!m)e.viewer.setCompare(null);else{b=C(`common.loading`),M();try{let[n,r]=await Promise.all([E(g),E(_)]);if(t!==y||(await e.viewer.setCompare({mode:h,a:n.spec,b:r.spec,labels:[n.label,r.label]}),t!==y))return;b=``}catch(e){if(t!==y)return;v=new Map,b=C(`skins.cmp.failed`),j.title=String(e)}M()}}function O(e){m=e,D(),z()}function k(){let e=yT;g={skin:a,team:e[0].id},_={skin:a,team:e[1].id},h=`side`,O(!0)}function A(e){if(d=requestAnimationFrame(A),!c||!l||document.hidden||u.length===0||e-f<1e3/sE)return;f=e;let t=e/1e3*lE,n=0;for(let e=0;e<u.length&&n<cE;e++){let r=u[(p+e)%u.length];r.visible&&(c.draw(r.canvas,r.map,t),n++)}p=(p+Math.max(n,1))%Math.max(u.length,1)}let j=uE(`span`,`skins-status`);function M(){j.textContent=b,b||j.removeAttribute(`title`)}let N=null;function P(e,t,r,i){let a=uE(`button`,`skins-toggle`,e);return a.type=`button`,a.title=t,a.setAttribute(`aria-pressed`,String(r)),a.addEventListener(`click`,i,n),a}function F(e,t){let r=uE(`select`);return s().forEach((e,t)=>r.append(new Option(C(`mdl.skinN`,t+1),String(t)))),r.value=String(e.skin),r.addEventListener(`change`,()=>{e.skin=Number(r.value),t()},n),r}function I(e,t){let r=uE(`select`);r.append(new Option(C(`skins.team.model`),`model`));for(let e of yT)r.append(new Option(`${C(e.label)} (${e.top}/${e.bottom})`,e.id));return r.value=e.team,r.title=C(`skins.team.hint`),r.addEventListener(`change`,()=>{e.team=r.value,t()},n),r}function L(){N?.disconnect(),N=null,u=[];let t=s();if(t.length<2)return null;c||s().length<2||(c=new fT(128),l=!1,c.setModel(i).then(()=>l=!!c?.ready));let r=uE(`div`,`skins-gallery`);r.setAttribute(`role`,`group`),r.setAttribute(`aria-label`,C(`skins.gallery`)),typeof IntersectionObserver<`u`&&(N=new IntersectionObserver(e=>{for(let t of e){let e=u.find(e=>e.canvas===t.target);e&&(e.visible=t.isIntersecting)}},{root:r}));for(let o of gT(t)){let s=pT(t,o,i.textures.length),c=uE(`button`,`skin-tile`);c.type=`button`;let l=pT(t,a,i.textures.length).join(`,`)===s.join(`,`);c.classList.toggle(`on`,l),c.setAttribute(`aria-pressed`,String(l)),c.title=C(`skins.tile.hint`);let d=uE(`canvas`,`skin-tile-canvas`);d.width=d.height=128,d.setAttribute(`aria-hidden`,`true`);let f=_T(t,o).length;c.append(d,uE(`span`,`skin-tile-name`,C(`mdl.skinN`,o+1)),uE(`span`,`skin-tile-sub`,o===0?C(`skins.tile.base`):C(`skins.tile.changed`,f))),c.addEventListener(`click`,t=>{t.shiftKey?(_={..._,skin:o},m||=(g={...g,skin:a},!0),D(),z()):(m&&(g={...g,skin:o},D()),e.setSkin(o))},n);let p={button:c,canvas:d,index:o,map:s,visible:typeof IntersectionObserver>`u`};u.push(p),N?.observe(d),r.append(c)}return r}function R(){if(!m)return null;let e=uE(`div`,`skins-compare`),t=(e,t)=>{let n=uE(`div`,`skins-side`);return n.append(uE(`strong`,void 0,e),F(t,()=>void D())),o()&&n.append(I(t,()=>void D())),n},r=uE(`select`);r.append(new Option(C(`skins.cmp.side`),`side`),new Option(C(`skins.cmp.split`),`split`)),r.value=h,r.title=C(`skins.cmp.modeHint`),r.addEventListener(`change`,()=>{h=r.value,D()},n);let i=uE(`button`,`mdl-mini`,`⇄`);return i.type=`button`,i.title=C(`skins.cmp.swap`),i.setAttribute(`aria-label`,C(`skins.cmp.swap`)),i.addEventListener(`click`,()=>{[g,_]=[_,g],D(),z()},n),e.append(t(`A`,g),i,t(`B`,_),r,j),e}function z(){x&&x.el.remove();let t=uE(`div`,`skins-head`);t.append(uE(`h4`,void 0,C(`skins.title`)));let n=uE(`div`,`skins-tools`);n.append(P(C(`skins.cmp.title`),C(`skins.cmp.hint`),m,()=>O(!m)),...o()?[P(C(`skins.teams`),C(`skins.teamsHint`),!1,k)]:[],P(C(`skins.uv.title`),C(`skins.uv.titleHint`),S,()=>{(S=!S)||e.viewer.setHighlight([]),z()})),t.append(n);let c=L(),l=R(),u=S?(x||=oE({model:()=>i,map:()=>pT(s(),a,i.textures.length),highlight:t=>e.viewer.setHighlight(t)})).el:null;r.replaceChildren(t,...[c,l,u].filter(e=>e!==null)),M()}let B=new MutationObserver(()=>{z(),x?.refresh(),m&&D()});return B.observe(document.documentElement,{attributes:!0,attributeFilter:[`lang`]}),z(),d=requestAnimationFrame(A),{setModel(e){i=e,v=new Map,a=Math.min(a,Math.max(0,e.skin_families.length-1)),g.skin=Math.min(g.skin,Math.max(0,e.skin_families.length-1)),_.skin=Math.min(_.skin,Math.max(0,e.skin_families.length-1)),c&&(l=!1,c.setModel(e).then(()=>l=!!c?.ready)),x?.setModel(),z(),m&&D()},setSkin(e){a=e,m||(g={...g,skin:e}),x?.setMap(),z()},dispose(){t.abort(),B.disconnect(),cancelAnimationFrame(d),y++,N?.disconnect(),w(),x?.dispose(),x=null,c?.dispose(),c=null,r.remove(),e.viewer.setCompare(null),e.viewer.setHighlight([])}}}var fE=7,pE=48,mE=120;function hE(e,t,n){let r=uT(e,t),i=_E(r,t,n);return{dispose(){i.dispose(),r.dispose()}}}function gE(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r}function _E(e,n,r){let i=e=>document.querySelector(`#${e}`),a=i(`res-sequence`),o=i(`res-play`),s=i(`res-frame`),c=i(`res-frame-label`),l=i(`res-frame-ticks`),u=i(`res-speed`),d=i(`res-skin-wrap`),f=i(`res-skin`),p=i(`res-anim-note`),m=i(`res-panel`),h=new AbortController,g={signal:h.signal},_=new gw(pE),v=n,y=new Float32Array(v.local_positions.length),b=new Float32Array(v.num_bones*12),x=null,S=0,w=!1,T=1,E=0,D=!1,O=!1,k=0,A=0,j=0,M=performance.now(),N=n.bodyparts??[],P=[...n.controllers??[]].sort((e,t)=>e.index-t.index),F=n.hitboxes??[],I=n.attachments??[],L=(n.texture_info??[]).some(e=>e.remap),R=function(e,t){return e.map(e=>{let n=e.models.length;return n===0?0:Math.floor(t/Math.max(1,e.base|0))%n})}(N,n.selection?.body??0),z=n.selection?.top??null,B=n.selection?.bottom??null,V=dw(P),H=[0,0],ee=!1,te=!1,ne=[],U=0,re=null,ie=F.map(e=>e.group),ae=new Float32Array(F.length*10);F.forEach((e,t)=>ae.set([...e.rest.center,...e.rest.half,...e.rest.rot],t*10));let oe=new Float32Array(I.flatMap(e=>e.rest)),se=new Float32Array(F.length*10),ce=new Float32Array(I.length*3);function le(e){w=e,o.textContent=C(e?`mdl.pause`:`mdl.play`),o.setAttribute(`aria-label`,C(e?`mdl.pauseAria`:`mdl.playAria`))}function ue(e){o.disabled=!e,s.disabled=!e}function de(t){if(!x||x.bones!==v.num_bones)return;let n=Math.max(0,Math.min(Math.floor(t),x.frames-1)),r=Math.min(n+1,x.frames-1),i=Math.max(0,Math.min(t-n,1)),a=x.data;for(let e=0;e<x.bones;e++){let t=(n*x.bones+e)*fE,o=(r*x.bones+e)*fE,s=a[t+3]*a[o+3]+a[t+4]*a[o+4]+a[t+5]*a[o+5]+a[t+6]*a[o+6]<0?-1:1,c=a[t+3]+(s*a[o+3]-a[t+3])*i,l=a[t+4]+(s*a[o+4]-a[t+4])*i,u=a[t+5]+(s*a[o+5]-a[t+5])*i,d=a[t+6]+(s*a[o+6]-a[t+6])*i,f=Math.hypot(c,l,u,d)||1;c/=f,l/=f,u/=f,d/=f;let p=e*12;b[p]=1-2*(l*l+u*u),b[p+1]=2*(c*l-d*u),b[p+2]=2*(c*u+d*l),b[p+3]=2*(c*l+d*u),b[p+4]=1-2*(c*c+u*u),b[p+5]=2*(l*u-d*c),b[p+6]=2*(c*u-d*l),b[p+7]=2*(l*u+d*c),b[p+8]=1-2*(c*c+l*l),b[p+9]=a[t]+(a[o]-a[t])*i,b[p+10]=a[t+1]+(a[o+1]-a[t+1])*i,b[p+11]=a[t+2]+(a[o+2]-a[t+2])*i}let o=v.local_positions,s=v.vert_bones;for(let e=0;e<s.length;e++){let t=s[e]%v.num_bones*12,n=o[e*3],r=o[e*3+1],i=o[e*3+2];y[e*3]=b[t]*n+b[t+1]*r+b[t+2]*i+b[t+9],y[e*3+1]=b[t+3]*n+b[t+4]*r+b[t+5]*i+b[t+10],y[e*3+2]=b[t+6]*n+b[t+7]*r+b[t+8]*i+b[t+11]}e.setVertexPositions(y),O||(O=!0,e.frame())}function fe(t){ee&&F.length>0?x?x.hitboxes?(xw(x.hitboxes,x.frames,F.length,t,se),e.setHitboxes(se,ie)):e.setHitboxes(null):e.setHitboxes(ae,ie):e.setHitboxes(null),te&&I.length>0?x?.attachments?(xw(x.attachments,x.frames,I.length,t,ce,3),e.setAttachments(ce,I.map(e=>e.name))):e.setAttachments(oe,I.map(e=>e.name)):e.setAttachments(null)}function W(){if(de(S),fe(S),!x)return;let e=Math.round(S);s.value=String(e),c.textContent=`${e+1}/${x.frames}`,function(e){for(let t of J)t.row.classList.toggle(`now`,t.frame===e)}(e)}async function G(e){let{blendArg:n,controllersParam:i,hitboxes:a}=function(e){return{blendArg:(v.sequence_info[e]?.blends??1)>1?[H[0],H[1]]:void 0,controllersParam:fw(P,V),hitboxes:ee&&F.length>0}}(e),o=hw(e,n,i,a),s=_.get(o)??(a?void 0:_.get(hw(e,n,i,!0)));if(s)return s;let c={path:r,index:e};n&&(c.blend=n),i&&(c.controllers=i),a&&(c.hitboxes=!0);let l=await t(`load_sequence`,c),u=(e,t)=>e&&e.length===l.frames*t?Float32Array.from(e):null,d={frames:l.frames,bones:l.bones,fps:l.fps,looping:l.looping,data:Float32Array.from(l.data),attachments:u(l.attachments,I.length*3),hitboxes:u(l.hitboxes,F.length*10)};return _.set(o,d),d}async function K(t,n){let r=++k,i;n&&(D=!0),(n=D)&&(p.textContent=C(`common.loading`),p.title=``);try{i=await G(t)}catch(t){if(r!==k)return;if(p.title=String(t),!n&&x){p.textContent=C(`mdl.unavailable`);return}x=null,le(!1),ue(!1),c.textContent=`–`,p.textContent=C(`mdl.unavailable`),e.setVertexPositions(v.positions),O||(O=!0,e.frame()),fe(0);return}r===k&&(x=i,D=!1,s.max=String(Math.max(0,x.frames-1)),ue(x.frames>1),n?(S=0,le(x.frames>1)):(S=Math.min(S,Math.max(0,x.frames-1)),x.frames<2&&le(!1)),p.textContent=x.looping?C(`mdl.loop`):C(`mdl.once`),p.title=``,W())}let pe=ww(()=>void K(E,!1),mE);async function me(){let n=++A,i={path:r,body:dT(N,R)};z!==null&&(i.top=z),B!==null&&(i.bottom=B);try{let r=await t(`load_model`,i);if(n!==A||(await e.setModel(r),n!==A))return;v=r,y=new Float32Array(v.local_positions.length),b=new Float32Array(v.num_bones*12),e.setTextureMap(ne),re?.setModel(r),x?W():(e.setVertexPositions(v.positions),fe(0))}catch(e){if(n!==A)return;p.textContent=C(`mdl.reloadFailed`),p.title=String(e)}}let he=ww(()=>void me(),mE),q=gE(`div`,`mdl-blend`),ge=gE(`div`,`mdl-events`),J=[];function _e(e,t){let n=gE(`section`,`mdl-sec`),r=gE(`h4`,void 0,e);t&&(r.title=t);let i=gE(`div`,`mdl-sec-body`);return n.append(r,i),{root:n,body:i}}function ve(e,t,n,r){let i=gE(`label`,`mdl-row`);r&&(i.title=r);let a=gE(`span`,`mdl-name`,e),o=gE(`input`);o.type=`range`,o.min=`0`,o.max=String(t),o.step=`1`,o.value=String(n);let s=gE(`span`,`mdl-val`);return i.append(a,o,s),{row:i,input:o,val:s}}function ye(){let e=N.map((e,t)=>({p:e,i:t})).filter(({p:e})=>e.models.length>=2);if(e.length===0)return null;let{root:t,body:n}=_e(C(`mdl.bodygroups`));for(let{p:t,i:r}of e){let e=gE(`label`,`mdl-row`);e.append(gE(`span`,`mdl-name`,t.name||C(`mdl.bodypartN`,r+1)));let i=gE(`select`);t.models.forEach((e,t)=>i.append(new Option(e||`#${t}`,String(t)))),i.value=String(R[r]??0),i.addEventListener(`change`,()=>{R[r]=Number(i.value),he()},g),e.append(i),n.append(e)}return t}function be(){if(!L)return null;let{root:e,body:t}=_e(C(`mdl.teamColors`),C(`mdl.teamColorsHint`)),n=(e,n,r)=>{let{row:i,input:a,val:o}=ve(e,255,n()??0),s=gE(`button`,`mdl-swatch`);s.type=`button`,s.title=C(`mdl.default`),s.setAttribute(`aria-label`,C(`mdl.default`)),i.querySelector(`.mdl-name`).prepend(s);let c=()=>{let e=n();s.style.background=e===null?`transparent`:function(e){return`hsl(${Math.round(Cw(e)/255*360)} 85% 50%)`}(e),s.classList.toggle(`off`,e===null),o.textContent=e===null?C(`mdl.default`):String(e)};a.addEventListener(`input`,()=>{r(Number(a.value)),c(),he()},g),s.addEventListener(`click`,()=>{n()!==null&&(r(null),c(),he())},g),c(),t.append(i)};return n(C(`mdl.teamTop`),()=>z,e=>z=e),n(C(`mdl.teamBottom`),()=>B,e=>B=e),e}function xe(){if(P.length===0)return null;let{root:e,body:t}=_e(C(`mdl.controllers`),C(`mdl.controllersHint`)),n=[];for(let e of P){let r=e.index>3?C(`mdl.mouth`):C(`mdl.controllerN`,e.index+1),i=`${e.kind}: ${e.start} … ${e.end}${e.unit===`deg`?`°`:``}${e.wrap?` (360°)`:``}`,{row:a,input:o,val:s}=ve(r,cw(e),V[e.index]??0,i),c=()=>s.textContent=uw(e,V[e.index]??0);o.addEventListener(`input`,()=>{V[e.index]=lw(e,Number(o.value)),c(),pe()},g),c(),n.push({c:e,input:o,val:s}),t.append(a)}let r=gE(`button`,`mdl-mini`,C(`mdl.resetControllers`));return r.type=`button`,r.addEventListener(`click`,()=>{let e=dw(P);for(let t of n)V[t.c.index]=e[t.c.index]??0,t.input.value=String(V[t.c.index]),t.val.textContent=uw(t.c,V[t.c.index]??0);pe()},g),t.append(r),e}function Se(){q.replaceChildren();let e=pw(v.sequence_info[E]?.blends??1,v.seq_details?.[E]);if(q.hidden=e.length===0,e.length===0)return;let{root:t,body:n}=_e(C(`mdl.blends`),C(`mdl.blendsHint`,v.sequence_info[E]?.blends??1));for(let t of e){let{row:r,input:i,val:a}=ve(Ce(e.length>1?C(`mdl.blendN`,t.which+1):C(`mdl.blend`),t),255,H[t.which]),o=()=>a.textContent=we(t,H[t.which]);i.addEventListener(`input`,()=>{H[t.which]=Number(i.value),o(),pe()},g),o(),n.append(r)}q.append(t)}function Ce(e,t){return t.axis?`${e} (${t.axis})`:e}function we(e,t){if(!e.axis)return String(t);let n=Math.round(function(e,t){return e.start+Cw(t)/255*(e.end-e.start)}(e,t));return e.axis.endsWith(`r`)?`${n}°`:String(n)}function Te(){let e=v.seq_details?.[E],t=pw(v.sequence_info[E]?.blends??1,e);H[0]=0,H[1]=0;for(let n of t)H[n.which]=mw(e,n)}function Ee(){if(F.length===0&&I.length===0)return null;let{root:e,body:t}=_e(C(`mdl.overlays`)),n=(e,n,r)=>{let i=gE(`label`,`mdl-check`),a=gE(`input`);return a.type=`checkbox`,a.checked=n(),a.addEventListener(`change`,()=>{r(a.checked),ee&&x&&!x.hitboxes?K(E,!1):fe(S)},g),i.append(a,gE(`span`,void 0,e)),t.append(i),i};if(F.length>0){n(C(`mdl.hitboxes`,F.length),()=>ee,e=>ee=e);let e=gE(`div`,`mdl-legend`);for(let t of[...new Set(ie)].sort((e,t)=>e-t)){let n=gE(`span`,`mdl-chip`,String(t));n.style.borderColor=`#${yw(t).toString(16).padStart(6,`0`)}`,n.title=et(t),e.append(n)}t.append(e)}return I.length>0&&n(C(`mdl.attachments`,I.length),()=>te,e=>te=e),e}function et(e){return e>=0&&e<=7?C(`mdl.hitgroup${e}`):C(`mdl.hitgroupN`,e)}function tt(){ge.replaceChildren(),l.replaceChildren(),J=[];let e=v.seq_details?.[E]?.events??[];if(ge.hidden=e.length===0,e.length===0)return;let t=v.sequence_info[E]?.frames??0,{root:n,body:r}=_e(C(`mdl.events`,e.length)),i=gE(`ul`,`mdl-ev-list`);for(let n of e){let e=gE(`li`),r=gE(`button`,`mdl-ev`);r.type=`button`;let a=n.name??`#${n.event}`;r.title=`${C(`mdl.eventId`,n.event)} · ${C(n.side===`client`?`mdl.eventClient`:`mdl.eventServer`)}`,r.append(gE(`span`,`mdl-ev-frame`,C(`mdl.eventFrame`,n.frame)),gE(`span`,`mdl-ev-name`,a)),n.options&&r.append(gE(`span`,`mdl-ev-opt`,n.options)),r.addEventListener(`click`,()=>nt(n.frame),g),e.append(r),i.append(e),J.push({frame:n.frame,row:r});let o=gE(`span`,`frame-tick`);o.title=`${C(`mdl.eventFrame`,n.frame)} · ${a}`;let s=Sw(n.frame,t)/100;o.style.left=`calc(${s} * (100% - 14px) + 7px)`,l.append(o)}r.append(i),ge.append(n)}function nt(e){x&&(le(!1),S=Math.max(0,Math.min(e,x.frames-1)),W())}function rt(){let e=v.warnings??[];if(e.length===0&&!v.external_textures)return null;let t=gE(`div`,`mdl-notes`);if(v.external_textures&&t.append(gE(`p`,`mdl-note`,C(`mdl.externalTextures`))),e.length>0){let n=gE(`details`,`mdl-warn`);n.append(gE(`summary`,void 0,C(`mdl.warnings`,e.length)));let r=gE(`ul`);for(let t of e)r.append(gE(`li`,void 0,t));n.append(r),t.append(n)}return t}function it(){let e=[ye(),be(),xe(),Ee()];Se(),tt();let t=rt();m.replaceChildren(...e.filter(e=>e!==null),q,ge,...t?[t]:[]),m.hidden=m.children.length===0||[...m.children].every(e=>e.hidden)}function at(e){j=requestAnimationFrame(at);let t=Math.min((e-M)/1e3,.1);if(M=e,!w||!x||x.frames<2)return;let n=x.frames-1;S+=t*x.fps*T,x.looping?S%=n:S>=n&&(S=n,le(!1)),W()}a.replaceChildren(),v.sequence_info.forEach((e,t)=>a.append(new Option(e.name||C(`mdl.seqN`,t),String(t)))),a.addEventListener(`change`,()=>function(e){E=e,Te(),Se(),tt(),m.hidden=[...m.children].every(e=>e.hidden),K(e,!0)}(Number(a.value)),g),o.addEventListener(`click`,()=>{x&&(!w&&!x.looping&&S>=x.frames-1&&(S=0),le(!w))},g),s.addEventListener(`input`,()=>{le(!1),S=Number(s.value),W()},g),u.value=`1`,u.addEventListener(`change`,()=>T=Number(u.value)||1,g),f.replaceChildren(),v.skin_families.forEach((e,t)=>f.append(new Option(C(`mdl.skinN`,t+1),String(t)))),d.hidden=v.skin_families.length<2;function ot(t){U=t,ne=v.skin_families[t]??[],f.value=String(t),e.setTextureMap(ne),re?.setSkin(t)}f.addEventListener(`change`,()=>ot(Number(f.value)),g);let st=d.closest(`.res-viewer-wrap`);st&&(re=dE({viewer:e,anchor:st,model:()=>v,skin:()=>U,setSkin:ot,loadVariant:(e,n)=>t(`load_model`,{path:r,body:dT(N,R),top:e,bottom:n})}));let ct=new MutationObserver(()=>{it(),le(w),x&&(p.textContent=x.looping?C(`mdl.loop`):C(`mdl.once`))});return ct.observe(document.documentElement,{attributes:!0,attributeFilter:[`lang`]}),ue(!1),le(!1),c.textContent=`–`,p.textContent=``,Te(),it(),v.sequence_info.length>0&&K(0,!0),j=requestAnimationFrame(at),{dispose(){h.abort(),re?.dispose(),re=null,ct.disconnect(),pe.cancel(),he.cancel(),cancelAnimationFrame(j),k++,A++,m.replaceChildren(),m.hidden=!0,l.replaceChildren()}}}var vE=30,yE=new Map;function bE(e,n){var r,i;if(f5.loading)return e.innerHTML=Tx(C(`exp.files.loading`)),()=>{};if(f5.error)return e.innerHTML=Ex(f5.error),()=>{};if(!f5.listing)return e.innerHTML=e5(C(`skins.needFolder`)),()=>{};let a=s7(y5(),n.scope);if(!a.length)return e.innerHTML=e5(n.scope?C(`skins.none.${n.scope}`):C(`mdl.noneFound`)),()=>{};let o=(r=n.scope??`all`,(i=yE.get(r))||yE.set(r,i={dir:null,query:``,selected:null}),i),s=c7(a),c=[...s.keys()];o.dir&&s.has(o.dir)||(o.dir=c[0]??null),e.innerHTML=`
    <div class="skins-models">
      <div class="exp-filters">
        <input type="search" class="m-query" placeholder="${W(C(`skins.search`))}" aria-label="${W(C(`skins.search`))}" autocomplete="off" value="${W(o.query)}" />
        <span class="m-count dim" aria-live="polite"></span>
      </div>
      <div class="res-layout">
        <div class="res-col" id="res-dirs" aria-label="${W(C(`skins.dirsAria`))}"></div>
        <div class="res-col" id="res-files" aria-label="${W(C(`skins.listAria`))}"></div>
        <div class="res-viewer-wrap">
    <div class="res-viewer-toolbar" id="res-viewer-toolbar" hidden>
      <label class="chk-seq">
        <span>${W(C(`mdl.sequence`))}</span>
        <select id="res-sequence"></select>
      </label>
      <button id="res-play" type="button">${W(C(`mdl.play`))}</button>
      <span class="frame-track">
        <input id="res-frame" type="range" min="0" max="0" step="1" value="0" aria-label="${W(C(`mdl.frame`))}" />
        <span id="res-frame-ticks" class="frame-ticks" aria-hidden="true"></span>
      </span>
      <span id="res-frame-label" class="hintc">–</span>
      <label class="chk-seq">
        <span>${W(C(`mdl.speed`))}</span>
        <select id="res-speed">
          <option value="0.25">0,25×</option>
          <option value="0.5">0,5×</option>
          <option value="1" selected>1×</option>
          <option value="2">2×</option>
        </select>
      </label>
      <label class="chk-seq" id="res-skin-wrap" hidden>
        <span>${W(C(`mdl.skin`))}</span>
        <select id="res-skin"></select>
      </label>
      <span id="res-anim-note" class="hintc"></span>
    </div>
    <div class="res-viewer-body">
      <div class="res-viewer3d" id="res-viewer3d"></div>
      <aside class="res-panel" id="res-panel" hidden aria-label="${W(C(`mdl.panelAria`))}"></aside>
    </div></div>
      </div>
    </div>`;let l=t=>e.querySelector(t),u=l(`#res-dirs`),d=l(`#res-files`),f=l(`.m-count`),p=l(`.m-query`),m=l(`#res-viewer3d`),h=l(`#res-viewer-toolbar`);function g(){u.replaceChildren();for(let e of c){let t=document.createElement(`button`);t.type=`button`,t.className=`res-item`,t.classList.toggle(`active`,!p.value.trim()&&e===o.dir),t.textContent=`${e||C(`skins.rootDir`)} (${s.get(e).length})`,t.title=e,t.addEventListener(`click`,()=>{o.dir=e,p.value=``,o.query=``,g(),b()}),u.append(t)}}let _=null,v=0,y=w9({host:d,rowHeight:vE,ariaLabel:C(`skins.listAria`),render:e=>{let t=document.createElement(`div`);t.className=`frow${nx(e)===o.selected?` selected`:``}`;let n=T8(e.path);return t.innerHTML=`${r5(`model`)}<span class="fname"><b>${W(e.name)}</b>${n?`<small>${W(n)}</small>`:``}</span>${i5(e.layer)}<span class="fsize">${W(a5(e.size))}</span>`,t},onSelect:e=>void x(e)});function b(){let e=function(){let e=o.query.trim();return e?a.filter(t=>ix(t,e)):s.get(o.dir??``)??[]}();y.setItems(e),f.textContent=e.length?C(`skins.count`,e.length.toLocaleString(C(`locale`)),a.length.toLocaleString(C(`locale`))):C(`skins.noMatch`);let t=e.findIndex(e=>nx(e)===o.selected);t>=0&&y.setActive(t)}async function x(e){o.selected=nx(e);let n=b5(e);if(!n){_?.(),_=null,m.innerHTML=e5(C(`exp.view.model.inPak`));return}let r=++v;_?.(),_=null,h.hidden=!0,m.innerHTML=Tx(C(`mdl.decoding`));try{let e=await t(`load_model`,{path:n});if(r!==v)return;m.replaceChildren();let i=hE(m,e,n);_=()=>i.dispose(),h.hidden=e.sequences.length===0}catch(e){if(r!==v)return;m.innerHTML=Ex(String(e))}}let S=0;if(p.addEventListener(`input`,()=>{window.clearTimeout(S),S=window.setTimeout(()=>{o.query=p.value,g(),b()},120)}),g(),b(),o.selected){let e=a.find(e=>nx(e)===o.selected);e&&x(e)}return()=>{window.clearTimeout(S),v++,_?.(),y.dispose()}}var xE=[...C5,`models`,`wad`,`images`,`sprites`,`audio`,`maps`,`data`,`files`],SE={images:`image`,sprites:`sprite`,audio:`sound`,maps:`map`,data:`data`},CE={p:`skins.tab.p`,v:`skins.tab.v`,w:`skins.tab.w`,tr:`skins.tab.tr`,ct:`skins.tab.ct`,zombie:`skins.tab.zombie`,models:`skins.tab.models`,wad:`exp.tab.wad`,images:`exp.tab.images`,sprites:`exp.tab.sprites`,audio:`exp.tab.audio`,maps:`exp.tab.maps`,data:`exp.tab.data`,files:`exp.tab.files`},wE={p:`M12 3l8 4.5v9L12 21l-8-4.5v-9z`,v:`M12 3l8 4.5v9L12 21l-8-4.5v-9z`,w:`M12 3l8 4.5v9L12 21l-8-4.5v-9z`,tr:`M12 3l8 4.5v9L12 21l-8-4.5v-9z`,ct:`M12 3l8 4.5v9L12 21l-8-4.5v-9z`,zombie:`M12 3l8 4.5v9L12 21l-8-4.5v-9z`,models:`M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,wad:`M4 4h16v16H4zM4 12h16M12 4v16`,images:`M4 5h16v14H4zM20 16l-5-5-8 8`,sprites:`M12 3l2.5 6 6.5.5-5 4.3 1.6 6.4L12 17l-5.6 3.2L8 13.8 3 9.5 9.5 9z`,audio:`M4 10v4M8 6v12M12 3v18M16 8v8M20 11v2`,maps:`M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14`,data:`M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6`,files:`M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`},TE={p:`skins.group.models`,wad:`skins.group.media`,maps:`skins.group.data`};function EE(e){return e===`models`||C5.includes(e)}var eD=document.querySelector(`#gallery`),tD=document.querySelector(`#status`),nD=document.querySelector(`#search`),rD=document.querySelector(`#mode-filter`),iD=document.querySelector(`#sev-filter`),aD=document.querySelector(`#rule-filter`),oD=document.querySelector(`#tag-filter`),sD=document.querySelector(`#fav-only`),cD=document.querySelector(`#sort`),lD=document.querySelector(`#pick`),uD=document.querySelector(`#compare`),dD=document.querySelector(`#audit`),fD=document.querySelector(`#lang-toggle`),pD=document.querySelector(`#theme-toggle`),mD=document.querySelector(`#update-toggle`),hD=document.querySelector(`#slots`),gD=document.querySelector(`#drawer`),_D=document.querySelector(`#drawer-body`),vD=document.querySelector(`#scrim`),yD=document.querySelector(`#close-drawer`),bD=document.querySelector(`#nav-maps`),xD=document.querySelector(`#nav-skins`),SD=document.querySelector(`#map-controls`),CD=document.querySelector(`#hero`),wD=document.querySelector(`#hero-stats`),TD=document.querySelector(`#mode-chips`),ED=document.querySelector(`#skins`),eO=document.querySelector(`#claude`),tO=document.querySelector(`#nav-claude`),nO=null,rO={...k},iO=[],aO=null;function oO(e,t=`info`){tD.textContent=e,tD.dataset.tone=t}function sO(e){document.documentElement.dataset.theme=e,pD.textContent=e===`dark`?`☾`:`☀`,pD.setAttribute(`aria-label`,C(`tools.theme`))}function cO(){O(),fD.textContent=x().toUpperCase(),SO(),CO(),wO(),sO(document.documentElement.dataset.theme||`dark`),sD.title=C(`filter.fav`),mO(),uO(),aO&&!gD.hidden&&_O(),EO.refreshLanguage(),ek.refreshLanguage()}var lO=new IntersectionObserver(e=>{for(let n of e){if(!n.isIntersecting)continue;let e=n.target;lO.unobserve(e);let r=e.dataset.path,i=e.querySelector(`.thumb`);r&&i&&!i.dataset.loaded&&(i.dataset.loaded=`1`,t(`map_thumbnail`,{path:r}).then(e=>{i.innerHTML=e}).catch(e=>{i.classList.add(`thumb-error`),i.textContent=String(e)}))}},{rootMargin:`300px`});function uO(){uD.disabled=iO.length!==2,uD.textContent=iO.length?C(`compare.buttonN`,iO.length):C(`compare.button`)}function dO(e,t){let n=iO.indexOf(e.path);t&&n<0?(iO.length===2&&iO.shift(),iO.push(e.path)):!t&&n>=0&&iO.splice(n,1),uO();for(let e of eD.querySelectorAll(`.cmp-check`))e.checked=iO.includes(e.closest(`.card`).dataset.path)}function fO(){let e=we.length,t=0,n=0;for(let e of we){let r=F(e,Ce.slots);r.some(e=>e.severity===`critical`)?t++:r.length&&n++}let r=e-t-n,i=e?Math.round(r/e*100):0,a=189*(1-i/100);wD.innerHTML=e?`<div class="stat"><strong>${e}</strong><span>${W(C(`hero.maps`))}</span></div>
       <div class="stat crit"><strong>${t}</strong><span>${W(C(`hero.critical`))}</span></div>
       <div class="stat warn"><strong>${n}</strong><span>${W(C(`hero.warn`))}</span></div>
       <div class="ringcard">
         <svg class="ring" viewBox="0 0 70 70" aria-hidden="true"><defs><linearGradient id="obs-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38d9c3"/><stop offset="1" stop-color="#f6b93b"/></linearGradient></defs><circle class="bg" cx="35" cy="35" r="30"/><circle class="fg" cx="35" cy="35" r="30" style="--ring-off:${a.toFixed(1)}"/></svg>
         <div><strong>${i}%</strong><span>${W(C(`hero.healthy`))}</span></div>
       </div>`:``}function pO(){let e=new Map;for(let t of we)e.set(t.mode,(e.get(t.mode)??0)+1);let t=Array.from(rD.options).filter(e=>e.value),n=(e,t,n)=>`<button type="button" class="mchip" data-mode="${W(e)}" aria-pressed="${rD.value===e}">${W(t)} <b>${n}</b></button>`;TD.innerHTML=we.length?n(``,C(`filter.mode.all`),we.length)+t.map(t=>n(t.value,t.textContent??t.value,e.get(t.value)??0)).join(``):``,TD.hidden=!we.length||SD.hidden}TD.addEventListener(`click`,e=>{let t=e.target.closest(`.mchip`);t&&(rD.value=t.dataset.mode??``,rD.dispatchEvent(new Event(`change`)))});function mO(){let e=R(we,rO,Ce.annotations,Ce.slots,e=>T(e.mode));if(fO(),pO(),eD.replaceChildren(),!we.length){eD.innerHTML=`<p class="empty">${C(`gallery.empty`)}</p>`;return}if(!e.length){eD.innerHTML=`<p class="empty">${W(C(`gallery.noMatch`))}</p>`;return}for(let t of e){let n=F(t,Ce.slots),r=tt(t),i=document.createElement(`article`);i.className=e.length>=5&&!eD.children.length?`card feat`:`card`,i.style.setProperty(`--i`,String(Math.min(eD.children.length,14))),i.dataset.path=t.path,n.length&&(i.dataset.problem=n.some(e=>e.severity===`critical`)?`critical`:`warn`),i.innerHTML=`
      <div class="card-open" role="button" tabindex="0" aria-label="${W(C(`card.open`,t.name))}">
        <div class="thumb"><div class="spinner"></div></div>
        <div class="meta">
          <div class="row">
            <h2>${W(t.name)}</h2>
            <span class="chip mode-${t.mode}">${W(T(t.mode))}</span>
          </div>
          ${t.title?`<p class="title">${W(t.title)}</p>`:``}
          <dl class="facts">
            <div><dt>${W(C(`card.spawns`))}</dt><dd>${t.ct_spawns} CT · ${t.t_spawns} T</dd></div>
            <div><dt>${W(C(`card.entities`))}</dt><dd>${t.entity_count}</dd></div>
            <div><dt>${W(C(`card.file`))}</dt><dd>${z(t.file_size)}</dd></div>
          </dl>
          ${n.length?`<ul class="flags">${n.map(e=>`<li class="${e.severity}">${W(D(e.id))}</li>`).join(``)}</ul>`:``}
          ${r.tags.length?`<ul class="card-tags">${r.tags.map(e=>`<li>${W(e)}</li>`).join(``)}</ul>`:``}
        </div>
      </div>
      <div class="card-tools">
        <label class="cmp-label" title="${W(C(`card.compare`))}">
          <input type="checkbox" class="cmp-check" aria-label="${W(C(`card.compareAria`,t.name))}" ${iO.includes(t.path)?`checked`:``} />
        </label>
        <button class="fav-btn" aria-pressed="${r.favorite}" aria-label="${W(C(`note.favorite`))}" title="${W(C(`note.favorite`))}">${r.favorite?`★`:`☆`}</button>
      </div>`;let a=i.querySelector(`.card-open`);a.addEventListener(`click`,()=>gO(t,a)),a.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),gO(t,a))}),i.querySelector(`.cmp-check`).addEventListener(`change`,e=>dO(t,e.target.checked)),i.querySelector(`.fav-btn`).addEventListener(`click`,async()=>{await nt(t,{favorite:!tt(t).favorite}),mO(),wO()}),eD.append(i),lO.observe(i)}let t=e.filter(e=>F(e,Ce.slots).length).length;oO(t?C(`status.count.problems`,e.length,we.length,t):C(`status.count`,e.length,we.length))}var hO=0;async function gO(e,n){let r=++hO;nO=n??document.activeElement,gD.hidden=!1,vD.hidden=!1,_D.innerHTML=`<div class="loading">${W(C(`detail.reading`,e.name))}</div>`,document.addEventListener(`keydown`,vO),yD.focus();try{let n=await t(`map_detail`,{path:e.path,slots:Ce.slots});if(r!==hO)return;aO={map:e,detail:n},_O()}catch(e){if(r!==hO)return;_D.innerHTML=`<div class="loading error">${W(String(e))}</div>`}}function _O(){aO&&(f8(),_D.innerHTML=m8(aO.detail,aO.map),h8(_D,aO.detail,aO.map,{slots:Ce.slots,setStatus:oO,onAnnotationChange:()=>{mO(),wO()}}))}function vO(e){xe()||K(gD,e)}function yO(){hO++,f8(),aO=null,gD.hidden=!0,vD.hidden=!0,_D.replaceChildren(),document.removeEventListener(`keydown`,vO),nO?.focus(),nO=null}async function bO(e){oO(C(`status.reading`,e));try{Te(await t(`scan_maps`,{dir:e})),Ce.last_dir=e,await et(),iO.length=0,uO(),SO(),CO(),wO(),mO()}catch(e){oO(String(e),`error`)}}function xO(e,t,n){let r=e.value;e.replaceChildren(new Option(t[1],t[0]));for(let[t,r]of n)e.append(new Option(r,t));e.value=n.some(([e])=>e===r)?r:``}function SO(){let e=new Map;for(let t of we)e.set(t.mode,T(t.mode));xO(rD,[``,C(`filter.mode.all`)],[...e].sort((e,t)=>e[1].localeCompare(t[1]))),rO.mode=rD.value}function CO(){let e=I(we,Ce.slots).map(e=>[e,D(e)]);xO(aD,[``,C(`filter.rule.any`)],e.sort((e,t)=>e[1].localeCompare(t[1]))),rO.rule=aD.value}function wO(){let e=L(Ce.annotations).map(e=>[e,e]);xO(oD,[``,C(`filter.tag.any`)],e),rO.tag=oD.value}function TO(e){let t=e===`maps`,n=e===`skins`,r=e===`claude`;for(let[e,i]of[[bD,t],[xD,n],[tO,r]])e.classList.toggle(`active`,i),e.setAttribute(`aria-pressed`,String(i));SD.hidden=!t,CD.hidden=!t,TD.hidden=!t||!we.length,eD.hidden=!t,tD.hidden=!t,ED.hidden=!n,eO.hidden=!r,n?EO.show():EO.hide(),r?ek.show():ek.hide()}var EO=function(e,t){let n=`p`,r=!1,i=!1,a=null;function o(){e.innerHTML=`
      <div class="exp-toolbar">
        <button type="button" class="exp-pick">${W(C(`exp.pick`))}</button>
        <button type="button" class="ghost2 exp-reload" ${f5.modRoot?``:`disabled`}>${W(C(`exp.reload`))}</button>
        <span class="exp-root dim" title="${W(f5.modRoot??``)}"></span>
        <span class="exp-sum dim" role="status"></span>
      </div>
      <nav class="seg exp-tabs skins-tabs" role="tablist" aria-label="${W(C(`skins.tabsAria`))}">
        ${xE.map(e=>`${TE[e]?`<div class="tabs-group" role="presentation">${W(C(TE[e]))}</div>`:``}<button type="button" role="tab" id="skins-tab-${e}" data-tab="${e}" aria-controls="skins-pane"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${wE[e]}"/></svg><span class="tab-label">${W(C(CE[e]))}</span>${EE(e)||SE[e]?`<span class="tab-count dim" aria-hidden="true"></span>`:``}</button>`).join(``)}
      </nav>
      <div class="exp-pane" id="skins-pane" role="tabpanel"></div>`,e.querySelector(`.exp-pick`).addEventListener(`click`,async()=>{let e=await v5();e&&(i=!0,await _5(e))}),e.querySelector(`.exp-reload`).addEventListener(`click`,()=>void _5(f5.modRoot));for(let t of e.querySelectorAll(`[data-tab]`))t.addEventListener(`click`,()=>d(t.dataset.tab));s(),l()}function s(){let t=e.querySelector(`.exp-root`),n=e.querySelector(`.exp-sum`),r=e.querySelector(`.exp-reload`);if(!t||!n)return;t.textContent=f5.modRoot??C(`exp.noFolder`),t.title=f5.modRoot??``,r&&(r.disabled=!f5.modRoot||f5.loading);let i=f5.listing;if(f5.loading)n.textContent=C(`exp.files.loading`);else if(i){let e=i.entries.reduce((e,t)=>e+t.size,0),t=[C(`exp.sum`,i.entries.length.toLocaleString(C(`locale`)),a5(e))];i.valve_root&&t.push(C(`exp.sum.valve`,i.valve_root)),n.textContent=t.join(` · `)}else n.textContent=``;c()}function c(){if(!f5.listing)return;let t=function(){let e=l7(y5());return{all:s7(y5(),null).length,...e}}();for(let n of e.querySelectorAll(`[data-tab]`)){let e=n.dataset.tab,r=n.querySelector(`.tab-count`);if(!r)continue;let i=SE[e],a=i?oC(i):e===`models`?t.all:EE(e)?t[e]:0;r.textContent=a?a.toLocaleString(C(`locale`)):``}}function l(){for(let t of e.querySelectorAll(`[data-tab]`)){let e=t.dataset.tab===n;t.classList.toggle(`active`,e),t.setAttribute(`aria-selected`,String(e)),t.tabIndex=e?0:-1,e&&t.scrollIntoView?.({block:`nearest`,inline:`nearest`})}}function u(){if(a?.(),a=null,!r)return;let t=e.querySelector(`#skins-pane`);if(!t)return;t.setAttribute(`aria-labelledby`,`skins-tab-${n}`),t.replaceChildren();let i=e=>{(function(e){let t=b5(e);t&&(SC=t)})(e),d(`wad`)};switch(n){case`wad`:a=aw(t);break;case`images`:a=_C(t,{gotoWad:i,gotoResources:()=>d(`models`)});break;case`maps`:a=vC(t,{gotoWad:i,gotoResources:()=>d(`models`)});break;case`data`:a=yC(t,{gotoWad:i,gotoResources:()=>d(`models`)});break;case`sprites`:a=fC(t);break;case`audio`:a=mC(t);break;case`files`:a=iC(t,{gotoWad:i,gotoResources:()=>d(`models`)});break;case`models`:a=bE(t,{scope:null});break;default:a=bE(t,{scope:n})}}function d(e){n=e,l(),u()}return e.addEventListener(`keydown`,t=>{let r=t.target,i=t.key===`ArrowRight`||t.key===`ArrowDown`,a=t.key===`ArrowLeft`||t.key===`ArrowUp`;if(!r.matches?.(`[data-tab]`)||!i&&!a)return;t.preventDefault();let o=xE[(xE.indexOf(n)+(i?1:xE.length-1))%xE.length];d(o),e.querySelector(`#skins-tab-${o}`)?.focus()}),function(e){return p5.add(e),()=>p5.delete(e)}(()=>{s(),u()}),o(),{show(){r=!0;let e=function(){let e=t.getLastDir();return e?S8(e):null}();!i&&e&&e!==f5.modRoot?_5(e):u()},hide(){r=!1,a?.(),a=null},refreshLanguage(){o(),u()},select:d}}(ED,{getLastDir:()=>Ce.last_dir}),ek=function(e,t){let n=!1,r=``,i=()=>{if(f5.modRoot)return f5.modRoot;let e=t.getLastDir();return e?S8(e):null};function a(){let e=Sx(r,x()===`pt`?0:1);if(!e.length)return`<p class="claude-none dim">${W(C(`claude.none`))}</p>`;let t=x()===`pt`?0:1;return e.map(e=>`<section class="claude-group" data-group="${e.id}">
          <h3>${W(C(e.title))} <span class="dim">${e.tools.length}</span></h3>
          <ul>${e.tools.map(e=>`<li class="claude-tool">
                <code>${W(e.name)}</code>${e.image?`<span class="claude-badge">${W(C(`claude.badge.image`))}</span>`:``}
                <p>${W(e.desc[t])}</p></li>`).join(``)}</ul></section>`).join(``)}function o(){if(!n)return;let t=i();e.innerHTML=`
      <header class="claude-hero">
        <div>
          <div class="eyebrow">${W(C(`claude.eyebrow`))}</div>
          <h2 class="hero-title">${W(C(`claude.title`))}</h2>
          <p class="hero-sub">${W(C(`claude.sub`))}</p>
        </div>
      </header>
      <p class="claude-honest">${W(C(`claude.honest`))}</p>
      <div class="claude-grid">
        <section class="claude-card" aria-labelledby="claude-connect">
          <h3 id="claude-connect">${W(C(`claude.connect`))}</h3>
          <p class="claude-step">${W(C(`claude.step1`))}</p>
          <div class="claude-code"><code>cd src-tauri &amp;&amp; cargo build --release --no-default-features --bin bsp-museum-mcp</code>
            <button type="button" class="ghost2 claude-copy" data-copy="cd src-tauri && cargo build --release --no-default-features --bin bsp-museum-mcp">${W(C(`claude.copy`))}</button></div>
          <p class="claude-step">${W(C(`claude.step2`))}</p>
          <div class="claude-code"><code>${W(Cx(t))}</code>
            <button type="button" class="ghost2 claude-copy" data-copy="${W(Cx(t))}">${W(C(`claude.copy`))}</button></div>
          <p class="claude-step">${W(C(`claude.step3`))}</p>
          <div class="claude-code is-block"><pre>${W(wx(t))}</pre>
            <button type="button" class="ghost2 claude-copy" data-copy="${W(wx(t))}">${W(C(`claude.copy`))}</button></div>
          <p class="dim small">${W(C(t?`claude.rootNote`:`claude.noRoot`))}</p>
        </section>
        <section class="claude-card" aria-labelledby="claude-prompt">
          <h3 id="claude-prompt">${W(C(`claude.prompt.title`))}</h3>
          <p>${W(C(`claude.prompt.desc`))}</p>
          <p class="claude-step">${W(C(`claude.prompt.use`))}</p>
          <div class="claude-code"><code>/mcp__bsp-museum__tour_map</code>
            <button type="button" class="ghost2 claude-copy" data-copy="/mcp__bsp-museum__tour_map">${W(C(`claude.copy`))}</button></div>
        </section>
      </div>
      <section class="claude-tools" aria-labelledby="claude-tools-h">
        <header class="claude-tools-head">
          <h3 id="claude-tools-h">${W(C(`claude.tools`))} <span class="dim">${W(C(`claude.tools.count`,S5))}</span></h3>
          <input type="search" class="claude-search" placeholder="${W(C(`claude.search`))}" aria-label="${W(C(`claude.search`))}" autocomplete="off" value="${W(r)}" />
        </header>
        <div class="claude-list">${a()}</div>
      </section>`;for(let t of e.querySelectorAll(`.claude-copy`))t.addEventListener(`click`,()=>void u5(t,t.dataset.copy??``));let o=e.querySelector(`.claude-search`);o.addEventListener(`input`,()=>{r=o.value,e.querySelector(`.claude-list`).innerHTML=a()})}return{show(){n=!0,o()},hide(){n=!1},refreshLanguage(){o()}}}(eO,{getLastDir:()=>Ce.last_dir});bD.addEventListener(`click`,()=>TO(`maps`)),xD.addEventListener(`click`,()=>TO(`skins`)),tO.addEventListener(`click`,()=>TO(`claude`)),lD.addEventListener(`click`,async()=>{let e=await r({directory:!0,multiple:!1,title:C(`pick.title`)});typeof e==`string`&&await bO(e)}),hD.addEventListener(`change`,async()=>{let e=Number.parseInt(hD.value,10);Ce.slots=Number.isFinite(e)?Math.min(128,Math.max(2,e)):32,hD.value=String(Ce.slots),await et(),CO(),mO()});var tk=0;nD.addEventListener(`input`,()=>{window.clearTimeout(tk),tk=window.setTimeout(()=>{rO.query=nD.value,mO()},120)}),rD.addEventListener(`change`,()=>{rO.mode=rD.value,mO()}),iD.addEventListener(`change`,()=>{rO.severity=iD.value,mO()}),aD.addEventListener(`change`,()=>{rO.rule=aD.value,mO()}),oD.addEventListener(`change`,()=>{rO.tag=oD.value,mO()}),cD.addEventListener(`change`,()=>{rO.sort=cD.value,mO()}),sD.addEventListener(`click`,()=>{rO.favoritesOnly=!rO.favoritesOnly,sD.setAttribute(`aria-pressed`,String(rO.favoritesOnly)),sD.textContent=rO.favoritesOnly?`★`:`☆`,mO()}),uD.addEventListener(`click`,()=>{let[e,t]=iO.map(e=>we.find(t=>t.path===e));e&&t&&pt(e,t,Ce.slots)}),dD.addEventListener(`click`,()=>{Ce.last_dir?ot(Ce.last_dir,Ce.slots,e=>{let t=we.find(t=>t.path===e);t&&gO(t)},oO):oO(C(`audit.needFolder`),`error`)});async function nk(){let e=x()===`pt`?`en`:`pt`;Ce.lang=e,b(e),cO(),await et()}fD.addEventListener(`click`,()=>void nk());async function rk(){let e=document.documentElement.dataset.theme===`light`?`dark`:`light`;Ce.theme=e,sO(e),await et()}pD.addEventListener(`click`,()=>void rk());var ik=null;ue().then(e=>{document.querySelector(`#app-version`).textContent=`v${e}`}),document.querySelector(`#settings-btn`).addEventListener(`click`,()=>void Se({toggleLang:nk,toggleTheme:rk,setAutoUpdate:async e=>{Ce.auto_update=e,await et()},autoUpdate:()=>Ce.auto_update,isDark:()=>document.documentElement.dataset.theme!==`light`,langLabel:()=>x()===`pt`?`Português`:`English`,known:()=>ik,setStatus:oO}));async function ak(e){e&&oO(C(`update.checking`));try{let t=await ce();if(ik=t.available?t:null,!t.available){e&&oO(C(`update.upToDate`,t.current));return}if(!e){oO(C(`update.available`,t.latest));return}let n=t.notes?`

${t.notes}`:``;if(!await o(C(`update.confirm`,t.latest,n),{title:C(`update.title`),kind:`info`}))return;oO(C(`update.installing`,t.latest));let r=await de(e=>{let n=fe(e);oO(e.done?C(`update.verifying`):C(`update.downloading`,t.latest,n===null?``:`${n}%`))});try{await le()}finally{r()}}catch(t){e&&oO(C(`update.failed`,String(t)),`error`)}}mD.addEventListener(`click`,()=>void ak(!0)),setTimeout(()=>{Ce.auto_update&&ak(!1)},8e3),yD.addEventListener(`click`,yO),vD.addEventListener(`click`,yO),document.querySelector(`#modal-close`).addEventListener(`click`,be),me().addEventListener(`click`,be),document.addEventListener(`keydown`,e=>{e.key!==`Escape`||xe()||gD.hidden||sk.isOpen()||yO()});function ok(){let{body:e}=ye(C(`sc.title`));e.innerHTML=`<dl class="shortcuts">${[[`Ctrl/⌘ + K`,C(`sc.palette`)],[`/`,C(`sc.palette`)],[`↑ ↓ Enter`,C(`sc.arrows`)],[`F`,C(`sc.search`)],[`?`,C(`sc.help`)],[`Esc`,C(`sc.esc`)]].map(([e,t])=>`<dt><kbd>${W(e)}</kbd></dt><dd>${W(t)}</dd>`).join(``)}</dl><p class="dim">${W(C(`sc.view3d`))}</p>`}var sk=function(e,t){let n=document.createElement(`div`);n.className=`palette-scrim`,n.hidden=!0,n.innerHTML=`
    <div class="palette" role="dialog" aria-modal="true">
      <input class="palette-input" type="text" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" />
      <ul class="palette-list" id="palette-list" role="listbox"></ul>
      <footer class="palette-foot"><span class="palette-hint"></span><span class="palette-count"></span></footer>
    </div>`,document.body.append(n);let r=n.querySelector(`.palette`),i=n.querySelector(`.palette-input`),a=n.querySelector(`.palette-list`),o=n.querySelector(`.palette-count`),s=[],c=[],l=0,u=null,d=()=>!n.hidden;function f(){let e=i.value;if(c=v8(s,e,50),l=Math.min(l,Math.max(c.length-1,0)),!c.length)a.innerHTML=`<li class="palette-empty" role="presentation">${W(C(`pal.empty`,e.trim()))}</li>`;else{let e=``,t=``;c.forEach((n,r)=>{n.group!==e&&(e=n.group,t+=`<li class="palette-group" role="presentation">${W(C(`pal.group.${e}`))}</li>`),t+=`<li id="pal-${r}" role="option" class="palette-item${r===l?` active`:``}" aria-selected="${r===l}" data-i="${r}">
          <span class="palette-label">${W(n.label)}</span>${n.hint?`<span class="palette-sub">${W(n.hint)}</span>`:``}</li>`}),a.innerHTML=t}i.setAttribute(`aria-activedescendant`,c.length?`pal-${l}`:``),o.textContent=c.length?C(`pal.count`,c.length):``,a.querySelector(`.active`)?.scrollIntoView({block:`nearest`})}function p(t=``){d()||(s=e(),u=document.activeElement,i.placeholder=C(`pal.ph`),r.setAttribute(`aria-label`,C(`pal.aria`)),n.querySelector(`.palette-hint`).textContent=C(`pal.hint`),i.value=t,l=0,n.hidden=!1,f(),i.focus())}function m(e=!0){d()&&(n.hidden=!0,e&&u?.focus(),u=null)}async function h(e){let t=c[e];t&&(m(!1),await t.run())}i.addEventListener(`input`,()=>{l=0,f()}),i.addEventListener(`keydown`,e=>{if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(e.preventDefault(),!c.length)return;l=(l+(e.key===`ArrowDown`?1:-1)+c.length)%c.length,f()}else e.key===`Home`||e.key===`End`?(e.ctrlKey||!i.value)&&(e.preventDefault(),l=e.key===`Home`?0:Math.max(c.length-1,0),f()):e.key===`Enter`&&(e.preventDefault(),h(l))}),a.addEventListener(`mousemove`,e=>{let t=e.target.closest(`.palette-item`);if(!t)return;let n=Number(t.dataset.i);if(n!==l){let e=a.querySelector(`.active`);e?.classList.remove(`active`),e?.setAttribute(`aria-selected`,`false`),t.classList.add(`active`),t.setAttribute(`aria-selected`,`true`),i.setAttribute(`aria-activedescendant`,t.id),l=n}}),a.addEventListener(`click`,e=>{let t=e.target.closest(`.palette-item`);t&&h(Number(t.dataset.i))}),n.addEventListener(`mousedown`,e=>{e.target===n&&m()}),r.addEventListener(`keydown`,e=>{e.key===`Escape`?(e.stopPropagation(),m()):K(r,e)});let g=e=>{let t=e;return!!t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`||t.isContentEditable)};return document.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()===`k`?(e.preventDefault(),d()?m():p()):e.key!==`/`||e.ctrlKey||e.metaKey||g(e.target)||d()||(e.preventDefault(),p())}),t?.addEventListener(`click`,()=>p()),{open:p,close:m,isOpen:d}}(function(){let e=(e,t,n,r=``)=>({id:e,label:t,group:`action`,keywords:r,run:n}),t=[e(`go-maps`,C(`pal.go.maps`),()=>TO(`maps`)),e(`go-skins`,C(`pal.go.skins`),()=>TO(`skins`),`mdl wad spr sprite sound audio modelo skin textura`),e(`go-claude`,C(`pal.go.claude`),()=>TO(`claude`),C(`pal.go.claude.kw`)),e(`focus-search`,C(`pal.focusSearch`),()=>{TO(`maps`),nD.focus(),nD.select()}),e(`audit`,C(`pal.audit`),()=>dD.click()),e(`pick`,C(`pal.pick`),()=>lD.click()),e(`theme`,C(`pal.theme`),()=>pD.click(),C(`pal.theme.kw`)),e(`lang`,C(`pal.lang`),()=>fD.click(),C(`pal.lang.kw`)),e(`update`,C(`pal.update`),()=>mD.click()),e(`favs`,C(`pal.favs`),()=>sD.click()),e(`clear`,C(`pal.clear`),()=>{Object.assign(rO,k),nD.value=``;for(let e of[rD,iD,aD,oD])e.value=``;sD.setAttribute(`aria-pressed`,`false`),sD.textContent=`☆`,mO()}),e(`shortcuts`,C(`pal.shortcuts`),ok,`help ajuda ? keys teclas`)];iO.length===2&&t.push(e(`compare`,C(`pal.compare`),()=>uD.click()));for(let e of we)t.push({id:`map:${e.path}`,label:e.name,hint:[e.title,T(e.mode)].filter(Boolean).join(` · `),group:`map`,keywords:e.path,run:()=>(TO(`maps`),gO(e))});return t},document.querySelector(`#palette-btn`));document.addEventListener(`keydown`,e=>{let t=e.target;t&&(t.tagName===`INPUT`||t.tagName===`TEXTAREA`||t.tagName===`SELECT`||t.isContentEditable)||e.ctrlKey||e.metaKey||e.altKey||sk.isOpen()||xe()||(e.key===`?`?(e.preventDefault(),ok()):e.key.toLowerCase()===`f`&&!SD.hidden&&(e.preventDefault(),nD.focus(),nD.select()))}),(async()=>{try{Ee(await t(`load_settings`))}catch{}b(function(e,t){return e===`pt`||e===`en`?e:(t??`pt`).toLowerCase().startsWith(`pt`)?`pt`:`en`}(Ce.lang,navigator.language)),sO(Ce.theme??(window.matchMedia?.(`(prefers-color-scheme: light)`).matches?`light`:`dark`)),hD.value=String(Ce.slots),cO(),Ce.last_dir?await bO(Ce.last_dir):mO()})();