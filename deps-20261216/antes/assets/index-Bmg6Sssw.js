(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();function rm(n,e=!1){return window.__TAURI_INTERNALS__.transformCallback(n,e)}async function dt(n,e={},t){return window.__TAURI_INTERNALS__.invoke(n,e,t)}function om(n){if(n!==void 0){if(typeof n=="string")return n;if("ok"in n&&"cancel"in n)return{OkCancelCustom:[n.ok,n.cancel]};if("yes"in n&&"no"in n&&"cancel"in n)return{YesNoCancelCustom:[n.yes,n.no,n.cancel]};if("ok"in n)return{OkCustom:n.ok}}}async function pa(n={}){return typeof n=="object"&&Object.freeze(n),await dt("plugin:dialog|open",{options:n})}async function Vl(n={}){return typeof n=="object"&&Object.freeze(n),await dt("plugin:dialog|save",{options:n})}async function lm(n,e){return await dt("plugin:dialog|message",{message:n,title:e?.title,kind:e?.kind,buttons:om(e?.buttons)})}async function cm(n,e){const t=typeof e=="string"?{title:e}:e,i=t?.okLabel||t?.cancelLabel,s=t?.okLabel??"Yes";return await lm(n,{title:t?.title,kind:t?.kind,buttons:i?{ok:s,cancel:t.cancelLabel??"No"}:"YesNo"})===s}const dm={"mdl.panelAria":["controles do modelo","model controls"],"mdl.reloadFailed":["não foi possível recarregar o modelo","could not reload the model"],"mdl.bodygroups":["bodygroups","bodygroups"],"mdl.bodypartN":["parte {0}","part {0}"],"mdl.teamColors":["cores de time","team colors"],"mdl.teamColorsHint":["matiz 0..255 das faixas de cima e de baixo das texturas de remap","0..255 hue of the top and bottom ranges of the remap textures"],"mdl.teamTop":["cima","top"],"mdl.teamBottom":["baixo","bottom"],"mdl.default":["padrão","default"],"mdl.controllers":["controladores","controllers"],"mdl.controllersHint":["bone controllers: olhar/mira e boca; o valor mostrado é o que o byte do slider produz","bone controllers: look/aim and mouth; the value shown is what the slider byte produces"],"mdl.controllerN":["controlador {0}","controller {0}"],"mdl.mouth":["boca","mouth"],"mdl.resetControllers":["repor","reset"],"mdl.blends":["blends","blends"],"mdl.blendsHint":["a sequência mistura {0} animações (mira/marcha)","this sequence blends {0} animations (aim/gait)"],"mdl.blend":["blend","blend"],"mdl.blendN":["blend {0}","blend {0}"],"mdl.viewsAria":["vistas do modelo","model views"],"mdl.view.hero":["3/4","3/4"],"mdl.view.hero.hint":["vista 3/4 da frente, enquadrando o modelo","three-quarter front view, framing the model"],"mdl.view.front":["frente","front"],"mdl.view.front.hint":["de frente para o modelo","facing the model head-on"],"mdl.view.side":["lado","side"],"mdl.view.side.hint":["de lado","side view"],"mdl.view.back":["costas","back"],"mdl.view.back.hint":["por trás do modelo","behind the model"],"mdl.view.top":["topo","top"],"mdl.view.top.hint":["de cima","top-down"],"mdl.view.fit":["enquadrar","fit"],"mdl.view.fit.hint":["reenquadra a câmera na pose atual","re-fits the camera on the current pose"],"mdl.overlays":["sobreposições","overlays"],"mdl.hitboxes":["hitboxes ({0})","hitboxes ({0})"],"mdl.attachments":["attachments ({0})","attachments ({0})"],"mdl.hitgroup0":["grupo 0: genérico","group 0: generic"],"mdl.hitgroup1":["grupo 1: cabeça","group 1: head"],"mdl.hitgroup2":["grupo 2: peito","group 2: chest"],"mdl.hitgroup3":["grupo 3: estômago","group 3: stomach"],"mdl.hitgroup4":["grupo 4: braço esquerdo","group 4: left arm"],"mdl.hitgroup5":["grupo 5: braço direito","group 5: right arm"],"mdl.hitgroup6":["grupo 6: perna esquerda","group 6: left leg"],"mdl.hitgroup7":["grupo 7: perna direita","group 7: right leg"],"mdl.hitgroupN":["grupo {0}","group {0}"],"mdl.events":["eventos ({0})","events ({0})"],"mdl.eventFrame":["quadro {0}","frame {0}"],"mdl.eventId":["evento {0}","event {0}"],"mdl.eventClient":["tratado pelo cliente","handled by the client"],"mdl.eventServer":["tratado pelo servidor","handled by the server"],"mdl.externalTextures":["texturas lidas de nomeT.mdl","textures read from nameT.mdl"],"mdl.warnings":["avisos do modelo ({0})","model warnings ({0})"]},um={"nav.explorer":["Explorador","Explorer"],"exp.aria":["Explorador de arquivos do mod","Mod file explorer"],"nav.skins":["Skins","Skins"],"skins.aria":["Skins e recursos do mod","Skins and mod resources"],"skins.tabsAria":["subseções de skins","skins subsections"],"skins.needFolder":["Escolha a pasta do mod acima para listar os modelos.","Choose the mod folder above to list models."],"skins.tab.p":["Jogadores (p_)","Players (p_)"],"skins.tab.v":["1ª pessoa (v_)","First person (v_)"],"skins.tab.w":["No mundo (w_)","World (w_)"],"skins.tab.tr":["TRs","TRs"],"skins.tab.ct":["CTs","CTs"],"skins.tab.zombie":["Zumbis","Zombies"],"skins.tab.models":["Recursos (todos os .mdl)","Resources (all .mdl)"],"skins.none.p":["Nenhum modelo de jogador (p_ ou models/player) neste mod.","No player model (p_ or models/player) in this mod."],"skins.none.v":["Nenhum modelo em primeira pessoa (v_) neste mod.","No first-person model (v_) in this mod."],"skins.none.w":["Nenhum modelo de mundo (w_) neste mod.","No world model (w_) in this mod."],"skins.none.tr":["Nenhum modelo de terrorista reconhecido pelo nome.","No terrorist model recognized by name."],"skins.none.ct":["Nenhum modelo de contra-terrorista reconhecido pelo nome.","No counter-terrorist model recognized by name."],"skins.none.zombie":["Nenhum modelo de zumbi reconhecido pelo nome.","No zombie model recognized by name."],"skins.search":["buscar modelo…","search model…"],"skins.dirsAria":["pastas com modelos","model folders"],"skins.listAria":["arquivos .mdl",".mdl files"],"skins.rootDir":["(raiz)","(root)"],"skins.count":["{0} de {1} modelos","{0} of {1} models"],"skins.noMatch":["Nenhum modelo com esse filtro.","No models match this filter."],"exp.pick":["escolher pasta do mod…","choose mod folder…"],"exp.pickTitle":["Pasta do mod (a que contém maps/, sound/, sprites/…)","Mod folder (the one with maps/, sound/, sprites/…)"],"exp.reload":["recarregar","reload"],"exp.noFolder":["nenhuma pasta escolhida","no folder chosen"],"exp.needFolder":["Abra uma pasta de mapas na galeria ou escolha a pasta do mod para explorar os arquivos.","Open a maps folder in the gallery or choose the mod folder to explore its files."],"exp.sum":["{0} arquivos · {1}","{0} files · {1}"],"exp.sum.valve":["camada base: {0}","base layer: {0}"],"exp.tabsAria":["subseções do explorador","explorer subsections"],"exp.tab.files":["Arquivos do mod","Mod files"],"exp.tab.wad":["Texturas (WAD)","Textures (WAD)"],"exp.tab.sprites":["Sprites","Sprites"],"exp.tab.images":["Imagens","Images"],"exp.tab.maps":["Mapas (.bsp)","Maps (.bsp)"],"exp.tab.data":["Dados e configs","Data & configs"],"exp.image.listAria":["lista de imagens","image list"],"exp.image.search":["buscar imagem (céu, spray, HUD…)","search image (sky, spray, HUD…)"],"exp.image.pick":["Escolha uma imagem (TGA, BMP, LMP, PNG…).","Pick an image (TGA, BMP, LMP, PNG…)."],"exp.image.count":["{0} de {1} imagens","{0} of {1} images"],"exp.image.none":["Nenhuma imagem encontrada.","No images found."],"exp.map.listAria":["lista de mapas","map list"],"exp.map.search":["buscar mapa…","search map…"],"exp.map.pick":["Escolha um mapa para ver o resumo.","Pick a map to see its summary."],"exp.map.count":["{0} de {1} mapas","{0} of {1} maps"],"exp.map.none":["Nenhum mapa encontrado.","No maps found."],"exp.data.listAria":["lista de dados e configs","data and config list"],"exp.data.search":["buscar .nav, .dem, .txt, .cfg…","search .nav, .dem, .txt, .cfg…"],"exp.data.pick":["Escolha um arquivo (.nav, .dem, .txt, .cfg…).","Pick a file (.nav, .dem, .txt, .cfg…)."],"exp.data.count":["{0} de {1} arquivos","{0} of {1} files"],"exp.data.none":["Nenhum arquivo de dados encontrado.","No data files found."],"exp.tab.audio":["Áudio","Audio"],"exp.warnings":["{0} aviso(s) da leitura","{0} reading warning(s)"],"exp.copyPath":["copiar caminho","copy path"],"exp.copied":["copiado","copied"],"exp.copyFail":["não copiou","copy failed"],"exp.viewBytes":["ver conteúdo cru","view raw contents"],"exp.kind.map":["mapas","maps"],"exp.kind.wad":["WADs","WADs"],"exp.kind.model":["modelos","models"],"exp.kind.sprite":["sprites","sprites"],"exp.kind.sound":["sons","sounds"],"exp.kind.image":["imagens","images"],"exp.kind.nav":["nav (bots)","nav (bots)"],"exp.kind.demo":["demos","demos"],"exp.kind.text":["textos","text"],"exp.kind.cfg":["configs","configs"],"exp.kind.pak":["paks","paks"],"exp.kind.dll":["binários","binaries"],"exp.kind.other":["outros","other"],"exp.layer.mod":["mod","mod"],"exp.layer.valve":["valve","valve"],"exp.layer.pak":["pak","pak"],"exp.sort.path":["caminho","path"],"exp.sort.name":["nome","name"],"exp.sort.size":["tamanho","size"],"exp.sort.kind":["tipo","type"],"exp.files.loading":["lendo a pasta do mod…","reading the mod folder…"],"exp.files.listAria":["lista de arquivos","file list"],"exp.files.kindChips":["resumo por tipo","summary by type"],"exp.files.truncated":["A listagem parou em {0} arquivos (teto de entradas): o que vem depois não aparece. Filtre por pasta ou escolha uma subpasta do mod.","The listing stopped at {0} files (entry limit): anything after that is missing. Filter by folder or pick a subfolder of the mod."],"exp.files.search":["buscar por nome ou caminho…","search by name or path…"],"exp.files.kind":["tipo de arquivo","file type"],"exp.files.allKinds":["todos os tipos","all types"],"exp.files.layer":["camada","layer"],"exp.files.allLayers":["todas as camadas","all layers"],"exp.files.sort":["ordenar por","sort by"],"exp.files.desc":["inverter a ordem","reverse order"],"exp.files.mode":["modo de exibição","view mode"],"exp.files.modeList":["lista","list"],"exp.files.modeTree":["árvore","tree"],"exp.files.nFiles":["{0} arq.","{0} files"],"exp.files.count":["{0} de {1} arquivos · {2}","{0} of {1} files · {2}"],"exp.files.noMatch":["Nenhum arquivo com esse filtro.","No files match this filter."],"exp.files.viewerAria":["visualizador do arquivo","file viewer"],"exp.files.pick":["Escolha um arquivo na lista para ver o conteúdo.","Pick a file from the list to see its contents."],"exp.view.inPakUnsupported":["Este formato só abre a partir de um arquivo solto no disco; dentro de um .pak use a visualização de conteúdo cru.","This format only opens from a loose file on disk; inside a .pak use the raw contents view."],"exp.view.noPreview":["Sem pré-visualização para .{0}.","No preview for .{0}."],"exp.view.imageTooBig":["Imagem grande demais para a pré-visualização.","Image too large to preview."],"exp.view.map":["Mapa BSP: abra a pasta na galeria (aba Mapas) para ver planta, diagnóstico e vista 3D.","BSP map: open the folder in the gallery (Maps tab) to see the floor plan, diagnostics and 3D view."],"exp.view.model.hint":["Modelo .mdl: abra a subaba Recursos (seção Skins) e escolha este arquivo.","MDL model: open the Resources sub-tab (Skins section) and pick this file."],"exp.view.model.inPak":["Modelo dentro de um .pak: o visualizador de modelos só abre arquivos soltos no disco.","Model inside a .pak: the model viewer only opens loose files on disk."],"exp.view.model.open":["abrir a subaba Recursos","open the Resources sub-tab"],"exp.view.wad":["WAD de texturas: a aba Texturas mostra a grade de miniaturas e quais mapas usam cada uma.","Texture WAD: the Textures tab shows the thumbnail grid and which maps use each texture."],"exp.view.wad.open":["abrir na aba Texturas","open in the Textures tab"],"exp.view.noAnalysis":["Sem análise para este tipo de arquivo.","No analysis for this file type."],"exp.raw.truncated":["Mostrando os primeiros {0} de {1}.","Showing the first {0} of {1}."],"exp.raw.more":["ver mais bytes","show more bytes"],"exp.img.fit":["ajustar","fit"],"exp.img.format":["formato","format"],"exp.img.size":["dimensões","dimensions"],"exp.img.bpp":["profundidade","depth"],"exp.img.alpha":["canal alfa","alpha channel"],"exp.img.rle":["compressão RLE","RLE compression"],"exp.img.palette":["paleta","palette"],"exp.img.palette.none":["sem paleta","no palette"],"exp.img.palette.embedded":["embutida no arquivo","embedded in the file"],"exp.img.palette.grayscale":["tons de cinza (índices)","grayscale (indices)"],"exp.img.grayNote":["Este .lmp não traz paleta: os índices foram mostrados em tons de cinza.","This .lmp has no palette: indices are shown as grayscale."],"exp.an.key":["chave","key"],"exp.an.value":["valor","value"],"exp.an.name":["nome","name"],"exp.an.map":["mapa","map"],"exp.an.minPlayers":["mín. jogadores","min players"],"exp.an.maxPlayers":["máx. jogadores","max players"],"exp.an.mapcycle":["Rotação de mapas: {0}","Map cycle: {0}"],"exp.an.detail":["Texturas de detalhe: {0}","Detail textures: {0}"],"exp.an.texture":["textura","texture"],"exp.an.detailTex":["detalhe","detail"],"exp.an.scale":["escala x × y","scale x × y"],"exp.an.res":["resolução","resolution"],"exp.an.sprite":["sprite","sprite"],"exp.an.pos":["posição","position"],"exp.an.rect":["retângulo","rectangle"],"exp.an.hudDeclared":["Declarados {0}; lidos {1}.","{0} declared; {1} read."],"exp.an.spriteMissing":["sprite não encontrado na pasta","sprite not found in the folder"],"exp.an.skipped":["{0} linha(s) ignorada(s) por formato inválido.","{0} line(s) skipped due to invalid format."],"exp.an.noRows":["Nada para listar.","Nothing to list."],"exp.an.lines":["linhas","lines"],"exp.an.bytes":["bytes","bytes"],"exp.an.textTruncated":["Texto cortado no limite de leitura.","Text cut at the reading limit."],"exp.lib.game":["jogo","game"],"exp.lib.type":["tipo","type"],"exp.lib.version":["versão","version"],"exp.lib.startmap":["mapa inicial","start map"],"exp.lib.trainmap":["mapa de treino","training map"],"exp.lib.gamedll":["DLL do jogo (Windows)","game DLL (Windows)"],"exp.lib.gamedllLinux":["DLL do jogo (Linux)","game DLL (Linux)"],"exp.lib.urlInfo":["URL de informações","info URL"],"exp.lib.urlDl":["URL de download","download URL"],"exp.lib.all":["Todas as chaves ({0})","All keys ({0})"],"exp.nav.version":["versão do .nav","nav version"],"exp.nav.areas":["áreas","areas"],"exp.nav.connections":["conexões","connections"],"exp.nav.hiding":["esconderijos","hiding spots"],"exp.nav.approach":["pontos de aproximação","approach points"],"exp.nav.encounters":["encontros","encounters"],"exp.nav.bspSize":["tamanho do .bsp gravado","recorded .bsp size"],"exp.nav.bspMatch":["confere com o .bsp","matches the .bsp"],"exp.nav.bspMismatch":["diferente do .bsp ao lado: nav desatualizado","differs from the neighboring .bsp: stale nav"],"exp.nav.bounds":["limites","bounds"],"exp.nav.places":["Lugares nomeados ({0})","Named places ({0})"],"exp.nav.areaList":["Áreas","Areas"],"exp.nav.id":["id","id"],"exp.nav.place":["lugar","place"],"exp.nav.attrs":["atributos","attributes"],"exp.nav.extent":["extensão x × y","extent x × y"],"exp.nav.links":["saídas","exits"],"exp.nav.hidingShort":["esconde","hiding"],"exp.nav.crouch":["agachar","crouch"],"exp.nav.jump":["pular","jump"],"exp.nav.precise":["preciso","precise"],"exp.nav.noJump":["sem pulo","no jump"],"exp.nav.unparsed":["Versão do .nav desconhecida: só o cabeçalho foi lido.","Unknown .nav version: only the header was read."],"exp.nav.areasCut":["Mostrando as primeiras {0} de {1} áreas.","Showing the first {0} of {1} areas."],"exp.demo.map":["mapa","map"],"exp.demo.gameDir":["pasta do jogo","game folder"],"exp.demo.protocol":["protocolos","protocols"],"exp.demo.duration":["duração","duration"],"exp.demo.frames":["frames","frames"],"exp.demo.crc":["CRC do mapa","map CRC"],"exp.demo.size":["tamanho","size"],"exp.demo.segments":["Segmentos ({0})","Segments ({0})"],"exp.demo.title":["título","title"],"exp.demo.type":["tipo","type"],"exp.demo.kind.loading":["carregamento","loading"],"exp.demo.kind.playback":["reprodução","playback"],"exp.demo.kind.desconhecido":["desconhecido","unknown"],"exp.pak.members":["arquivos no pak","files in pak"],"exp.pak.content":["conteúdo","contents"],"exp.pak.file":["tamanho do .pak","pak size"],"exp.pak.search":["buscar no pak…","search the pak…"],"exp.pak.count":["{0} de {1} itens","{0} of {1} items"],"exp.sprite.listAria":["lista de sprites","sprite list"],"exp.sprite.search":["buscar sprite…","search sprite…"],"exp.sprite.pick":["Escolha um sprite na lista.","Pick a sprite from the list."],"exp.sprite.count":["{0} de {1} sprites","{0} of {1} sprites"],"exp.sprite.none":["Nenhum sprite solto encontrado nesta pasta.","No loose sprites found in this folder."],"exp.sprite.browse":["abrir .spr…","open .spr…"],"exp.spr.play":["tocar","play"],"exp.spr.pause":["pausar","pause"],"exp.spr.frame":["frame","frame"],"exp.spr.fps":["fps (frames simples)","fps (single frames)"],"exp.spr.zoom":["zoom","zoom"],"exp.spr.bg":["fundo","background"],"exp.spr.bg.checker":["xadrez","checkerboard"],"exp.spr.bg.dark":["escuro","dark"],"exp.spr.bg.light":["claro","light"],"exp.spr.bg.gray":["cinza","gray"],"exp.spr.bg.green":["verde","green"],"exp.spr.blend":["mistura","blend"],"exp.spr.blend.auto":["automática ({0})","automatic ({0})"],"exp.spr.blend.normal":["normal","normal"],"exp.spr.blend.additive":["aditiva","additive"],"exp.spr.origin":["mostrar origem","show origin"],"exp.spr.strip":["frames do sprite","sprite frames"],"exp.spr.more":["… e mais {0}","… and {0} more"],"exp.spr.version":["versão","version"],"exp.spr.type":["tipo","type"],"exp.spr.type.parallel_upright":["paralelo vertical","parallel upright"],"exp.spr.type.facing_upright":["de frente vertical","facing upright"],"exp.spr.type.parallel":["paralelo à tela","parallel"],"exp.spr.type.oriented":["orientado","oriented"],"exp.spr.type.parallel_oriented":["paralelo orientado","parallel oriented"],"exp.spr.texFormat":["formato de textura","texture format"],"exp.spr.tex.normal":["normal (opaco)","normal (opaque)"],"exp.spr.tex.additive":["aditivo (preto some)","additive (black vanishes)"],"exp.spr.tex.index_alpha":["alfa pelo índice","alpha from index"],"exp.spr.tex.alpha_test":["alpha test (índice 255 vaza)","alpha test (index 255 cut out)"],"exp.spr.size":["maior frame","largest frame"],"exp.spr.frames":["frames","frames"],"exp.spr.groups":["{0} animado(s)","{0} animated"],"exp.spr.duration":["duração dos grupos","group duration"],"exp.spr.radius":["raio de colisão","bounding radius"],"exp.spr.sync":["sincronia","sync"],"exp.spr.sync.sync":["sincronizado","synchronized"],"exp.spr.sync.random":["aleatório","random"],"exp.spr.palette":["cores na paleta","palette colors"],"exp.spr.beam":["comprimento do feixe","beam length"],"exp.sound.listAria":["lista de sons","sound list"],"exp.sound.search":["buscar som…","search sound…"],"exp.sound.pick":["Escolha um som na lista.","Pick a sound from the list."],"exp.sound.count":["{0} de {1} sons","{0} of {1} sounds"],"exp.sound.none":["Nenhum som encontrado.","No sounds found."],"exp.sound.ogg":["Arquivos .ogg não têm pré-visualização.","No preview for .ogg files."],"exp.aud.loading":["analisando o áudio…","analyzing audio…"],"exp.aud.unsupported":["Formato sem análise de áudio.","No audio analysis for this format."],"exp.aud.waveAria":["forma de onda; clique para posicionar","waveform; click to seek"],"exp.aud.legend.loop":["loop","loop"],"exp.aud.legend.cue":["cue","cue"],"exp.aud.legend.head":["cursor","playhead"],"exp.aud.honorLoop":["respeitar o loop do arquivo","honor the file's loop"],"exp.aud.boost":["realçar ondas baixas","boost quiet waveforms"],"exp.aud.noWave":["forma de onda indisponível (codec comprimido)","waveform unavailable (compressed codec)"],"exp.aud.notPlayable":["O WebView não toca o codec {0}; só a análise está disponível.","The WebView cannot play codec {0}; only the analysis is available."],"exp.aud.readFail":["Não foi possível carregar o áudio","Could not load the audio"],"exp.aud.container":["formato","format"],"exp.aud.channels":["canais","channels"],"exp.aud.mono":["mono","mono"],"exp.aud.stereo":["estéreo","stereo"],"exp.aud.rate":["taxa","sample rate"],"exp.aud.bits":["resolução","bit depth"],"exp.aud.bitrate":["taxa de bits","bitrate"],"exp.aud.duration":["duração","duration"],"exp.aud.frames":["amostras","samples"],"exp.aud.peak":["pico","peak"],"exp.aud.size":["tamanho","size"],"exp.aud.tags":["Metadados","Metadata"],"exp.aud.loops":["Loops","Loops"],"exp.aud.cues":["Pontos de cue","Cue points"],"exp.wad.file":["WAD","WAD"],"exp.wad.browse":["abrir .wad…","open .wad…"],"exp.wad.search":["buscar textura…","search texture…"],"exp.wad.kind":["tipo de entrada","entry type"],"exp.wad.allKinds":["todos os tipos","all types"],"exp.wad.onlyTransp":["só transparentes","transparent only"],"exp.wad.onlyUnused":["só sem uso nos mapas","unused by maps only"],"exp.wad.usageRun":["ver uso nos mapas","check map usage"],"exp.wad.usageTitle":["Varre os mapas da pasta e conta quais usam cada textura (pode demorar em pastas grandes)","Scans the maps folder and counts which maps use each texture (can take a while on big folders)"],"exp.wad.usageRunning":["varrendo mapas em {0}…","scanning maps in {0}…"],"exp.wad.usageDone":["uso calculado","usage computed"],"exp.wad.usageSummary":["{0} mapas lidos · {1} texturas sem uso","{0} maps read · {1} unused textures"],"exp.wad.usageTruncated":["A pasta tem mais mapas do que o limite da varredura: só os primeiros foram lidos.","The folder has more maps than the scan limit: only the first ones were read."],"exp.wad.usageFail":["falha na varredura","scan failed"],"exp.wad.usageHint":["Pasta de mapas: {0}","Maps folder: {0}"],"exp.wad.noMapsDir":["Sem pasta de mapas definida.","No maps folder set."],"exp.wad.loading":["lendo o WAD…","reading the WAD…"],"exp.wad.none":['Nenhum .wad encontrado nesta pasta. Use "abrir .wad…".','No .wad found in this folder. Use "open .wad…".'],"exp.wad.noMatch":["Nenhuma textura com esse filtro.","No textures match this filter."],"exp.wad.summary":["{0} · {1} · {2} texturas em {3} entradas · {4}","{0} · {1} · {2} textures in {3} entries · {4}"],"exp.wad.cut":["mostrando {0} de {1}","showing {0} of {1}"],"exp.wad.matching":["{0} com o filtro","{0} match the filter"],"exp.wad.maps":["{0} mapa(s)","{0} map(s)"],"exp.wad.compressed":["Lump comprimido: não decodificável.","Compressed lump: cannot be decoded."],"exp.wad.notDecodable":["Este tipo de entrada não é uma imagem.","This entry type is not an image."],"exp.wad.k.miptex":["textura","texture"],"exp.wad.k.decal":["decal","decal"],"exp.wad.k.qpic":["imagem","picture"],"exp.wad.k.font":["fonte","font"],"exp.wad.k.console":["console","console"],"exp.wad.k.palette":["paleta","palette"],"exp.wad.k.other":["outro","other"],"exp.wad.exportPng":["baixar PNG","download PNG"],"exp.wad.copyName":["copiar nome","copy name"],"exp.wad.mips":["Mipmaps","Mipmaps"],"exp.wad.name":["nome","name"],"exp.wad.dims":["dimensões","dimensions"],"exp.wad.type":["tipo","type"],"exp.wad.transp":["transparente","transparent"],"exp.wad.lump":["tamanho no WAD","size in WAD"],"exp.wad.usedBy":["Mapas que usam","Maps that use it"],"exp.wad.unused":["Nenhum dos {0} mapas lidos usa esta textura.","None of the {0} maps read uses this texture."],"exp.wad.usedIn":["Usada em {0} de {1} mapas lidos.","Used in {0} of {1} maps read."],"exp.wad.usedCut":["Lista cortada nos primeiros {0} nomes.","List cut at the first {0} names."]},hm={"vw.l.sound3d":["Sons 3D (áudio espacial)","3D sounds (spatial audio)"],"vw.l.sound3dHint":["Toca os ambient_generic a partir da câmera, com alcance e volume do mapa","Plays the map's ambient_generic from the camera, with the map's range and volume"],"snd.title":["Sons do mapa","Map sounds"],"snd.collapse":["recolher a lista","collapse the list"],"snd.expand":["expandir a lista","expand the list"],"snd.enable":["Ativar áudio","Enable audio"],"snd.enableHint":["O navegador só libera o som depois de um clique.","The browser only unlocks sound after a click."],"snd.starting":["iniciando…","starting…"],"snd.error":["Não foi possível iniciar o áudio: {0}","Could not start audio: {0}"],"snd.master":["Volume mestre","Master volume"],"snd.muteAll":["Mudo","Mute"],"snd.repeat":["Repetir sons sem laço","Repeat sounds without a loop"],"snd.repeatHint":["No jogo, um ambient_generic sem laço no WAV toca uma vez; aqui ele repete para dar para ouvir.","In-game, an ambient_generic without a loop in the WAV plays once; here it repeats so you can hear it."],"snd.summary":["{0}/{1} tocando · {2}","{0}/{1} playing · {2}"],"snd.summaryHint":["sons tocando / limite de vozes simultâneas · áudio decodificado em cache","sounds playing / simultaneous voice limit · decoded audio in cache"],"snd.sort":["ordem","order"],"snd.sort.map":["do mapa","map order"],"snd.sort.dist":["mais próximos","nearest first"],"snd.empty":["Este mapa não tem ambient_generic.","This map has no ambient_generic."],"snd.note":["A câmera é o ouvinte. Fora do raio o som some; só os mais próximos tocam ao mesmo tempo.","The camera is the listener. Outside the radius a sound fades out; only the nearest ones play at once."],"snd.focus":["Ir até o emissor","Go to the emitter"],"snd.mute":["M","M"],"snd.muteTitle":["Mudo neste som","Mute this sound"],"snd.solo":["S","S"],"snd.soloTitle":["Solo: só os sons em solo tocam","Solo: only soloed sounds play"],"snd.listen":["Ouvir","Hear"],"snd.listenStop":["Parar","Stop"],"snd.listenTitle":["Ouvir este som isolado, sem atenuação por distância","Hear this sound alone, without distance attenuation"],"snd.dist":["{0} u","{0} u"],"snd.vol":["vol. {0}%","vol. {0}%"],"snd.radius":["alcance {0} u","range {0} u"],"snd.everywhere":["em todo o mapa","everywhere"],"snd.loop":["laço","loop"],"snd.silent":["inicia silencioso","starts silent"],"snd.level":["nível do sinal","signal level"],"snd.st.idle":["fora do alcance","out of range"],"snd.st.near":["no alcance","in range"],"snd.st.loading":["carregando…","loading…"],"snd.st.playing":["tocando","playing"],"snd.st.done":["terminou","finished"],"snd.st.muted":["mudo","muted"],"snd.un.noFile":["indisponível: sem arquivo (message vazio)","unavailable: no file (empty message)"],"snd.un.sentence":["indisponível: sentença do sentences.txt, não é um arquivo","unavailable: a sentences.txt entry, not a file"],"snd.un.missing":["indisponível: arquivo não encontrado","unavailable: file not found"],"snd.un.codec":["indisponível: codec sem suporte ({0})","unavailable: unsupported codec ({0})"],"snd.un.decode":["indisponível: falha ao decodificar","unavailable: decoding failed"],"snd.un.tooBig":["indisponível: arquivo grande demais","unavailable: file too large"]},lp={"tools.update":["verificar atualizações","check for updates"],"update.title":["Atualização","Update"],"update.checking":["verificando atualizações…","checking for updates…"],"update.upToDate":["versão {0} já é a mais recente","version {0} is already the latest"],"update.available":["nova versão {0} disponível: clique em ↻ para instalar","new version {0} available: click ↻ to install"],"update.confirm":["Instalar a versão {0} agora? O app será reiniciado.{1}","Install version {0} now? The app will restart.{1}"],"update.installing":["instalando a versão {0}…","installing version {0}…"],"update.failed":["atualização falhou: {0}","update failed: {0}"]};Object.assign(lp,{"tools.settings":["configurações","settings"],"settings.title":["Configurações","Settings"],"settings.version":["Versão instalada","Installed version"],"settings.language":["Idioma","Language"],"settings.theme":["Tema","Theme"],"settings.theme.dark":["Escuro","Dark"],"settings.theme.light":["Claro","Light"],"settings.auto":["Verificar atualizações ao abrir","Check for updates on startup"],"settings.check":["Verificar agora","Check now"],"settings.install":["Instalar {0} e reiniciar","Install {0} and restart"],"settings.updates":["Atualizações","Updates"],"settings.general":["Geral","General"],"update.downloading":["baixando a versão {0}… {1}","downloading version {0}… {1}"],"update.verifying":["conferindo assinatura e instalando…","verifying signature and installing…"],"update.newBadge":["v{0} disponível","v{0} available"]});const pm={"rail.aria":["navegação","navigation"],"pal.cta":["Buscar mapas, comandos, texturas…","Search maps, commands, textures…"],"hero.aria":["visão geral do acervo","collection overview"],"hero.eyebrow":["Observatório de mapas","Map observatory"],"hero.title":["Seu acervo, ao vivo.","Your collection, live."],"hero.sub":["Cada mapa desenhado a partir do próprio .bsp: planta, spawns, diagnóstico e vista 3D a um clique.","Every map drawn from its own .bsp: floor plan, spawns, diagnostics and a 3D view one click away."],"hero.maps":["mapas na pasta","maps in folder"],"hero.critical":["problemas críticos","critical issues"],"hero.warn":["avisos","warnings"],"hero.healthy":["mapas sem avisos","maps without warnings"],"skins.group.models":["Modelos","Models"],"skins.group.media":["Mídia","Media"],"skins.group.data":["Dados","Data"],"pal.open":["Paleta de comandos (Ctrl+K)","Command palette (Ctrl+K)"],"pal.aria":["paleta de comandos","command palette"],"pal.ph":["buscar mapa ou comando…","search a map or command…"],"pal.empty":["nada encontrado para “{0}”","nothing found for “{0}”"],"pal.group.action":["Comandos","Commands"],"pal.group.map":["Mapas","Maps"],"pal.hint":["↑↓ navegar · Enter abrir · Esc fechar","↑↓ move · Enter open · Esc close"],"pal.count":["{0} resultado(s)","{0} result(s)"],"pal.go.maps":["Ir para Mapas","Go to Maps"],"pal.go.skins":["Ir para Skins e recursos","Go to Skins & resources"],"pal.audit":["Auditar pasta","Audit folder"],"pal.pick":["Escolher pasta de mapas…","Choose maps folder…"],"pal.theme":["Alternar tema claro/escuro","Toggle light/dark theme"],"pal.theme.kw":["tema claro escuro dark light","theme light dark"],"pal.lang":["Alternar idioma (PT/EN)","Toggle language (PT/EN)"],"pal.lang.kw":["idioma língua português english","language portuguese english"],"pal.update":["Verificar atualizações","Check for updates"],"pal.favs":["Mostrar só favoritos","Show favorites only"],"pal.clear":["Limpar filtros","Clear filters"],"pal.compare":["Comparar os mapas marcados","Compare the marked maps"],"pal.shortcuts":["Atalhos de teclado","Keyboard shortcuts"],"pal.focusSearch":["Filtrar mapas","Filter maps"],"sc.title":["Atalhos de teclado","Keyboard shortcuts"],"sc.palette":["abrir a paleta de comandos","open the command palette"],"sc.search":["filtrar os mapas","filter the maps"],"sc.help":["esta lista","this list"],"sc.esc":["fechar painel, paleta ou diálogo","close panel, palette or dialog"],"sc.view3d":["na vista 3D: arrastar gira, roda dá zoom; no-clip: WASD, Espaço/Ctrl, Shift corre","in the 3D view: drag orbits, wheel zooms; no-clip: WASD, Space/Ctrl, Shift runs"],"sc.arrows":["na paleta: navegar e abrir","in the palette: move and open"]},fm={"exp.sky.title":["Céu (skybox)","Sky (skybox)"],"exp.sky.found":["{0} de 6 lados encontrados","{0} of 6 sides found"],"exp.sky.complete":["Céu completo: o mapa pode usá-lo com skyname “{0}”.","Complete sky: a map can use it with skyname “{0}”."],"exp.sky.incomplete":["Faltam lados: o mapa cai no domo de reserva.","Sides missing: the map falls back to the default dome."],"exp.sky.cube":["cubo do céu girando","rotating sky cube"],"exp.sky.net":["planificação das 6 faces","6-face layout"],"exp.sky.missing":["faltando","missing"],"exp.sky.face.up":["topo","top"],"exp.sky.face.dn":["base","bottom"],"exp.sky.face.lf":["esquerda","left"],"exp.sky.face.rt":["direita","right"],"exp.sky.face.ft":["frente","front"],"exp.sky.face.bk":["trás","back"],"exp.sky.loading":["lendo os 6 lados…","reading the 6 sides…"]},mm={"nav.claude":["Claude Link","Claude Link"],"claude.aria":["Claude Link: conectar o Claude Code ao acervo","Claude Link: connect Claude Code to the collection"],"claude.eyebrow":["Servidor MCP","MCP server"],"claude.title":["Dê olhos ao Claude Code.","Give Claude Code eyes."],"claude.sub":["O bsp-museum-mcp deixa o Claude ler e ver mapas, WADs, sprites, modelos e sons do seu acervo, somente leitura.","bsp-museum-mcp lets Claude read and see maps, WADs, sprites, models and sounds from your collection, read-only."],"claude.honest":["O servidor roda no cliente MCP (Claude Code), fora deste app. Esta tela explica como conectar e lista o que o Claude pode fazer; não mostra as chamadas dele.","The server runs in the MCP client (Claude Code), outside this app. This screen explains how to connect and lists what Claude can do; it does not show its calls."],"claude.connect":["Conectar","Connect"],"claude.step1":["1. Compile o servidor (sem GTK/WebKit)","1. Build the server (no GTK/WebKit)"],"claude.step2":["2. Registre no Claude Code","2. Register it in Claude Code"],"claude.step3":["Ou use um .mcp.json no projeto","Or use a .mcp.json in your project"],"claude.rootNote":["A pasta do mod atual entra no comando. Troque /caminho/ pelos caminhos reais.","The current mod folder is in the command. Replace /caminho/ with real paths."],"claude.noRoot":["Escolha a pasta do mod em Skins para preencher a pasta no comando.","Pick the mod folder in Skins to fill in the folder in the command."],"claude.copy":["copiar","copy"],"claude.copied":["copiado","copied"],"claude.prompt.title":["Prompt pronto: tour_map","Ready prompt: tour_map"],"claude.prompt.desc":["Faz o Claude olhar o mapa de verdade: visão geral, planta, spawns, objetivos, radar e texturas, e descrever o que viu.","Makes Claude actually look at the map: overview, plan, spawns, objectives, radar and textures, and describe what it saw."],"claude.prompt.use":["No Claude Code, digite:","In Claude Code, type:"],"claude.tools":["Ferramentas","Tools"],"claude.tools.count":["{0} ferramentas · somente leitura","{0} tools · read-only"],"claude.search":["buscar ferramenta…","search tool…"],"claude.none":["Nenhuma ferramenta encontrada.","No tool found."],"claude.badge.image":["imagem","image"],"claude.group.maps":["Mapas e diagnóstico","Maps and diagnostics"],"claude.group.files":["Arquivos do mod, WAD, modelos, sons","Mod files, WAD, models, sounds"],"claude.group.visual":["O Claude vê (imagens)","Claude sees (images)"],"pal.go.claude":["Ir para Claude Link","Go to Claude Link"],"pal.go.claude.kw":["mcp claude code servidor ferramentas conectar","mcp claude code server tools connect"]},gm={"vw.layers":["Camadas","Layers"],"vw.note":["Clique nos marcadores: sons mostram o raio; luzes ligáveis alternam. Passe o mouse em zonas e luzes para ver detalhes.","Click markers: sounds show their radius; switchable lights toggle. Hover zones and lights for details."],"vw.sec.surface":["Superfície","Surface"],"vw.sec.collision":["Colisão (hulls)","Collision (hulls)"],"vw.sec.volumes":["Volumes e zonas","Volumes and zones"],"vw.sec.scene":["Cena","Scene"],"vw.l.renderModes":["Modos de render (aditivo, translúcido…)","Render modes (additive, translucent…)"],"vw.l.scroll":["Texturas que rolam (scroll)","Scrolling textures (scroll)"],"vw.l.texAnim":["Texturas animadas (+0…+9)","Animated textures (+0…+9)"],"vw.l.texAlt":["Quadros alternativos (+A…+J)","Alternate frames (+A…+J)"],"vw.l.texAltHint":["Sequência que o botão ligado usaria","Sequence a pressed button would use"],"vw.l.lightAnim":["Luz animada (lightstyles)","Animated light (lightstyles)"],"vw.l.movers":["Animar portas, plataformas e trens","Animate doors, platforms and trains"],"vw.l.fog":["Névoa (env_fog)","Fog (env_fog)"],"vw.l.sun":["Sol (light_environment)","Sun (light_environment)"],"vw.l.sky":["Céu","Sky"],"vw.l.lights":["Luzes","Lights"],"vw.l.lightsHint":["Esferas coloridas; luz ligável alterna ao clicar","Colored spheres; switchable lights toggle on click"],"vw.l.sprites":["Sprites e glows","Sprites and glows"],"vw.l.sounds":["Sons ambientes","Ambient sounds"],"vw.l.soundsHint":["Clique para ver arquivo e raio","Click to see the file and radius"],"vw.l.decals":["Decalques","Decals"],"vw.l.routes":["Rotas de trem","Train routes"],"vw.l.volumes":["Mostrar volumes","Show volumes"],"vw.hull.btn":["Hull {0}","Hull {0}"],"vw.hull.n1":["em pé","standing"],"vw.hull.n2":["grande","large"],"vw.hull.n3":["agachado","crouching"],"vw.hull.size":["{0} · corpo {1}","{0} · body {1}"],"vw.hull.unavailable":["Este mapa não tem esse hull","This map has no such hull"],"vw.hull.progress":["Hull {0}: {1} / {2} triângulos · janela {3}/{4}","Hull {0}: {1} / {2} triangles · window {3}/{4}"],"vw.hull.done":["Hull {0}: {1} triângulos","Hull {0}: {1} triangles"],"vw.hull.capped":["Hull {0}: parou em {1} triângulos (limite de segurança)","Hull {0}: stopped at {1} triangles (safety limit)"],"vw.hull.truncated":["pode estar incompleto (orçamento do backend)","may be incomplete (backend work budget)"],"vw.hull.error":["Hull {0}: falhou — {1}","Hull {0}: failed — {1}"],"vw.vol.empty":["Nenhum volume neste mapa.","No volumes in this map."],"vw.vol.truncated":["Parte da malha foi cortada por limite de triângulos.","Part of the mesh was cut by a triangle limit."],"vw.vol.legendHint":["Clique para ligar/desligar esta categoria","Click to toggle this category"],"vw.vol.error":["Falhou ao ler os volumes: {0}","Could not read the volumes: {0}"],"vw.sprite.loading":["Carregando sprites… {0}/{1}","Loading sprites… {0}/{1}"],"vw.sprite.missing":["{0} sprite(s) não encontrado(s): ficam como ícone.","{0} sprite(s) not found: shown as an icon."],"vw.zone.trigger":["gatilho","trigger"],"vw.zone.buy_zone":["zona de compra","buy zone"],"vw.zone.bomb_target":["alvo da bomba","bomb target"],"vw.zone.hostage_rescue":["resgate de reféns","hostage rescue"],"vw.zone.vip_safety":["zona segura do VIP","VIP safety zone"],"vw.zone.escape_zone":["zona de fuga","escape zone"],"vw.zone.ladder":["escada","ladder"],"vw.zone.water":["água","water"],"vw.tip.name":["nome: {0}","name: {0}"],"vw.tip.target":["alvo: {0}","target: {0}"],"vw.tip.message":["mensagem: {0}","message: {0}"],"vw.tip.invisible":["superfície invisível · {0} face(s)","invisible surface · {0} face(s)"],"vw.tip.light":["luz","light"],"vw.tip.spot":["luz (spot)","light (spot)"],"vw.tip.lightColor":["cor RGB {0} · brilho {1}","RGB {0} · brightness {1}"],"vw.tip.lightStyle":["estilo {0} · padrão {1}","style {0} · pattern {1}"],"vw.tip.lightSwitch":["ligável — clique para ligar/desligar","switchable — click to toggle"],"vw.tip.sound":["som ambiente","ambient sound"],"vw.tip.soundFile":["arquivo: {0}","file: {0}"],"vw.tip.radius":["raio: {0} unidades","radius: {0} units"],"vw.tip.radiusAll":["raio: o mapa inteiro","radius: whole map"],"vw.tip.volume":["volume: {0}%","volume: {0}%"],"vw.tip.silent":["começa em silêncio","starts silent"],"vw.tip.decal":["textura: {0}","texture: {0}"],"vw.tip.decalBrush":["decalque em brush","brush decal"],"vw.tip.decalPoint":["decalque pontual (infodecal)","point decal (infodecal)"],"vw.tip.spriteFile":["sprite: {0}","sprite: {0}"],"vw.tip.spriteRender":["render: {0} ({1})","render: {0} ({1})"]},vm={"exp.spr3d.mode":["modo de exibição","display mode"],"exp.spr3d.2d":["2D","2D"],"exp.spr3d.3d":["3D","3D"],"exp.spr3d.stageAria":["cena 3D do sprite: arraste para girar, role para aproximar","3D sprite scene: drag to orbit, scroll to zoom"],"exp.spr3d.panelAria":["controles da visualização 3D","3D view controls"],"exp.spr3d.noWebgl":["WebGL indisponível neste ambiente.","WebGL is not available in this environment."],"exp.spr3d.view":["visão","view"],"exp.spr3d.view.game":["câmera do jogo","game camera"],"exp.spr3d.view.observer":["observador","observer"],"exp.spr3d.autoRotate":["girar a câmera automaticamente","rotate the camera automatically"],"exp.spr3d.camRoll":["rolagem da câmera","camera roll"],"exp.spr3d.showCamera":["mostrar a câmera do mundo","show the world camera"],"exp.spr3d.showSphere":["esfera do raio","radius sphere"],"exp.spr3d.resetCamera":["repor câmera","reset camera"],"exp.spr3d.scale":["escala","scale"],"exp.spr3d.renderamt":["renderamt (opacidade)","renderamt (opacity)"],"exp.spr3d.rendercolor":["rendercolor (cor)","rendercolor (color)"],"exp.spr3d.bg":["fundo 3D","3D background"],"exp.spr3d.bg.dark":["escuro","dark"],"exp.spr3d.bg.light":["claro","light"],"exp.spr3d.bg.sky":["céu","sky"],"exp.spr3d.angles":["angles (entidade)","angles (entity)"],"exp.spr3d.pitch":["pitch","pitch"],"exp.spr3d.yaw":["yaw","yaw"],"exp.spr3d.roll":["roll","roll"],"exp.spr3d.anglesRollOnly":["só o roll vale neste tipo","only roll applies to this type"],"exp.spr3d.legend":["eixos: X vermelho (frente), Y verde (esquerda), Z azul (cima) · esfera = raio de colisão {0} · escala {1}","axes: X red (forward), Y green (left), Z blue (up) · sphere = bounding radius {0} · scale {1}"],"exp.spr3d.degenerate":["O motor não desenha este sprite com a câmera quase vertical (eixos indefinidos).","The engine does not draw this sprite when the camera is almost vertical (undefined axes)."],"exp.spr3d.rule.parallel_upright":["paralelo vertical: sobe sempre em Z e gira só em Z acompanhando a direção do olhar; some com o olhar quase vertical.","parallel upright: always up along Z and turns only around Z following the view direction; vanishes when looking almost straight up or down."],"exp.spr3d.rule.facing_upright":["de frente vertical: sobe em Z e gira só em Z para encarar a posição da câmera (não a direção do olhar).","facing upright: up along Z and turns only around Z to face the camera position (not the view direction)."],"exp.spr3d.rule.parallel":["paralelo à tela: sempre de frente para a câmera, inclusive com a rolagem dela.","parallel: always faces the camera, including the camera roll."],"exp.spr3d.rule.oriented":["orientado: plano fixo no mundo, definido pelos angles da entidade; não acompanha a câmera.","oriented: plane fixed in the world, set by the entity angles; does not follow the camera."],"exp.spr3d.rule.parallel_oriented":["paralelo orientado: de frente para a câmera, girado pelo roll dos angles.","parallel oriented: faces the camera, rotated by the roll of the angles."]},xm={"skins.title":["skins","skins"],"skins.gallery":["famílias de skin","skin families"],"skins.tile.hint":["clique: aplica a skin · Shift+clique: define o lado B da comparação","click: apply the skin · Shift+click: set side B of the comparison"],"skins.tile.base":["original","original"],"skins.tile.changed":["{0} textura(s) trocada(s)","{0} texture(s) swapped"],"skins.cmp.title":["comparar","compare"],"skins.cmp.hint":["mostra duas skins na mesma cena, com a câmera sincronizada","shows two skins in the same scene with a synchronized camera"],"skins.cmp.side":["lado a lado","side by side"],"skins.cmp.split":["antes/depois (divisor)","before/after (divider)"],"skins.cmp.modeHint":["como mostrar os dois lados","how to show the two sides"],"skins.cmp.swap":["trocar A e B","swap A and B"],"skins.cmp.failed":["não foi possível carregar a comparação","could not load the comparison"],"skins.teams":["equipes","teams"],"skins.teamsHint":["prévia lado a lado do modelo com as cores de time azul e vermelha (texturas de remap)","side-by-side preview of the model in the blue and red team colors (remap textures)"],"skins.team.model":["cores atuais","current colors"],"skins.team.blue":["azul","blue"],"skins.team.red":["vermelho","red"],"skins.team.hint":["cores de time (cima/baixo, matiz 0..255) aplicadas às texturas de remap deste lado","team colors (top/bottom, 0..255 hue) applied to this side's remap textures"],"skins.uv.title":["mapa UV","UV map"],"skins.uv.titleHint":["textura com a malha UV por cima, zoom, alpha e exportação","texture with the UV mesh on top, zoom, alpha and export"],"skins.uv.tris":["{0} triângulos","{0} triangles"],"skins.uv.unused":["sem uso nesta skin","unused in this skin"],"skins.uv.wire":["malha UV","UV mesh"],"skins.uv.checker":["xadrez","checker"],"skins.uv.alpha":["alpha","alpha"],"skins.uv.alphaHint":["mostra só o canal alpha, em cinza","shows only the alpha channel, in gray"],"skins.uv.zoomIn":["aproximar","zoom in"],"skins.uv.zoomOut":["afastar","zoom out"],"skins.uv.fit":["ajustar","fit"],"skins.uv.fitHint":["enquadra a textura inteira (ou duplo clique)","fit the whole texture (or double-click)"],"skins.uv.export":["exportar PNG","export PNG"],"skins.uv.exportHint":["baixa a textura como PNG","download the texture as PNG"],"skins.uv.pick":["escolha uma textura na lista","pick a texture from the list"],"skins.uv.none":["este modelo não tem texturas","this model has no textures"],"skins.uv.hint":["roda: zoom · arrastar: mover · passar o mouse realça o triângulo no modelo","wheel: zoom · drag: pan · hovering highlights the triangle on the model"],"skins.flag.chrome":["chrome","chrome"],"skins.flag.additive":["aditivo","additive"],"skins.flag.masked":["masked","masked"],"skins.flag.fullbright":["fullbright","fullbright"],"skins.flag.flatshade":["flatshade","flatshade"],"skins.flag.nomips":["sem mipmap","no mipmaps"],"skins.flag.alpha":["alpha","alpha"],"skins.flag.remap":["remap","remap"],"skins.flagHint.chrome":["reflexo: a textura é um espelho esférico","reflection: the texture is a spherical mirror"],"skins.flagHint.additive":["soma a cor à cena (brilhos)","adds its color to the scene (glows)"],"skins.flagHint.masked":["o índice 255 da paleta é transparente","palette index 255 is transparent"],"skins.flagHint.fullbright":["sem iluminação","unlit"],"skins.flagHint.flatshade":["sombreamento faceado","flat shading"],"skins.flagHint.nomips":["sem mipmaps","no mipmaps"],"skins.flagHint.alpha":["textura com canal alpha","texture with an alpha channel"],"skins.flagHint.remap":["textura de cor de time: as faixas de cima e de baixo mudam com top/bottom","team color texture: the top and bottom ranges change with top/bottom"]},_m={locale:["pt-BR","en-US"],"nav.aria":["seção","section"],"nav.maps":["Mapas","Maps"],"nav.resources":["Recursos","Resources"],"tools.lang":["idioma (PT/EN)","language (PT/EN)"],"tools.theme":["alternar tema claro/escuro","toggle light/dark theme"],"common.close":["fechar","close"],"common.loading":["carregando…","loading…"],"common.yes":["sim","yes"],"common.no":["não","no"],"filter.search.label":["filtrar mapas","filter maps"],"filter.search.ph":["filtrar por nome, título, modo ou tag…","filter by name, title, mode or tag…"],"filter.mode":["modo de jogo","game mode"],"filter.mode.all":["todos os modos","all modes"],"filter.severity":["gravidade","severity"],"filter.severity.any":["qualquer situação","any status"],"filter.severity.critical":["com problema crítico","with a critical issue"],"filter.severity.warn":["com aviso","with a warning"],"filter.severity.clean":["sem problemas","no issues"],"filter.rule":["regra do diagnóstico","diagnostic rule"],"filter.rule.any":["qualquer regra","any rule"],"filter.tag":["tag","tag"],"filter.tag.any":["todas as tags","all tags"],"filter.fav":["só favoritos","favorites only"],"sort.label":["ordenação","sort order"],"sort.name":["nome","name"],"sort.size":["tamanho do arquivo","file size"],"sort.spawns":["spawns","spawns"],"sort.area":["área do mapa","map area"],"sort.problems":["problemas primeiro","problems first"],"slots.label":["slots","slots"],"slots.title":["slots do servidor — quantos jogadores o mapa precisa aguentar","server slots — how many players the map must hold"],"pick.button":["escolher pasta…","choose folder…"],"pick.title":["pasta com os .bsp","folder with the .bsp files"],"compare.button":["comparar","compare"],"compare.buttonN":["comparar ({0})","compare ({0})"],"audit.button":["auditar pasta","audit folder"],"audit.title":["roda o diagnóstico completo em todos os mapas da pasta","runs the full diagnosis on every map in the folder"],"gallery.empty":["Nenhum mapa carregado. Clique em <strong>escolher pasta…</strong> e aponte para a pasta <code>maps</code> do cstrike.","No maps loaded. Click <strong>choose folder…</strong> and point to the cstrike <code>maps</code> folder."],"gallery.noMatch":["Nenhum mapa bate com o filtro.","No map matches the filter."],"card.open":["abrir detalhes de {0}","open details of {0}"],"card.spawns":["spawns","spawns"],"card.entities":["entidades","entities"],"card.file":["arquivo","file"],"card.compare":["marcar para comparar","select to compare"],"card.compareAria":["comparar {0}","compare {0}"],"status.count":["{0} de {1} mapa(s)","{0} of {1} map(s)"],"status.count.problems":["{0} de {1} mapa(s) · {2} com aviso","{0} of {1} map(s) · {2} with warnings"],"status.reading":["lendo {0}…","reading {0}…"],"status.exported":["exportado para {0}","exported to {0}"],"mode.bomb":["de_ · bomba","de_ · bomb"],"mode.hostage":["cs_ · reféns","cs_ · hostages"],"mode.assassination":["as_ · VIP","as_ · VIP"],"mode.escape":["es_ · fuga","es_ · escape"],"mode.zombie":["zombie plague","zombie plague"],"mode.deathmatch":["deathmatch","deathmatch"],"mode.unknown":["indefinido","undefined"],"rule.de-sem-bomb-target":["de_ sem alvo de bomba","de_ without bomb target"],"rule.cs-sem-refem":["cs_ sem refém","cs_ without hostage"],"rule.cs-sem-resgate":["refém sem zona de resgate","hostage without rescue zone"],"rule.as-incompleto":["as_ incompleto","as_ incomplete"],"rule.prefixo-divergente":["prefixo divergente","prefix mismatch"],"rule.sem-spawn":["sem spawn","no spawn"],"rule.spawn-de-um-time-so":["spawn de um time só","one team's spawns only"],"rule.poucos-spawns":["poucos spawns","too few spawns"],"rule.fullbright":["fullbright","fullbright"],"rule.sem-buyzone":["sem buyzone","no buyzone"],"rule.mapa-pesado":["mapa pesado","heavy map"],"rule.wad-nao-declarado":["WAD não declarado","WAD not declared"],"rule.spawn-em-solido":["spawn em parede","spawn inside a wall"],"rule.sem-vis":["sem VIS (leak?)","no VIS (leak?)"],"rule.limite-motor":["limite do motor","engine limit"],"rule.wad-nao-encontrado":["WAD não encontrado","WAD not found"],"rule.textura-ausente":["textura ausente","missing texture"],"rule.recurso-ausente":["recurso ausente","missing resource"],"rule.erro-leitura":["erro de leitura","read error"],"mdl.pick":["escolher pasta do mod…","choose mod folder…"],"mdl.pickTitle":["pasta do mod (ou de models/)","mod folder (or models/)"],"mdl.dirsAria":["pastas com modelos","model folders"],"mdl.filesAria":["arquivos .mdl",".mdl files"],"mdl.noneFound":["Nenhum .mdl encontrado nessa pasta.","No .mdl found in that folder."],"mdl.emptyDir":["Pasta vazia.","Empty folder."],"mdl.decoding":["decodificando modelo…","decoding model…"],"mdl.sequence":["sequência","sequence"],"mdl.seqN":["sequência {0}","sequence {0}"],"mdl.play":["tocar","play"],"mdl.pause":["pausar","pause"],"mdl.playAria":["tocar animação","play animation"],"mdl.pauseAria":["pausar animação","pause animation"],"mdl.frame":["quadro","frame"],"mdl.speed":["velocidade","speed"],"mdl.skin":["skin","skin"],"mdl.skinN":["skin {0}","skin {0}"],"mdl.unavailable":["animação indisponível","animation unavailable"],"mdl.loop":["em loop","looping"],"mdl.once":["uma vez","plays once"],"detail.aria":["detalhes do mapa","map details"],"detail.reading":["lendo {0}…","reading {0}…"],"detail.exportSvg":["exportar planta (SVG)","export floor plan (SVG)"],"detail.polygons":["{0} polígonos desenhados","{0} polygons drawn"],"detail.diagnosis":["Diagnóstico","Diagnosis"],"detail.noIssues":["Nenhum problema conhecido","No known issues"],"detail.geometry":["Geometria","Geometry"],"detail.dimensions":["dimensões","dimensions"],"detail.units":["un","units"],"detail.faces":["faces","faces"],"detail.vertices":["vértices","vertices"],"detail.models":["modelos (brush entities)","models (brush entities)"],"detail.file":["arquivo","file"],"detail.textures":["Texturas","Textures"],"detail.texTotal":["total","total"],"detail.texEmbedded":["embutidas no BSP","embedded in the BSP"],"detail.sky":["céu","sky"],"detail.wads":["WADs declarados","declared WADs"],"detail.none":["nenhum","none"],"detail.topEntities":["Entidades mais usadas","Most used entities"],"detail.lumps":["O que pesa no arquivo","What weighs in the file"],"detail.texUsed":["{0} textura(s) usadas","{0} texture(s) used"],"view.label":["Modo de visualização","View mode"],"view.plan":["Planta","Plan"],"view.3d":["3D","3D"],"view.tex":["3D + texturas","3D + textures"],"viewer.loading":["montando cena 3D…","building 3D scene…"],"viewer.lightmaps":["luz (lightmaps)","lighting (lightmaps)"],"viewer.pvs":["corte por PVS","PVS culling"],"viewer.alpha":["texturas transparentes","transparent textures"],"viewer.fps":["primeira pessoa","first person"],"viewer.fpsExit":["sair (Esc)","exit (Esc)"],"viewer.fullscreen":["tela cheia","fullscreen"],"viewer.fullscreenExit":["sair da tela cheia","exit fullscreen"],"viewer.orbitHint":["arraste para girar · scroll para zoom","drag to rotate · scroll to zoom"],"viewer.fpsHint":["WASD mover · mouse olhar · Space/Ctrl sobe/desce","WASD move · mouse look · Space/Ctrl up/down"],"viewer.cam":["câmera {0} · yaw {1}°","camera {0} · yaw {1}°"],"viewer.tris":["{0} / {1} triângulos","{0} / {1} triangles"],"viewer.leaf":["folha {0}","leaf {0}"],"legend.ct":["spawn CT","CT spawn"],"legend.t":["spawn T","T spawn"],"legend.height":["altura (baixo → alto)","height (low → high)"],"note.title":["Notas e tags","Notes and tags"],"note.favorite":["favorito","favorite"],"note.tagPlaceholder":["nova tag…","new tag…"],"note.addTag":["adicionar","add"],"note.removeTag":["remover a tag {0}","remove tag {0}"],"note.note":["nota sobre o mapa","note about the map"],"note.notePlaceholder":["Anotações sobre o mapa (ficam salvas neste computador)…","Notes about the map (saved on this computer)…"],"res.title":["Recursos necessários (FastDL)","Required resources (FastDL)"],"res.summary":["O jogador baixa {0} arquivo(s), {1}. Ausentes no disco: {2}.","Players download {0} file(s), {1}. Missing on disk: {2}."],"res.export":["exportar lista de FastDL (.txt)","export FastDL list (.txt)"],"res.state.download":["baixar","download"],"res.state.shared":["do jogo base","base game"],"res.state.missing":["ausente","missing"],"res.kind.mapa":["mapa","map"],"res.kind.res":[".res",".res"],"res.kind.txt":["descrição","description"],"res.kind.overview":["overview","overview"],"res.kind.wad":["WAD","WAD"],"res.kind.sky":["céu","sky"],"res.kind.model":["modelo","model"],"res.kind.sprite":["sprite","sprite"],"res.kind.sound":["som","sound"],"res.kind.extra":["extra","extra"],"ent.title":["Entidades","Entities"],"ent.open":["Ver as {0} entidades (clique para localizar no 3D)","Browse the {0} entities (click to locate in 3D)"],"ent.search":["buscar por classe, nome ou valor…","search by class, name or value…"],"ent.count":["{0} de {1}","{0} of {1}"],"ent.go":["ver no 3D","show in 3D"],"ent.keys":["{0} chaves","{0} keys"],"ent.more":["… e mais {0}. Refine a busca.","… and {0} more. Narrow the search."],"radar.title":["Radar (overview)","Radar (overview)"],"radar.desc":["Vista de cima em tons de verde, no estilo do radar do CS. Exporta overviews/<mapa>.bmp, .png e .txt.","Top-down view in shades of green, CS radar style. Exports overviews/<map>.bmp, .png and .txt."],"radar.preview":["gerar prévia","generate preview"],"radar.export":["exportar para overviews/…","export to overviews/…"],"radar.alt":["radar de {0}","radar of {0}"],"radar.pickDir":["pasta do mod (onde fica overviews/)","mod folder (where overviews/ lives)"],"radar.done":["{0} arquivo(s) gravado(s) em {1}/overviews","{0} file(s) written to {1}/overviews"],"cmp.title":["Comparar {0} × {1}","Compare {0} × {1}"],"cmp.mode":["modo","mode"],"cmp.version":["versão do BSP","BSP version"],"cmp.spawns":["spawns","spawns"],"cmp.entities":["entidades","entities"],"cmp.fixed":["Problemas que sumiram (em B)","Issues gone (in B)"],"cmp.added":["Problemas novos (em B)","New issues (in B)"],"cmp.lumps":["Lumps que mudaram de tamanho","Lumps that changed size"],"cmp.ents":["Entidades que mudaram de quantidade","Entities whose count changed"],"cmp.noDiff":["Sem diferenças.","No differences."],"cmp.texOnly":["Texturas só em {0}","Textures only in {0}"],"cmp.wadOnly":["WADs só em {0}","WADs only in {0}"],"audit.title2":["Auditoria da pasta","Folder audit"],"audit.running":["Rodando o diagnóstico completo em todos os mapas…","Running the full diagnosis on every map…"],"audit.needFolder":["Escolha uma pasta de mapas antes de auditar.","Choose a maps folder before auditing."],"audit.maps":["mapas","maps"],"audit.critical":["críticos","critical"],"audit.warn":["com aviso","with warnings"],"audit.clean":["limpos","clean"],"audit.errors":["ilegíveis","unreadable"],"audit.dups":["grupos duplicados","duplicate groups"],"audit.exportMd":["exportar Markdown","export Markdown"],"audit.exportCsv":["exportar CSV","export CSV"],"audit.exportHtml":["exportar HTML","export HTML"],"audit.exportAgent":["exportar contexto p/ agentes","export agent context"],"audit.agentHint":["gera index.json, REPORT.md, fastdl.txt e AGENTS.md para agentes de IA (veja docs/MCP.md)","writes index.json, REPORT.md, fastdl.txt and AGENTS.md for AI agents (see docs/MCP.md)"],"audit.agentPick":["pasta de saída do contexto","context output folder"],"audit.agentDone":["contexto de {0} mapas exportado para {1}","context for {0} maps exported to {1}"],"report.title":["Auditoria do acervo de mapas","Map collection audit"],"report.folder":["Pasta","Folder"],"report.slots":["Slots","Slots"],"report.summary":["{0} mapa(s): {1} crítico(s), {2} com aviso, {3} limpo(s), {4} ilegível(is)","{0} map(s): {1} critical, {2} with warnings, {3} clean, {4} unreadable"],"report.duplicates":["Arquivos duplicados","Duplicate files"],"report.col.map":["Mapa","Map"],"report.col.mode":["Modo","Mode"],"report.col.size":["Tamanho","Size"],"report.col.spawns":["Spawns CT/T","Spawns CT/T"],"report.col.severity":["Gravidade","Severity"],"report.col.rule":["Regra","Rule"],"report.col.finding":["Achado","Finding"],"report.col.findings":["Achados","Findings"],...dm,...um,...gm,...vm,...xm,...hm,...lp,...pm,...fm,...mm},bm={"de-sem-bomb-target":{title:"de_ prefix without func_bomb_target",detail:"CS enters bomb mode from the file prefix, but there is nothing to plant on.",hint:"The round never ends by objective — only by time or elimination. Add func_bomb_target (or info_bomb_target), and an info_map_parameters if you want to tune the timing."},"cs-sem-refem":{title:"cs_ prefix without hostage_entity",detail:"Hostage-rescue map with no hostage at all.",hint:"Without hostage_entity there is no objective. Add the hostages and the matching func_hostage_rescue."},"cs-sem-resgate:warn":{title:"Hostages with no rescue zone and no CT spawn",detail:"{0} hostage(s), no rescue zone and no CT spawn.",hint:"GoldSrc rescues a hostage near any info_player_start — with no CT spawn the rescue has nowhere to converge."},"cs-sem-resgate:info":{title:"Hostages without an explicit rescue zone",detail:"{0} hostage(s), no func_/info_hostage_rescue.",hint:"Not an error: with no zone, the engine rescues a hostage within 256u of any CT spawn (official GoldSrc fallback)."},"as-incompleto":{title:"as_ prefix is incomplete",detail:"info_vip_start={0}, func_vip_safetyzone={1}",hint:"VIP mode needs both: a VIP spawn and at least one safe zone."},"prefixo-divergente":{title:"{0} entities in a {1} file",detail:"CS picks the mode from the file prefix, not from the content.",hint:"Rename the BSP to the right prefix, or the objective built into the map will never be used."},"sem-spawn":{title:"No spawn points",detail:"Neither info_player_start nor info_player_deathmatch.",hint:"Nobody can join. This BSP does not run on a server."},"spawn-de-um-time-so":{title:"Spawns for one team only",detail:"CT={0} · T={1}",hint:"The team without spawns cannot enter the game. In Zombie Plague maps this is sometimes intentional, but double-check."},"poucos-spawns":{title:"{0} spawns for {1} slots",detail:"CT={2} · T={3}",hint:"With more players than spawns the server stacks people on the same point (telefrags and an FPS drop at round start)."},fullbright:{title:"Map has no lightmap (fullbright)",detail:"The lighting lump is empty.",hint:"Either RAD was not run at compile time, or the map leaked. Visually it is that flat, shadowless look."},"sem-buyzone":{title:"Competitive map without func_buyzone",detail:"No buy zone found.",hint:"Without a buyzone players only get the starting pistol. In zombie maps this is usually intentional."},"mapa-pesado":{title:"{0} MB",detail:"Large map for players downloading from a public server.",hint:"Above ~8 MB many people give up mid-download. Check what dominates the lumps."},"wad-nao-declarado":{title:"{0} WAD texture(s), but the worldspawn lists none",detail:'The worldspawn "wad" key is empty.',hint:"Players without the right WAD see everything pink and black. Either embed the textures or declare the WAD."},"spawn-em-solido":{title:"{0} spawn(s) inside a wall or outside the map",detail:"First one at ({1}) — {2}.",hint:"The player spawns stuck. Move the info_player_* into playable space (and check that the map has not leaked)."},"sem-vis":{title:"No visibility (VIS) data",detail:"The visibility lump is empty in a map that has leaves.",hint:"Either the map leaked and VIS did not run, or it was compiled without VIS. Without it the engine draws everything all the time: FPS drops and the map gets heavier."},"limite-motor":{title:"Engine limits ({0} over)",detail:"{1}",hint:"Going over the cap makes the map fail to load or the server crash; near the cap, any edit can break it. Simplify brushes, merge entities or split the map."},"wad-nao-encontrado":{title:"No WAD found next to the map",detail:"Declared: {0}",hint:"WADs are looked up in the mod folder (the one containing maps/). Outside it the textures cannot be checked."},"textura-ausente":{title:"{0} texture(s) that no WAD found has",detail:"{1}",hint:"Players see pink and black on those faces. Ship the WAD that contains them, or embed the textures in the BSP."},"recurso-ausente":{title:"{0} referenced model(s)/sound(s)/sprite(s) missing",detail:"{1}",hint:"The map asks for these files and they are not in the mod folder. If they are base-game assets ignore this; if custom, they are missing from the server pack."}};let Eo="pt";function ym(n,e){return n==="pt"||n==="en"?n:(e??"pt").toLowerCase().startsWith("pt")?"pt":"en"}function cp(n){Eo=n,typeof document<"u"&&(document.documentElement.lang=n==="pt"?"pt-BR":"en")}function ra(){return Eo}function Kr(n,e){return n.replace(/\{(\d+)\}/g,(t,i)=>String(e[Number(i)]??""))}function d(n,...e){const t=_m[n];return t?Kr(t[Eo==="pt"?0:1],e):n}const Mm={bomb:"mode.bomb",hostage:"mode.hostage",assassination:"mode.assassination",escape:"mode.escape",zombie:"mode.zombie",deathmatch:"mode.deathmatch",unknown:"mode.unknown"};function qn(n){return d(Mm[n]??"mode.unknown")}function ja(n){if(Eo==="pt")return{title:n.title,detail:n.detail,hint:n.hint};const e=n.id==="cs-sem-resgate"?`${n.id}:${n.args[1]??"info"}`:n.id,t=bm[e];if(!t)return{title:n.title,detail:n.detail,hint:n.hint};const i=[...n.args];return n.id==="prefixo-divergente"&&(i[0]=qn(i[0]??"unknown"),i[1]=qn(i[1]??"unknown")),{title:Kr(t.title,i),detail:Kr(t.detail,i),hint:Kr(t.hint,i)}}function sd(n){return d(`rule.${n}`)}function wm(n=document){for(const e of n.querySelectorAll("[data-i18n]"))e.textContent=d(e.dataset.i18n);for(const e of n.querySelectorAll("[data-i18n-ph]"))e.setAttribute("placeholder",d(e.dataset.i18nPh));for(const e of n.querySelectorAll("[data-i18n-title]"))e.setAttribute("title",d(e.dataset.i18nTitle));for(const e of n.querySelectorAll("[data-i18n-aria]"))e.setAttribute("aria-label",d(e.dataset.i18nAria))}const dp={query:"",mode:"",sort:"name",severity:"",rule:"",tag:"",favoritesOnly:!1},Xd={critical:0,warn:1,info:2};function ad(n){return n.path.split(/[\\/]/).pop()??n.path}function Gl(n){return n.ct_spawns+n.t_spawns}function Yd(n){return n.bounds?n.bounds.size[0]*n.bounds.size[1]:0}function ro(n,e){const t=[...n.problems],i=Gl(n);return i>0&&i<e&&t.push({id:"poucos-spawns",severity:"warn"}),n.error&&t.push({id:"erro-leitura",severity:"critical"}),t.sort((s,a)=>Xd[s.severity]-Xd[a.severity])}function Wl(n,e){return ro(n,e).filter(t=>t.severity!=="info")}function Sm(n,e){const t=new Set;for(const i of n)for(const s of ro(i,e))t.add(s.id);return[...t].sort()}function Em(n){const e=new Set;for(const t of Object.values(n))for(const i of t.tags)e.add(i);return[...e].sort((t,i)=>t.localeCompare(i))}function Tm(n,e,t,i,s=a=>a.mode_label){const a=e.query.trim().toLowerCase(),r=n.filter(c=>{if(e.mode&&c.mode!==e.mode)return!1;const u=t[ad(c)];if(e.favoritesOnly&&!u?.favorite||e.tag&&!u?.tags.includes(e.tag))return!1;if(e.severity||e.rule){const h=ro(c,i);if(e.severity==="critical"&&!h.some(p=>p.severity==="critical")||e.severity==="warn"&&!h.some(p=>p.severity==="warn")||e.severity==="clean"&&h.some(p=>p.severity!=="info")||e.rule&&!h.some(p=>p.id===e.rule))return!1}return a?c.name.toLowerCase().includes(a)||(c.title??"").toLowerCase().includes(a)||s(c).toLowerCase().includes(a)||(u?.tags??[]).some(h=>h.toLowerCase().includes(a))||(u?.note??"").toLowerCase().includes(a):!0}),o=e.sort==="problems"?new Map(r.map(c=>[c,ro(c,i).reduce((u,h)=>u+(h.severity==="critical"?100:h.severity==="warn"?10:0),0)])):null,l=c=>o?.get(c)??0;return[...r].sort((c,u)=>{switch(e.sort){case"size":return u.file_size-c.file_size;case"spawns":return Gl(u)-Gl(c);case"area":return Yd(u)-Yd(c);case"problems":return l(u)-l(c)||c.name.localeCompare(u.name);default:return c.name.localeCompare(u.name)}})}function Am(n){return n.toLowerCase().replace(/[,;]+/g," ").trim().replace(/\s+/g,"-").slice(0,32).replace(/-+$/,"")}function Cm(){return{favorite:!1,tags:[],note:""}}function Rm(n){return!n.favorite&&n.tags.length===0&&n.note.trim()===""}function Gn(n){return n>=1024*1024?`${(n/1024/1024).toFixed(1)} MB`:n>=1024?`${Math.round(n/1024)} KB`:`${n} B`}const ql={critical:0,warn:1,info:2};function rd(n){const e={maps:n.rows.length,critical:0,warn:0,info:0,clean:0,errors:0,duplicates:n.duplicates.length};for(const t of n.rows){if(t.error){e.errors++;continue}const i=Ha(t);i==="critical"?e.critical++:i==="warn"?e.warn++:i==="info"?e.info++:e.clean++}return e}function Ha(n){let e=null;for(const t of n.findings)(e===null||ql[t.severity]<ql[e])&&(e=t.severity);return e}function To(n){const e=t=>t.error?-1:Ha(t)?ql[Ha(t)]:9;return[...n.rows].sort((t,i)=>e(t)-e(i)||t.name.localeCompare(i.name))}function qo(n){let e=String(n);return/^[=+\-@\t\r]/.test(e)&&(e=`'${e}`),/[",\n;]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function Lm(n){const t=[[d("report.col.map"),d("report.col.mode"),d("report.col.size"),d("report.col.spawns"),d("report.col.severity"),d("report.col.rule"),d("report.col.finding")].join(",")];for(const i of To(n)){const s=[i.name,qn(i.mode),Gn(i.file_size),`${i.ct_spawns} CT / ${i.t_spawns} T`];if(i.error)t.push([...s,"error","erro-leitura",i.error].map(qo).join(","));else if(i.findings.length===0)t.push([...s,"ok","",""].map(qo).join(","));else for(const a of i.findings)t.push([...s,a.severity,a.id,ja(a).title].map(qo).join(","))}return"\uFEFF"+t.join(`
`)+`
`}const up={critical:"✖",warn:"▲",info:"•"};function Pm(n){const e=rd(n),t=[];t.push(`# ${d("report.title")}`,""),t.push(`- ${d("report.folder")}: \`${n.dir}\``),t.push(`- ${d("report.slots")}: ${n.slots}`),t.push(`- ${d("report.summary",e.maps,e.critical,e.warn,e.clean,e.errors)}`,""),t.push(`| ${d("report.col.map")} | ${d("report.col.mode")} | ${d("report.col.size")} | ${d("report.col.spawns")} | ${d("report.col.findings")} |`),t.push("|---|---|---|---|---|");for(const i of To(n)){const s=i.error?`✖ ${i.error}`:i.findings.length===0?"✔":i.findings.map(a=>`${up[a.severity]} ${ja(a).title}`).join("<br>");t.push(`| \`${i.name}\` | ${qn(i.mode)} | ${Gn(i.file_size)} | ${i.ct_spawns}/${i.t_spawns} | ${s.replace(/\|/g,"\\|")} |`)}if(n.duplicates.length){t.push("",`## ${d("report.duplicates")}`,"");for(const i of n.duplicates)t.push(`- ${i.map(s=>`\`${s}\``).join(" = ")}`)}return t.join(`
`)+`
`}const dn=n=>n.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]??e);function Dm(n){const e=rd(n),t=To(n).map(s=>{const a=s.error?"critical":Ha(s)??"ok",r=s.error?`<li class="critical">✖ ${dn(s.error)}</li>`:s.findings.length===0?'<li class="ok">✔</li>':s.findings.map(o=>`<li class="${o.severity}">${up[o.severity]} ${dn(ja(o).title)} <code>${dn(o.id)}</code></li>`).join("");return`<tr class="${a}"><td><code>${dn(s.name)}</code></td><td>${dn(qn(s.mode))}</td><td>${Gn(s.file_size)}</td><td>${s.ct_spawns}/${s.t_spawns}</td><td><ul>${r}</ul></td></tr>`}).join(`
`),i=n.duplicates.length?`<h2>${dn(d("report.duplicates"))}</h2><ul>${n.duplicates.map(s=>`<li>${s.map(a=>`<code>${dn(a)}</code>`).join(" = ")}</li>`).join("")}</ul>`:"";return`<!doctype html>
<html lang="${ra()}"><head><meta charset="utf-8"><title>${dn(d("report.title"))}</title>
<style>
body{font:14px/1.5 system-ui,sans-serif;margin:2rem;color:#1b2430}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #d0d7de;padding:.35rem .6rem;text-align:left;vertical-align:top}
th{background:#f3f5f7}ul{margin:0;padding-left:1.1rem;list-style:none}li.critical{color:#b42318}li.warn{color:#9a6700}li.ok{color:#1a7f37}
tr.critical td:first-child{border-left:4px solid #b42318}tr.warn td:first-child{border-left:4px solid #bf8700}code{font-size:.85em}
</style></head><body>
<h1>${dn(d("report.title"))}</h1>
<p>${dn(d("report.folder"))}: <code>${dn(n.dir)}</code> · ${dn(d("report.slots"))}: ${n.slots}</p>
<p>${dn(d("report.summary",e.maps,e.critical,e.warn,e.clean,e.errors))}</p>
<table><thead><tr><th>${dn(d("report.col.map"))}</th><th>${dn(d("report.col.mode"))}</th><th>${dn(d("report.col.size"))}</th><th>${dn(d("report.col.spawns"))}</th><th>${dn(d("report.col.findings"))}</th></tr></thead>
<tbody>
${t}
</tbody></table>
${i}
</body></html>
`}function Im(n){return n.items.filter(e=>e.found&&!e.shared).map(e=>e.path).join(`
`).concat(`
`)}var Kd;(function(n){n.WINDOW_RESIZED="tauri://resize",n.WINDOW_MOVED="tauri://move",n.WINDOW_CLOSE_REQUESTED="tauri://close-requested",n.WINDOW_DESTROYED="tauri://destroyed",n.WINDOW_FOCUS="tauri://focus",n.WINDOW_BLUR="tauri://blur",n.WINDOW_SCALE_FACTOR_CHANGED="tauri://scale-change",n.WINDOW_THEME_CHANGED="tauri://theme-changed",n.WINDOW_CREATED="tauri://window-created",n.WINDOW_SUSPENDED="tauri://suspended",n.WINDOW_RESUMED="tauri://resumed",n.WEBVIEW_CREATED="tauri://webview-created",n.DRAG_ENTER="tauri://drag-enter",n.DRAG_OVER="tauri://drag-over",n.DRAG_DROP="tauri://drag-drop",n.DRAG_LEAVE="tauri://drag-leave"})(Kd||(Kd={}));async function km(n,e){window.__TAURI_EVENT_PLUGIN_INTERNALS__.unregisterListener(n,e),await dt("plugin:event|unlisten",{event:n,eventId:e})}async function Nm(n,e,t){var i;const s=(i=void 0)!==null&&i!==void 0?i:{kind:"Any"};return dt("plugin:event|listen",{event:n,target:s,handler:rm(e)}).then(a=>async()=>km(n,a))}var Zd;(function(n){n.Nsis="nsis",n.Msi="msi",n.Deb="deb",n.Rpm="rpm",n.AppImage="appimage",n.App="app"})(Zd||(Zd={}));async function Um(){return dt("plugin:app|version")}const hp=()=>dt("update_check"),pp=()=>dt("update_install");async function fp(){try{return await Um()}catch{return"dev"}}const mp=n=>Nm("update-progress",e=>n(e.payload));function gp(n){return n.total?Math.min(100,Math.round(n.downloaded/n.total*100)):null}function y(n){return n.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]??e)}function Ot(n,e){const t=n.querySelector(e);if(!t)throw new Error(`elemento ausente: ${e}`);return t}function od(n,e){if(e.key!=="Tab")return;const t=Array.from(n.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(a=>a.offsetParent!==null&&!a.disabled);if(!t.length)return;const i=t[0],s=t[t.length-1];e.shiftKey&&document.activeElement===i?(e.preventDefault(),s.focus()):!e.shiftKey&&document.activeElement===s&&(e.preventDefault(),i.focus())}const _s=()=>document.querySelector("#modal"),ld=()=>document.querySelector("#modal-scrim"),Fm=()=>document.querySelector("#modal-title"),Jd=()=>document.querySelector("#modal-body");let Xl=null,Yl=0,Kl=null;function vp(n){n.key==="Escape"?(n.stopPropagation(),$a()):od(_s(),n)}function Qa(n,e){const t=++Yl;return _s().hidden&&(Xl=document.activeElement),Kl=null,Fm().textContent=n,Jd().replaceChildren(),_s().hidden=!1,ld().hidden=!1,document.addEventListener("keydown",vp,!0),document.querySelector("#modal-close").focus(),{body:Jd(),alive:()=>t===Yl&&!_s().hidden}}function $a(){_s().hidden||(Yl++,_s().hidden=!0,ld().hidden=!0,document.removeEventListener("keydown",vp,!0),Kl?.(),Kl=null,Xl?.focus(),Xl=null)}function Om(){document.querySelector("#modal-close").addEventListener("click",$a),ld().addEventListener("click",$a)}function cd(){return!_s().hidden}async function xp(n){const{body:e}=Qa(d("settings.title")),t=await fp();e.innerHTML=`
    <section class="settings">
      <h3>${y(d("settings.general"))}</h3>
      <div class="set-row"><span>${y(d("settings.version"))}</span><strong id="set-version">v${y(t)}</strong></div>
      <div class="set-row"><span>${y(d("settings.language"))}</span><button id="set-lang" class="ghost">${y(n.langLabel())}</button></div>
      <div class="set-row"><span>${y(d("settings.theme"))}</span><button id="set-theme" class="ghost">${y(n.isDark()?d("settings.theme.dark"):d("settings.theme.light"))}</button></div>
      <h3>${y(d("settings.updates"))}</h3>
      <label class="set-row"><span>${y(d("settings.auto"))}</span><input id="set-auto" type="checkbox" ${n.autoUpdate()?"checked":""}></label>
      <div class="set-row"><button id="set-check" class="ghost">${y(d("settings.check"))}</button><span id="set-msg" class="dim" role="status" aria-live="polite"></span></div>
      <div id="set-notes" class="dim small" hidden></div>
      <progress id="set-bar" max="100" hidden></progress>
      <button id="set-install" hidden></button>
    </section>`;const i=u=>e.querySelector(`#${u}`),s=i("set-msg"),a=i("set-bar"),r=i("set-install"),o=i("set-check"),l=u=>{if(!u.available){s.textContent=d("update.upToDate",u.current);return}s.textContent=d("update.newBadge",u.latest),i("set-notes").textContent=u.notes,i("set-notes").hidden=!u.notes,r.textContent=d("settings.install",u.latest),r.hidden=!1,r.onclick=async()=>{r.disabled=o.disabled=!0,a.hidden=!1,a.removeAttribute("value");const h=await mp(p=>{const m=gp(p);if(p.done){s.textContent=d("update.verifying");return}m!==null&&(a.value=m);const v=d("update.downloading",u.latest,m===null?"":`${m}%`);s.textContent=v,n.setStatus(v)});try{await pp()}catch(p){s.textContent=d("update.failed",String(p)),n.setStatus(d("update.failed",String(p)),"error"),a.hidden=!0,r.disabled=o.disabled=!1}finally{h()}}},c=n.known();c&&l(c),o.onclick=async()=>{s.textContent=d("update.checking");try{l(await hp())}catch(u){s.textContent=d("update.failed",String(u))}},i("set-lang").onclick=async()=>{await n.toggleLang(),xp(n)},i("set-theme").onclick=async()=>{await n.toggleTheme(),i("set-theme").textContent=n.isDark()?d("settings.theme.dark"):d("settings.theme.light")},i("set-auto").onchange=u=>void n.setAutoUpdate(u.target.checked)}const St={last_dir:null,slots:32,lang:null,theme:null,auto_update:!0,annotations:{}};let vn=[];function Bm(n){vn=n}function zm(n){Object.assign(St,n),St.annotations??={}}async function fa(){try{await dt("save_settings",{settings:St})}catch{}}function wi(n){return St.annotations[ad(n)]??Cm()}async function Da(n,e){const t={...wi(n),...e},i=ad(n);return Rm(t)?delete St.annotations[i]:St.annotations[i]=t,await fa(),t}const jd={critical:"✖",warn:"▲",info:"•"};function Hm(n){const e=rd(n),t=To(n).map(s=>{const a=s.error?"critical":Ha(s)??"ok",r=s.error?`<li class="critical">${jd.critical} ${y(s.error)}</li>`:s.findings.length===0?'<li class="ok">✔</li>':s.findings.map(o=>`<li class="${o.severity}">${jd[o.severity]} ${y(ja(o).title)}</li>`).join("");return`<tr class="audit-${a}" data-path="${y(s.path)}">
        <td><button class="link audit-open" data-path="${y(s.path)}"><code>${y(s.name)}</code></button></td>
        <td>${y(qn(s.mode))}</td><td>${Gn(s.file_size)}</td>
        <td>${s.ct_spawns}/${s.t_spawns}</td><td><ul class="audit-findings">${r}</ul></td></tr>`}).join(""),i=n.duplicates.length?`<section><h3>${y(d("report.duplicates"))}</h3><ul>${n.duplicates.map(s=>`<li>${s.map(a=>`<code>${y(a.split(/[\\/]/).pop()??a)}</code>`).join(" = ")}</li>`).join("")}</ul></section>`:"";return`
    <div class="audit-totals">
      <span class="stat"><strong>${e.maps}</strong> ${y(d("audit.maps"))}</span>
      <span class="stat crit"><strong>${e.critical}</strong> ${y(d("audit.critical"))}</span>
      <span class="stat warn"><strong>${e.warn}</strong> ${y(d("audit.warn"))}</span>
      <span class="stat ok"><strong>${e.clean}</strong> ${y(d("audit.clean"))}</span>
      <span class="stat"><strong>${e.errors}</strong> ${y(d("audit.errors"))}</span>
      <span class="stat"><strong>${e.duplicates}</strong> ${y(d("audit.dups"))}</span>
    </div>
    <div class="audit-actions">
      <button class="ghost2" data-fmt="md">${y(d("audit.exportMd"))}</button>
      <button class="ghost2" data-fmt="csv">${y(d("audit.exportCsv"))}</button>
      <button class="ghost2" data-fmt="html">${y(d("audit.exportHtml"))}</button>
      <button class="ghost2" id="audit-agent" title="${y(d("audit.agentHint"))}">${y(d("audit.exportAgent"))}</button>
    </div>
    <div class="table-wrap"><table class="table audit-table">
      <thead><tr><th>${y(d("report.col.map"))}</th><th>${y(d("report.col.mode"))}</th><th>${y(d("report.col.size"))}</th><th>${y(d("report.col.spawns"))}</th><th>${y(d("report.col.findings"))}</th></tr></thead>
      <tbody>${t}</tbody>
    </table></div>
    ${i}`}const $m={md:{ext:"md",name:"Markdown",make:Pm},csv:{ext:"csv",name:"CSV",make:Lm},html:{ext:"html",name:"HTML",make:Dm}};async function Vm(n,e,t,i){const{body:s,alive:a}=Qa(d("audit.title2"));s.innerHTML=`<div class="loading">${y(d("audit.running"))}</div>`;let r;try{r=await dt("audit_folder",{dir:n,slots:e})}catch(o){a()&&(s.innerHTML=`<div class="loading error">${y(String(o))}</div>`);return}a()&&(s.innerHTML=Hm(r),s.querySelectorAll("[data-fmt]").forEach(o=>o.addEventListener("click",async()=>{const l=$m[o.dataset.fmt],c=await Vl({defaultPath:`audit.${l.ext}`,filters:[{name:l.name,extensions:[l.ext]}]});c&&(await dt("export_text",{target:c,content:l.make(r)}),i(d("status.exported",c)))})),s.querySelector("#audit-agent")?.addEventListener("click",async()=>{const o=await pa({directory:!0,multiple:!1,title:d("audit.agentPick")});if(typeof o=="string")try{const l=await dt("export_agent_context",{dir:n,out:o,slots:e});i(d("audit.agentDone",l.maps,l.out_dir))}catch(l){i(String(l),"error")}}),s.querySelectorAll(".audit-open").forEach(o=>o.addEventListener("click",()=>{$a(),t(o.dataset.path)})))}function Qd(n){const e=n.bounds;return e?`${Math.round(e.size[0])} × ${Math.round(e.size[1])} × ${Math.round(e.size[2])}`:"—"}function Js(n,e,t=String){if(n===e)return'<span class="dim">=</span>';const i=e-n;return`<span class="delta ${i>0?"up":"down"}">${i>0?"+":"−"}${y(t(Math.abs(i)))}</span>`}function ai(n,e,t,i=""){return`<tr class="${e===t?"":"diff"}"><th scope="row">${y(n)}</th><td>${y(e)}</td><td>${y(t)}</td><td>${i}</td></tr>`}function eu(n,e=String,t=14){if(!n.length)return`<p class="dim small">${y(d("cmp.noDiff"))}</p>`;const i=n.slice(0,t).map(a=>`<tr><td><code>${y(a.name)}</code></td><td>${y(e(a.a))}</td><td>${y(e(a.b))}</td><td>${Js(a.a,a.b,e)}</td></tr>`).join(""),s=n.length>t?`<p class="dim small">${y(d("ent.more",n.length-t))}</p>`:"";return`<table class="table cmp-table"><tbody>${i}</tbody></table>${s}`}function rr(n){return n.length?n.slice(0,40).map(e=>`<code>${y(e)}</code>`).join(" "):'<span class="dim small">—</span>'}function Gm(n){const e=new Set(n.a.findings.map(([r])=>r)),t=new Set(n.b.findings.map(([r])=>r)),i=[...e].filter(r=>!t.has(r)),s=[...t].filter(r=>!e.has(r)),a=r=>r.length?r.map(o=>`<span class="pill">${y(sd(o))}</span>`).join(" "):'<span class="dim small">—</span>';return`
    <table class="table cmp-table facts-table">
      <thead><tr><th></th><th><code>${y(n.a.name)}</code></th><th><code>${y(n.b.name)}</code></th><th>Δ</th></tr></thead>
      <tbody>
        ${ai(d("cmp.mode"),qn(n.a.mode),qn(n.b.mode))}
        ${ai(d("detail.file"),Gn(n.a.file_size),Gn(n.b.file_size),Js(n.a.file_size,n.b.file_size,Gn))}
        ${ai(d("cmp.version"),`v${n.a.bsp_version}`,`v${n.b.bsp_version}`)}
        ${ai(d("cmp.spawns"),`${n.a.ct_spawns} CT · ${n.a.t_spawns} T`,`${n.b.ct_spawns} CT · ${n.b.t_spawns} T`)}
        ${ai(d("cmp.entities"),String(n.a.entities),String(n.b.entities),Js(n.a.entities,n.b.entities))}
        ${ai(d("detail.faces"),String(n.a.faces),String(n.b.faces),Js(n.a.faces,n.b.faces))}
        ${ai(d("detail.vertices"),String(n.a.vertices),String(n.b.vertices),Js(n.a.vertices,n.b.vertices))}
        ${ai(d("detail.texTotal"),String(n.a.textures),String(n.b.textures),Js(n.a.textures,n.b.textures))}
        ${ai(d("detail.dimensions"),Qd(n.a),Qd(n.b))}
        ${ai("fullbright",n.a.fullbright?d("common.yes"):d("common.no"),n.b.fullbright?d("common.yes"):d("common.no"))}
      </tbody>
    </table>

    <div class="grid-2">
      <section><h3>${y(d("cmp.fixed"))}</h3><p>${a(i)}</p></section>
      <section><h3>${y(d("cmp.added"))}</h3><p>${a(s)}</p></section>
    </div>

    <section><h3>${y(d("cmp.lumps"))}</h3>${eu(n.lumps,Gn)}</section>
    <section><h3>${y(d("cmp.ents"))}</h3>${eu(n.entities)}</section>

    <div class="grid-2">
      <section><h3>${y(d("cmp.texOnly",n.a.name))}</h3><p class="chips">${rr(n.textures_only_a)}</p></section>
      <section><h3>${y(d("cmp.texOnly",n.b.name))}</h3><p class="chips">${rr(n.textures_only_b)}</p></section>
    </div>
    <div class="grid-2">
      <section><h3>${y(d("cmp.wadOnly",n.a.name))}</h3><p class="chips">${rr(n.wads_only_a)}</p></section>
      <section><h3>${y(d("cmp.wadOnly",n.b.name))}</h3><p class="chips">${rr(n.wads_only_b)}</p></section>
    </div>`}async function Wm(n,e,t){const{body:i,alive:s}=Qa(d("cmp.title",n.name,e.name));i.innerHTML=`<div class="loading">${y(d("common.loading"))}</div>`;try{const a=await dt("compare_maps",{a:n.path,b:e.path,slots:t});if(!s())return;i.innerHTML=Gm(a)}catch(a){if(!s())return;i.innerHTML=`<div class="loading error">${y(String(a))}</div>`}}function qm(n,e){const[t,i,s]=n,[a,,r]=e;let o=Math.atan2(-r,a)*180/Math.PI;return o<0&&(o+=360),Object.is(o,-0)&&(o=0),{x:t,y:s===0?0:-s,z:i,yaw:o}}function Xm(n){const e=t=>String(Math.round(t));return{pos:`${e(n.x)} ${e(n.y)} ${e(n.z)}`,yaw:e(n.yaw)}}function nn(n,e,t){return[n,t,-e]}const Ym=n=>n<0?0:n>1?1:n;function Km(n){const e=[26,42,71],t=[31,122,140],i=[242,193,78],s=Ym(n),[a,r,o]=s<.5?[e,t,s*2]:[t,i,(s-.5)*2];return[(a[0]+(r[0]-a[0])*o)/255,(a[1]+(r[1]-a[1])*o)/255,(a[2]+(r[2]-a[2])*o)/255]}function Zm(n){return Math.max(1024,Math.ceil(n/6))}function Zl(n,e){const t=n.texindex.length,i=n.lmUvs.length===t*6&&t>0,s=Math.max(1,n.zMax-n.zMin),a=new Map;for(let l=0;l<t;l++){const c=l*9,u=n.triFace[l]??-1,h=u>=0?n.faceModel?.[u]??0:0;let p;if(h>0)p=`${n.texindex[l]}|m${h}`;else{const v=(n.positions[c]+n.positions[c+3]+n.positions[c+6])/3,_=(n.positions[c+1]+n.positions[c+4]+n.positions[c+7])/3;p=`${n.texindex[l]}|${Math.floor(v/e)}|${Math.floor(_/e)}`}const m=a.get(p);m?m.tris.push(l):a.set(p,{tex:n.texindex[l],model:Math.max(0,h),tris:[l]})}const r=!!n.faceStyles&&n.faceStyles.length>=4,o=[];for(const{tex:l,model:c,tris:u}of a.values()){const h=u.length,p=new Float32Array(h*9),m=new Float32Array(h*6),v=i?new Float32Array(h*6):new Float32Array(0),_=new Float32Array(h*9),g=new Int32Array(h),w=r&&u.some(U=>Jm(n.faceStyles,n.triFace[U]??-1))?new Uint8Array(h*12):null;let E=1/0,M=1/0,C=1/0,T=-1/0,D=-1/0,x=-1/0;u.forEach((U,O)=>{const $=n.triFace[U]??-1;if(g[O]=$,w){const V=$>=0;for(let F=0;F<3;F++){w[O*12+F*4]=V?n.faceStyles[$*4]:0;for(let Q=1;Q<4;Q++)w[O*12+F*4+Q]=V?n.faceStyles[$*4+Q]:255}}for(let V=0;V<3;V++){const F=U*9+V*3,Q=n.positions[F],Z=n.positions[F+1],ie=n.positions[F+2],[pe,j,ne]=nn(Q,Z,ie),z=O*9+V*3;p[z]=pe,p[z+1]=j,p[z+2]=ne;const ve=Km((ie-n.zMin)/s);_[z]=ve[0],_[z+1]=ve[1],_[z+2]=ve[2],m[O*6+V*2]=n.uvs[U*6+V*2],m[O*6+V*2+1]=n.uvs[U*6+V*2+1],i&&(v[O*6+V*2]=n.lmUvs[U*6+V*2],v[O*6+V*2+1]=n.lmUvs[U*6+V*2+1]),E=Math.min(E,pe),T=Math.max(T,pe),M=Math.min(M,j),D=Math.max(D,j),C=Math.min(C,ne),x=Math.max(x,ne)}});const S=[(E+T)/2,(M+D)/2,(C+x)/2],L=Math.hypot(T-E,D-M,x-C)/2;o.push({textureIndex:l,positions:p,uvs:m,lmUvs:v,colors:_,triFace:g,center:S,radius:L,model:c,styles:w??new Uint8Array(0)})}return o}function Jm(n,e){if(e<0||e*4+3>=n.length)return!1;const t=e*4,i=n[t];return i===255?!1:i!==0||n[t+1]!==255||n[t+2]!==255||n[t+3]!==255}function tu(n,e,t){let i=0;for(let s=0;s<n.length;s++){const a=n[s];if(e&&a>=0&&!e(a))continue;const r=s*3;t[i++]=r,t[i++]=r+1,t[i++]=r+2}return i}function _p(n){const e=n.bounds,t=e?e.mins[2]:0,i=e?e.maxs[2]:1,s=e?Math.max(e.size[0],e.size[1]):4096;return{input:{positions:n.positions,uvs:n.uvs,lmUvs:n.lm_uvs,texindex:n.texindex,triFace:n.tri_face,zMin:t,zMax:i,faceModel:jm(n),faceStyles:n.face_styles?.length?Uint8Array.from(n.face_styles):void 0},cellSize:Zm(s)}}function jm(n){const e=n.brush_models;if(!e?.length)return;let t=-1;for(const s of n.tri_face)s>t&&(t=s);for(const s of e)t=Math.max(t,s.first_face+s.num_faces-1);const i=new Int32Array(t+1);for(const s of e){const a=Math.min(s.first_face+s.num_faces,i.length);for(let r=Math.max(0,s.first_face);r<a;r++)i[r]=s.model}return i}let js=null,Qm=1;function eg(){if(typeof Worker>"u")return null;if(js)return js;try{js=new Worker(new URL(""+new URL("geometry.worker-BevmU1x0.js",import.meta.url).href,import.meta.url),{type:"module"})}catch{js=null}return js}function tg(n){const{input:e,cellSize:t}=_p(n),i=eg();return i?new Promise(s=>{const a=Qm++,r=()=>s(Zl(e,t)),o=c=>{c.data.id===a&&(i.removeEventListener("message",o),i.removeEventListener("error",l),c.data.chunks?s(c.data.chunks):r())},l=()=>{i.removeEventListener("message",o),i.removeEventListener("error",l),js=null,r()};i.addEventListener("message",o),i.addEventListener("error",l),i.postMessage({id:a,input:e,cellSize:t})}):Promise.resolve(Zl(e,t))}const ng={entities:[],routes:[],counts:{},truncated:!1};function ig(n){return n.face_styles??=[],n.lightmap_layers??=[],n.lightstyles??=[],n.texture_anims??=[],n.brush_models??=[],n.scene??=ng,n.scene.entities??=[],n.scene.routes??=[],n}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dd="185",ia={ROTATE:0,DOLLY:1,PAN:2},ea={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},sg=0,nu=1,ag=2,Zr=1,rg=2,Ia=3,ns=0,xn=1,pn=2,Ti=0,Ai=1,ws=2,iu=3,su=4,og=5,fs=100,lg=101,cg=102,dg=103,ug=104,hg=200,pg=201,fg=202,mg=203,Jl=204,jl=205,gg=206,vg=207,xg=208,_g=209,bg=210,yg=211,Mg=212,wg=213,Sg=214,Ql=0,ec=1,tc=2,oa=3,nc=4,ic=5,sc=6,ac=7,bp=0,Eg=1,Tg=2,hi=0,yp=1,Mp=2,wp=3,Sp=4,Ep=5,Tp=6,Ap=7,Cp=300,Ss=301,la=302,Xo=303,Yo=304,Ao=306,Es=1e3,Ei=1001,rc=1002,sn=1003,Ag=1004,or=1005,fn=1006,Ko=1007,Zi=1008,Hn=1009,Rp=1010,Lp=1011,Va=1012,ud=1013,fi=1014,ni=1015,Li=1016,hd=1017,pd=1018,Ga=1020,Pp=35902,Dp=35899,Ip=1021,kp=1022,ii=1023,Pi=1026,gs=1027,fd=1028,md=1029,Ts=1030,gd=1031,vd=1033,Jr=33776,jr=33777,Qr=33778,eo=33779,oc=35840,lc=35841,cc=35842,dc=35843,uc=36196,hc=37492,pc=37496,fc=37488,mc=37489,oo=37490,gc=37491,vc=37808,xc=37809,_c=37810,bc=37811,yc=37812,Mc=37813,wc=37814,Sc=37815,Ec=37816,Tc=37817,Ac=37818,Cc=37819,Rc=37820,Lc=37821,Pc=36492,Dc=36494,Ic=36495,kc=36283,Nc=36284,lo=36285,Uc=36286,Cg=3200,co=0,Rg=1,Si="",$t="srgb",uo="srgb-linear",ho="linear",It="srgb",Cs=7680,au=519,Lg=512,Pg=513,Dg=514,xd=515,Ig=516,kg=517,_d=518,Ng=519,po=35044,fo=35048,ru="300 es",ui=2e3,Wa=2001;function Ug(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fg(){const n=qa("canvas");return n.style.display="block",n}const ou={};function mo(...n){const e="THREE."+n.shift();console.log(e,...n)}function Np(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=Np(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function yt(...n){n=Np(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function sa(...n){const e=n.join(" ");e in ou||(ou[e]=!0,rt(...n))}function Og(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Bg={[Ql]:ec,[tc]:sc,[nc]:ac,[oa]:ic,[ec]:Ql,[sc]:tc,[ac]:nc,[ic]:oa};class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ua=Math.PI/180,Fc=180/Math.PI;function es(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function zg(n,e){return(n%e+e)%e}function Zo(n,e,t){return(1-t)*n+t*e}function ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Hg={DEG2RAD:Ua};class nt{static{nt.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wn{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],p=a[r+0],m=a[r+1],v=a[r+2],_=a[r+3];if(h!==_||l!==p||c!==m||u!==v){let g=l*p+c*m+u*v+h*_;g<0&&(p=-p,m=-m,v=-v,_=-_,g=-g);let f=1-o;if(g<.9995){const w=Math.acos(g),E=Math.sin(w);f=Math.sin(f*w)/E,o=Math.sin(o*w)/E,l=l*f+p*o,c=c*f+m*o,u=u*f+v*o,h=h*f+_*o}else{l=l*f+p*o,c=c*f+m*o,u=u*f+v*o,h=h*f+_*o;const w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,a,r){const o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=a[r],p=a[r+1],m=a[r+2],v=a[r+3];return e[t]=o*v+u*h+l*m-c*p,e[t+1]=l*v+u*p+c*h-o*m,e[t+2]=c*v+u*m+o*p-l*h,e[t+3]=u*v-o*h-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(a/2),p=l(i/2),m=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=p*u*h+c*m*v,this._y=c*m*h-p*u*v,this._z=c*u*v+p*m*h,this._w=c*u*h-p*m*v;break;case"YXZ":this._x=p*u*h+c*m*v,this._y=c*m*h-p*u*v,this._z=c*u*v-p*m*h,this._w=c*u*h+p*m*v;break;case"ZXY":this._x=p*u*h-c*m*v,this._y=c*m*h+p*u*v,this._z=c*u*v+p*m*h,this._w=c*u*h-p*m*v;break;case"ZYX":this._x=p*u*h-c*m*v,this._y=c*m*h+p*u*v,this._z=c*u*v-p*m*h,this._w=c*u*h+p*m*v;break;case"YZX":this._x=p*u*h+c*m*v,this._y=c*m*h+p*u*v,this._z=c*u*v-p*m*h,this._w=c*u*h-p*m*v;break;case"XZY":this._x=p*u*h-c*m*v,this._y=c*m*h-p*u*v,this._z=c*u*v+p*m*h,this._w=c*u*h+p*m*v;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=i+o+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-i*c,this._z=a*u+r*c+i*l-s*o,this._w=r*u-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{static{H.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*i),u=2*(o*t-a*s),h=2*(a*i-r*t);return this.x=t+l*c+r*h-o*u,this.y=i+l*u+o*c-a*h,this.z=s+l*h+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jo.copy(this).projectOnVector(e),this.sub(Jo)}reflect(e){return this.sub(Jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jo=new H,lu=new Wn;class pt{static{pt.prototype.isMatrix3=!0}constructor(e,t,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c)}set(e,t,i,s,a,r,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],p=i[2],m=i[5],v=i[8],_=s[0],g=s[3],f=s[6],w=s[1],E=s[4],M=s[7],C=s[2],T=s[5],D=s[8];return a[0]=r*_+o*w+l*C,a[3]=r*g+o*E+l*T,a[6]=r*f+o*M+l*D,a[1]=c*_+u*w+h*C,a[4]=c*g+u*E+h*T,a[7]=c*f+u*M+h*D,a[2]=p*_+m*w+v*C,a[5]=p*g+m*E+v*T,a[8]=p*f+m*M+v*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-i*a*u+i*o*l+s*a*c-s*r*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*r-o*c,p=o*l-u*a,m=c*a-r*l,v=t*h+i*p+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*r)*_,e[3]=p*_,e[4]=(u*t-s*l)*_,e[5]=(s*a-o*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(r*t-i*a)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return sa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(e,t)),this}rotate(e){return sa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-e)),this}translate(e,t){return sa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jo=new pt,cu=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),du=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $g(){const n={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===It&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===It&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,a){return sa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,a)},toWorkingColorSpace:function(s,a){return sa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[uo]:{primaries:e,whitePoint:i,transfer:ho,toXYZ:cu,fromXYZ:du,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:It,toXYZ:cu,fromXYZ:du,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),n}const Mt=$g();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rs;class Vg{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rs===void 0&&(Rs=qa("canvas")),Rs.width=e.width,Rs.height=e.height;const s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=qa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ci(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gg=0;class bd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Qo(s[r].image)):a.push(Qo(s[r]))}else a=Qo(s);i.url=a}return t||(e.images[this.uuid]=i),i}}function Qo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vg.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}let Wg=0;const el=new H;class rn extends as{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,i=Ei,s=Ei,a=fn,r=Zi,o=ii,l=Hn,c=rn.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=es(),this.name="",this.source=new bd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(el).x}get height(){return this.source.getSize(el).y}get depth(){return this.source.getSize(el).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Cp;rn.DEFAULT_ANISOTROPY=1;class Wt{static{Wt.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a;const l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],m=l[5],v=l[9],_=l[2],g=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+_)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,M=(m+1)/2,C=(f+1)/2,T=(u+p)/4,D=(h+_)/4,x=(v+g)/4;return E>M&&E>C?E<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(E),s=T/i,a=D/i):M>C?M<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),i=T/s,a=x/s):C<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(C),i=D/a,s=x/a),this.set(i,s,a,t),this}let w=Math.sqrt((g-v)*(g-v)+(h-_)*(h-_)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(g-v)/w,this.y=(h-_)/w,this.z=(p-u)/w,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qg extends as{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},a=new rn(s),r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new bd(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends qg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Up extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xg extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class At{static{At.prototype.isMatrix4=!0}constructor(e,t,i,s,a,r,o,l,c,u,h,p,m,v,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,c,u,h,p,m,v,_,g)}set(e,t,i,s,a,r,o,l,c,u,h,p,m,v,_,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=a,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=m,f[7]=v,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ls.setFromMatrixColumn(e,0).length(),a=1/Ls.setFromMatrixColumn(e,1).length(),r=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const p=r*u,m=r*h,v=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+v*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=v+m*c,t[10]=r*l}else if(e.order==="YXZ"){const p=l*u,m=l*h,v=c*u,_=c*h;t[0]=p+_*o,t[4]=v*o-m,t[8]=r*c,t[1]=r*h,t[5]=r*u,t[9]=-o,t[2]=m*o-v,t[6]=_+p*o,t[10]=r*l}else if(e.order==="ZXY"){const p=l*u,m=l*h,v=c*u,_=c*h;t[0]=p-_*o,t[4]=-r*h,t[8]=v+m*o,t[1]=m+v*o,t[5]=r*u,t[9]=_-p*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){const p=r*u,m=r*h,v=o*u,_=o*h;t[0]=l*u,t[4]=v*c-m,t[8]=p*c+_,t[1]=l*h,t[5]=_*c+p,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){const p=r*l,m=r*c,v=o*l,_=o*c;t[0]=l*u,t[4]=_-p*h,t[8]=v*h+m,t[1]=h,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+v,t[10]=p-_*h}else if(e.order==="XZY"){const p=r*l,m=r*c,v=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+_,t[5]=r*u,t[9]=m*h-v,t[2]=v*h-m,t[6]=o*u,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yg,e,Kg)}lookAt(e,t,i){const s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),zi.crossVectors(i,Fn),zi.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),zi.crossVectors(i,Fn)),zi.normalize(),lr.crossVectors(Fn,zi),s[0]=zi.x,s[4]=lr.x,s[8]=Fn.x,s[1]=zi.y,s[5]=lr.y,s[9]=Fn.y,s[2]=zi.z,s[6]=lr.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],p=i[9],m=i[13],v=i[2],_=i[6],g=i[10],f=i[14],w=i[3],E=i[7],M=i[11],C=i[15],T=s[0],D=s[4],x=s[8],S=s[12],L=s[1],U=s[5],O=s[9],$=s[13],V=s[2],F=s[6],Q=s[10],Z=s[14],ie=s[3],pe=s[7],j=s[11],ne=s[15];return a[0]=r*T+o*L+l*V+c*ie,a[4]=r*D+o*U+l*F+c*pe,a[8]=r*x+o*O+l*Q+c*j,a[12]=r*S+o*$+l*Z+c*ne,a[1]=u*T+h*L+p*V+m*ie,a[5]=u*D+h*U+p*F+m*pe,a[9]=u*x+h*O+p*Q+m*j,a[13]=u*S+h*$+p*Z+m*ne,a[2]=v*T+_*L+g*V+f*ie,a[6]=v*D+_*U+g*F+f*pe,a[10]=v*x+_*O+g*Q+f*j,a[14]=v*S+_*$+g*Z+f*ne,a[3]=w*T+E*L+M*V+C*ie,a[7]=w*D+E*U+M*F+C*pe,a[11]=w*x+E*O+M*Q+C*j,a[15]=w*S+E*$+M*Z+C*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],m=e[14],v=e[3],_=e[7],g=e[11],f=e[15],w=l*m-c*p,E=o*m-c*h,M=o*p-l*h,C=r*m-c*u,T=r*p-l*u,D=r*h-o*u;return t*(_*w-g*E+f*M)-i*(v*w-g*C+f*T)+s*(v*E-_*C+f*D)-a*(v*M-_*T+g*D)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-i*(a*u-o*l)+s*(a*c-r*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],m=e[11],v=e[12],_=e[13],g=e[14],f=e[15],w=t*o-i*r,E=t*l-s*r,M=t*c-a*r,C=i*l-s*o,T=i*c-a*o,D=s*c-a*l,x=u*_-h*v,S=u*g-p*v,L=u*f-m*v,U=h*g-p*_,O=h*f-m*_,$=p*f-m*g,V=w*$-E*O+M*U+C*L-T*S+D*x;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/V;return e[0]=(o*$-l*O+c*U)*F,e[1]=(s*O-i*$-a*U)*F,e[2]=(_*D-g*T+f*C)*F,e[3]=(p*T-h*D-m*C)*F,e[4]=(l*L-r*$-c*S)*F,e[5]=(t*$-s*L+a*S)*F,e[6]=(g*M-v*D-f*E)*F,e[7]=(u*D-p*M+m*E)*F,e[8]=(r*O-o*L+c*x)*F,e[9]=(i*L-t*O-a*x)*F,e[10]=(v*T-_*M+f*w)*F,e[11]=(h*M-u*T-m*w)*F,e[12]=(o*S-r*U-l*x)*F,e[13]=(t*U-i*S+s*x)*F,e[14]=(_*E-v*C-g*w)*F,e[15]=(u*C-h*E+p*w)*F,this}scale(e){const t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,h=o+o,p=a*c,m=a*u,v=a*h,_=r*u,g=r*h,f=o*h,w=l*c,E=l*u,M=l*h,C=i.x,T=i.y,D=i.z;return s[0]=(1-(_+f))*C,s[1]=(m+M)*C,s[2]=(v-E)*C,s[3]=0,s[4]=(m-M)*T,s[5]=(1-(p+f))*T,s[6]=(g+w)*T,s[7]=0,s[8]=(v+E)*D,s[9]=(g-w)*D,s[10]=(1-(p+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Ls.set(s[0],s[1],s[2]).length();const o=Ls.set(s[4],s[5],s[6]).length(),l=Ls.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Qn.copy(this);const c=1/r,u=1/o,h=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=ui,l=!1){const c=this.elements,u=2*a/(t-e),h=2*a/(i-s),p=(t+e)/(t-e),m=(i+s)/(i-s);let v,_;if(l)v=a/(r-a),_=r*a/(r-a);else if(o===ui)v=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Wa)v=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=ui,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),p=-(t+e)/(t-e),m=-(i+s)/(i-s);let v,_;if(l)v=1/(r-a),_=r/(r-a);else if(o===ui)v=-2/(r-a),_=-(r+a)/(r-a);else if(o===Wa)v=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ls=new H,Qn=new At,Yg=new H(0,0,0),Kg=new H(1,1,1),zi=new H,lr=new H,Fn=new H,uu=new At,hu=new Wn;class is{constructor(e=0,t=0,i=0,s=is.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(bt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hu.setFromEuler(this),this.setFromQuaternion(hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}is.DEFAULT_ORDER="XYZ";class yd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zg=0;const pu=new H,Ps=new Wn,xi=new At,cr=new H,va=new H,Jg=new H,jg=new Wn,fu=new H(1,0,0),mu=new H(0,1,0),gu=new H(0,0,1),vu={type:"added"},Qg={type:"removed"},Ds={type:"childadded",child:null},tl={type:"childremoved",child:null};class Kt extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new H,t=new is,i=new Wn,s=new H(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new pt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(fu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cr.copy(e):cr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(va,cr,this.up):xi.lookAt(cr,va,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(xi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qg),tl.child=e,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,Jg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];a(e.shapes,h)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),h=r(e.shapes),p=r(e.skeletons),m=r(e.animations),v=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Kt.DEFAULT_UP=new H(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Yt extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ev={type:"move"};class nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),f=this._getHandJoint(c,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&p>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ev)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},dr={h:0,s:0,l:0};function il(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ot{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=zg(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=il(r,a,e+1/3),this.g=il(r,a,e),this.b=il(r,a,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function i(a){a!==void 0&&parseFloat(a)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){const i=Fp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return Mt.workingToColorSpace(yn.copy(this),e),Math.round(bt(yn.r*255,0,255))*65536+Math.round(bt(yn.g*255,0,255))*256+Math.round(bt(yn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(yn.copy(this),t);const i=yn.r,s=yn.g,a=yn.b,r=Math.max(i,s,a),o=Math.min(i,s,a);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case i:l=(s-a)/h+(s<a?6:0);break;case s:l=(a-i)/h+2;break;case a:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=$t){Mt.workingToColorSpace(yn.copy(this),e);const t=yn.r,i=yn.g,s=yn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(dr);const i=Zo(Hi.h,dr.h,t),s=Zo(Hi.s,dr.s,t),a=Zo(Hi.l,dr.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new ot;ot.NAMES=Fp;class Md{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ot(e),this.near=t,this.far=i}clone(){return new Md(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Co extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ei=new H,_i=new H,sl=new H,bi=new H,Is=new H,ks=new H,xu=new H,al=new H,rl=new H,ol=new H,ll=new Wt,cl=new Wt,dl=new Wt;class $n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){ei.subVectors(s,t),_i.subVectors(i,t),sl.subVectors(e,t);const r=ei.dot(ei),o=ei.dot(_i),l=ei.dot(sl),c=_i.dot(_i),u=_i.dot(sl),h=r*c-o*o;if(h===0)return a.set(0,0,0),null;const p=1/h,m=(c*l-o*u)*p,v=(r*u-o*l)*p;return a.set(1-m-v,v,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,bi.x),l.addScaledVector(r,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return ll.setScalar(0),cl.setScalar(0),dl.setScalar(0),ll.fromBufferAttribute(e,t),cl.fromBufferAttribute(e,i),dl.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(ll,a.x),r.addScaledVector(cl,a.y),r.addScaledVector(dl,a.z),r}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),_i.subVectors(e,t),ei.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),ei.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return $n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return $n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return $n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return $n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return $n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,a=this.c;let r,o;Is.subVectors(s,i),ks.subVectors(a,i),al.subVectors(e,i);const l=Is.dot(al),c=ks.dot(al);if(l<=0&&c<=0)return t.copy(i);rl.subVectors(e,s);const u=Is.dot(rl),h=ks.dot(rl);if(u>=0&&h<=u)return t.copy(s);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return r=l/(l-u),t.copy(i).addScaledVector(Is,r);ol.subVectors(e,a);const m=Is.dot(ol),v=ks.dot(ol);if(v>=0&&m<=v)return t.copy(a);const _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(i).addScaledVector(ks,o);const g=u*v-m*h;if(g<=0&&h-u>=0&&m-v>=0)return xu.subVectors(a,s),o=(h-u)/(h-u+(m-v)),t.copy(s).addScaledVector(xu,o);const f=1/(g+_+p);return r=_*f,o=p*f,t.copy(i).addScaledVector(Is,r).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Fi{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ti):ti.fromBufferAttribute(a,r),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ur.copy(i.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}const s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),hr.subVectors(this.max,xa),Ns.subVectors(e.a,xa),Us.subVectors(e.b,xa),Fs.subVectors(e.c,xa),$i.subVectors(Us,Ns),Vi.subVectors(Fs,Us),rs.subVectors(Ns,Fs);let t=[0,-$i.z,$i.y,0,-Vi.z,Vi.y,0,-rs.z,rs.y,$i.z,0,-$i.x,Vi.z,0,-Vi.x,rs.z,0,-rs.x,-$i.y,$i.x,0,-Vi.y,Vi.x,0,-rs.y,rs.x,0];return!ul(t,Ns,Us,Fs,hr)||(t=[1,0,0,0,1,0,0,0,1],!ul(t,Ns,Us,Fs,hr))?!1:(pr.crossVectors($i,Vi),t=[pr.x,pr.y,pr.z],ul(t,Ns,Us,Fs,hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const yi=[new H,new H,new H,new H,new H,new H,new H,new H],ti=new H,ur=new Fi,Ns=new H,Us=new H,Fs=new H,$i=new H,Vi=new H,rs=new H,xa=new H,hr=new H,pr=new H,os=new H;function ul(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){os.fromArray(n,a);const o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),u=i.dot(os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Jt=new H,fr=new nt;let tv=0;class Pt extends as{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=po,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ci(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ci(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ci(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ci(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array),a=kt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==po&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Op extends Pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Bp extends Pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Dt extends Pt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const nv=new Fi,_a=new H,hl=new H;class Di{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):nv.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);const t=_a.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(hl)),this.expandByPoint(_a.copy(e.center).sub(hl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let iv=0;const Yn=new At,pl=new Kt,Os=new H,On=new Fi,ba=new Fi,un=new H;class Tt extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ug(e)?Bp:Op)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new pt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,a=e.length;s<a;s++){const r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Dt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const a=t[i];On.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){const o=t[a];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(On.min,ba.min),On.expandByPoint(un),un.addVectors(On.max,ba.max),On.expandByPoint(un)):(On.expandByPoint(ba.min),On.expandByPoint(ba.max))}On.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)un.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(un));if(t)for(let a=0,r=t.length;a<r;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)un.fromBufferAttribute(o,c),l&&(Os.fromBufferAttribute(e,c),un.add(Os)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,a=t.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Pt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new H,l[x]=new H;const c=new H,u=new H,h=new H,p=new nt,m=new nt,v=new nt,_=new H,g=new H;function f(x,S,L){c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,L),p.fromBufferAttribute(a,x),m.fromBufferAttribute(a,S),v.fromBufferAttribute(a,L),u.sub(c),h.sub(c),m.sub(p),v.sub(p);const U=1/(m.x*v.y-v.x*m.y);isFinite(U)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(U),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(U),o[x].add(_),o[S].add(_),o[L].add(_),l[x].add(g),l[S].add(g),l[L].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let x=0,S=w.length;x<S;++x){const L=w[x],U=L.start,O=L.count;for(let $=U,V=U+O;$<V;$+=3)f(e.getX($+0),e.getX($+1),e.getX($+2))}const E=new H,M=new H,C=new H,T=new H;function D(x){C.fromBufferAttribute(s,x),T.copy(C);const S=o[x];E.copy(S),E.sub(C.multiplyScalar(C.dot(S))).normalize(),M.crossVectors(T,S);const U=M.dot(l[x])<0?-1:1;r.setXYZW(x,E.x,E.y,E.z,U)}for(let x=0,S=w.length;x<S;++x){const L=w[x],U=L.start,O=L.count;for(let $=U,V=U+O;$<V;$+=3)D(e.getX($+0)),D(e.getX($+1)),D(e.getX($+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const s=new H,a=new H,r=new H,o=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let p=0,m=e.count;p<m;p+=3){const v=e.getX(p+0),_=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),r.fromBufferAttribute(t,p+2),u.subVectors(r,a),h.subVectors(s,a),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u);let m=0,v=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let f=0;f<u;f++)p[v++]=c[m++]}return new Pt(p,u,h)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,h=c.length;u<h;u++){const p=c[u],m=e(p,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],h=a[c];for(let p=0,m=h.length;p<m;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sv{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=po,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new H;class go{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=ci(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ci(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ci(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ci(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ci(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),s=kt(s,this.array),a=kt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new go(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let av=0;class Oi extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Ai,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=jl,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=oa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(i.blending=this.blending),this.side!==ns&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jl&&(i.blendSrc=this.blendSrc),this.blendDst!==jl&&(i.blendDst=this.blendDst),this.blendEquation!==fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==oa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==au&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(t){const a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ta extends Oi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Bs;const ya=new H,zs=new H,Hs=new H,$s=new nt,Ma=new nt,zp=new At,mr=new H,wa=new H,gr=new H,_u=new nt,fl=new nt,bu=new nt;class na extends Kt{constructor(e=new ta){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Tt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sv(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new go(i,3,0,!1)),Bs.setAttribute("uv",new go(i,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new nt(.5,.5),this.count=1}raycast(e,t){e.camera===null&&yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),zp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Hs.z);const i=this.material.rotation;let s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));const r=this.center;vr(mr.set(-.5,-.5,0),Hs,r,zs,s,a),vr(wa.set(.5,-.5,0),Hs,r,zs,s,a),vr(gr.set(.5,.5,0),Hs,r,zs,s,a),_u.set(0,0),fl.set(1,0),bu.set(1,1);let o=e.ray.intersectTriangle(mr,wa,gr,!1,ya);if(o===null&&(vr(wa.set(-.5,.5,0),Hs,r,zs,s,a),fl.set(0,1),o=e.ray.intersectTriangle(mr,gr,wa,!1,ya),o===null))return;const l=e.ray.origin.distanceTo(ya);l<e.near||l>e.far||t.push({distance:l,point:ya.clone(),uv:$n.getInterpolation(ya,mr,wa,gr,_u,fl,bu,new nt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function vr(n,e,t,i,s,a){$s.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ma.x=a*$s.x-s*$s.y,Ma.y=s*$s.x+a*$s.y):Ma.copy($s),n.copy(e),n.x+=Ma.x,n.y+=Ma.y,n.applyMatrix4(zp)}const Mi=new H,ml=new H,xr=new H,Gi=new H,gl=new H,_r=new H,vl=new H;class er{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ml.copy(e).add(t).multiplyScalar(.5),xr.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(ml);const a=e.distanceTo(t)*.5,r=-this.direction.dot(xr),o=Gi.dot(this.direction),l=-Gi.dot(xr),c=Gi.lengthSq(),u=Math.abs(1-r*r);let h,p,m,v;if(u>0)if(h=r*l-o,p=r*o-l,v=a*u,h>=0)if(p>=-v)if(p<=v){const _=1/u;h*=_,p*=_,m=h*(h+r*p+2*o)+p*(r*h+p+2*l)+c}else p=a,h=Math.max(0,-(r*p+o)),m=-h*h+p*(p+2*l)+c;else p=-a,h=Math.max(0,-(r*p+o)),m=-h*h+p*(p+2*l)+c;else p<=-v?(h=Math.max(0,-(-r*a+o)),p=h>0?-a:Math.min(Math.max(-a,-l),a),m=-h*h+p*(p+2*l)+c):p<=v?(h=0,p=Math.min(Math.max(-a,-l),a),m=p*(p+2*l)+c):(h=Math.max(0,-(r*a+o)),p=h>0?a:Math.min(Math.max(-a,-l),a),m=-h*h+p*(p+2*l)+c);else p=r>0?-a:a,h=Math.max(0,-(r*p+o)),m=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ml).addScaledVector(xr,p),m}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);const i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,a=e.radius*e.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),u>=0?(a=(e.min.y-p.y)*u,r=(e.max.y-p.y)*u):(a=(e.max.y-p.y)*u,r=(e.min.y-p.y)*u),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,a){gl.subVectors(t,e),_r.subVectors(i,e),vl.crossVectors(gl,_r);let r=this.direction.dot(vl),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Gi.subVectors(this.origin,e);const l=o*this.direction.dot(_r.crossVectors(Gi,_r));if(l<0)return null;const c=o*this.direction.dot(gl.cross(Gi));if(c<0||l+c>r)return null;const u=-o*Gi.dot(vl);return u<0?null:this.at(u/r,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yu=new At,ls=new er,br=new Di,Mu=new H,yr=new H,Mr=new H,wr=new H,xl=new H,Sr=new H,wu=new H,Er=new H;class Ut extends Kt{constructor(e=new Tt,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(a&&o){Sr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],h=a[l];u!==0&&(xl.fromBufferAttribute(h,e),r?Sr.addScaledVector(xl,u):Sr.addScaledVector(xl.sub(t),u))}t.add(Sr)}return t}raycast(e,t){const i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(a),ls.copy(e.ray).recast(e.near),!(br.containsPoint(ls.origin)===!1&&(ls.intersectSphere(br,Mu)===null||ls.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(yu.copy(a).invert(),ls.copy(e.ray).applyMatrix4(yu),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let s;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,p=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,_=p.length;v<_;v++){const g=p[v],f=r[g.materialIndex],w=Math.max(g.start,m.start),E=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let M=w,C=E;M<C;M+=3){const T=o.getX(M),D=o.getX(M+1),x=o.getX(M+2);s=Tr(this,f,e,i,c,u,h,T,D,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=v,f=_;g<f;g+=3){const w=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);s=Tr(this,r,e,i,c,u,h,w,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,_=p.length;v<_;v++){const g=p[v],f=r[g.materialIndex],w=Math.max(g.start,m.start),E=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=w,C=E;M<C;M+=3){const T=M,D=M+1,x=M+2;s=Tr(this,f,e,i,c,u,h,T,D,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let g=v,f=_;g<f;g+=3){const w=g,E=g+1,M=g+2;s=Tr(this,r,e,i,c,u,h,w,E,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function rv(n,e,t,i,s,a,r,o){let l;if(e.side===xn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===ns,o),l===null)return null;Er.copy(o),Er.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Er);return c<t.near||c>t.far?null:{distance:c,point:Er.clone(),object:n}}function Tr(n,e,t,i,s,a,r,o,l,c){n.getVertexPosition(o,yr),n.getVertexPosition(l,Mr),n.getVertexPosition(c,wr);const u=rv(n,e,t,i,yr,Mr,wr,wu);if(u){const h=new H;$n.getBarycoord(wu,yr,Mr,wr,h),s&&(u.uv=$n.getInterpolatedAttribute(s,o,l,c,h,new nt)),a&&(u.uv1=$n.getInterpolatedAttribute(a,o,l,c,h,new nt)),r&&(u.normal=$n.getInterpolatedAttribute(r,o,l,c,h,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new H,materialIndex:0};$n.getNormal(yr,Mr,wr,p.normal),u.face=p,u.barycoord=h}return u}class wd extends rn{constructor(e=null,t=1,i=1,s,a,r,o,l,c=sn,u=sn,h,p){super(null,r,o,l,c,u,s,a,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Su extends Pt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vs=new At,Eu=new At,Ar=[],Tu=new Fi,ov=new At,Sa=new Ut,Ea=new Di;class lv extends Ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Su(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ov)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),Tu.copy(e.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Tu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Vs),Ea.copy(e.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(i),e.ray.intersectsSphere(Ea)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,Vs),Eu.multiplyMatrices(i,Vs),Sa.matrixWorld=Eu,Sa.raycast(e,Ar);for(let r=0,o=Ar.length;r<o;r++){const l=Ar[r];l.instanceId=a,l.object=this,t.push(l)}Ar.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Su(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new wd(new Float32Array(s*this.count),s,this.count,fd,ni));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=s*e;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _l=new H,cv=new H,dv=new pt;class qi{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=_l.subVectors(i,t).cross(cv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(_l),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||dv.getNormalMatrix(e),s=this.coplanarPoint(_l).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cs=new Di,uv=new nt(.5,.5),Cr=new H;class Ro{constructor(e=new qi,t=new qi,i=new qi,s=new qi,a=new qi,r=new qi){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){const s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],h=a[5],p=a[6],m=a[7],v=a[8],_=a[9],g=a[10],f=a[11],w=a[12],E=a[13],M=a[14],C=a[15];if(s[0].setComponents(c-r,m-u,f-v,C-w).normalize(),s[1].setComponents(c+r,m+u,f+v,C+w).normalize(),s[2].setComponents(c+o,m+h,f+_,C+E).normalize(),s[3].setComponents(c-o,m-h,f-_,C-E).normalize(),i)s[4].setComponents(l,p,g,M).normalize(),s[5].setComponents(c-l,m-p,f-g,C-M).normalize();else if(s[4].setComponents(c-l,m-p,f-g,C-M).normalize(),t===ui)s[5].setComponents(c+l,m+p,f+g,C+M).normalize();else if(t===Wa)s[5].setComponents(l,p,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);const t=uv.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mi extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vo=new H,xo=new H,Au=new At,Ta=new er,Rr=new Di,bl=new H,Cu=new H;class Lo extends Kt{constructor(e=new Tt,t=new mi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)vo.fromBufferAttribute(t,s-1),xo.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=vo.distanceTo(xo);e.setAttribute("lineDistance",new Dt(i,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rr.copy(i.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=a,e.ray.intersectsSphere(Rr)===!1)return;Au.copy(s).invert(),Ta.copy(e.ray).applyMatrix4(Au);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const m=Math.max(0,r.start),v=Math.min(u.count,r.start+r.count);for(let _=m,g=v-1;_<g;_+=c){const f=u.getX(_),w=u.getX(_+1),E=Lr(this,e,Ta,l,f,w,_);E&&t.push(E)}if(this.isLineLoop){const _=u.getX(v-1),g=u.getX(m),f=Lr(this,e,Ta,l,_,g,v-1);f&&t.push(f)}}else{const m=Math.max(0,r.start),v=Math.min(p.count,r.start+r.count);for(let _=m,g=v-1;_<g;_+=c){const f=Lr(this,e,Ta,l,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=Lr(this,e,Ta,l,v-1,m,v-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Lr(n,e,t,i,s,a,r){const o=n.geometry.attributes.position;if(vo.fromBufferAttribute(o,s),xo.fromBufferAttribute(o,a),t.distanceSqToSegment(vo,xo,bl,Cu)>i)return;bl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(bl);if(!(c<e.near||c>e.far))return{distance:c,point:Cu.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Ru=new H,Lu=new H;class bs extends Lo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)Ru.fromBufferAttribute(t,s),Lu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Ru.distanceTo(Lu);e.setAttribute("lineDistance",new Dt(i,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Hp extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Pu=new At,Oc=new er,Pr=new Di,Dr=new H;class hv extends Kt{constructor(e=new Tt,t=new Hp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=a,e.ray.intersectsSphere(Pr)===!1)return;Pu.copy(s).invert(),Oc.copy(e.ray).applyMatrix4(Pu);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const p=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let v=p,_=m;v<_;v++){const g=c.getX(v);Dr.fromBufferAttribute(h,g),Du(Dr,g,l,s,e,t,this)}}else{const p=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let v=p,_=m;v<_;v++)Dr.fromBufferAttribute(h,v),Du(Dr,v,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Du(n,e,t,i,s,a,r){const o=Oc.distanceSqToPoint(n);if(o<t){const l=new H;Oc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class $p extends rn{constructor(e=[],t=Ss,i,s,a,r,o,l,c,u){super(e,t,i,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Po extends rn{constructor(e,t,i,s,a,r,o,l,c){super(e,t,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ca extends rn{constructor(e,t,i=fi,s,a,r,o=sn,l=sn,c,u=Pi,h=1){if(u!==Pi&&u!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:h};super(p,s,a,r,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class pv extends ca{constructor(e,t=fi,i=Ss,s,a,r=sn,o=sn,l,c=Pi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,a,r,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vp extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ma extends Tt{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],u=[],h=[];let p=0,m=0;v("z","y","x",-1,-1,i,t,e,r,a,0),v("z","y","x",1,-1,i,t,-e,r,a,1),v("x","z","y",1,1,e,i,t,s,r,2),v("x","z","y",1,-1,e,i,-t,s,r,3),v("x","y","z",1,-1,e,t,i,s,a,4),v("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2));function v(_,g,f,w,E,M,C,T,D,x,S){const L=M/D,U=C/x,O=M/2,$=C/2,V=T/2,F=D+1,Q=x+1;let Z=0,ie=0;const pe=new H;for(let j=0;j<Q;j++){const ne=j*U-$;for(let z=0;z<F;z++){const ve=z*L-O;pe[_]=ve*w,pe[g]=ne*E,pe[f]=V,c.push(pe.x,pe.y,pe.z),pe[_]=0,pe[g]=0,pe[f]=T>0?1:-1,u.push(pe.x,pe.y,pe.z),h.push(z/D),h.push(1-j/x),Z+=1}}for(let j=0;j<x;j++)for(let ne=0;ne<D;ne++){const z=p+ne+F*j,ve=p+ne+F*(j+1),W=p+(ne+1)+F*(j+1),ee=p+(ne+1)+F*j;l.push(z,ve,ee),l.push(ve,W,ee),ie+=6}o.addGroup(m,ie,S),m+=ie,p+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sd extends Tt{constructor(e=1,t=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const u=[],h=[],p=[],m=[];let v=0;const _=[],g=i/2;let f=0;w(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(p,3)),this.setAttribute("uv",new Dt(m,2));function w(){const M=new H,C=new H;let T=0;const D=(t-e)/i;for(let x=0;x<=a;x++){const S=[],L=x/a,U=L*(t-e)+e;for(let O=0;O<=s;O++){const $=O/s,V=$*l+o,F=Math.sin(V),Q=Math.cos(V);C.x=U*F,C.y=-L*i+g,C.z=U*Q,h.push(C.x,C.y,C.z),M.set(F,D,Q).normalize(),p.push(M.x,M.y,M.z),m.push($,1-L),S.push(v++)}_.push(S)}for(let x=0;x<s;x++)for(let S=0;S<a;S++){const L=_[S][x],U=_[S+1][x],O=_[S+1][x+1],$=_[S][x+1];(e>0||S!==0)&&(u.push(L,U,$),T+=3),(t>0||S!==a-1)&&(u.push(U,O,$),T+=3)}c.addGroup(f,T,0),f+=T}function E(M){const C=v,T=new nt,D=new H;let x=0;const S=M===!0?e:t,L=M===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,g*L,0),p.push(0,L,0),m.push(.5,.5),v++;const U=v;for(let O=0;O<=s;O++){const V=O/s*l+o,F=Math.cos(V),Q=Math.sin(V);D.x=S*Q,D.y=g*L,D.z=S*F,h.push(D.x,D.y,D.z),p.push(0,L,0),T.x=F*.5+.5,T.y=Q*.5*L+.5,m.push(T.x,T.y),v++}for(let O=0;O<s;O++){const $=C+O,V=U+O;M===!0?u.push(V,V+1,$):u.push(V+1,V,$),x+=3}c.addGroup(f,x,M===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sd(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Do extends Sd{constructor(e=1,t=1,i=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,e,t,i,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Do(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Ir=new H,kr=new H,yl=new H,Nr=new $n;class fv extends Tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),a=Math.cos(Ua*t),r=e.getIndex(),o=e.getAttribute("position"),l=r?r.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),p={},m=[];for(let v=0;v<l;v+=3){r?(c[0]=r.getX(v),c[1]=r.getX(v+1),c[2]=r.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);const{a:_,b:g,c:f}=Nr;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Nr.getNormal(yl),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let w=0;w<3;w++){const E=(w+1)%3,M=h[w],C=h[E],T=Nr[u[w]],D=Nr[u[E]],x=`${M}_${C}`,S=`${C}_${M}`;S in p&&p[S]?(yl.dot(p[S].normal)<=a&&(m.push(T.x,T.y,T.z),m.push(D.x,D.y,D.z)),p[S]=null):x in p||(p[x]={index0:c[w],index1:c[E],normal:yl.clone()})}}for(const v in p)if(p[v]){const{index0:_,index1:g}=p[v];Ir.fromBufferAttribute(o,_),kr.fromBufferAttribute(o,g),m.push(Ir.x,Ir.y,Ir.z),m.push(kr.x,kr.y,kr.z)}this.setAttribute("position",new Dt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Io extends Tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,p=t/l,m=[],v=[],_=[],g=[];for(let f=0;f<u;f++){const w=f*p-r;for(let E=0;E<c;E++){const M=E*h-a;v.push(M,-w,0),_.push(0,0,1),g.push(E/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){const E=w+c*f,M=w+c*(f+1),C=w+1+c*(f+1),T=w+1+c*f;m.push(E,M,T),m.push(M,C,T)}this.setIndex(m),this.setAttribute("position",new Dt(v,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Io(e.width,e.height,e.widthSegments,e.heightSegments)}}class ts extends Tt{constructor(e=1,t=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new H,p=new H,m=[],v=[],_=[],g=[];for(let f=0;f<=i;f++){const w=[],E=f/i,M=r+E*o,C=e*Math.cos(M),T=Math.sqrt(e*e-C*C);let D=0;f===0&&r===0?D=.5/t:f===i&&l===Math.PI&&(D=-.5/t);for(let x=0;x<=t;x++){const S=x/t,L=s+S*a;h.x=-T*Math.cos(L),h.y=C,h.z=T*Math.sin(L),v.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),g.push(S+D,1-E),w.push(c++)}u.push(w)}for(let f=0;f<i;f++)for(let w=0;w<t;w++){const E=u[f][w+1],M=u[f][w],C=u[f+1][w],T=u[f+1][w+1];(f!==0||r>0)&&m.push(E,M,T),(f!==i-1||l<Math.PI)&&m.push(M,C,T)}this.setIndex(m),this.setAttribute("position",new Dt(v,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ed extends Tt{constructor(e=1,t=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],p=new H,m=new H,v=new H;for(let _=0;_<=i;_++){const g=r+_/i*o;for(let f=0;f<=s;f++){const w=f/s*a;m.x=(e+t*Math.cos(g))*Math.cos(w),m.y=(e+t*Math.cos(g))*Math.sin(w),m.z=t*Math.sin(g),c.push(m.x,m.y,m.z),p.x=e*Math.cos(w),p.y=e*Math.sin(w),v.subVectors(m,p).normalize(),u.push(v.x,v.y,v.z),h.push(f/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){const f=(s+1)*_+g-1,w=(s+1)*(_-1)+g-1,E=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(f,w,M),l.push(w,E,M)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ed(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function da(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Iu(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){const a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Tn(n){const e={};for(let t=0;t<n.length;t++){const i=da(n[t]);for(const s in i)e[s]=i[s]}return e}function Iu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mv(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gp(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const gv={clone:da,merge:Tn};var vv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vv,this.fragmentShader=xv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=mv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(s.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new At().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class _v extends gi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Wp extends Oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class bv extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yv extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mv extends Oi{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ot(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=co,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Ml={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ku(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ku(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ku(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class wv{constructor(e,t,i){const s=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){const m=c[h],v=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Sv=new wv;class Td{constructor(e){this.manager=e!==void 0?e:Sv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Td.DEFAULT_MATERIAL_NAME="__DEFAULT";const Gs=new WeakMap;class Ev extends Td{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,r=Ml.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let h=Gs.get(r);h===void 0&&(h=[],Gs.set(r,h)),h.push({onLoad:t,onError:s})}return r}const o=qa("img");function l(){u(),t&&t(this);const h=Gs.get(this)||[];for(let p=0;p<h.length;p++){const m=h[p];m.onLoad&&m.onLoad(this)}Gs.delete(this),a.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ml.remove(`image:${e}`);const p=Gs.get(this)||[];for(let m=0;m<p.length;m++){const v=p[m];v.onError&&v.onError(h)}Gs.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ml.add(`image:${e}`,o),a.manager.itemStart(e),o.src=e,o}}class ko extends Td{constructor(e){super(e)}load(e,t,i,s){const a=new rn,r=new Ev(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}}class Ad extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class qp extends Ad{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const wl=new At,Nu=new H,Uu=new H;class Tv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ro,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nu),Uu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uu),t.updateMatrixWorld(),wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wl,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Wa||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ur=new H,Fr=new Wn,ri=new H;class Xp extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ur,Fr,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ur,Fr,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ur,Fr,ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new H,Fu=new nt,Ou=new nt;class An extends Xp{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fc*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Fu,Ou),t.subVectors(Ou,Fu)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Cd extends Xp{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Av extends Tv{constructor(){super(new Cd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class _o extends Ad{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Av}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Yp extends Ad{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ws=-90,qs=1;class Cv extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(Ws,qs,e,t);s.layers=this.layers,this.add(s);const a=new An(Ws,qs,e,t);a.layers=this.layers,this.add(a);const r=new An(Ws,qs,e,t);r.layers=this.layers,this.add(r);const o=new An(Ws,qs,e,t);o.layers=this.layers,this.add(o);const l=new An(Ws,qs,e,t);l.layers=this.layers,this.add(l);const c=new An(Ws,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(const c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,p,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Rv extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Bu=new At;class Kp{constructor(e,t,i=0,s=1/0){this.ray=new er(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new yd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(e,t=!0,i=[]){return Bc(e,this,i,t),i.sort(zu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Bc(e[s],this,i,t);return i.sort(zu),i}}function zu(n,e){return n.distance-e.distance}function Bc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const a=n.children;for(let r=0,o=a.length;r<o;r++)Bc(a[r],e,t,!0)}}class Lv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,rt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class Hu{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=bt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(bt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Zp{static{Zp.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}}class Pv extends bs{constructor(e=10,t=10,i=4473924,s=8947848){i=new ot(i),s=new ot(s);const a=t/2,r=e/t,o=e/2,l=[],c=[];for(let p=0,m=0,v=-o;p<=t;p++,v+=r){l.push(-o,0,v,o,0,v),l.push(v,0,-o,v,0,o);const _=p===a?i:s;_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3}const u=new Tt;u.setAttribute("position",new Dt(l,3)),u.setAttribute("color",new Dt(c,3));const h=new mi({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const $u=new H;let Or,Sl;class Dv extends Kt{constructor(e=new H(0,0,1),t=new H(0,0,0),i=1,s=16776960,a=i*.2,r=a*.2){super(),this.type="ArrowHelper",Or===void 0&&(Or=new Tt,Or.setAttribute("position",new Dt([0,0,0,0,1,0],3)),Sl=new Do(.5,1,5,1),Sl.translate(0,-.5,0)),this.position.copy(t),this.line=new Lo(Or,new mi({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ut(Sl,new jt({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,a,r)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{$u.set(e.z,0,-e.x).normalize();const t=Math.acos(e.y);this.quaternion.setFromAxisAngle($u,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class Iv extends bs{constructor(e=1){const t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new Tt;s.setAttribute("position",new Dt(t,3)),s.setAttribute("color",new Dt(i,3));const a=new mi({vertexColors:!0,toneMapped:!1});super(s,a),this.type="AxesHelper"}setColors(e,t,i){const s=new ot,a=this.geometry.attributes.color.array;return s.set(e),s.toArray(a,0),s.toArray(a,3),s.set(t),s.toArray(a,6),s.toArray(a,9),s.set(i),s.toArray(a,12),s.toArray(a,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class kv extends as{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){rt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Vu(n,e,t,i){const s=Nv(i);switch(t){case Ip:return n*e;case fd:return n*e/s.components*s.byteLength;case md:return n*e/s.components*s.byteLength;case Ts:return n*e*2/s.components*s.byteLength;case gd:return n*e*2/s.components*s.byteLength;case kp:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case vd:return n*e*4/s.components*s.byteLength;case Jr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qr:case eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:case dc:return Math.max(n,16)*Math.max(e,8)/4;case oc:case cc:return Math.max(n,8)*Math.max(e,8)/2;case uc:case hc:case fc:case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pc:case oo:case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Dc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kc:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case lo:case Uc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nv(n){switch(n){case Hn:case Rp:return{byteLength:1,components:1};case Va:case Lp:case Li:return{byteLength:2,components:1};case hd:case pd:return{byteLength:2,components:4};case fi:case ud:case ni:return{byteLength:4,components:1};case Pp:case Dp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dd}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dd);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jp(){let n=null,e=!1,t=null,i=null;function s(a,r){t(a,r),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Uv(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,v)=>m.start-v.start);let p=0;for(let m=1;m<h.length;m++){const v=h[p],_=h[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++p,h[p]=_)}h.length=p+1;for(let m=0,v=h.length;m<v;m++){const _=h[m];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var Fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ov=`#ifdef USE_ALPHAHASH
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
#endif`,Bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vv=`#ifdef USE_AOMAP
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
#endif`,Gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wv=`#ifdef USE_BATCHING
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
#endif`,qv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zv=`#ifdef USE_IRIDESCENCE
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
#endif`,Jv=`#ifdef USE_BUMPMAP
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
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r0=`#define PI 3.141592653589793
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
} // validated`,o0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",f0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,L0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,N0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,U0=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,px=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,bx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Mx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Ex=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Gx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,jx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,e_=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,t_=`#define MATCAP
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
}`,n_=`#define MATCAP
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
}`,i_=`#define NORMAL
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
}`,s_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,r_=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,o_=`#define STANDARD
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
}`,l_=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,c_=`#define TOON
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
}`,d_=`#define TOON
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
}`,u_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,m_=`uniform float rotation;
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
}`,g_=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Fv,alphahash_pars_fragment:Ov,alphamap_fragment:Bv,alphamap_pars_fragment:zv,alphatest_fragment:Hv,alphatest_pars_fragment:$v,aomap_fragment:Vv,aomap_pars_fragment:Gv,batching_pars_vertex:Wv,batching_vertex:qv,begin_vertex:Xv,beginnormal_vertex:Yv,bsdfs:Kv,iridescence_fragment:Zv,bumpmap_pars_fragment:Jv,clipping_planes_fragment:jv,clipping_planes_pars_fragment:Qv,clipping_planes_pars_vertex:e0,clipping_planes_vertex:t0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:a0,common:r0,cube_uv_reflection_fragment:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:d0,emissivemap_fragment:u0,emissivemap_pars_fragment:h0,colorspace_fragment:p0,colorspace_pars_fragment:f0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:v0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:R0,envmap_vertex:_0,fog_vertex:b0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:w0,gradientmap_pars_fragment:S0,lightmap_pars_fragment:E0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:C0,lights_toon_fragment:L0,lights_toon_pars_fragment:P0,lights_phong_fragment:D0,lights_phong_pars_fragment:I0,lights_physical_fragment:k0,lights_physical_pars_fragment:N0,lights_fragment_begin:U0,lights_fragment_maps:F0,lights_fragment_end:O0,lightprobes_pars_fragment:B0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:V0,map_fragment:G0,map_pars_fragment:W0,map_particle_fragment:q0,map_particle_pars_fragment:X0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:K0,morphinstance_vertex:Z0,morphcolor_vertex:J0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:ex,normal_fragment_begin:tx,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:ax,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:lx,clearcoat_pars_fragment:cx,iridescence_pars_fragment:dx,opaque_fragment:ux,packing:hx,premultiplied_alpha_fragment:px,project_vertex:fx,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:vx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:bx,shadowmap_vertex:yx,shadowmask_pars_fragment:Mx,skinbase_vertex:wx,skinning_pars_vertex:Sx,skinning_vertex:Ex,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Cx,tonemapping_fragment:Rx,tonemapping_pars_fragment:Lx,transmission_fragment:Px,transmission_pars_fragment:Dx,uv_pars_fragment:Ix,uv_pars_vertex:kx,uv_vertex:Nx,worldpos_vertex:Ux,background_vert:Fx,background_frag:Ox,backgroundCube_vert:Bx,backgroundCube_frag:zx,cube_vert:Hx,cube_frag:$x,depth_vert:Vx,depth_frag:Gx,distance_vert:Wx,distance_frag:qx,equirect_vert:Xx,equirect_frag:Yx,linedashed_vert:Kx,linedashed_frag:Zx,meshbasic_vert:Jx,meshbasic_frag:jx,meshlambert_vert:Qx,meshlambert_frag:e_,meshmatcap_vert:t_,meshmatcap_frag:n_,meshnormal_vert:i_,meshnormal_frag:s_,meshphong_vert:a_,meshphong_frag:r_,meshphysical_vert:o_,meshphysical_frag:l_,meshtoon_vert:c_,meshtoon_frag:d_,points_vert:u_,points_frag:h_,shadow_vert:p_,shadow_frag:f_,sprite_vert:m_,sprite_frag:g_},Oe={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},li={basic:{uniforms:Tn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Tn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Tn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Tn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Tn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Tn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Tn([Oe.points,Oe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Tn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Tn([Oe.common,Oe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Tn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Tn([Oe.sprite,Oe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Tn([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Tn([Oe.lights,Oe.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};li.physical={uniforms:Tn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Br={r:0,b:0,g:0},v_=new At,jp=new pt;jp.set(-1,0,0,0,1,0,0,0,1);function x_(n,e,t,i,s,a){const r=new ot(0);let o=s===!0?0:1,l,c,u=null,h=0,p=null;function m(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){const M=w.backgroundBlurriness>0;E=e.get(E,M)}return E}function v(w){let E=!1;const M=m(w);M===null?g(r,o):M&&M.isColor&&(g(M,1),E=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,E){const M=m(E);M&&(M.isCubeTexture||M.mapping===Ao)?(c===void 0&&(c=new Ut(new ma(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:da(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,T,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v_.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jp),c.material.toneMapped=Mt.getTransfer(M.colorSpace)!==It,(u!==M||h!==M.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,p=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ut(new Io(2,2),new gi({name:"BackgroundMaterial",uniforms:da(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(M.colorSpace)!==It,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function g(w,E){w.getRGB(Br,Gp(n)),t.buffers.color.setClear(Br.r,Br.g,Br.b,E,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(w,E=1){r.set(w),o=E,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,g(r,o)},render:v,addToRenderList:_,dispose:f}}function __(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let a=s,r=!1;function o(U,O,$,V,F){let Q=!1;const Z=h(U,V,$,O);a!==Z&&(a=Z,c(a.object)),Q=m(U,V,$,F),Q&&v(U,V,$,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(Q||r)&&(r=!1,M(U,O,$,V),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function h(U,O,$,V){const F=V.wireframe===!0;let Q=i[O.id];Q===void 0&&(Q={},i[O.id]=Q);const Z=U.isInstancedMesh===!0?U.id:0;let ie=Q[Z];ie===void 0&&(ie={},Q[Z]=ie);let pe=ie[$.id];pe===void 0&&(pe={},ie[$.id]=pe);let j=pe[F];return j===void 0&&(j=p(l()),pe[F]=j),j}function p(U){const O=[],$=[],V=[];for(let F=0;F<t;F++)O[F]=0,$[F]=0,V[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:$,attributeDivisors:V,object:U,attributes:{},index:null}}function m(U,O,$,V){const F=a.attributes,Q=O.attributes;let Z=0;const ie=$.getAttributes();for(const pe in ie)if(ie[pe].location>=0){const ne=F[pe];let z=Q[pe];if(z===void 0&&(pe==="instanceMatrix"&&U.instanceMatrix&&(z=U.instanceMatrix),pe==="instanceColor"&&U.instanceColor&&(z=U.instanceColor)),ne===void 0||ne.attribute!==z||z&&ne.data!==z.data)return!0;Z++}return a.attributesNum!==Z||a.index!==V}function v(U,O,$,V){const F={},Q=O.attributes;let Z=0;const ie=$.getAttributes();for(const pe in ie)if(ie[pe].location>=0){let ne=Q[pe];ne===void 0&&(pe==="instanceMatrix"&&U.instanceMatrix&&(ne=U.instanceMatrix),pe==="instanceColor"&&U.instanceColor&&(ne=U.instanceColor));const z={};z.attribute=ne,ne&&ne.data&&(z.data=ne.data),F[pe]=z,Z++}a.attributes=F,a.attributesNum=Z,a.index=V}function _(){const U=a.newAttributes;for(let O=0,$=U.length;O<$;O++)U[O]=0}function g(U){f(U,0)}function f(U,O){const $=a.newAttributes,V=a.enabledAttributes,F=a.attributeDivisors;$[U]=1,V[U]===0&&(n.enableVertexAttribArray(U),V[U]=1),F[U]!==O&&(n.vertexAttribDivisor(U,O),F[U]=O)}function w(){const U=a.newAttributes,O=a.enabledAttributes;for(let $=0,V=O.length;$<V;$++)O[$]!==U[$]&&(n.disableVertexAttribArray($),O[$]=0)}function E(U,O,$,V,F,Q,Z){Z===!0?n.vertexAttribIPointer(U,O,$,F,Q):n.vertexAttribPointer(U,O,$,V,F,Q)}function M(U,O,$,V){_();const F=V.attributes,Q=$.getAttributes(),Z=O.defaultAttributeValues;for(const ie in Q){const pe=Q[ie];if(pe.location>=0){let j=F[ie];if(j===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),j!==void 0){const ne=j.normalized,z=j.itemSize,ve=e.get(j);if(ve===void 0)continue;const W=ve.buffer,ee=ve.type,N=ve.bytesPerElement,k=ee===n.INT||ee===n.UNSIGNED_INT||j.gpuType===ud;if(j.isInterleavedBufferAttribute){const B=j.data,X=B.stride,le=j.offset;if(B.isInstancedInterleavedBuffer){for(let Se=0;Se<pe.locationSize;Se++)f(pe.location+Se,B.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Se=0;Se<pe.locationSize;Se++)g(pe.location+Se);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Se=0;Se<pe.locationSize;Se++)E(pe.location+Se,z/pe.locationSize,ee,ne,X*N,(le+z/pe.locationSize*Se)*N,k)}else{if(j.isInstancedBufferAttribute){for(let B=0;B<pe.locationSize;B++)f(pe.location+B,j.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let B=0;B<pe.locationSize;B++)g(pe.location+B);n.bindBuffer(n.ARRAY_BUFFER,W);for(let B=0;B<pe.locationSize;B++)E(pe.location+B,z/pe.locationSize,ee,ne,z*N,z/pe.locationSize*B*N,k)}}else if(Z!==void 0){const ne=Z[ie];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv(pe.location,ne);break;case 3:n.vertexAttrib3fv(pe.location,ne);break;case 4:n.vertexAttrib4fv(pe.location,ne);break;default:n.vertexAttrib1fv(pe.location,ne)}}}}w()}function C(){S();for(const U in i){const O=i[U];for(const $ in O){const V=O[$];for(const F in V){const Q=V[F];for(const Z in Q)u(Q[Z].object),delete Q[Z];delete V[F]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;const O=i[U.id];for(const $ in O){const V=O[$];for(const F in V){const Q=V[F];for(const Z in Q)u(Q[Z].object),delete Q[Z];delete V[F]}}delete i[U.id]}function D(U){for(const O in i){const $=i[O];for(const V in $){const F=$[V];if(F[U.id]===void 0)continue;const Q=F[U.id];for(const Z in Q)u(Q[Z].object),delete Q[Z];delete F[U.id]}}}function x(U){for(const O in i){const $=i[O],V=U.isInstancedMesh===!0?U.id:0,F=$[V];if(F!==void 0){for(const Q in F){const Z=F[Q];for(const ie in Z)u(Z[ie].object),delete Z[ie];delete F[Q]}delete $[V],Object.keys($).length===0&&delete i[O]}}}function S(){L(),r=!0,a!==s&&(a=s,c(a.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:L,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:g,disableUnusedAttributes:w}}function b_(n,e,t){let i;function s(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let m=0;m<u;m++)p+=c[m];t.update(p,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function y_(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(D){return!(D!==ii&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){const x=D===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Hn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ni&&!x)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(rt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&p===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:M,maxSamples:C,samples:T}}function M_(n){const e=this;let t=null,i=0,s=!1,a=!1;const r=new qi,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||i!==0||s;return s=p,i=h.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,m){const v=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!s||v===null||v.length===0||a&&!g)a?u(null):c();else{const w=a?0:i,E=w*4;let M=f.clippingState||null;l.value=M,M=u(v,p,E,m);for(let C=0;C!==E;++C)M[C]=t[C];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,m,v){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,v!==!0||g===null){const f=m+_*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<f)&&(g=new Float32Array(f));for(let E=0,M=m;E!==_;++E,M+=4)r.copy(h[E]).applyMatrix4(w,o),r.normal.toArray(g,M),g[M+3]=r.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}const Ji=4,Gu=[.125,.215,.35,.446,.526,.582],ms=20,w_=256,Aa=new Cd,Wu=new ot;let El=null,Tl=0,Al=0,Cl=!1;const S_=new H;class qu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){const{size:r=256,position:o=S_}=a;El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(El,Tl,Al),this._renderer.xr.enabled=Cl,e.scissorTest=!1,Xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===la?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),El=this._renderer.getRenderTarget(),Tl=this._renderer.getActiveCubeFace(),Al=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Li,format:ii,colorSpace:uo,depthBuffer:!1},s=Xu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xu(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=E_(a)),this._blurMaterial=A_(a,e,t),this._ggxMaterial=T_(a,e,t)}return s}_compileMaterial(e){const t=new Ut(new Tt,e);this._renderer.compile(t,Aa)}_sceneToCubeUV(e,t,i,s,a){const l=new An(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,m=h.toneMapping;h.getClearColor(Wu),h.toneMapping=hi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ut(new ma,new jt({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,g=_.material;let f=!1;const w=e.background;w?w.isColor&&(g.color.copy(w),e.background=null,f=!0):(g.color.copy(Wu),f=!0);for(let E=0;E<6;E++){const M=E%3;M===0?(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[E],a.y,a.z)):M===1?(l.up.set(0,0,c[E]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[E],a.z)):(l.up.set(0,c[E],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[E]));const C=this._cubeSize;Xs(s,M*C,E>2?C:0,C,C),h.setRenderTarget(s),f&&h.render(_,l),h.render(e,l)}h.toneMapping=m,h.autoClear=p,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Ss||e.mapping===la;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());const a=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Xs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(r,Aa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let a=1;a<s;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,a=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const l=r.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),p=0+c*1.25,m=h*p,{_lodMax:v}=this,_=this._sizeLods[i],g=3*_*(i>v-Ji?i-v+Ji:0),f=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=v-t,Xs(a,g,f,3*_,2*_),s.setRenderTarget(a),s.render(o,Aa),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=v-i,Xs(e,g,f,3*_,2*_),s.setRenderTarget(e),s.render(o,Aa)}_blur(e,t,i,s,a){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,s,"latitudinal",a),this._halfBlur(r,e,i,i,s,"longitudinal",a)}_halfBlur(e,t,i,s,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&yt("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=c;const p=c.uniforms,m=this._sizeLods[i]-1,v=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*ms-1),_=a/v,g=isFinite(a)?1+Math.floor(u*_):ms;g>ms&&rt(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ms}`);const f=[];let w=0;for(let D=0;D<ms;++D){const x=D/_,S=Math.exp(-x*x/2);f.push(S),D===0?w+=S:D<g&&(w+=2*S)}for(let D=0;D<f.length;D++)f[D]=f[D]/w;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:E}=this;p.dTheta.value=v,p.mipInt.value=E-i;const M=this._sizeLods[s],C=3*M*(s>E-Ji?s-E+Ji:0),T=4*(this._cubeSize-M);Xs(t,C,T,3*M,2*M),l.setRenderTarget(t),l.render(h,Aa)}}function E_(n){const e=[],t=[],i=[];let s=n;const a=n-Ji+1+Gu.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let l=1/o;r>n-Ji?l=Gu[r-n+Ji-1]:r===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,v=6,_=3,g=2,f=1,w=new Float32Array(_*v*m),E=new Float32Array(g*v*m),M=new Float32Array(f*v*m);for(let T=0;T<m;T++){const D=T%3*2/3-1,x=T>2?0:-1,S=[D,x,0,D+2/3,x,0,D+2/3,x+1,0,D,x,0,D+2/3,x+1,0,D,x+1,0];w.set(S,_*v*T),E.set(p,g*v*T);const L=[T,T,T,T,T,T];M.set(L,f*v*T)}const C=new Tt;C.setAttribute("position",new Pt(w,_)),C.setAttribute("uv",new Pt(E,g)),C.setAttribute("faceIndex",new Pt(M,f)),i.push(new Ut(C,null)),s>Ji&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Xu(n,e,t){const i=new pi(n,e,t);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function T_(n,e,t){return new gi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:w_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:No(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function A_(n,e,t){const i=new Float32Array(ms),s=new H(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Yu(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Ku(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:No(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function No(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class Qp extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $p(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ma(5,5,5),a=new gi({name:"CubemapFromEquirect",uniforms:da(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Ti});a.uniforms.tEquirect.value=t;const r=new Ut(s,a),o=t.minFilter;return t.minFilter===Zi&&(t.minFilter=fn),new Cv(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}}function C_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,m=!1){return p==null?null:m?r(p):a(p)}function a(p){if(p&&p.isTexture){const m=p.mapping;if(m===Xo||m===Yo)if(e.has(p)){const v=e.get(p).texture;return o(v,p.mapping)}else{const v=p.image;if(v&&v.height>0){const _=new Qp(v.height);return _.fromEquirectangularTexture(n,p),e.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function r(p){if(p&&p.isTexture){const m=p.mapping,v=m===Xo||m===Yo,_=m===Ss||m===la;if(v||_){let g=t.get(p);const f=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new qu(n)),g=v?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),g.texture;if(g!==void 0)return g.texture;{const w=p.image;return v&&w&&w.height>0||_&&w&&l(w)?(i===null&&(i=new qu(n)),g=v?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),p.addEventListener("dispose",u),g.texture):null}}}return p}function o(p,m){return m===Xo?p.mapping=Ss:m===Yo&&(p.mapping=la),p}function l(p){let m=0;const v=6;for(let _=0;_<v;_++)p[_]!==void 0&&m++;return m===v}function c(p){const m=p.target;m.removeEventListener("dispose",c);const v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(p){const m=p.target;m.removeEventListener("dispose",u);const v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function R_(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&sa("WebGLRenderer: "+i+" extension not supported."),s}}}function L_(n,e,t,i){const s={},a=new WeakMap;function r(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const v in p.attributes)e.remove(p.attributes[v]);p.removeEventListener("dispose",r),delete s[p.id];const m=a.get(p);m&&(e.remove(m),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return s[p.id]===!0||(p.addEventListener("dispose",r),s[p.id]=!0,t.memory.geometries++),p}function l(h){const p=h.attributes;for(const m in p)e.update(p[m],n.ARRAY_BUFFER)}function c(h){const p=[],m=h.index,v=h.attributes.position;let _=0;if(v===void 0)return;if(m!==null){const w=m.array;_=m.version;for(let E=0,M=w.length;E<M;E+=3){const C=w[E+0],T=w[E+1],D=w[E+2];p.push(C,T,T,D,D,C)}}else{const w=v.array;_=v.version;for(let E=0,M=w.length/3-1;E<M;E+=3){const C=E+0,T=E+1,D=E+2;p.push(C,T,T,D,D,C)}}const g=new(v.count>=65535?Bp:Op)(p,1);g.version=_;const f=a.get(h);f&&e.remove(f),a.set(h,g)}function u(h){const p=a.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&c(h)}else c(h);return a.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function P_(n,e,t){let i;function s(h){i=h}let a,r;function o(h){a=h.type,r=h.bytesPerElement}function l(h,p){n.drawElements(i,p,a,h*r),t.update(p,i,1)}function c(h,p,m){m!==0&&(n.drawElementsInstanced(i,p,a,h*r,m),t.update(p,i,m))}function u(h,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,a,h,0,m);let _=0;for(let g=0;g<m;g++)_+=p[g];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function D_(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:yt("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function I_(n,e,t){const i=new WeakMap,s=new Wt;function a(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let S=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let E=0;m===!0&&(E=1),v===!0&&(E=2),_===!0&&(E=3);let M=o.attributes.position.count*E,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*C*4*h),D=new Up(T,M,C,h);D.type=ni,D.needsUpdate=!0;const x=E*4;for(let L=0;L<h;L++){const U=g[L],O=f[L],$=w[L],V=M*C*4*L;for(let F=0;F<U.count;F++){const Q=F*x;m===!0&&(s.fromBufferAttribute(U,F),T[V+Q+0]=s.x,T[V+Q+1]=s.y,T[V+Q+2]=s.z,T[V+Q+3]=0),v===!0&&(s.fromBufferAttribute(O,F),T[V+Q+4]=s.x,T[V+Q+5]=s.y,T[V+Q+6]=s.z,T[V+Q+7]=0),_===!0&&(s.fromBufferAttribute($,F),T[V+Q+8]=s.x,T[V+Q+9]=s.y,T[V+Q+10]=s.z,T[V+Q+11]=$.itemSize===4?s.w:1)}}p={count:h,texture:D,size:new nt(M,C)},i.set(o,p),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:a}}function k_(n,e,t,i,s){let a=new WeakMap;function r(c){const u=s.render.frame,h=c.geometry,p=e.get(c,h);if(a.get(p)!==u&&(e.update(p),a.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;a.get(m)!==u&&(m.update(),a.set(m,u))}return p}function o(){a=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}const N_={[yp]:"LINEAR_TONE_MAPPING",[Mp]:"REINHARD_TONE_MAPPING",[wp]:"CINEON_TONE_MAPPING",[Sp]:"ACES_FILMIC_TONE_MAPPING",[Tp]:"AGX_TONE_MAPPING",[Ap]:"NEUTRAL_TONE_MAPPING",[Ep]:"CUSTOM_TONE_MAPPING"};function U_(n,e,t,i,s,a){const r=new pi(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,depthTexture:s?new ca(e,t):void 0}),o=new pi(e,t,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new Tt;l.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Dt([0,2,0,0,2,0],2));const c=new _v({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ut(l,c),h=new Cd(-1,1,1,-1,0,1);let p=null,m=null,v=!1,_,g=null,f=[],w=!1;this.setSize=function(E,M){r.setSize(E,M),o.setSize(E,M);for(let C=0;C<f.length;C++){const T=f[C];T.setSize&&T.setSize(E,M)}},this.setEffects=function(E){f=E,w=f.length>0&&f[0].isRenderPass===!0;const M=r.width,C=r.height;for(let T=0;T<f.length;T++){const D=f[T];D.setSize&&D.setSize(M,C)}},this.begin=function(E,M){if(v||E.toneMapping===hi&&f.length===0)return!1;if(g=M,M!==null){const C=M.width,T=M.height;(r.width!==C||r.height!==T)&&this.setSize(C,T)}return w===!1&&E.setRenderTarget(r),_=E.toneMapping,E.toneMapping=hi,!0},this.hasRenderPass=function(){return w},this.end=function(E,M){E.toneMapping=_,v=!0;let C=r,T=o;for(let D=0;D<f.length;D++){const x=f[D];if(x.enabled!==!1&&(x.render(E,T,C,M),x.needsSwap!==!1)){const S=C;C=T,T=S}}if(p!==E.outputColorSpace||m!==E.toneMapping){p=E.outputColorSpace,m=E.toneMapping,c.defines={},Mt.getTransfer(p)===It&&(c.defines.SRGB_TRANSFER="");const D=N_[m];D&&(c.defines[D]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=C.texture,E.setRenderTarget(g),E.render(u,h),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),o.dispose(),l.dispose(),c.dispose()}}const ef=new rn,zc=new ca(1,1),tf=new Up,nf=new Xg,sf=new $p,Zu=[],Ju=[],ju=new Float32Array(16),Qu=new Float32Array(9),eh=new Float32Array(4);function ga(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let a=Zu[s];if(a===void 0&&(a=new Float32Array(s),Zu[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uo(n,e){let t=Ju[e];t===void 0&&(t=new Int32Array(e),Ju[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function F_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function O_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function B_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function z_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function H_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;eh.set(i),n.uniformMatrix2fv(this.addr,!1,eh),ln(t,i)}}function $_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Qu.set(i),n.uniformMatrix3fv(this.addr,!1,Qu),ln(t,i)}}function V_(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;ju.set(i),n.uniformMatrix4fv(this.addr,!1,ju),ln(t,i)}}function G_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function W_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function q_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function X_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function Y_(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function K_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function Z_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function J_(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function j_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?(zc.compareFunction=t.isReversedDepthBuffer()?_d:xd,a=zc):a=ef,t.setTexture2D(e||a,s)}function Q_(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nf,s)}function eb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||sf,s)}function tb(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tf,s)}function nb(n){switch(n){case 5126:return F_;case 35664:return O_;case 35665:return B_;case 35666:return z_;case 35674:return H_;case 35675:return $_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return W_;case 35668:case 35672:return q_;case 35669:case 35673:return X_;case 5125:return Y_;case 36294:return K_;case 36295:return Z_;case 36296:return J_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return tb}}function ib(n,e){n.uniform1fv(this.addr,e)}function sb(n,e){const t=ga(e,this.size,2);n.uniform2fv(this.addr,t)}function ab(n,e){const t=ga(e,this.size,3);n.uniform3fv(this.addr,t)}function rb(n,e){const t=ga(e,this.size,4);n.uniform4fv(this.addr,t)}function ob(n,e){const t=ga(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function lb(n,e){const t=ga(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function cb(n,e){const t=ga(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function db(n,e){n.uniform1iv(this.addr,e)}function ub(n,e){n.uniform2iv(this.addr,e)}function hb(n,e){n.uniform3iv(this.addr,e)}function pb(n,e){n.uniform4iv(this.addr,e)}function fb(n,e){n.uniform1uiv(this.addr,e)}function mb(n,e){n.uniform2uiv(this.addr,e)}function gb(n,e){n.uniform3uiv(this.addr,e)}function vb(n,e){n.uniform4uiv(this.addr,e)}function xb(n,e,t){const i=this.cache,s=e.length,a=Uo(t,s);on(i,a)||(n.uniform1iv(this.addr,a),ln(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=zc:r=ef;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function _b(n,e,t){const i=this.cache,s=e.length,a=Uo(t,s);on(i,a)||(n.uniform1iv(this.addr,a),ln(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||nf,a[r])}function bb(n,e,t){const i=this.cache,s=e.length,a=Uo(t,s);on(i,a)||(n.uniform1iv(this.addr,a),ln(i,a));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||sf,a[r])}function yb(n,e,t){const i=this.cache,s=e.length,a=Uo(t,s);on(i,a)||(n.uniform1iv(this.addr,a),ln(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||tf,a[r])}function Mb(n){switch(n){case 5126:return ib;case 35664:return sb;case 35665:return ab;case 35666:return rb;case 35674:return ob;case 35675:return lb;case 35676:return cb;case 5124:case 35670:return db;case 35667:case 35671:return ub;case 35668:case 35672:return hb;case 35669:case 35673:return pb;case 5125:return fb;case 36294:return mb;case 36295:return gb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return xb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return yb}}class wb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=nb(t.type)}}class Sb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mb(t.type)}}class Eb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(e,t[o.id],i)}}}const Rl=/(\w+)(\])?(\[|\.)?/g;function th(n,e){n.seq.push(e),n.map[e.id]=e}function Tb(n,e,t){const i=n.name,s=i.length;for(Rl.lastIndex=0;;){const a=Rl.exec(i),r=Rl.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){th(t,c===void 0?new wb(o,n,e):new Sb(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Eb(o),th(t,h)),t=h}}}class to{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Tb(o,l,this)}const s=[],a=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){const a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,a=e.length;s!==a;++s){const r=e[s];r.id in t&&i.push(r)}return i}}function nh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Ab=37297;let Cb=0;function Rb(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}const ih=new pt;function Lb(n){Mt._getMatrix(ih,Mt.workingColorSpace,n);const e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case ho:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function sh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+Rb(n.getShaderSource(e),o)}else return a}function Pb(n,e){const t=Lb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Db={[yp]:"Linear",[Mp]:"Reinhard",[wp]:"Cineon",[Sp]:"ACESFilmic",[Tp]:"AgX",[Ap]:"Neutral",[Ep]:"Custom"};function Ib(n,e){const t=Db[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zr=new H;function kb(){Mt.getLuminanceCoefficients(zr);const n=zr.x.toFixed(4),e=zr.y.toFixed(4),t=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function Ub(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const a=n.getActiveAttrib(e,s),r=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function ka(n){return n!==""}function ah(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(Ob,zb)}const Bb=new Map;function zb(n,e){let t=gt[e];if(t===void 0){const i=Bb.get(e);if(i!==void 0)t=gt[i],rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Hc(t)}const Hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(n){return n.replace(Hb,$b)}function $b(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function lh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Vb={[Zr]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function Gb(n){return Vb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Wb={[Ss]:"ENVMAP_TYPE_CUBE",[la]:"ENVMAP_TYPE_CUBE",[Ao]:"ENVMAP_TYPE_CUBE_UV"};function qb(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Wb[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Xb={[la]:"ENVMAP_MODE_REFRACTION"};function Yb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Kb={[bp]:"ENVMAP_BLENDING_MULTIPLY",[Eg]:"ENVMAP_BLENDING_MIX",[Tg]:"ENVMAP_BLENDING_ADD"};function Zb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Kb[n.combine]||"ENVMAP_BLENDING_NONE"}function Jb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function jb(n,e,t,i){const s=n.getContext(),a=t.defines;let r=t.vertexShader,o=t.fragmentShader;const l=Gb(t),c=qb(t),u=Yb(t),h=Zb(t),p=Jb(t),m=Nb(t),v=Ub(a),_=s.createProgram();let g,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ka).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ka).join(`
`),f.length>0&&(f+=`
`)):(g=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),f=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?gt.tonemapping_pars_fragment:"",t.toneMapping!==hi?Ib("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Pb("linearToOutputTexel",t.outputColorSpace),kb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),r=Hc(r),r=ah(r,t),r=rh(r,t),o=Hc(o),o=ah(o,t),o=rh(o,t),r=oh(r),o=oh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=w+g+r,M=w+f+o,C=nh(s,s.VERTEX_SHADER,E),T=nh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,C),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(U){if(n.debug.checkShaderErrors){const O=s.getProgramInfoLog(_)||"",$=s.getShaderInfoLog(C)||"",V=s.getShaderInfoLog(T)||"",F=O.trim(),Q=$.trim(),Z=V.trim();let ie=!0,pe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ie=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,T);else{const j=sh(s,C,"vertex"),ne=sh(s,T,"fragment");yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+j+`
`+ne)}else F!==""?rt("WebGLProgram: Program Info Log:",F):(Q===""||Z==="")&&(pe=!1);pe&&(U.diagnostics={runnable:ie,programLog:F,vertexShader:{log:Q,prefix:g},fragmentShader:{log:Z,prefix:f}})}s.deleteShader(C),s.deleteShader(T),x=new to(s,_),S=Fb(s,_)}let x;this.getUniforms=function(){return x===void 0&&D(this),x};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,Ab)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}let Qb=0;class ey{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new ty(e),t.set(e,i)),i}}class ty{constructor(e){this.id=Qb++,this.code=e,this.usedTimes=0}}function ny(n){return n===Ts||n===oo||n===lo}function iy(n,e,t,i,s,a){const r=new yd,o=new ey,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer;let p=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,S,L,U,O,$){const V=U.fog,F=O.geometry,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ie=e.get(x.envMap||Q,Z),pe=ie&&ie.mapping===Ao?ie.image.height:null,j=m[x.type];x.precision!==null&&(p=i.getMaxPrecision(x.precision),p!==x.precision&&rt("WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,z=ne!==void 0?ne.length:0;let ve=0;F.morphAttributes.position!==void 0&&(ve=1),F.morphAttributes.normal!==void 0&&(ve=2),F.morphAttributes.color!==void 0&&(ve=3);let W,ee,N,k;if(j){const Ge=li[j];W=Ge.vertexShader,ee=Ge.fragmentShader}else{W=x.vertexShader,ee=x.fragmentShader;const Ge=o.getVertexShaderStage(x),me=o.getFragmentShaderStage(x);o.update(x,Ge,me),N=Ge.id,k=me.id}const B=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),le=O.isInstancedMesh===!0,Se=O.isBatchedMesh===!0,Ve=!!x.map,Be=!!x.matcap,te=!!ie,ue=!!x.aoMap,_e=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,Xe=!!x.normalMap,Fe=!!x.displacementMap,st=!!x.emissiveMap,Qe=!!x.metalnessMap,Ye=!!x.roughnessMap,G=x.anisotropy>0,fe=x.clearcoat>0,be=x.dispersion>0,R=x.iridescence>0,b=x.sheen>0,Y=x.transmission>0,I=G&&!!x.anisotropyMap,K=fe&&!!x.clearcoatMap,he=fe&&!!x.clearcoatNormalMap,Me=fe&&!!x.clearcoatRoughnessMap,oe=R&&!!x.iridescenceMap,de=R&&!!x.iridescenceThicknessMap,we=b&&!!x.sheenColorMap,Re=b&&!!x.sheenRoughnessMap,Ee=!!x.specularMap,Ae=!!x.specularColorMap,Ke=!!x.specularIntensityMap,je=Y&&!!x.transmissionMap,lt=Y&&!!x.thicknessMap,q=!!x.gradientMap,Te=!!x.alphaMap,ge=x.alphaTest>0,Ie=!!x.alphaHash,Ne=!!x.extensions;let xe=hi;x.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(xe=n.toneMapping);const qe={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:W,fragmentShader:ee,defines:x.defines,customVertexShaderID:N,customFragmentShaderID:k,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Se,batchingColor:Se&&O._colorsTexture!==null,instancing:le,instancingColor:le&&O.instanceColor!==null,instancingMorph:le&&O.morphTexture!==null,outputColorSpace:B===null?n.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:Be,envMap:te,envMapMode:te&&ie.mapping,envMapCubeUVHeight:pe,aoMap:ue,lightMap:_e,bumpMap:Pe,normalMap:Xe,displacementMap:Fe,emissiveMap:st,normalMapObjectSpace:Xe&&x.normalMapType===Rg,normalMapTangentSpace:Xe&&x.normalMapType===co,packedNormalMap:Xe&&x.normalMapType===co&&ny(x.normalMap.format),metalnessMap:Qe,roughnessMap:Ye,anisotropy:G,anisotropyMap:I,clearcoat:fe,clearcoatMap:K,clearcoatNormalMap:he,clearcoatRoughnessMap:Me,dispersion:be,iridescence:R,iridescenceMap:oe,iridescenceThicknessMap:de,sheen:b,sheenColorMap:we,sheenRoughnessMap:Re,specularMap:Ee,specularColorMap:Ae,specularIntensityMap:Ke,transmission:Y,transmissionMap:je,thicknessMap:lt,gradientMap:q,opaque:x.transparent===!1&&x.blending===Ai&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:ge,alphaHash:Ie,combine:x.combine,mapUv:Ve&&v(x.map.channel),aoMapUv:ue&&v(x.aoMap.channel),lightMapUv:_e&&v(x.lightMap.channel),bumpMapUv:Pe&&v(x.bumpMap.channel),normalMapUv:Xe&&v(x.normalMap.channel),displacementMapUv:Fe&&v(x.displacementMap.channel),emissiveMapUv:st&&v(x.emissiveMap.channel),metalnessMapUv:Qe&&v(x.metalnessMap.channel),roughnessMapUv:Ye&&v(x.roughnessMap.channel),anisotropyMapUv:I&&v(x.anisotropyMap.channel),clearcoatMapUv:K&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:we&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(x.sheenRoughnessMap.channel),specularMapUv:Ee&&v(x.specularMap.channel),specularColorMapUv:Ae&&v(x.specularColorMap.channel),specularIntensityMapUv:Ke&&v(x.specularIntensityMap.channel),transmissionMapUv:je&&v(x.transmissionMap.channel),thicknessMapUv:lt&&v(x.thicknessMap.channel),alphaMapUv:Te&&v(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Xe||G),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Ve||Te),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&Xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:X,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ve,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:$.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:xe,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&Mt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:st&&x.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ne&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&x.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function g(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const L in x.defines)S.push(L),S.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(f(S,x),w(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function f(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function w(x,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),x.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),x.push(r.mask)}function E(x){const S=m[x.type];let L;if(S){const U=li[S];L=gv.clone(U.uniforms)}else L=x.uniforms;return L}function M(x,S){let L=u.get(S);return L!==void 0?++L.usedTimes:(L=new jb(n,S,x,s),c.push(L),u.set(S,L)),L}function C(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function D(){o.dispose()}return{getParameters:_,getProgramCacheKey:g,getUniforms:E,acquireProgram:M,releaseProgram:C,releaseShaderCache:T,programs:c,dispose:D}}function sy(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function ay(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ch(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dh(){const n=[];let e=0;const t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(p){let m=0;return p.isInstancedMesh&&(m+=2),p.isSkinnedMesh&&(m+=1),m}function o(p,m,v,_,g,f){let w=n[e];return w===void 0?(w={id:p.id,object:p,geometry:m,material:v,materialVariant:r(p),groupOrder:_,renderOrder:p.renderOrder,z:g,group:f},n[e]=w):(w.id=p.id,w.object=p,w.geometry=m,w.material=v,w.materialVariant=r(p),w.groupOrder=_,w.renderOrder=p.renderOrder,w.z=g,w.group=f),e++,w}function l(p,m,v,_,g,f){const w=o(p,m,v,_,g,f);v.transmission>0?i.push(w):v.transparent===!0?s.push(w):t.push(w)}function c(p,m,v,_,g,f){const w=o(p,m,v,_,g,f);v.transmission>0?i.unshift(w):v.transparent===!0?s.unshift(w):t.unshift(w)}function u(p,m,v){t.length>1&&t.sort(p||ay),i.length>1&&i.sort(m||ch),s.length>1&&s.sort(m||ch),v&&(t.reverse(),i.reverse(),s.reverse())}function h(){for(let p=e,m=n.length;p<m;p++){const v=n[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:h,sort:u}}function ry(){let n=new WeakMap;function e(i,s){const a=n.get(i);let r;return a===void 0?(r=new dh,n.set(i,[r])):s>=a.length?(r=new dh,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function oy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new ot};break;case"SpotLight":t={position:new H,direction:new H,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function ly(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let cy=0;function dy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function uy(n){const e=new oy,t=ly(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const s=new H,a=new At,r=new At;function o(c){let u=0,h=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,v=0,_=0,g=0,f=0,w=0,E=0,M=0,C=0,T=0,D=0;c.sort(dy);for(let S=0,L=c.length;S<L;S++){const U=c[S],O=U.color,$=U.intensity,V=U.distance;let F=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ts?F=U.shadow.map.texture:F=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=O.r*$,h+=O.g*$,p+=O.b*$;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(U.sh.coefficients[Q],$);D++}else if(U.isDirectionalLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Z=U.shadow,ie=t.get(U);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=F,i.directionalShadowMatrix[m]=U.shadow.matrix,w++}i.directional[m]=Q,m++}else if(U.isSpotLight){const Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(O).multiplyScalar($),Q.distance=V,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,i.spot[_]=Q;const Z=U.shadow;if(U.map&&(i.spotLightMap[C]=U.map,C++,Z.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[_]=Z.matrix,U.castShadow){const ie=t.get(U);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,i.spotShadow[_]=ie,i.spotShadowMap[_]=F,M++}_++}else if(U.isRectAreaLight){const Q=e.get(U);Q.color.copy(O).multiplyScalar($),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=Q,g++}else if(U.isPointLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){const Z=U.shadow,ie=t.get(U);ie.shadowIntensity=Z.intensity,ie.shadowBias=Z.bias,ie.shadowNormalBias=Z.normalBias,ie.shadowRadius=Z.radius,ie.shadowMapSize=Z.mapSize,ie.shadowCameraNear=Z.camera.near,ie.shadowCameraFar=Z.camera.far,i.pointShadow[v]=ie,i.pointShadowMap[v]=F,i.pointShadowMatrix[v]=U.shadow.matrix,E++}i.point[v]=Q,v++}else if(U.isHemisphereLight){const Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar($),Q.groundColor.copy(U.groundColor).multiplyScalar($),i.hemi[f]=Q,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;const x=i.hash;(x.directionalLength!==m||x.pointLength!==v||x.spotLength!==_||x.rectAreaLength!==g||x.hemiLength!==f||x.numDirectionalShadows!==w||x.numPointShadows!==E||x.numSpotShadows!==M||x.numSpotMaps!==C||x.numLightProbes!==D)&&(i.directional.length=m,i.spot.length=_,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+C-T,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=D,x.directionalLength=m,x.pointLength=v,x.spotLength=_,x.rectAreaLength=g,x.hemiLength=f,x.numDirectionalShadows=w,x.numPointShadows=E,x.numSpotShadows=M,x.numSpotMaps=C,x.numLightProbes=D,i.version=cy++)}function l(c,u){let h=0,p=0,m=0,v=0,_=0;const g=u.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){const E=c[f];if(E.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(E.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(E.isRectAreaLight){const M=i.rectArea[v];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),r.identity(),a.copy(E.matrixWorld),a.premultiply(g),r.extractRotation(a),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),v++}else if(E.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),p++}else if(E.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function uh(n){const e=new uy(n),t=[],i=[],s=[];function a(p){h.camera=p,t.length=0,i.length=0,s.length=0}function r(p){t.push(p)}function o(p){i.push(p)}function l(p){s.push(p)}function c(){e.setup(t)}function u(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:c,setupLightsView:u,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function hy(n){let e=new WeakMap;function t(s,a=0){const r=e.get(s);let o;return r===void 0?(o=new uh(n),e.set(s,[o])):a>=r.length?(o=new uh(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fy=`uniform sampler2D shadow_pass;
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
}`,my=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],gy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],hh=new At,Ca=new H,Ll=new H;function vy(n,e,t){let i=new Ro;const s=new nt,a=new nt,r=new Wt,o=new bv,l=new yv,c={},u=t.maxTextureSize,h={[ns]:xn,[xn]:ns,[pn]:pn},p=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:py,fragmentShader:fy}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const v=new Tt;v.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ut(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let f=this.type;this.render=function(T,D,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===rg&&(rt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Zr);const S=n.getRenderTarget(),L=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ti),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const $=f!==this.type;$&&D.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(F=>F.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,F=T.length;V<F;V++){const Q=T[V],Z=Q.shadow;if(Z===void 0){rt("WebGLShadowMap:",Q,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const ie=Z.getFrameExtents();s.multiply(ie),a.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/ie.x),s.x=a.x*ie.x,Z.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/ie.y),s.y=a.y*ie.y,Z.mapSize.y=a.y));const pe=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=pe,Z.map===null||$===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ia){if(Q.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new pi(s.x,s.y,{format:Ts,type:Li,minFilter:fn,magFilter:fn,generateMipmaps:!1}),Z.map.texture.name=Q.name+".shadowMap",Z.map.depthTexture=new ca(s.x,s.y,ni),Z.map.depthTexture.name=Q.name+".shadowMapDepth",Z.map.depthTexture.format=Pi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=sn,Z.map.depthTexture.magFilter=sn}else Q.isPointLight?(Z.map=new Qp(s.x),Z.map.depthTexture=new pv(s.x,fi)):(Z.map=new pi(s.x,s.y),Z.map.depthTexture=new ca(s.x,s.y,fi)),Z.map.depthTexture.name=Q.name+".shadowMap",Z.map.depthTexture.format=Pi,this.type===Zr?(Z.map.depthTexture.compareFunction=pe?_d:xd,Z.map.depthTexture.minFilter=fn,Z.map.depthTexture.magFilter=fn):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=sn,Z.map.depthTexture.magFilter=sn);Z.camera.updateProjectionMatrix()}const j=Z.map.isWebGLCubeRenderTarget?6:1;for(let ne=0;ne<j;ne++){if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(Z.map),n.clear());const z=Z.getViewport(ne);r.set(a.x*z.x,a.y*z.y,a.x*z.z,a.y*z.w),O.viewport(r)}if(Q.isPointLight){const z=Z.camera,ve=Z.matrix,W=Q.distance||z.far;W!==z.far&&(z.far=W,z.updateProjectionMatrix()),Ca.setFromMatrixPosition(Q.matrixWorld),z.position.copy(Ca),Ll.copy(z.position),Ll.add(my[ne]),z.up.copy(gy[ne]),z.lookAt(Ll),z.updateMatrixWorld(),ve.makeTranslation(-Ca.x,-Ca.y,-Ca.z),hh.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(hh,z.coordinateSystem,z.reversedDepth)}else Z.updateMatrices(Q);i=Z.getFrustum(),M(D,x,Z.camera,Q,this.type)}Z.isPointLightShadow!==!0&&this.type===Ia&&w(Z,x),Z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(S,L,U)};function w(T,D){const x=e.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new pi(s.x,s.y,{format:Ts,type:Li})),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(D,null,x,p,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(D,null,x,m,_,null)}function E(T,D,x,S){let L=null;const U=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)L=U;else if(L=x.isPointLight===!0?l:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const O=L.uuid,$=D.uuid;let V=c[O];V===void 0&&(V={},c[O]=V);let F=V[$];F===void 0&&(F=L.clone(),V[$]=F,D.addEventListener("dispose",C)),L=F}if(L.visible=D.visible,L.wireframe=D.wireframe,S===Ia?L.side=D.shadowSide!==null?D.shadowSide:D.side:L.side=D.shadowSide!==null?D.shadowSide:h[D.side],L.alphaMap=D.alphaMap,L.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,L.map=D.map,L.clipShadows=D.clipShadows,L.clippingPlanes=D.clippingPlanes,L.clipIntersection=D.clipIntersection,L.displacementMap=D.displacementMap,L.displacementScale=D.displacementScale,L.displacementBias=D.displacementBias,L.wireframeLinewidth=D.wireframeLinewidth,L.linewidth=D.linewidth,x.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const O=n.properties.get(L);O.light=x}return L}function M(T,D,x,S,L){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Ia)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);const $=e.update(T),V=T.material;if(Array.isArray(V)){const F=$.groups;for(let Q=0,Z=F.length;Q<Z;Q++){const ie=F[Q],pe=V[ie.materialIndex];if(pe&&pe.visible){const j=E(T,pe,S,L);T.onBeforeShadow(n,T,D,x,$,j,ie),n.renderBufferDirect(x,null,$,j,T,ie),T.onAfterShadow(n,T,D,x,$,j,ie)}}}else if(V.visible){const F=E(T,V,S,L);T.onBeforeShadow(n,T,D,x,$,F,null),n.renderBufferDirect(x,null,$,F,T,null),T.onAfterShadow(n,T,D,x,$,F,null)}}const O=T.children;for(let $=0,V=O.length;$<V;$++)M(O[$],D,x,S,L)}function C(T){T.target.removeEventListener("dispose",C);for(const x in c){const S=c[x],L=T.target.uuid;L in S&&(S[L].dispose(),delete S[L])}}}function xy(n,e){function t(){let q=!1;const Te=new Wt;let ge=null;const Ie=new Wt(0,0,0,0);return{setMask:function(Ne){ge!==Ne&&!q&&(n.colorMask(Ne,Ne,Ne,Ne),ge=Ne)},setLocked:function(Ne){q=Ne},setClear:function(Ne,xe,qe,Ge,me){me===!0&&(Ne*=Ge,xe*=Ge,qe*=Ge),Te.set(Ne,xe,qe,Ge),Ie.equals(Te)===!1&&(n.clearColor(Ne,xe,qe,Ge),Ie.copy(Te))},reset:function(){q=!1,ge=null,Ie.set(-1,0,0,0)}}}function i(){let q=!1,Te=!1,ge=null,Ie=null,Ne=null;return{setReversed:function(xe){if(Te!==xe){const qe=e.get("EXT_clip_control");xe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Te=xe;const Ge=Ne;Ne=null,this.setClear(Ge)}},getReversed:function(){return Te},setTest:function(xe){xe?B(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(xe){ge!==xe&&!q&&(n.depthMask(xe),ge=xe)},setFunc:function(xe){if(Te&&(xe=Bg[xe]),Ie!==xe){switch(xe){case Ql:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case tc:n.depthFunc(n.LESS);break;case oa:n.depthFunc(n.LEQUAL);break;case nc:n.depthFunc(n.EQUAL);break;case ic:n.depthFunc(n.GEQUAL);break;case sc:n.depthFunc(n.GREATER);break;case ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=xe}},setLocked:function(xe){q=xe},setClear:function(xe){Ne!==xe&&(Ne=xe,Te&&(xe=1-xe),n.clearDepth(xe))},reset:function(){q=!1,ge=null,Ie=null,Ne=null,Te=!1}}}function s(){let q=!1,Te=null,ge=null,Ie=null,Ne=null,xe=null,qe=null,Ge=null,me=null;return{setTest:function(ye){q||(ye?B(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(ye){Te!==ye&&!q&&(n.stencilMask(ye),Te=ye)},setFunc:function(ye,We,ze){(ge!==ye||Ie!==We||Ne!==ze)&&(n.stencilFunc(ye,We,ze),ge=ye,Ie=We,Ne=ze)},setOp:function(ye,We,ze){(xe!==ye||qe!==We||Ge!==ze)&&(n.stencilOp(ye,We,ze),xe=ye,qe=We,Ge=ze)},setLocked:function(ye){q=ye},setClear:function(ye){me!==ye&&(n.clearStencil(ye),me=ye)},reset:function(){q=!1,Te=null,ge=null,Ie=null,Ne=null,xe=null,qe=null,Ge=null,me=null}}}const a=new t,r=new i,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},p={},m=new WeakMap,v=[],_=null,g=!1,f=null,w=null,E=null,M=null,C=null,T=null,D=null,x=new ot(0,0,0),S=0,L=!1,U=null,O=null,$=null,V=null,F=null;const Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,ie=0;const pe=n.getParameter(n.VERSION);pe.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(pe)[1]),Z=ie>=1):pe.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),Z=ie>=2);let j=null,ne={};const z=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),W=new Wt().fromArray(z),ee=new Wt().fromArray(ve);function N(q,Te,ge,Ie){const Ne=new Uint8Array(4),xe=n.createTexture();n.bindTexture(q,xe),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qe=0;qe<ge;qe++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,Ne):n.texImage2D(Te+qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ne);return xe}const k={};k[n.TEXTURE_2D]=N(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=N(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=N(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=N(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),B(n.DEPTH_TEST),r.setFunc(oa),Pe(!1),Xe(nu),B(n.CULL_FACE),ue(Ti);function B(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function X(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function le(q,Te){return p[q]!==Te?(n.bindFramebuffer(q,Te),p[q]=Te,q===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=Te),q===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function Se(q,Te){let ge=v,Ie=!1;if(q){ge=m.get(Te),ge===void 0&&(ge=[],m.set(Te,ge));const Ne=q.textures;if(ge.length!==Ne.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,qe=Ne.length;xe<qe;xe++)ge[xe]=n.COLOR_ATTACHMENT0+xe;ge.length=Ne.length,Ie=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(ge)}function Ve(q){return _!==q?(n.useProgram(q),_=q,!0):!1}const Be={[fs]:n.FUNC_ADD,[lg]:n.FUNC_SUBTRACT,[cg]:n.FUNC_REVERSE_SUBTRACT};Be[dg]=n.MIN,Be[ug]=n.MAX;const te={[hg]:n.ZERO,[pg]:n.ONE,[fg]:n.SRC_COLOR,[Jl]:n.SRC_ALPHA,[bg]:n.SRC_ALPHA_SATURATE,[xg]:n.DST_COLOR,[gg]:n.DST_ALPHA,[mg]:n.ONE_MINUS_SRC_COLOR,[jl]:n.ONE_MINUS_SRC_ALPHA,[_g]:n.ONE_MINUS_DST_COLOR,[vg]:n.ONE_MINUS_DST_ALPHA,[yg]:n.CONSTANT_COLOR,[Mg]:n.ONE_MINUS_CONSTANT_COLOR,[wg]:n.CONSTANT_ALPHA,[Sg]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(q,Te,ge,Ie,Ne,xe,qe,Ge,me,ye){if(q===Ti){g===!0&&(X(n.BLEND),g=!1);return}if(g===!1&&(B(n.BLEND),g=!0),q!==og){if(q!==f||ye!==L){if((w!==fs||C!==fs)&&(n.blendEquation(n.FUNC_ADD),w=fs,C=fs),ye)switch(q){case Ai:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:yt("WebGLState: Invalid blending: ",q);break}else switch(q){case Ai:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",q);break}E=null,M=null,T=null,D=null,x.set(0,0,0),S=0,f=q,L=ye}return}Ne=Ne||Te,xe=xe||ge,qe=qe||Ie,(Te!==w||Ne!==C)&&(n.blendEquationSeparate(Be[Te],Be[Ne]),w=Te,C=Ne),(ge!==E||Ie!==M||xe!==T||qe!==D)&&(n.blendFuncSeparate(te[ge],te[Ie],te[xe],te[qe]),E=ge,M=Ie,T=xe,D=qe),(Ge.equals(x)===!1||me!==S)&&(n.blendColor(Ge.r,Ge.g,Ge.b,me),x.copy(Ge),S=me),f=q,L=!1}function _e(q,Te){q.side===pn?X(n.CULL_FACE):B(n.CULL_FACE);let ge=q.side===xn;Te&&(ge=!ge),Pe(ge),q.blending===Ai&&q.transparent===!1?ue(Ti):ue(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),r.setFunc(q.depthFunc),r.setTest(q.depthTest),r.setMask(q.depthWrite),a.setMask(q.colorWrite);const Ie=q.stencilWrite;o.setTest(Ie),Ie&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),st(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?B(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(q){U!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),U=q)}function Xe(q){q!==sg?(B(n.CULL_FACE),q!==O&&(q===nu?n.cullFace(n.BACK):q===ag?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),O=q}function Fe(q){q!==$&&(Z&&n.lineWidth(q),$=q)}function st(q,Te,ge){q?(B(n.POLYGON_OFFSET_FILL),(V!==Te||F!==ge)&&(V=Te,F=ge,r.getReversed()&&(Te=-Te),n.polygonOffset(Te,ge))):X(n.POLYGON_OFFSET_FILL)}function Qe(q){q?B(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function Ye(q){q===void 0&&(q=n.TEXTURE0+Q-1),j!==q&&(n.activeTexture(q),j=q)}function G(q,Te,ge){ge===void 0&&(j===null?ge=n.TEXTURE0+Q-1:ge=j);let Ie=ne[ge];Ie===void 0&&(Ie={type:void 0,texture:void 0},ne[ge]=Ie),(Ie.type!==q||Ie.texture!==Te)&&(j!==ge&&(n.activeTexture(ge),j=ge),n.bindTexture(q,Te||k[q]),Ie.type=q,Ie.texture=Te)}function fe(){const q=ne[j];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(q){yt("WebGLState:",q)}}function R(){try{n.compressedTexImage3D(...arguments)}catch(q){yt("WebGLState:",q)}}function b(){try{n.texSubImage2D(...arguments)}catch(q){yt("WebGLState:",q)}}function Y(){try{n.texSubImage3D(...arguments)}catch(q){yt("WebGLState:",q)}}function I(){try{n.compressedTexSubImage2D(...arguments)}catch(q){yt("WebGLState:",q)}}function K(){try{n.compressedTexSubImage3D(...arguments)}catch(q){yt("WebGLState:",q)}}function he(){try{n.texStorage2D(...arguments)}catch(q){yt("WebGLState:",q)}}function Me(){try{n.texStorage3D(...arguments)}catch(q){yt("WebGLState:",q)}}function oe(){try{n.texImage2D(...arguments)}catch(q){yt("WebGLState:",q)}}function de(){try{n.texImage3D(...arguments)}catch(q){yt("WebGLState:",q)}}function we(q){return h[q]!==void 0?h[q]:n.getParameter(q)}function Re(q,Te){h[q]!==Te&&(n.pixelStorei(q,Te),h[q]=Te)}function Ee(q){W.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),W.copy(q))}function Ae(q){ee.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),ee.copy(q))}function Ke(q,Te){let ge=c.get(Te);ge===void 0&&(ge=new WeakMap,c.set(Te,ge));let Ie=ge.get(q);Ie===void 0&&(Ie=n.getUniformBlockIndex(Te,q.name),ge.set(q,Ie))}function je(q,Te){const Ie=c.get(Te).get(q);l.get(Te)!==Ie&&(n.uniformBlockBinding(Te,Ie,q.__bindingPointIndex),l.set(Te,Ie))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,ne={},p={},m=new WeakMap,v=[],_=null,g=!1,f=null,w=null,E=null,M=null,C=null,T=null,D=null,x=new ot(0,0,0),S=0,L=!1,U=null,O=null,$=null,V=null,F=null,W.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:B,disable:X,bindFramebuffer:le,drawBuffers:Se,useProgram:Ve,setBlending:ue,setMaterial:_e,setFlipSided:Pe,setCullFace:Xe,setLineWidth:Fe,setPolygonOffset:st,setScissorTest:Qe,activeTexture:Ye,bindTexture:G,unbindTexture:fe,compressedTexImage2D:be,compressedTexImage3D:R,texImage2D:oe,texImage3D:de,pixelStorei:Re,getParameter:we,updateUBOMapping:Ke,uniformBlockBinding:je,texStorage2D:he,texStorage3D:Me,texSubImage2D:b,texSubImage3D:Y,compressedTexSubImage2D:I,compressedTexSubImage3D:K,scissor:Ee,viewport:Ae,reset:lt}}function _y(n,e,t,i,s,a,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,h=new Set;let p;const m=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return v?new OffscreenCanvas(R,b):qa("canvas")}function g(R,b,Y){let I=1;const K=be(R);if((K.width>Y||K.height>Y)&&(I=Y/Math.max(K.width,K.height)),I<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const he=Math.floor(I*K.width),Me=Math.floor(I*K.height);p===void 0&&(p=_(he,Me));const oe=b?_(he,Me):p;return oe.width=he,oe.height=Me,oe.getContext("2d").drawImage(R,0,0,he,Me),rt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+he+"x"+Me+")."),oe}else return"data"in R&&rt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function f(R){return R.generateMipmaps}function w(R){n.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,b,Y,I,K,he=!1){if(R!==null){if(n[R]!==void 0)return n[R];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Me;I&&(Me=e.get("EXT_texture_norm16"),Me||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=b;if(b===n.RED&&(Y===n.FLOAT&&(oe=n.R32F),Y===n.HALF_FLOAT&&(oe=n.R16F),Y===n.UNSIGNED_BYTE&&(oe=n.R8),Y===n.UNSIGNED_SHORT&&Me&&(oe=Me.R16_EXT),Y===n.SHORT&&Me&&(oe=Me.R16_SNORM_EXT)),b===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(oe=n.R8UI),Y===n.UNSIGNED_SHORT&&(oe=n.R16UI),Y===n.UNSIGNED_INT&&(oe=n.R32UI),Y===n.BYTE&&(oe=n.R8I),Y===n.SHORT&&(oe=n.R16I),Y===n.INT&&(oe=n.R32I)),b===n.RG&&(Y===n.FLOAT&&(oe=n.RG32F),Y===n.HALF_FLOAT&&(oe=n.RG16F),Y===n.UNSIGNED_BYTE&&(oe=n.RG8),Y===n.UNSIGNED_SHORT&&Me&&(oe=Me.RG16_EXT),Y===n.SHORT&&Me&&(oe=Me.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(oe=n.RG8UI),Y===n.UNSIGNED_SHORT&&(oe=n.RG16UI),Y===n.UNSIGNED_INT&&(oe=n.RG32UI),Y===n.BYTE&&(oe=n.RG8I),Y===n.SHORT&&(oe=n.RG16I),Y===n.INT&&(oe=n.RG32I)),b===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),Y===n.UNSIGNED_INT&&(oe=n.RGB32UI),Y===n.BYTE&&(oe=n.RGB8I),Y===n.SHORT&&(oe=n.RGB16I),Y===n.INT&&(oe=n.RGB32I)),b===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),Y===n.UNSIGNED_INT&&(oe=n.RGBA32UI),Y===n.BYTE&&(oe=n.RGBA8I),Y===n.SHORT&&(oe=n.RGBA16I),Y===n.INT&&(oe=n.RGBA32I)),b===n.RGB&&(Y===n.UNSIGNED_SHORT&&Me&&(oe=Me.RGB16_EXT),Y===n.SHORT&&Me&&(oe=Me.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),b===n.RGBA){const de=he?ho:Mt.getTransfer(K);Y===n.FLOAT&&(oe=n.RGBA32F),Y===n.HALF_FLOAT&&(oe=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(oe=de===It?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Me&&(oe=Me.RGBA16_EXT),Y===n.SHORT&&Me&&(oe=Me.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function C(R,b){let Y;return R?b===null||b===fi||b===Ga?Y=n.DEPTH24_STENCIL8:b===ni?Y=n.DEPTH32F_STENCIL8:b===Va&&(Y=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===fi||b===Ga?Y=n.DEPTH_COMPONENT24:b===ni?Y=n.DEPTH_COMPONENT32F:b===Va&&(Y=n.DEPTH_COMPONENT16),Y}function T(R,b){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function D(R){const b=R.target;b.removeEventListener("dispose",D),S(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&h.delete(b)}function x(R){const b=R.target;b.removeEventListener("dispose",x),U(b)}function S(R){const b=i.get(R);if(b.__webglInit===void 0)return;const Y=R.source,I=m.get(Y);if(I){const K=I[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&L(R),Object.keys(I).length===0&&m.delete(Y)}i.remove(R)}function L(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const Y=R.source,I=m.get(Y);delete I[b.__cacheKey],r.memory.textures--}function U(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(b.__webglFramebuffer[I]))for(let K=0;K<b.__webglFramebuffer[I].length;K++)n.deleteFramebuffer(b.__webglFramebuffer[I][K]);else n.deleteFramebuffer(b.__webglFramebuffer[I]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[I])}else{if(Array.isArray(b.__webglFramebuffer))for(let I=0;I<b.__webglFramebuffer.length;I++)n.deleteFramebuffer(b.__webglFramebuffer[I]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let I=0;I<b.__webglColorRenderbuffer.length;I++)b.__webglColorRenderbuffer[I]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[I]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Y=R.textures;for(let I=0,K=Y.length;I<K;I++){const he=i.get(Y[I]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),r.memory.textures--),i.remove(Y[I])}i.remove(R)}let O=0;function $(){O=0}function V(){return O}function F(R){O=R}function Q(){const R=O;return R>=s.maxTextures&&rt("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),O+=1,R}function Z(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ie(R,b){const Y=i.get(R);if(R.isVideoTexture&&G(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Y.__version!==R.version){const I=R.image;if(I===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(I.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{X(Y,R,b);return}}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+b)}function pe(R,b){const Y=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){X(Y,R,b);return}else R.isExternalTexture&&(Y.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+b)}function j(R,b){const Y=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){X(Y,R,b);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+b)}function ne(R,b){const Y=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&Y.__version!==R.version){le(Y,R,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+b)}const z={[Es]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[rc]:n.MIRRORED_REPEAT},ve={[sn]:n.NEAREST,[Ag]:n.NEAREST_MIPMAP_NEAREST,[or]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[Ko]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},W={[Lg]:n.NEVER,[Ng]:n.ALWAYS,[Pg]:n.LESS,[xd]:n.LEQUAL,[Dg]:n.EQUAL,[_d]:n.GEQUAL,[Ig]:n.GREATER,[kg]:n.NOTEQUAL};function ee(R,b){if(b.type===ni&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===fn||b.magFilter===Ko||b.magFilter===or||b.magFilter===Zi||b.minFilter===fn||b.minFilter===Ko||b.minFilter===or||b.minFilter===Zi)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,z[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,z[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,z[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ve[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ve[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,W[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==or&&b.minFilter!==Zi||b.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function N(R,b){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D));const I=b.source;let K=m.get(I);K===void 0&&(K={},m.set(I,K));const he=Z(b);if(he!==R.__cacheKey){K[he]===void 0&&(K[he]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),K[he].usedTimes++;const Me=K[R.__cacheKey];Me!==void 0&&(K[R.__cacheKey].usedTimes--,Me.usedTimes===0&&L(b)),R.__cacheKey=he,R.__webglTexture=K[he].texture}return Y}function k(R,b,Y){return Math.floor(Math.floor(R/Y)/b)}function B(R,b,Y,I){const he=R.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,Y,I,b.data);else{he.sort((Re,Ee)=>Re.start-Ee.start);let Me=0;for(let Re=1;Re<he.length;Re++){const Ee=he[Me],Ae=he[Re],Ke=Ee.start+Ee.count,je=k(Ae.start,b.width,4),lt=k(Ee.start,b.width,4);Ae.start<=Ke+1&&je===lt&&k(Ae.start+Ae.count-1,b.width,4)===je?Ee.count=Math.max(Ee.count,Ae.start+Ae.count-Ee.start):(++Me,he[Me]=Ae)}he.length=Me+1;const oe=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),we=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Re=0,Ee=he.length;Re<Ee;Re++){const Ae=he[Re],Ke=Math.floor(Ae.start/4),je=Math.ceil(Ae.count/4),lt=Ke%b.width,q=Math.floor(Ke/b.width),Te=je,ge=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),t.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,lt,q,Te,ge,Y,I,b.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,we)}}function X(R,b,Y){let I=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(I=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(I=n.TEXTURE_3D);const K=N(R,b),he=b.source;t.bindTexture(I,R.__webglTexture,n.TEXTURE0+Y);const Me=i.get(he);if(he.version!==Me.__version||K===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ge=Mt.getPrimaries(Mt.workingColorSpace),Ie=b.colorSpace===Si?null:Mt.getPrimaries(b.colorSpace),Ne=b.colorSpace===Si||ge===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let de=g(b.image,!1,s.maxTextureSize);de=fe(b,de);const we=a.convert(b.format,b.colorSpace),Re=a.convert(b.type);let Ee=M(b.internalFormat,we,Re,b.normalized,b.colorSpace,b.isVideoTexture);ee(I,b);let Ae;const Ke=b.mipmaps,je=b.isVideoTexture!==!0,lt=Me.__version===void 0||K===!0,q=he.dataReady,Te=T(b,de);if(b.isDepthTexture)Ee=C(b.format===gs,b.type),lt&&(je?t.texStorage2D(n.TEXTURE_2D,1,Ee,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ee,de.width,de.height,0,we,Re,null));else if(b.isDataTexture)if(Ke.length>0){je&&lt&&t.texStorage2D(n.TEXTURE_2D,Te,Ee,Ke[0].width,Ke[0].height);for(let ge=0,Ie=Ke.length;ge<Ie;ge++)Ae=Ke[ge],je?q&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Ae.width,Ae.height,we,Re,Ae.data):t.texImage2D(n.TEXTURE_2D,ge,Ee,Ae.width,Ae.height,0,we,Re,Ae.data);b.generateMipmaps=!1}else je?(lt&&t.texStorage2D(n.TEXTURE_2D,Te,Ee,de.width,de.height),q&&B(b,de,we,Re)):t.texImage2D(n.TEXTURE_2D,0,Ee,de.width,de.height,0,we,Re,de.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){je&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Ee,Ke[0].width,Ke[0].height,de.depth);for(let ge=0,Ie=Ke.length;ge<Ie;ge++)if(Ae=Ke[ge],b.format!==ii)if(we!==null)if(je){if(q)if(b.layerUpdates.size>0){const Ne=Vu(Ae.width,Ae.height,b.format,b.type);for(const xe of b.layerUpdates){const qe=Ae.data.subarray(xe*Ne/Ae.data.BYTES_PER_ELEMENT,(xe+1)*Ne/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,xe,Ae.width,Ae.height,1,we,qe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Ae.width,Ae.height,de.depth,we,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ge,Ee,Ae.width,Ae.height,de.depth,0,Ae.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ge,0,0,0,Ae.width,Ae.height,de.depth,we,Re,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ge,Ee,Ae.width,Ae.height,de.depth,0,we,Re,Ae.data)}else{je&&lt&&t.texStorage2D(n.TEXTURE_2D,Te,Ee,Ke[0].width,Ke[0].height);for(let ge=0,Ie=Ke.length;ge<Ie;ge++)Ae=Ke[ge],b.format!==ii?we!==null?je?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,ge,0,0,Ae.width,Ae.height,we,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,ge,Ee,Ae.width,Ae.height,0,Ae.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?q&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,Ae.width,Ae.height,we,Re,Ae.data):t.texImage2D(n.TEXTURE_2D,ge,Ee,Ae.width,Ae.height,0,we,Re,Ae.data)}else if(b.isDataArrayTexture)if(je){if(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Ee,de.width,de.height,de.depth),q)if(b.layerUpdates.size>0){const ge=Vu(de.width,de.height,b.format,b.type);for(const Ie of b.layerUpdates){const Ne=de.data.subarray(Ie*ge/de.data.BYTES_PER_ELEMENT,(Ie+1)*ge/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,de.width,de.height,1,we,Re,Ne)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,we,Re,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,de.width,de.height,de.depth,0,we,Re,de.data);else if(b.isData3DTexture)je?(lt&&t.texStorage3D(n.TEXTURE_3D,Te,Ee,de.width,de.height,de.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,we,Re,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,de.width,de.height,de.depth,0,we,Re,de.data);else if(b.isFramebufferTexture){if(lt)if(je)t.texStorage2D(n.TEXTURE_2D,Te,Ee,de.width,de.height);else{let ge=de.width,Ie=de.height;for(let Ne=0;Ne<Te;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,Ee,ge,Ie,0,we,Re,null),ge>>=1,Ie>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const ge=n.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),de.parentNode!==ge){ge.appendChild(de),h.add(b),ge.onpaint=Ie=>{const Ne=Ie.changedElements;for(const xe of h)Ne.includes(xe.image)&&(xe.needsUpdate=!0)},ge.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,de);else{const Ne=n.RGBA,xe=n.RGBA,qe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ne,xe,qe,de)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ke.length>0){if(je&&lt){const ge=be(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Te,Ee,ge.width,ge.height)}for(let ge=0,Ie=Ke.length;ge<Ie;ge++)Ae=Ke[ge],je?q&&t.texSubImage2D(n.TEXTURE_2D,ge,0,0,we,Re,Ae):t.texImage2D(n.TEXTURE_2D,ge,Ee,we,Re,Ae);b.generateMipmaps=!1}else if(je){if(lt){const ge=be(de);t.texStorage2D(n.TEXTURE_2D,Te,Ee,ge.width,ge.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Re,de)}else t.texImage2D(n.TEXTURE_2D,0,Ee,we,Re,de);f(b)&&w(I),Me.__version=he.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function le(R,b,Y){if(b.image.length!==6)return;const I=N(R,b),K=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Y);const he=i.get(K);if(K.version!==he.__version||I===!0){t.activeTexture(n.TEXTURE0+Y);const Me=Mt.getPrimaries(Mt.workingColorSpace),oe=b.colorSpace===Si?null:Mt.getPrimaries(b.colorSpace),de=b.colorSpace===Si||Me===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const we=b.isCompressedTexture||b.image[0].isCompressedTexture,Re=b.image[0]&&b.image[0].isDataTexture,Ee=[];for(let xe=0;xe<6;xe++)!we&&!Re?Ee[xe]=g(b.image[xe],!0,s.maxCubemapSize):Ee[xe]=Re?b.image[xe].image:b.image[xe],Ee[xe]=fe(b,Ee[xe]);const Ae=Ee[0],Ke=a.convert(b.format,b.colorSpace),je=a.convert(b.type),lt=M(b.internalFormat,Ke,je,b.normalized,b.colorSpace),q=b.isVideoTexture!==!0,Te=he.__version===void 0||I===!0,ge=K.dataReady;let Ie=T(b,Ae);ee(n.TEXTURE_CUBE_MAP,b);let Ne;if(we){q&&Te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,lt,Ae.width,Ae.height);for(let xe=0;xe<6;xe++){Ne=Ee[xe].mipmaps;for(let qe=0;qe<Ne.length;qe++){const Ge=Ne[qe];b.format!==ii?Ke!==null?q?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,0,0,Ge.width,Ge.height,Ke,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,lt,Ge.width,Ge.height,0,Ge.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,0,0,Ge.width,Ge.height,Ke,je,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe,lt,Ge.width,Ge.height,0,Ke,je,Ge.data)}}}else{if(Ne=b.mipmaps,q&&Te){Ne.length>0&&Ie++;const xe=be(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,lt,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Re){q?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ee[xe].width,Ee[xe].height,Ke,je,Ee[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,lt,Ee[xe].width,Ee[xe].height,0,Ke,je,Ee[xe].data);for(let qe=0;qe<Ne.length;qe++){const me=Ne[qe].image[xe].image;q?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,0,0,me.width,me.height,Ke,je,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,lt,me.width,me.height,0,Ke,je,me.data)}}else{q?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ke,je,Ee[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,lt,Ke,je,Ee[xe]);for(let qe=0;qe<Ne.length;qe++){const Ge=Ne[qe];q?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,0,0,Ke,je,Ge.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,qe+1,lt,Ke,je,Ge.image[xe])}}}f(b)&&w(n.TEXTURE_CUBE_MAP),he.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Se(R,b,Y,I,K,he){const Me=a.convert(Y.format,Y.colorSpace),oe=a.convert(Y.type),de=M(Y.internalFormat,Me,oe,Y.normalized,Y.colorSpace),we=i.get(b),Re=i.get(Y);if(Re.__renderTarget=b,!we.__hasExternalTextures){const Ee=Math.max(1,b.width>>he),Ae=Math.max(1,b.height>>he);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,he,de,Ee,Ae,b.depth,0,Me,oe,null):t.texImage2D(K,he,de,Ee,Ae,0,Me,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ye(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,I,K,Re.__webglTexture,0,Qe(b)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,I,K,Re.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(R,b,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const I=b.depthTexture,K=I&&I.isDepthTexture?I.type:null,he=C(b.stencilBuffer,K),Me=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ye(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(b),he,b.width,b.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(b),he,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,he,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,R)}else{const I=b.textures;for(let K=0;K<I.length;K++){const he=I[K],Me=a.convert(he.format,he.colorSpace),oe=a.convert(he.type),de=M(he.internalFormat,Me,oe,he.normalized,he.colorSpace);Ye(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(b),de,b.width,b.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(b),de,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,de,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Be(R,b,Y){const I=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const K=i.get(b.depthTexture);if(K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),I){if(K.__webglInit===void 0&&(K.__webglInit=!0,b.depthTexture.addEventListener("dispose",D)),K.__webglTexture===void 0){K.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ee(n.TEXTURE_CUBE_MAP,b.depthTexture);const we=a.convert(b.depthTexture.format),Re=a.convert(b.depthTexture.type);let Ee;b.depthTexture.format===Pi?Ee=n.DEPTH_COMPONENT24:b.depthTexture.format===gs&&(Ee=n.DEPTH24_STENCIL8);for(let Ae=0;Ae<6;Ae++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,b.width,b.height,0,we,Re,null)}}else ie(b.depthTexture,0);const he=K.__webglTexture,Me=Qe(b),oe=I?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,de=b.depthTexture.format===gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Pi)Ye(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,oe,he,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,de,oe,he,0);else if(b.depthTexture.format===gs)Ye(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,oe,he,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,de,oe,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(R){const b=i.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const I=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),I){const K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,I.removeEventListener("dispose",K)};I.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=I}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(Y)for(let I=0;I<6;I++)Be(b.__webglFramebuffer[I],R,I);else{const I=R.texture.mipmaps;I&&I.length>0?Be(b.__webglFramebuffer[0],R,0):Be(b.__webglFramebuffer,R,0)}else if(Y){b.__webglDepthbuffer=[];for(let I=0;I<6;I++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[I]),b.__webglDepthbuffer[I]===void 0)b.__webglDepthbuffer[I]=n.createRenderbuffer(),Ve(b.__webglDepthbuffer[I],R,!1);else{const K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer[I];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,he)}}else{const I=R.texture.mipmaps;if(I&&I.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ve(b.__webglDepthbuffer,R,!1);else{const K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,he)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(R,b,Y){const I=i.get(R);b!==void 0&&Se(I.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&te(R)}function _e(R){const b=R.texture,Y=i.get(R),I=i.get(b);R.addEventListener("dispose",x);const K=R.textures,he=R.isWebGLCubeRenderTarget===!0,Me=K.length>1;if(Me||(I.__webglTexture===void 0&&(I.__webglTexture=n.createTexture()),I.__version=b.version,r.memory.textures++),he){Y.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[oe]=[];for(let de=0;de<b.mipmaps.length;de++)Y.__webglFramebuffer[oe][de]=n.createFramebuffer()}else Y.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)Y.__webglFramebuffer[oe]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Me)for(let oe=0,de=K.length;oe<de;oe++){const we=i.get(K[oe]);we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture(),r.memory.textures++)}if(R.samples>0&&Ye(R)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let oe=0;oe<K.length;oe++){const de=K[oe];Y.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[oe]);const we=a.convert(de.format,de.colorSpace),Re=a.convert(de.type),Ee=M(de.internalFormat,we,Re,de.normalized,de.colorSpace,R.isXRRenderTarget===!0),Ae=Qe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,Ee,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,Y.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ve(Y.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture),ee(n.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Se(Y.__webglFramebuffer[oe][de],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,de);else Se(Y.__webglFramebuffer[oe],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);f(b)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let oe=0,de=K.length;oe<de;oe++){const we=K[oe],Re=i.get(we);let Ee=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ee=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,Re.__webglTexture),ee(Ee,we),Se(Y.__webglFramebuffer,R,we,n.COLOR_ATTACHMENT0+oe,Ee,0),f(we)&&w(Ee)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,I.__webglTexture),ee(oe,b),b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)Se(Y.__webglFramebuffer[de],R,b,n.COLOR_ATTACHMENT0,oe,de);else Se(Y.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,oe,0);f(b)&&w(oe),t.unbindTexture()}R.depthBuffer&&te(R)}function Pe(R){const b=R.textures;for(let Y=0,I=b.length;Y<I;Y++){const K=b[Y];if(f(K)){const he=E(R),Me=i.get(K).__webglTexture;t.bindTexture(he,Me),w(he),t.unbindTexture()}}}const Xe=[],Fe=[];function st(R){if(R.samples>0){if(Ye(R)===!1){const b=R.textures,Y=R.width,I=R.height;let K=n.COLOR_BUFFER_BIT;const he=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(R),oe=b.length>1;if(oe)for(let we=0;we<b.length;we++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);const de=R.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let we=0;we<b.length;we++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[we]);const Re=i.get(b[we]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,Y,I,0,0,Y,I,K,n.NEAREST),l===!0&&(Xe.length=0,Fe.length=0,Xe.push(n.COLOR_ATTACHMENT0+we),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Xe.push(he),Fe.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Fe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let we=0;we<b.length;we++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,Me.__webglColorRenderbuffer[we]);const Re=i.get(b[we]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Qe(R){return Math.min(s.maxSamples,R.samples)}function Ye(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function G(R){const b=r.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function fe(R,b){const Y=R.colorSpace,I=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==uo&&Y!==Si&&(Mt.getTransfer(Y)===It?(I!==ii||K!==Hn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",Y)),b}function be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Q,this.resetTextureUnits=$,this.getTextureUnits=V,this.setTextureUnits=F,this.setTexture2D=ie,this.setTexture2DArray=pe,this.setTexture3D=j,this.setTextureCube=ne,this.rebindTextures=ue,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ye,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function by(n,e){function t(i,s=Si){let a;const r=Mt.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===hd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rp)return n.BYTE;if(i===Lp)return n.SHORT;if(i===Va)return n.UNSIGNED_SHORT;if(i===ud)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Li)return n.HALF_FLOAT;if(i===Ip)return n.ALPHA;if(i===kp)return n.RGB;if(i===ii)return n.RGBA;if(i===Pi)return n.DEPTH_COMPONENT;if(i===gs)return n.DEPTH_STENCIL;if(i===fd)return n.RED;if(i===md)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===gd)return n.RG_INTEGER;if(i===vd)return n.RGBA_INTEGER;if(i===Jr||i===jr||i===Qr||i===eo)if(r===It)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Jr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Jr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oc||i===lc||i===cc||i===dc)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===oc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===hc||i===pc||i===fc||i===mc||i===oo||i===gc)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===uc||i===hc)return r===It?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===pc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===fc)return a.COMPRESSED_R11_EAC;if(i===mc)return a.COMPRESSED_SIGNED_R11_EAC;if(i===oo)return a.COMPRESSED_RG11_EAC;if(i===gc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vc||i===xc||i===_c||i===bc||i===yc||i===Mc||i===wc||i===Sc||i===Ec||i===Tc||i===Ac||i===Cc||i===Rc||i===Lc)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===vc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ec)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ac)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lc)return r===It?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pc||i===Dc||i===Ic)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Pc)return r===It?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===Nc||i===lo||i===Uc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===kc)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ga?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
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

}`;class wy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Vp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new gi({vertexShader:yy,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Io(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sy extends as{constructor(e,t){super();const i=this;let s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,m=null,v=null;const _=typeof XRWebGLBinding<"u",g=new wy,f={},w=t.getContextAttributes();let E=null,M=null;const C=[],T=[],D=new nt;let x=null;const S=new An;S.viewport=new Wt;const L=new An;L.viewport=new Wt;const U=[S,L],O=new Rv;let $=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let k=C[N];return k===void 0&&(k=new nl,C[N]=k),k.getTargetRaySpace()},this.getControllerGrip=function(N){let k=C[N];return k===void 0&&(k=new nl,C[N]=k),k.getGripSpace()},this.getHand=function(N){let k=C[N];return k===void 0&&(k=new nl,C[N]=k),k.getHandSpace()};function F(N){const k=T.indexOf(N.inputSource);if(k===-1)return;const B=C[k];B!==void 0&&(B.update(N.inputSource,N.frame,c||r),B.dispatchEvent({type:N.type,data:N.inputSource}))}function Q(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",Z);for(let N=0;N<C.length;N++){const k=T[N];k!==null&&(T[N]=null,C[N].disconnect(k))}$=null,V=null,g.reset();for(const N in f)delete f[N];e.setRenderTarget(E),m=null,p=null,h=null,s=null,M=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){a=N,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",Z),w.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(D),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,X=null,le=null;w.depth&&(le=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=w.stencil?gs:Pi,X=w.stencil?Ga:fi);const Se={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:a};h=this.getBinding(),p=h.createProjectionLayer(Se),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new pi(p.textureWidth,p.textureHeight,{format:ii,type:Hn,depthTexture:new ca(p.textureWidth,p.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const B={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new pi(m.framebufferWidth,m.framebufferHeight,{format:ii,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(N){for(let k=0;k<N.removed.length;k++){const B=N.removed[k],X=T.indexOf(B);X>=0&&(T[X]=null,C[X].disconnect(B))}for(let k=0;k<N.added.length;k++){const B=N.added[k];let X=T.indexOf(B);if(X===-1){for(let Se=0;Se<C.length;Se++)if(Se>=T.length){T.push(B),X=Se;break}else if(T[Se]===null){T[Se]=B,X=Se;break}if(X===-1)break}const le=C[X];le&&le.connect(B)}}const ie=new H,pe=new H;function j(N,k,B){ie.setFromMatrixPosition(k.matrixWorld),pe.setFromMatrixPosition(B.matrixWorld);const X=ie.distanceTo(pe),le=k.projectionMatrix.elements,Se=B.projectionMatrix.elements,Ve=le[14]/(le[10]-1),Be=le[14]/(le[10]+1),te=(le[9]+1)/le[5],ue=(le[9]-1)/le[5],_e=(le[8]-1)/le[0],Pe=(Se[8]+1)/Se[0],Xe=Ve*_e,Fe=Ve*Pe,st=X/(-_e+Pe),Qe=st*-_e;if(k.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Qe),N.translateZ(st),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),le[10]===-1)N.projectionMatrix.copy(k.projectionMatrix),N.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const Ye=Ve+st,G=Be+st,fe=Xe-Qe,be=Fe+(X-Qe),R=te*Be/G*Ye,b=ue*Be/G*Ye;N.projectionMatrix.makePerspective(fe,be,R,b,Ye,G),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ne(N,k){k===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(k.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let k=N.near,B=N.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(B=g.depthFar)),O.near=L.near=S.near=k,O.far=L.far=S.far=B,($!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),$=O.near,V=O.far),O.layers.mask=N.layers.mask|6,S.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;const X=N.parent,le=O.cameras;ne(O,X);for(let Se=0;Se<le.length;Se++)ne(le[Se],X);le.length===2?j(O,S,L):O.projectionMatrix.copy(S.projectionMatrix),z(N,O,X)};function z(N,k,B){B===null?N.matrix.copy(k.matrixWorld):(N.matrix.copy(B.matrixWorld),N.matrix.invert(),N.matrix.multiply(k.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(k.projectionMatrix),N.projectionMatrixInverse.copy(k.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Fc*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(N){l=N,p!==null&&(p.fixedFoveation=N),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(N){return f[N]};let ve=null;function W(N,k){if(u=k.getViewerPose(c||r),v=k,u!==null){const B=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let X=!1;B.length!==O.cameras.length&&(O.cameras.length=0,X=!0);for(let Be=0;Be<B.length;Be++){const te=B[Be];let ue=null;if(m!==null)ue=m.getViewport(te);else{const Pe=h.getViewSubImage(p,te);ue=Pe.viewport,Be===0&&(e.setRenderTargetTextures(M,Pe.colorTexture,Pe.depthStencilTexture),e.setRenderTarget(M))}let _e=U[Be];_e===void 0&&(_e=new An,_e.layers.enable(Be),_e.viewport=new Wt,U[Be]=_e),_e.matrix.fromArray(te.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(te.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(ue.x,ue.y,ue.width,ue.height),Be===0&&(O.matrix.copy(_e.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),X===!0&&O.cameras.push(_e)}const le=s.enabledFeatures;if(le&&le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Be=h.getDepthInformation(B[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,s.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Be=0;Be<B.length;Be++){const te=B[Be].camera;if(te){let ue=f[te];ue||(ue=new Vp,f[te]=ue);const _e=h.getCameraImage(te);ue.sourceTexture=_e}}}}for(let B=0;B<C.length;B++){const X=T[B],le=C[B];X!==null&&le!==void 0&&le.update(X,k,c||r)}ve&&ve(N,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),v=null}const ee=new Jp;ee.setAnimationLoop(W),this.setAnimationLoop=function(N){ve=N},this.dispose=function(){}}}const Ey=new At,af=new pt;af.set(-1,0,0,0,1,0,0,0,1);function Ty(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Gp(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,w,E,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(g,f):f.isMeshLambertMaterial?(a(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(g,f),h(g,f)):f.isMeshPhongMaterial?(a(g,f),u(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(g,f),p(g,f),f.isMeshPhysicalMaterial&&m(g,f,M)):f.isMeshMatcapMaterial?(a(g,f),v(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),_(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,w,E):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===xn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===xn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const w=e.get(f),E=w.envMap,M=w.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(af),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,w,E){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*w,g.scale.value=E*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function m(g,f,w){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===xn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){const w=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ay(n,e,t,i){let s={},a={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,C){const T=C.program;i.uniformBlockBinding(M,T)}function c(M,C){let T=s[M.id];T===void 0&&(g(M),T=u(M),s[M.id]=T,M.addEventListener("dispose",w));const D=C.program;i.updateUBOMapping(M,D);const x=e.render.frame;a[M.id]!==x&&(p(M),a[M.id]=x)}function u(M){const C=h();M.__bindingPointIndex=C;const T=n.createBuffer(),D=M.__size,x=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,D,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,C,T),T}function h(){for(let M=0;M<o;M++)if(r.indexOf(M)===-1)return r.push(M),M;return yt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const C=s[M.id],T=M.uniforms,D=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let x=0,S=T.length;x<S;x++){const L=T[x];if(Array.isArray(L))for(let U=0,O=L.length;U<O;U++)m(L[U],x,U,D);else m(L,x,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,C,T,D){if(_(M,C,T,D)===!0){const x=M.__offset,S=M.value;if(Array.isArray(S)){let L=0;for(let U=0;U<S.length;U++){const O=S[U],$=f(O);v(O,M.__data,L),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(L+=$.storage/Float32Array.BYTES_PER_ELEMENT)}}else v(S,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,M.__data)}}function v(M,C,T){typeof M=="number"||typeof M=="boolean"?C[0]=M:M.isMatrix3?(C[0]=M.elements[0],C[1]=M.elements[1],C[2]=M.elements[2],C[3]=0,C[4]=M.elements[3],C[5]=M.elements[4],C[6]=M.elements[5],C[7]=0,C[8]=M.elements[6],C[9]=M.elements[7],C[10]=M.elements[8],C[11]=0):ArrayBuffer.isView(M)?C.set(new M.constructor(M.buffer,M.byteOffset,C.length)):M.toArray(C,T)}function _(M,C,T,D){const x=M.value,S=C+"_"+T;if(D[S]===void 0)return typeof x=="number"||typeof x=="boolean"?D[S]=x:ArrayBuffer.isView(x)?D[S]=x.slice():D[S]=x.clone(),!0;{const L=D[S];if(typeof x=="number"||typeof x=="boolean"){if(L!==x)return D[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(L.equals(x)===!1)return L.copy(x),!0}}return!1}function g(M){const C=M.uniforms;let T=0;const D=16;for(let S=0,L=C.length;S<L;S++){const U=Array.isArray(C[S])?C[S]:[C[S]];for(let O=0,$=U.length;O<$;O++){const V=U[O],F=Array.isArray(V.value)?V.value:[V.value];for(let Q=0,Z=F.length;Q<Z;Q++){const ie=F[Q],pe=f(ie),j=T%D,ne=j%pe.boundary,z=j+ne;T+=ne,z!==0&&D-z<pe.storage&&(T+=D-z),V.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=T,T+=pe.storage}}}const x=T%D;return x>0&&(T+=D-x),M.__size=T,M.__cache={},this}function f(M){const C={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(C.boundary=4,C.storage=4):M.isVector2?(C.boundary=8,C.storage=8):M.isVector3||M.isColor?(C.boundary=16,C.storage=12):M.isVector4?(C.boundary=16,C.storage=16):M.isMatrix3?(C.boundary=48,C.storage=48):M.isMatrix4?(C.boundary=64,C.storage=64):M.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(C.boundary=16,C.storage=M.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",M),C}function w(M){const C=M.target;C.removeEventListener("dispose",w);const T=r.indexOf(C.__bindingPointIndex);r.splice(T,1),n.deleteBuffer(s[C.id]),delete s[C.id],delete a[C.id]}function E(){for(const M in s)n.deleteBuffer(s[M]);r=[],s={},a={}}return{bind:l,update:c,dispose:E}}const Cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let oi=null;function Ry(){return oi===null&&(oi=new wd(Cy,16,16,Ts,Li),oi.name="DFG_LUT",oi.minFilter=fn,oi.magFilter=fn,oi.wrapS=Ei,oi.wrapT=Ei,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}class Fo{constructor(e={}){const{canvas:t=Fg(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Hn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;const _=m,g=new Set([vd,gd,md]),f=new Set([Hn,fi,Va,Ga,hd,pd]),w=new Uint32Array(4),E=new Int32Array(4),M=new H;let C=null,T=null;const D=[],x=[];let S=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let U=!1,O=null,$=null,V=null,F=null;this._outputColorSpace=$t;let Q=0,Z=0,ie=null,pe=-1,j=null;const ne=new Wt,z=new Wt;let ve=null;const W=new ot(0);let ee=0,N=t.width,k=t.height,B=1,X=null,le=null;const Se=new Wt(0,0,N,k),Ve=new Wt(0,0,N,k);let Be=!1;const te=new Ro;let ue=!1,_e=!1;const Pe=new At,Xe=new H,Fe=new Wt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Qe=!1;function Ye(){return ie===null?B:1}let G=i;function fe(A,J){return t.getContext(A,J)}try{const A={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${dd}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",We,!1),G===null){const J="webgl2";if(G=fe(J,A),G===null)throw fe(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(A){throw yt("WebGLRenderer: "+A.message),A}let be,R,b,Y,I,K,he,Me,oe,de,we,Re,Ee,Ae,Ke,je,lt,q,Te,ge,Ie,Ne,xe;function qe(){be=new R_(G),be.init(),Ie=new by(G,be),R=new y_(G,be,e,Ie),b=new xy(G,be),R.reversedDepthBuffer&&p&&b.buffers.depth.setReversed(!0),$=G.createFramebuffer(),V=G.createFramebuffer(),F=G.createFramebuffer(),Y=new D_(G),I=new sy,K=new _y(G,be,b,I,R,Ie,Y),he=new C_(L),Me=new Uv(G),Ne=new __(G,Me),oe=new L_(G,Me,Y,Ne),de=new k_(G,oe,Me,Ne,Y),q=new I_(G,R,K),Ke=new M_(I),we=new iy(L,he,be,R,Ne,Ke),Re=new Ty(L,I),Ee=new ry,Ae=new hy(be),lt=new x_(L,he,b,de,v,l),je=new vy(L,de,R),xe=new Ay(G,Y,R,b),Te=new b_(G,be,Y),ge=new P_(G,be,Y),Y.programs=we.programs,L.capabilities=R,L.extensions=be,L.properties=I,L.renderLists=Ee,L.shadowMap=je,L.state=b,L.info=Y}qe(),_!==Hn&&(S=new U_(_,t.width,t.height,o,s,a));const Ge=new Sy(L,G);this.xr=Ge,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const A=be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(A){A!==void 0&&(B=A,this.setSize(N,k,!1))},this.getSize=function(A){return A.set(N,k)},this.setSize=function(A,J,ce=!0){if(Ge.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,k=J,t.width=Math.floor(A*B),t.height=Math.floor(J*B),ce===!0&&(t.style.width=A+"px",t.style.height=J+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(N*B,k*B).floor()},this.setDrawingBufferSize=function(A,J,ce){N=A,k=J,B=ce,t.width=Math.floor(A*ce),t.height=Math.floor(J*ce),this.setViewport(0,0,A,J)},this.setEffects=function(A){if(_===Hn){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let J=0;J<A.length;J++)if(A[J].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ne)},this.getViewport=function(A){return A.copy(Se)},this.setViewport=function(A,J,ce,ae){A.isVector4?Se.set(A.x,A.y,A.z,A.w):Se.set(A,J,ce,ae),b.viewport(ne.copy(Se).multiplyScalar(B).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,J,ce,ae){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,J,ce,ae),b.scissor(z.copy(Ve).multiplyScalar(B).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(A){b.setScissorTest(Be=A)},this.setOpaqueSort=function(A){X=A},this.setTransparentSort=function(A){le=A},this.getClearColor=function(A){return A.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(A=!0,J=!0,ce=!0){let ae=0;if(A){let se=!1;if(ie!==null){const Ue=ie.texture.format;se=g.has(Ue)}if(se){const Ue=ie.texture.type,$e=f.has(Ue),De=lt.getClearColor(),Ze=lt.getClearAlpha(),Je=De.r,ut=De.g,mt=De.b;$e?(w[0]=Je,w[1]=ut,w[2]=mt,w[3]=Ze,G.clearBufferuiv(G.COLOR,0,w)):(E[0]=Je,E[1]=ut,E[2]=mt,E[3]=Ze,G.clearBufferiv(G.COLOR,0,E))}else ae|=G.COLOR_BUFFER_BIT}J&&(ae|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ae|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&G.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",We,!1),lt.dispose(),Ee.dispose(),Ae.dispose(),I.dispose(),he.dispose(),de.dispose(),Ne.dispose(),xe.dispose(),we.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",xt),Ge.removeEventListener("sessionend",Ft),wt.stop()};function me(A){A.preventDefault(),mo("WebGLRenderer: Context Lost."),U=!0}function ye(){mo("WebGLRenderer: Context Restored."),U=!1;const A=Y.autoReset,J=je.enabled,ce=je.autoUpdate,ae=je.needsUpdate,se=je.type;qe(),Y.autoReset=A,je.enabled=J,je.autoUpdate=ce,je.needsUpdate=ae,je.type=se}function We(A){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ze(A){const J=A.target;J.removeEventListener("dispose",ze),Ce(J)}function Ce(A){it(A),I.remove(A)}function it(A){const J=I.get(A).programs;J!==void 0&&(J.forEach(function(ce){we.releaseProgram(ce)}),A.isShaderMaterial&&we.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,ce,ae,se,Ue){J===null&&(J=st);const $e=se.isMesh&&se.matrixWorld.determinantAffine()<0,De=Nn(A,J,ce,ae,se);b.setMaterial(ae,$e);let Ze=ce.index,Je=1;if(ae.wireframe===!0){if(Ze=oe.getWireframeAttribute(ce),Ze===void 0)return;Je=2}const ut=ce.drawRange,mt=ce.attributes.position;let et=ut.start*Je,Ct=(ut.start+ut.count)*Je;Ue!==null&&(et=Math.max(et,Ue.start*Je),Ct=Math.min(Ct,(Ue.start+Ue.count)*Je)),Ze!==null?(et=Math.max(et,0),Ct=Math.min(Ct,Ze.count)):mt!=null&&(et=Math.max(et,0),Ct=Math.min(Ct,mt.count));const Bt=Ct-et;if(Bt<0||Bt===1/0)return;Ne.setup(se,ae,De,ce,Ze);let zt,Rt=Te;if(Ze!==null&&(zt=Me.get(Ze),Rt=ge,Rt.setIndex(zt)),se.isMesh)ae.wireframe===!0?(b.setLineWidth(ae.wireframeLinewidth*Ye()),Rt.setMode(G.LINES)):Rt.setMode(G.TRIANGLES);else if(se.isLine){let Zt=ae.linewidth;Zt===void 0&&(Zt=1),b.setLineWidth(Zt*Ye()),se.isLineSegments?Rt.setMode(G.LINES):se.isLineLoop?Rt.setMode(G.LINE_LOOP):Rt.setMode(G.LINE_STRIP)}else se.isPoints?Rt.setMode(G.POINTS):se.isSprite&&Rt.setMode(G.TRIANGLES);if(se.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Rt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{const Zt=se._multiDrawStarts,He=se._multiDrawCounts,qt=se._multiDrawCount,_t=Ze?Me.get(Ze).bytesPerElement:1,Sn=I.get(ae).currentProgram.getUniforms();for(let Xn=0;Xn<qt;Xn++)Sn.setValue(G,"_gl_DrawID",Xn),Rt.render(Zt[Xn]/_t,He[Xn])}else if(se.isInstancedMesh)Rt.renderInstances(et,Bt,se.count);else if(ce.isInstancedBufferGeometry){const Zt=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,He=Math.min(ce.instanceCount,Zt);Rt.renderInstances(et,Bt,He)}else Rt.render(et,Bt)};function ht(A,J,ce){A.transparent===!0&&A.side===pn&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,Jn(A,J,ce),A.side=ns,A.needsUpdate=!0,Jn(A,J,ce),A.side=pn):Jn(A,J,ce)}this.compile=function(A,J,ce=null){ce===null&&(ce=A),T=Ae.get(ce),T.init(J),x.push(T),ce.traverseVisible(function(se){se.isLight&&se.layers.test(J.layers)&&(T.pushLight(se),se.castShadow&&T.pushShadow(se))}),A!==ce&&A.traverseVisible(function(se){se.isLight&&se.layers.test(J.layers)&&(T.pushLight(se),se.castShadow&&T.pushShadow(se))}),T.setupLights();const ae=new Set;return A.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;const Ue=se.material;if(Ue)if(Array.isArray(Ue))for(let $e=0;$e<Ue.length;$e++){const De=Ue[$e];ht(De,ce,se),ae.add(De)}else ht(Ue,ce,se),ae.add(Ue)}),T=x.pop(),ae},this.compileAsync=function(A,J,ce=null){const ae=this.compile(A,J,ce);return new Promise(se=>{function Ue(){if(ae.forEach(function($e){I.get($e).currentProgram.isReady()&&ae.delete($e)}),ae.size===0){se(A);return}setTimeout(Ue,10)}be.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let tt=null;function at(A){tt&&tt(A)}function xt(){wt.stop()}function Ft(){wt.start()}const wt=new Jp;wt.setAnimationLoop(at),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(A){tt=A,Ge.setAnimationLoop(A),A===null?wt.stop():wt.start()},Ge.addEventListener("sessionstart",xt),Ge.addEventListener("sessionend",Ft),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(A,J);const ce=Ge.enabled===!0&&Ge.isPresenting===!0,ae=S!==null&&(ie===null||ce)&&S.begin(L,ie);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(J),J=Ge.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,J,ie),T=Ae.get(A,x.length),T.init(J),T.state.textureUnits=K.getTextureUnits(),x.push(T),Pe.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),te.setFromProjectionMatrix(Pe,ui,J.reversedDepth),_e=this.localClippingEnabled,ue=Ke.init(this.clippingPlanes,_e),C=Ee.get(A,D.length),C.init(),D.push(C),Ge.enabled===!0&&Ge.isPresenting===!0){const $e=L.xr.getDepthSensingMesh();$e!==null&&cn($e,J,-1/0,L.sortObjects)}cn(A,J,0,L.sortObjects),C.finish(),L.sortObjects===!0&&C.sort(X,le,J.reversedDepth),Qe=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,Qe&&lt.addToRenderList(C,A),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ue===!0&&Ke.beginShadows();const se=T.state.shadowsArray;if(je.render(se,A,J),ue===!0&&Ke.endShadows(),(ae&&S.hasRenderPass())===!1){const $e=C.opaque,De=C.transmissive;if(T.setupLights(),J.isArrayCamera){const Ze=J.cameras;if(De.length>0)for(let Je=0,ut=Ze.length;Je<ut;Je++){const mt=Ze[Je];kn($e,De,A,mt)}Qe&&lt.render(A);for(let Je=0,ut=Ze.length;Je<ut;Je++){const mt=Ze[Je];Qt(C,A,mt,mt.viewport)}}else De.length>0&&kn($e,De,A,J),Qe&&lt.render(A),Qt(C,A,J)}ie!==null&&Z===0&&(K.updateMultisampleRenderTarget(ie),K.updateRenderTargetMipmap(ie)),ae&&S.end(L),A.isScene===!0&&A.onAfterRender(L,A,J),Ne.resetDefaultState(),pe=-1,j=null,x.pop(),x.length>0?(T=x[x.length-1],K.setTextureUnits(T.state.textureUnits),ue===!0&&Ke.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,D.pop(),D.length>0?C=D[D.length-1]:C=null,O!==null&&O.renderEnd()};function cn(A,J,ce,ae){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)ce=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLightProbeGrid)T.pushLightProbeGrid(A);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||te.intersectsSprite(A)){ae&&Fe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pe);const $e=de.update(A),De=A.material;De.visible&&C.push(A,$e,De,ce,Fe.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||te.intersectsObject(A))){const $e=de.update(A),De=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Fe.copy(A.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Fe.copy($e.boundingSphere.center)),Fe.applyMatrix4(A.matrixWorld).applyMatrix4(Pe)),Array.isArray(De)){const Ze=$e.groups;for(let Je=0,ut=Ze.length;Je<ut;Je++){const mt=Ze[Je],et=De[mt.materialIndex];et&&et.visible&&C.push(A,$e,et,ce,Fe.z,mt)}}else De.visible&&C.push(A,$e,De,ce,Fe.z,null)}}const Ue=A.children;for(let $e=0,De=Ue.length;$e<De;$e++)cn(Ue[$e],J,ce,ae)}function Qt(A,J,ce,ae){const{opaque:se,transmissive:Ue,transparent:$e}=A;T.setupLightsView(ce),ue===!0&&Ke.setGlobalState(L.clippingPlanes,ce),ae&&b.viewport(ne.copy(ae)),se.length>0&&Zn(se,J,ce),Ue.length>0&&Zn(Ue,J,ce),$e.length>0&&Zn($e,J,ce),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function kn(A,J,ce,ae){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ae.id]===void 0){const et=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ae.id]=new pi(1,1,{generateMipmaps:!0,type:et?Li:Hn,minFilter:Zi,samples:Math.max(4,R.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const Ue=T.state.transmissionRenderTarget[ae.id],$e=ae.viewport||ne;Ue.setSize($e.z*L.transmissionResolutionScale,$e.w*L.transmissionResolutionScale);const De=L.getRenderTarget(),Ze=L.getActiveCubeFace(),Je=L.getActiveMipmapLevel();L.setRenderTarget(Ue),L.getClearColor(W),ee=L.getClearAlpha(),ee<1&&L.setClearColor(16777215,.5),L.clear(),Qe&&lt.render(ce);const ut=L.toneMapping;L.toneMapping=hi;const mt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),T.setupLightsView(ae),ue===!0&&Ke.setGlobalState(L.clippingPlanes,ae),Zn(A,ce,ae),K.updateMultisampleRenderTarget(Ue),K.updateRenderTargetMipmap(Ue),be.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Ct=0,Bt=J.length;Ct<Bt;Ct++){const zt=J[Ct],{object:Rt,geometry:Zt,material:He,group:qt}=zt;if(He.side===pn&&Rt.layers.test(ae.layers)){const _t=He.side;He.side=xn,He.needsUpdate=!0,mn(Rt,ce,ae,Zt,He,qt),He.side=_t,He.needsUpdate=!0,et=!0}}et===!0&&(K.updateMultisampleRenderTarget(Ue),K.updateRenderTargetMipmap(Ue))}L.setRenderTarget(De,Ze,Je),L.setClearColor(W,ee),mt!==void 0&&(ae.viewport=mt),L.toneMapping=ut}function Zn(A,J,ce){const ae=J.isScene===!0?J.overrideMaterial:null;for(let se=0,Ue=A.length;se<Ue;se++){const $e=A[se],{object:De,geometry:Ze,group:Je}=$e;let ut=$e.material;ut.allowOverride===!0&&ae!==null&&(ut=ae),De.layers.test(ce.layers)&&mn(De,J,ce,Ze,ut,Je)}}function mn(A,J,ce,ae,se,Ue){A.onBeforeRender(L,J,ce,ae,se,Ue),A.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),se.onBeforeRender(L,J,ce,ae,A,Ue),se.transparent===!0&&se.side===pn&&se.forceSinglePass===!1?(se.side=xn,se.needsUpdate=!0,L.renderBufferDirect(ce,J,ae,se,A,Ue),se.side=ns,se.needsUpdate=!0,L.renderBufferDirect(ce,J,ae,se,A,Ue),se.side=pn):L.renderBufferDirect(ce,J,ae,se,A,Ue),A.onAfterRender(L,J,ce,ae,se,Ue)}function Jn(A,J,ce){J.isScene!==!0&&(J=st);const ae=I.get(A),se=T.state.lights,Ue=T.state.shadowsArray,$e=se.state.version,De=we.getParameters(A,se.state,Ue,J,ce,T.state.lightProbeGridArray),Ze=we.getProgramCacheKey(De);let Je=ae.programs;ae.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?J.environment:null,ae.fog=J.fog;const ut=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ae.envMap=he.get(A.envMap||ae.environment,ut),ae.envMapRotation=ae.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",ze),Je=new Map,ae.programs=Je);let mt=Je.get(Ze);if(mt!==void 0){if(ae.currentProgram===mt&&ae.lightsStateVersion===$e)return sr(A,De),mt}else De.uniforms=we.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,ce,De),A.onBeforeCompile(De,L),mt=we.acquireProgram(De,Ze),Je.set(Ze,mt),ae.uniforms=De.uniforms;const et=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(et.clippingPlanes=Ke.uniform),sr(A,De),ae.needsLights=_n(A),ae.lightsStateVersion=$e,ae.needsLights&&(et.ambientLightColor.value=se.state.ambient,et.lightProbe.value=se.state.probe,et.directionalLights.value=se.state.directional,et.directionalLightShadows.value=se.state.directionalShadow,et.spotLights.value=se.state.spot,et.spotLightShadows.value=se.state.spotShadow,et.rectAreaLights.value=se.state.rectArea,et.ltc_1.value=se.state.rectAreaLTC1,et.ltc_2.value=se.state.rectAreaLTC2,et.pointLights.value=se.state.point,et.pointLightShadows.value=se.state.pointShadow,et.hemisphereLights.value=se.state.hemi,et.directionalShadowMatrix.value=se.state.directionalShadowMatrix,et.spotLightMatrix.value=se.state.spotLightMatrix,et.spotLightMap.value=se.state.spotLightMap,et.pointShadowMatrix.value=se.state.pointShadowMatrix),ae.lightProbeGrid=T.state.lightProbeGridArray.length>0,ae.currentProgram=mt,ae.uniformsList=null,mt}function vi(A){if(A.uniformsList===null){const J=A.currentProgram.getUniforms();A.uniformsList=to.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function sr(A,J){const ce=I.get(A);ce.outputColorSpace=J.outputColorSpace,ce.batching=J.batching,ce.batchingColor=J.batchingColor,ce.instancing=J.instancing,ce.instancingColor=J.instancingColor,ce.instancingMorph=J.instancingMorph,ce.skinning=J.skinning,ce.morphTargets=J.morphTargets,ce.morphNormals=J.morphNormals,ce.morphColors=J.morphColors,ce.morphTargetsCount=J.morphTargetsCount,ce.numClippingPlanes=J.numClippingPlanes,ce.numIntersection=J.numClipIntersection,ce.vertexAlphas=J.vertexAlphas,ce.vertexTangents=J.vertexTangents,ce.toneMapping=J.toneMapping}function Vo(A,J){if(A.length===0)return null;if(A.length===1)return A[0].texture!==null?A[0]:null;M.setFromMatrixPosition(J.matrixWorld);for(let ce=0,ae=A.length;ce<ae;ce++){const se=A[ce];if(se.texture!==null&&se.boundingBox.containsPoint(M))return se}return null}function Nn(A,J,ce,ae,se){J.isScene!==!0&&(J=st),K.resetTextureUnits();const Ue=J.fog,$e=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?J.environment:null,De=ie===null?L.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Mt.workingColorSpace,Ze=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Je=he.get(ae.envMap||$e,Ze),ut=ae.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,mt=!!ce.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),et=!!ce.morphAttributes.position,Ct=!!ce.morphAttributes.normal,Bt=!!ce.morphAttributes.color;let zt=hi;ae.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(zt=L.toneMapping);const Rt=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,Zt=Rt!==void 0?Rt.length:0,He=I.get(ae),qt=T.state.lights;if(ue===!0&&(_e===!0||A!==j)){const ke=A===j&&ae.id===pe;Ke.setState(ae,A,ke)}let _t=!1;ae.version===He.__version?(He.needsLights&&He.lightsStateVersion!==qt.state.version||He.outputColorSpace!==De||se.isBatchedMesh&&He.batching===!1||!se.isBatchedMesh&&He.batching===!0||se.isBatchedMesh&&He.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&He.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&He.instancing===!1||!se.isInstancedMesh&&He.instancing===!0||se.isSkinnedMesh&&He.skinning===!1||!se.isSkinnedMesh&&He.skinning===!0||se.isInstancedMesh&&He.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&He.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&He.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&He.instancingMorph===!1&&se.morphTexture!==null||He.envMap!==Je||ae.fog===!0&&He.fog!==Ue||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ke.numPlanes||He.numIntersection!==Ke.numIntersection)||He.vertexAlphas!==ut||He.vertexTangents!==mt||He.morphTargets!==et||He.morphNormals!==Ct||He.morphColors!==Bt||He.toneMapping!==zt||He.morphTargetsCount!==Zt||!!He.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(_t=!0):(_t=!0,He.__version=ae.version);let Sn=He.currentProgram;_t===!0&&(Sn=Jn(ae,J,se),O&&ae.isNodeMaterial&&O.onUpdateProgram(ae,Sn,He));let Xn=!1,Ht=!1,jn=!1;const P=Sn.getUniforms(),re=He.uniforms;if(b.useProgram(Sn.program)&&(Xn=!0,Ht=!0,jn=!0),ae.id!==pe&&(pe=ae.id,Ht=!0),He.needsLights){const ke=Vo(T.state.lightProbeGridArray,se);He.lightProbeGrid!==ke&&(He.lightProbeGrid=ke,Ht=!0)}if(Xn||j!==A){b.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),P.setValue(G,"projectionMatrix",A.projectionMatrix),P.setValue(G,"viewMatrix",A.matrixWorldInverse);const vt=P.map.cameraPosition;vt!==void 0&&vt.setValue(G,Xe.setFromMatrixPosition(A.matrixWorld)),R.logarithmicDepthBuffer&&P.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&P.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,Ht=!0,jn=!0)}if(He.needsLights&&(qt.state.directionalShadowMap.length>0&&P.setValue(G,"directionalShadowMap",qt.state.directionalShadowMap,K),qt.state.spotShadowMap.length>0&&P.setValue(G,"spotShadowMap",qt.state.spotShadowMap,K),qt.state.pointShadowMap.length>0&&P.setValue(G,"pointShadowMap",qt.state.pointShadowMap,K)),se.isSkinnedMesh){P.setOptional(G,se,"bindMatrix"),P.setOptional(G,se,"bindMatrixInverse");const ke=se.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),P.setValue(G,"boneTexture",ke.boneTexture,K))}se.isBatchedMesh&&(P.setOptional(G,se,"batchingTexture"),P.setValue(G,"batchingTexture",se._matricesTexture,K),P.setOptional(G,se,"batchingIdTexture"),P.setValue(G,"batchingIdTexture",se._indirectTexture,K),P.setOptional(G,se,"batchingColorTexture"),se._colorsTexture!==null&&P.setValue(G,"batchingColorTexture",se._colorsTexture,K));const Le=ce.morphAttributes;if((Le.position!==void 0||Le.normal!==void 0||Le.color!==void 0)&&q.update(se,ce,Sn),(Ht||He.receiveShadow!==se.receiveShadow)&&(He.receiveShadow=se.receiveShadow,P.setValue(G,"receiveShadow",se.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&J.environment!==null&&(re.envMapIntensity.value=J.environmentIntensity),re.dfgLUT!==void 0&&(re.dfgLUT.value=Ry()),Ht){if(P.setValue(G,"toneMappingExposure",L.toneMappingExposure),He.needsLights&&Go(re,jn),Ue&&ae.fog===!0&&Re.refreshFogUniforms(re,Ue),Re.refreshMaterialUniforms(re,ae,B,k,T.state.transmissionRenderTarget[A.id]),He.needsLights&&He.lightProbeGrid){const ke=He.lightProbeGrid;re.probesSH.value=ke.texture,re.probesMin.value.copy(ke.boundingBox.min),re.probesMax.value.copy(ke.boundingBox.max),re.probesResolution.value.copy(ke.resolution)}to.upload(G,vi(He),re,K)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(to.upload(G,vi(He),re,K),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&P.setValue(G,"center",se.center),P.setValue(G,"modelViewMatrix",se.modelViewMatrix),P.setValue(G,"normalMatrix",se.normalMatrix),P.setValue(G,"modelMatrix",se.matrixWorld),ae.uniformsGroups!==void 0){const ke=ae.uniformsGroups;for(let vt=0,Lt=ke.length;vt<Lt;vt++){const Un=ke[vt];xe.update(Un,Sn),xe.bind(Un,Sn)}}return Sn}function Go(A,J){A.ambientLightColor.needsUpdate=J,A.lightProbe.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function _n(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(A,J,ce){const ae=I.get(A);ae.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),I.get(A.texture).__webglTexture=J,I.get(A.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ce,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,J){const ce=I.get(A);ce.__webglFramebuffer=J,ce.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(A,J=0,ce=0){ie=A,Q=J,Z=ce;let ae=null,se=!1,Ue=!1;if(A){const De=I.get(A);if(De.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(G.FRAMEBUFFER,De.__webglFramebuffer),ne.copy(A.viewport),z.copy(A.scissor),ve=A.scissorTest,b.viewport(ne),b.scissor(z),b.setScissorTest(ve),pe=-1;return}else if(De.__webglFramebuffer===void 0)K.setupRenderTarget(A);else if(De.__hasExternalTextures)K.rebindTextures(A,I.get(A.texture).__webglTexture,I.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ut=A.depthTexture;if(De.__boundDepthTexture!==ut){if(ut!==null&&I.has(ut)&&(A.width!==ut.image.width||A.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(A)}}const Ze=A.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ue=!0);const Je=I.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[J])?ae=Je[J][ce]:ae=Je[J],se=!0):A.samples>0&&K.useMultisampledRTT(A)===!1?ae=I.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?ae=Je[ce]:ae=Je,ne.copy(A.viewport),z.copy(A.scissor),ve=A.scissorTest}else ne.copy(Se).multiplyScalar(B).floor(),z.copy(Ve).multiplyScalar(B).floor(),ve=Be;if(ce!==0&&(ae=$),b.bindFramebuffer(G.FRAMEBUFFER,ae)&&b.drawBuffers(A,ae),b.viewport(ne),b.scissor(z),b.setScissorTest(ve),se){const De=I.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+J,De.__webglTexture,ce)}else if(Ue){const De=J;for(let Ze=0;Ze<A.textures.length;Ze++){const Je=I.get(A.textures[Ze]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ze,Je.__webglTexture,ce,De)}}else if(A!==null&&ce!==0){const De=I.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,De.__webglTexture,ce)}pe=-1},this.readRenderTargetPixels=function(A,J,ce,ae,se,Ue,$e,De=0){if(!(A&&A.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=I.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$e!==void 0&&(Ze=Ze[$e]),Ze){b.bindFramebuffer(G.FRAMEBUFFER,Ze);try{const Je=A.textures[De],ut=Je.format,mt=Je.type;if(A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+De),!R.textureFormatReadable(ut)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!R.textureTypeReadable(mt)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-ae&&ce>=0&&ce<=A.height-se&&G.readPixels(J,ce,ae,se,Ie.convert(ut),Ie.convert(mt),Ue)}finally{const Je=ie!==null?I.get(ie).__webglFramebuffer:null;b.bindFramebuffer(G.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(A,J,ce,ae,se,Ue,$e,De=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=I.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$e!==void 0&&(Ze=Ze[$e]),Ze)if(J>=0&&J<=A.width-ae&&ce>=0&&ce<=A.height-se){b.bindFramebuffer(G.FRAMEBUFFER,Ze);const Je=A.textures[De],ut=Je.format,mt=Je.type;if(A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+De),!R.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!R.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,et),G.bufferData(G.PIXEL_PACK_BUFFER,Ue.byteLength,G.STREAM_READ),G.readPixels(J,ce,ae,se,Ie.convert(ut),Ie.convert(mt),0);const Ct=ie!==null?I.get(ie).__webglFramebuffer:null;b.bindFramebuffer(G.FRAMEBUFFER,Ct);const Bt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Og(G,Bt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,et),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ue),G.deleteBuffer(et),G.deleteSync(Bt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,J=null,ce=0){const ae=Math.pow(2,-ce),se=Math.floor(A.image.width*ae),Ue=Math.floor(A.image.height*ae),$e=J!==null?J.x:0,De=J!==null?J.y:0;K.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,ce,0,0,$e,De,se,Ue),b.unbindTexture()},this.copyTextureToTexture=function(A,J,ce=null,ae=null,se=0,Ue=0){let $e,De,Ze,Je,ut,mt,et,Ct,Bt;const zt=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(ce!==null)$e=ce.max.x-ce.min.x,De=ce.max.y-ce.min.y,Ze=ce.isBox3?ce.max.z-ce.min.z:1,Je=ce.min.x,ut=ce.min.y,mt=ce.isBox3?ce.min.z:0;else{const re=Math.pow(2,-se);$e=Math.floor(zt.width*re),De=Math.floor(zt.height*re),A.isDataArrayTexture?Ze=zt.depth:A.isData3DTexture?Ze=Math.floor(zt.depth*re):Ze=1,Je=0,ut=0,mt=0}ae!==null?(et=ae.x,Ct=ae.y,Bt=ae.z):(et=0,Ct=0,Bt=0);const Rt=Ie.convert(J.format),Zt=Ie.convert(J.type);let He;J.isData3DTexture?(K.setTexture3D(J,0),He=G.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(K.setTexture2DArray(J,0),He=G.TEXTURE_2D_ARRAY):(K.setTexture2D(J,0),He=G.TEXTURE_2D),b.activeTexture(G.TEXTURE0),b.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,J.flipY),b.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),b.pixelStorei(G.UNPACK_ALIGNMENT,J.unpackAlignment);const qt=b.getParameter(G.UNPACK_ROW_LENGTH),_t=b.getParameter(G.UNPACK_IMAGE_HEIGHT),Sn=b.getParameter(G.UNPACK_SKIP_PIXELS),Xn=b.getParameter(G.UNPACK_SKIP_ROWS),Ht=b.getParameter(G.UNPACK_SKIP_IMAGES);b.pixelStorei(G.UNPACK_ROW_LENGTH,zt.width),b.pixelStorei(G.UNPACK_IMAGE_HEIGHT,zt.height),b.pixelStorei(G.UNPACK_SKIP_PIXELS,Je),b.pixelStorei(G.UNPACK_SKIP_ROWS,ut),b.pixelStorei(G.UNPACK_SKIP_IMAGES,mt);const jn=A.isDataArrayTexture||A.isData3DTexture,P=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){const re=I.get(A),Le=I.get(J),ke=I.get(re.__renderTarget),vt=I.get(Le.__renderTarget);b.bindFramebuffer(G.READ_FRAMEBUFFER,ke.__webglFramebuffer),b.bindFramebuffer(G.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Lt=0;Lt<Ze;Lt++)jn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,I.get(A).__webglTexture,se,mt+Lt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,I.get(J).__webglTexture,Ue,Bt+Lt)),G.blitFramebuffer(Je,ut,$e,De,et,Ct,$e,De,G.DEPTH_BUFFER_BIT,G.NEAREST);b.bindFramebuffer(G.READ_FRAMEBUFFER,null),b.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(se!==0||A.isRenderTargetTexture||I.has(A)){const re=I.get(A),Le=I.get(J);b.bindFramebuffer(G.READ_FRAMEBUFFER,V),b.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let ke=0;ke<Ze;ke++)jn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,re.__webglTexture,se,mt+ke):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,re.__webglTexture,se),P?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Le.__webglTexture,Ue,Bt+ke):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Le.__webglTexture,Ue),se!==0?G.blitFramebuffer(Je,ut,$e,De,et,Ct,$e,De,G.COLOR_BUFFER_BIT,G.NEAREST):P?G.copyTexSubImage3D(He,Ue,et,Ct,Bt+ke,Je,ut,$e,De):G.copyTexSubImage2D(He,Ue,et,Ct,Je,ut,$e,De);b.bindFramebuffer(G.READ_FRAMEBUFFER,null),b.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else P?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(He,Ue,et,Ct,Bt,$e,De,Ze,Rt,Zt,zt.data):J.isCompressedArrayTexture?G.compressedTexSubImage3D(He,Ue,et,Ct,Bt,$e,De,Ze,Rt,zt.data):G.texSubImage3D(He,Ue,et,Ct,Bt,$e,De,Ze,Rt,Zt,zt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ue,et,Ct,$e,De,Rt,Zt,zt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ue,et,Ct,zt.width,zt.height,Rt,zt.data):G.texSubImage2D(G.TEXTURE_2D,Ue,et,Ct,$e,De,Rt,Zt,zt);b.pixelStorei(G.UNPACK_ROW_LENGTH,qt),b.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_t),b.pixelStorei(G.UNPACK_SKIP_PIXELS,Sn),b.pixelStorei(G.UNPACK_SKIP_ROWS,Xn),b.pixelStorei(G.UNPACK_SKIP_IMAGES,Ht),Ue===0&&J.generateMipmaps&&G.generateMipmap(He),b.unbindTexture()},this.initRenderTarget=function(A){I.get(A).__webglFramebuffer===void 0&&K.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?K.setTextureCube(A,0):A.isData3DTexture?K.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?K.setTexture2DArray(A,0):K.setTexture2D(A,0),b.unbindTexture()},this.resetState=function(){Q=0,Z=0,ie=null,b.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}const ph={type:"change"},Rd={type:"start"},rf={type:"end"},Hr=new er,fh=new qi,Ly=Math.cos(70*Hg.DEG2RAD),en=new H,Rn=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Pl=1e-6;class of extends kv{constructor(e,t=null){super(e,t),this.state=Nt.NONE,this.target=new H,this.cursor=new H,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ia.ROTATE,MIDDLE:ia.DOLLY,RIGHT:ia.PAN},this.touches={ONE:ea.ROTATE,TWO:ea.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new H,this._lastQuaternion=new Wn,this._lastTargetPosition=new H,this._quat=new Wn().setFromUnitVectors(e.up,new H(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hu,this._sphericalDelta=new Hu,this._scale=1,this._panOffset=new H,this._rotateStart=new nt,this._rotateEnd=new nt,this._rotateDelta=new nt,this._panStart=new nt,this._panEnd=new nt,this._panDelta=new nt,this._dollyStart=new nt,this._dollyEnd=new nt,this._dollyDelta=new nt,this._dollyDirection=new H,this._mouse=new nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dy.bind(this),this._onPointerDown=Py.bind(this),this._onPointerUp=Iy.bind(this),this._onContextMenu=zy.bind(this),this._onMouseWheel=Uy.bind(this),this._onKeyDown=Fy.bind(this),this._onTouchStart=Oy.bind(this),this._onTouchMove=By.bind(this),this._onMouseDown=ky.bind(this),this._onMouseMove=Ny.bind(this),this._interceptControlDown=Hy.bind(this),this._interceptControlUp=$y.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ph),this.update(),this.state=Nt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;en.copy(t).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),s<-Math.PI?s+=Rn:s>Math.PI&&(s-=Rn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),t.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=en.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new H(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new H(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Hr.origin.copy(this.object.position),Hr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hr.direction))<Ly?this.object.lookAt(this.target):(fh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hr.intersectPlane(fh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Pl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Pl||this._lastTargetPosition.distanceToSquared(this.target)>Pl?(this.dispatchEvent(ph),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Rn/60*this.autoRotateSpeed*e:Rn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){en.setFromMatrixColumn(t,0),en.multiplyScalar(-e),this._panOffset.add(en)}_panUp(e,t){this.screenSpacePanning===!0?en.setFromMatrixColumn(t,1):(en.setFromMatrixColumn(t,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(e),this._panOffset.add(en)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;en.copy(s).sub(this.target);let a=en.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,a=t-i.top,r=i.width,o=i.height;this._mouse.x=s/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,a=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new nt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function Py(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Dy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Iy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rf),this.state=Nt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function ky(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ia.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Nt.DOLLY;break;case ia.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}break;case ia.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Rd)}function Ny(n){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Uy(n){this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE||(n.preventDefault(),this.dispatchEvent(Rd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rf))}function Fy(n){this.enabled!==!1&&this._handleKeyDown(n)}function Oy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case ea.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Nt.TOUCH_ROTATE;break;case ea.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case ea.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Nt.TOUCH_DOLLY_PAN;break;case ea.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Rd)}function By(n){switch(this._trackPointer(n),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Nt.NONE}}function zy(n){this.enabled!==!1&&n.preventDefault()}function Hy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $y(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Vy=10,$c=64,Gy=264;function Wy(n){const e=[];for(let t=0;t<Math.min(n.length,256);t++){const i=n.charCodeAt(t);e.push(i>=97&&i<=122?(i-97)*22/Gy:1)}return e}function lf(n,e){const t=n.values&&n.values.length?n.values:Wy(n.pattern??"");if(!t.length||!Number.isFinite(e))return 1;const i=n.fps&&n.fps>0?n.fps:Vy,s=Math.floor(Math.max(0,e)*i);return t[s%t.length]}function qy(n,e,t,i,s){n.fill(1);for(const a of e)a.id<0||a.id>=n.length||(s?.has(a.id)?n[a.id]=0:i&&(n[a.id]=lf(a,t)))}const Vc=.1;function Xy(n,e,t=Vc){return n<=1||!Number.isFinite(e)||!(t>0)?0:Math.floor(Math.max(0,e)/t)%n}function Yy(n,e,t){if(!(t>0)||!Number.isFinite(n)||!Number.isFinite(e))return 0;const i=-n*e/t,s=i-Math.floor(i);return s>=1?0:s}function Ky(n,e){const t=i=>Math.sin(e*i);switch(n){case 1:return .7+.3*t(2);case 2:return .7+.3*t(8);case 3:return .5+.5*t(2);case 4:return .5+.5*t(8);case 9:return t(4)>0?1:.08;case 10:return t(16)>0?1:.08;case 11:return t(36)>0?1:.08;case 12:return .8+.2*t(13)*t(31);case 13:return .75+.25*t(37)*t(53);default:return 1}}const Zy=.6,cf=3,mh=.4,gh=8,Fa=(n,e,t)=>n<e?e:n>t?t:n,vh=n=>Math.hypot(n[0]??0,n[1]??0,n[2]??0);function xh(n,e,t){const i=2*(n+e);if(!(i>0)||!Number.isFinite(t))return 0;const s=(t%i+i)%i;return s<n?s/n:s<n+e?1:s<2*n+e?1-(s-n-e)/n:0}const ps=[0,0,0];function Jy(n,e){if(n.kind==="rotating"){const s=n.rot_delta??ps;return{offset:ps,rot:[s[0]*e,s[1]*e,s[2]*e]}}const t=n.speed>0?n.speed:100,i=Fa(n.wait,Zy,cf);if(n.open_offset){const s=Fa(vh(n.open_offset)/t,mh,gh),a=xh(s,i,e)*(n.start_open?-1:1);return{offset:[n.open_offset[0]*a,n.open_offset[1]*a,n.open_offset[2]*a],rot:ps}}if(n.rot_delta){const s=Fa(vh(n.rot_delta)/t,mh,gh),a=xh(s,i,e)*(n.start_open?-1:1);return{offset:ps,rot:[n.rot_delta[0]*a,n.rot_delta[1]*a,n.rot_delta[2]*a]}}return{offset:ps,rot:ps}}function jy(n,e,t){const i=n.points;if(!i.length)return ps;if(i.length===1)return i[0];const s=i.map((c,u)=>u);if(n.looped)s.push(0);else for(let c=i.length-2;c>=0;c--)s.push(c);let a=e>0?e:100;const r=[];let o=0;for(let c=0;c+1<s.length;c++){const u=s[c],h=s[c+1],p=n.speeds[h];p&&p>0&&(a=p);const m=Fa(Qy(i[u],i[h])/a,.05,60),v=Fa(n.waits[h]??0,0,cf);r.push({from:u,to:h,travel:m,wait:v}),o+=m+v}if(!(o>0)||!Number.isFinite(t))return i[0];let l=(t%o+o)%o;for(const c of r){if(l<c.travel){const u=l/c.travel,h=i[c.from],p=i[c.to];return[h[0]+(p[0]-h[0])*u,h[1]+(p[1]-h[1])*u,h[2]+(p[2]-h[2])*u]}if(l-=c.travel,l<c.wait)return i[c.to];l-=c.wait}return i[0]}function Qy(n,e){return Math.hypot((e[0]??0)-(n[0]??0),(e[1]??0)-(n[1]??0),(e[2]??0)-(n[2]??0))}function eM(n){const e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function tM(n,e,t){const i=new Uint8Array(t);let s=0,a=e;for(;s<t;){const r=n[a++];if(r===void 0)return null;if(r!==0){i[s++]=r;continue}const o=n[a++];if(o===void 0||o===0)return null;s+=Math.min(o,t-s)}return i}class nM{constructor(e){this.d=e,this.vis=eM(e.visibility),this.leafCount=Math.floor(e.leaves.length/4)}vis;leafCount;cache=new Map;leafAt(e,t,i){const{nodes:s,planes:a}=this.d,r=Math.floor(s.length/3);let o=this.d.headnode;for(let l=0;l<=r;l++){if(o<0){const p=-1-o;return p<this.leafCount?p:-1}if(o>=r)return-1;const c=s[o*3],u=c*4;if(u+3>=a.length||c<0)return-1;const h=a[u]*e+a[u+1]*t+a[u+2]*i-a[u+3];o=s[o*3+(h<0?2:1)]}return-1}contentsOf(e){return this.d.leaves[e*4]??-2}facesVisibleFrom(e){if(e<0)return null;if(this.cache.has(e))return this.cache.get(e);const t=this.compute(e);return this.cache.size>96&&this.cache.delete(this.cache.keys().next().value),this.cache.set(e,t),t}compute(e){const{leaves:t,marksurfaces:i,visleafs:s,world_face_count:a,world_first_face:r}=this.d,o=t[e*4+1];if(e===0||o<0||s<=0||this.vis.length===0||s+1>this.leafCount)return null;const l=tM(this.vis,o,Math.ceil(s/8));if(!l)return null;const c=new Uint8Array(Math.max(0,a)),u=h=>{const p=t[h*4+2],m=t[h*4+3];for(let v=0;v<m;v++){const _=i[p+v];if(_===void 0)continue;const g=_-r;g>=0&&g<c.length&&(c[g]=1)}};u(e);for(let h=0;h<s;h++)l[h>>3]&1<<(h&7)&&u(h+1);return c}predicate(e){if(!e)return null;const t=this.d.world_first_face;return i=>{const s=i-t;return s<0||s>=e.length||e[s]===1}}}const df=1e5,uf=4e5,hf=12;function iM(n,e=df,t=uf,i=hf){const s=[],a=Math.min(Math.max(0,n),t);let r=0;for(;r<a&&s.length<i;){const o=Math.min(e,a-r);s.push({offset:r,limit:o}),r+=o}return s}class sM{constructor(e=df,t=uf,i=hf){this.windowSize=e,this.maxTriangles=t,this.maxWindows=i}loaded=0;total=0;windows=0;cursor=0;finished=!1;capped=!1;truncated=!1;next(){return this.finished||this.cursor===null?null:this.windows>=this.maxWindows||this.loaded>=this.maxTriangles?(this.finished=!0,this.capped=!0,null):{offset:this.cursor,limit:Math.min(this.windowSize,this.maxTriangles-this.loaded)}}accept(e){this.windows++,this.loaded+=Math.max(0,e.triangles),this.total=Math.max(this.total,e.total_triangles),this.truncated||=e.truncated;const t=e.next_offset!==null&&e.next_offset>e.offset;e.next_offset===null||!t||e.triangles<=0?(this.cursor=null,this.finished=!0):this.cursor=e.next_offset}cancel(){this.finished=!0,this.cursor=null}progress(){const e=this.total,t=Math.min(e,this.maxTriangles);return{loaded:this.loaded,total:e,windows:this.windows,planned:e>0?iM(e,this.windowSize,this.maxTriangles,this.maxWindows).length:0,done:this.finished,capped:this.capped,truncated:this.truncated,fraction:this.finished&&!this.capped?1:t>0?Math.min(1,this.loaded/t):0}}}function aM(n){const e=new Float32Array(n.length-n.length%3);for(let t=0;t+2<n.length;t+=3)e[t]=n[t],e[t+1]=n[t+2],e[t+2]=-n[t+1];return e}const pf=16,rM=64*1024*1024,oM=2,lM=400,cM=100;function _h(n){return nn(n.origin[0],n.origin[1],n.origin[2])}function Ys(n){const e=(n??"").trim();if(!e)return{ok:!1,reason:"noFile"};if(e.startsWith("!")||e.startsWith("#"))return{ok:!1,reason:"sentence"};const t=e.replace(/\\/g,"/").replace(/^\/+/,"");return{ok:!0,rel:/^sound\//i.test(t)?t:`sound/${t}`}}function dM(n){const e=(n??"").trim().replace(/\\/g,"/");return e?e.slice(e.lastIndexOf("/")+1):"—"}const uM=.06;function ff(n){const e=Math.max(2,n);return{refDistance:Math.max(1,e*uM),maxDistance:e,rolloffFactor:1}}function hM(n,e){const t=Math.min(Math.max(n,e.refDistance),e.maxDistance),i=e.maxDistance-e.refDistance;return i<=0?1:Math.min(1,Math.max(0,1-e.rolloffFactor*(t-e.refDistance)/i))}function bh(n,e){return e===null||n<e}function pM(n,e){return Math.hypot(n[0]-e[0],n[1]-e[1],n[2]-e[2])}function fM(n){if(n.silenced)return 0;const e=n.radius===null?1:hM(n.distance,ff(n.radius));return Xa(n.volume)*e*Xa(n.master)}const Xa=n=>Number.isFinite(n)?Math.min(1,Math.max(0,n)):0;function mM(n,e=-60){if(!(n>0))return 0;const t=20*Math.log10(n);return Xa((t-e)/-e)}function gM(n){if(!n.length)return 0;let e=0;for(let t=0;t<n.length;t++){const i=((n[t]??128)-128)/128;e+=i*i}return Math.sqrt(e/n.length)}function yh(n,e){return e.preview!==null?n===e.preview:e.muteAll?!1:e.solo.size>0?e.solo.has(n):!e.muted.has(n)}function vM(n,e){return e<=0?[]:[...n].sort((t,i)=>t.distance-i.distance||t.id-i.id).slice(0,e).map(t=>t.id)}function Mh(n,e,t){const i=n[0];if(!i||!(e>0))return null;const s=i.start_sample/e;if(!(s>=0)||t>0&&s>=t)return null;if(i.end_sample===null)return{start:s,end:0};const a=i.end_sample/e;return a>s?{start:s,end:t>0?Math.min(a,t):a}:{start:s,end:0}}class xM{constructor(e){this.maxBytes=e}map=new Map;clock=0;get size(){return this.map.size}get bytes(){let e=0;for(const t of this.map.values())e+=t.bytes;return e}has(e){return this.map.has(e)}get(e){const t=this.map.get(e);if(t)return t.used=++this.clock,t.value}put(e,t,i,s=()=>!1){return this.map.set(e,{value:t,bytes:i,used:++this.clock}),this.trim(s,e)}trim(e=()=>!1,t){const i=[];let s=this.bytes;if(s<=this.maxBytes)return i;const a=[...this.map.entries()].sort((r,o)=>r[1].used-o[1].used);for(const[r,o]of a){if(s<=this.maxBytes)break;r===t||e(r)||(this.map.delete(r),s-=o.bytes,i.push(r))}return i}clear(){this.map.clear()}}function _M(n){const e=n.indexOf(",");if(!n.startsWith("data:")||e<0)throw new Error("data URL inválida");const t=atob(n.slice(e+1)),i=new Uint8Array(t.length);for(let s=0;s<t.length;s++)i[s]=t.charCodeAt(s);return i.buffer}function mf(n){return n*137.508%360}function bM(n){return`hsl(${Math.round(mf(n))} 75% 58%)`}const $r=n=>n instanceof Error?n.message:typeof n=="string"?n:JSON.stringify(n);class yM{constructor(e,t,i=rM){this.sources=e,this.backend=t,this.cache=new xM(i);for(const s of e){this.byId.set(s.id,s),this.rt.set(s.id,{voice:null,done:!1,loading:!1,level:0});const a=Ys(s.file);a.ok||this.failed.set(this.keyOf(s),{code:a.reason})}}ctx=null;master=null;disposed=!1;masterVolume=.8;muteAll=!1;repeatAll=!0;maxVoices=pf;mutes=new Set;solos=new Set;preview=null;byId=new Map;rt=new Map;probes=new Map;cache;loading=new Map;failed=new Map;pending=[];activeLoads=0;probeAbort=!1;listener={pos:[0,0,0],fwd:[0,0,-1],up:[0,1,0]};lastSelect=-1/0;changed=null;get enabled(){return this.ctx!==null&&!this.disposed}get contextState(){return this.ctx?.state??null}onChange(e){this.changed=e}async enable(){if(!this.disposed){if(!this.ctx){const e=window.AudioContext??window.webkitAudioContext;if(!e)throw new Error("Web Audio indisponível");this.ctx=new e({latencyHint:"interactive"}),this.master=this.ctx.createGain(),this.master.gain.value=this.muteAll?0:this.masterVolume,this.master.connect(this.ctx.destination)}this.probe(),this.ctx.state==="suspended"&&await this.ctx.resume(),this.lastSelect=-1/0,this.changed?.()}}async pause(){this.ctx&&this.ctx.state==="running"&&await this.ctx.suspend(),this.changed?.()}dispose(){if(this.disposed)return;this.disposed=!0,this.probeAbort=!0;for(const t of[...this.rt.keys()])this.stopVoice(t,!0);this.pending.length=0,this.cache.clear(),this.loading.clear(),this.probes.clear(),this.master?.disconnect();const e=this.ctx;this.ctx=null,this.master=null,e&&e.state!=="closed"&&e.close().catch(()=>{}),this.changed=null}setMasterVolume(e){this.masterVolume=Xa(e),this.applyMaster()}getMasterVolume(){return this.masterVolume}setMuteAll(e){this.muteAll=e,this.applyMaster(),this.lastSelect=-1/0}isMuteAll(){return this.muteAll}setRepeatAll(e){this.repeatAll=e;for(const t of this.rt.values())t.done=!1;for(const t of this.rt.keys())this.stopVoice(t);this.lastSelect=-1/0}isRepeatAll(){return this.repeatAll}setMaxVoices(e){this.maxVoices=Math.max(1,Math.floor(e)),this.lastSelect=-1/0}setMuted(e,t){t?this.mutes.add(e):this.mutes.delete(e),this.lastSelect=-1/0}setSolo(e,t){t?this.solos.add(e):this.solos.delete(e),this.lastSelect=-1/0}setPreview(e){if(this.preview===e)return;const t=this.preview;if(this.preview=e,t!==null&&this.stopVoice(t),e!==null){const i=this.rt.get(e);i&&(i.done=!1),this.stopVoice(e)}this.lastSelect=-1/0}getPreview(){return this.preview}isMuted(e){return this.mutes.has(e)}isSolo(e){return this.solos.has(e)}applyMaster(){!this.master||!this.ctx||this.master.gain.setTargetAtTime(this.muteAll?0:this.masterVolume,this.ctx.currentTime,.02)}mix(){return{muted:this.mutes,solo:this.solos,preview:this.preview,muteAll:this.muteAll}}update(e,t,i,s){this.listener={pos:e,fwd:t,up:i};const a=this.ctx;if(!a||this.disposed)return;const r=a.listener;if(r.positionX)r.positionX.value=e[0],r.positionY.value=e[1],r.positionZ.value=e[2],r.forwardX.value=t[0],r.forwardY.value=t[1],r.forwardZ.value=t[2],r.upX.value=i[0],r.upY.value=i[1],r.upZ.value=i[2];else{const o=r;o.setPosition(e[0],e[1],e[2]),o.setOrientation(t[0],t[1],t[2],i[0],i[1],i[2])}s-this.lastSelect>=cM&&(this.lastSelect=s,this.reselect())}distanceTo(e){return pM(this.listener.pos,_h(e))}reselect(){if(!this.ctx||this.ctx.state!=="running")return;const e=this.mix(),t=[];for(const s of this.sources){if(this.unavailableOf(s))continue;const r=this.preview===s.id;if(!yh(s.id,e)||s.startSilent&&!r&&!this.solos.has(s.id)||this.rt.get(s.id).done&&!r)continue;const l=r||s.radius===null?0:this.distanceTo(s);!r&&!bh(l,s.radius)||t.push({id:s.id,distance:l})}const i=new Set(vM(t,this.maxVoices));for(const s of this.rt.keys())i.has(s)||this.stopVoice(s);for(const s of i)this.ensureVoice(s)}ensureVoice(e){const t=this.byId.get(e),i=this.rt.get(e);if(i.voice||i.loading)return;const s=Ys(t.file);if(!s.ok)return;const a=this.cache.get(s.rel);if(a){this.startVoice(t,i,s.rel,a);return}i.loading=!0,this.load(s.rel).then(r=>{i.loading=!1,!this.disposed&&(this.changed?.(),"buffer"in r&&(this.lastSelect=-1/0))})}startVoice(e,t,i,s){const a=this.ctx,r=this.master;if(!a||!r||t.voice)return;const o=e.radius===null||this.preview===e.id,l=a.createBufferSource();l.buffer=s.buffer;const c=Mh(s.info.loops,s.info.sample_rate,s.info.duration_secs);(c!==null||this.repeatAll||this.preview===e.id)&&(l.loop=!0,c&&(l.loopStart=c.start,l.loopEnd=c.end));const h=a.createGain();h.gain.value=0;const p=a.createAnalyser();p.fftSize=256;let m=null;if(l.connect(h),o)h.connect(p);else{const _=ff(e.radius);m=a.createPanner(),m.panningModel="HRTF",m.distanceModel="linear",m.refDistance=_.refDistance,m.maxDistance=_.maxDistance,m.rolloffFactor=_.rolloffFactor;const[g,f,w]=_h(e);m.positionX.value=g,m.positionY.value=f,m.positionZ.value=w,h.connect(m),m.connect(p)}p.connect(r);const v={src:l,gain:h,panner:m,analyser:p,data:new Uint8Array(p.fftSize),flat:o,rel:i,ended:!1};l.onended=()=>{v.ended=!0,t.voice===v&&(t.voice=null,t.done=!l.loop,this.disconnect(v),this.changed?.())},t.voice=v,h.gain.setTargetAtTime(Xa(e.volume),a.currentTime,.03),l.start(),this.changed?.()}stopVoice(e,t=!1){const i=this.rt.get(e),s=i?.voice;if(!i||!s)return;i.voice=null,i.level=0;const a=this.ctx;if(s.src.onended=null,a&&!t){s.gain.gain.cancelScheduledValues(a.currentTime),s.gain.gain.setTargetAtTime(0,a.currentTime,.015);try{s.src.stop(a.currentTime+.08)}catch{}s.src.onended=()=>this.disconnect(s)}else{try{s.src.stop()}catch{}this.disconnect(s)}}disconnect(e){e.src.onended=null;try{e.src.disconnect(),e.gain.disconnect(),e.panner?.disconnect(),e.analyser.disconnect()}catch{}}keyOf(e){const t=Ys(e.file);return t.ok?t.rel:`#${e.id}`}unavailableOf(e){const t=Ys(e.file);return t.ok?this.failed.get(t.rel)??this.probes.get(t.rel)?.fail:{code:t.reason}}enqueue(e){return new Promise((t,i)=>{const s=()=>{this.activeLoads++,e().then(t,i).finally(()=>{this.activeLoads--,this.pending.shift()?.()})};this.activeLoads<oM?s():this.pending.push(s)})}async inspect(e){const t=this.probes.get(e);if(t)return t;let i;try{const s=await this.backend.analyze(e);i=s.playable?{info:s}:{info:s,fail:{code:"codec",detail:s.codec}}}catch(s){i={fail:{code:"missing",detail:$r(s)}}}return this.disposed||(this.probes.set(e,i),i.fail&&this.failed.set(e,i.fail)),i}probe(){this.probeStarted||this.disposed||(this.probeStarted=!0,this.probeAll())}probeStarted=!1;async probeAll(){const e=[];for(const t of this.sources){const i=Ys(t.file);if(i.ok&&!e.includes(i.rel)&&e.push(i.rel),e.length>=lM)break}for(const t of e){if(this.probeAbort||this.disposed)return;this.probes.has(t)||await this.enqueue(()=>this.inspect(t)),this.changed?.()}}load(e){const t=this.loading.get(e);if(t)return t;const i=this.enqueue(async()=>{const s=await this.inspect(e);if(s.fail||!s.info)return s.fail??{code:"missing"};const a=this.ctx;if(!a||this.disposed)return{code:"decode"};let r;try{r=await this.backend.read(e)}catch(o){const l={code:/grande|large|exceed|limite/i.test($r(o))?"tooBig":"missing",detail:$r(o)};return this.failed.set(e,l),l}try{const o=await a.decodeAudioData(r),l={buffer:o,info:s.info};return this.disposed||this.cache.put(e,l,o.length*o.numberOfChannels*4,c=>this.isPlaying(c)),l}catch(o){const l={code:"decode",detail:$r(o)};return this.failed.set(e,l),l}});return this.loading.set(e,i),i.finally(()=>this.loading.delete(e)),i}isPlaying(e){for(const t of this.rt.values())if(t.voice?.rel===e)return!0;return!1}states(){const e=this.mix(),t=[];for(const i of this.sources){const s=this.rt.get(i.id),a=this.unavailableOf(i),r=Ys(i.file),o=r.ok?this.probes.get(r.rel):void 0,l=this.distanceTo(i),c=this.preview===i.id,u=!yh(i.id,e)||i.startSilent&&!c&&!this.solos.has(i.id),h=fM({volume:i.volume,distance:c?0:l,radius:c?null:i.radius,master:this.masterVolume,silenced:u});let p=0;s.voice&&!s.voice.ended&&(s.voice.analyser.getByteTimeDomainData(s.voice.data),p=mM(gM(s.voice.data))),s.level=p;const m=a?"unavailable":s.voice?"playing":s.loading?"loading":s.done?"done":"idle";t.push({id:i.id,status:m,reason:a,distance:l,inRange:bh(l,i.radius),gain:h,muted:this.mutes.has(i.id),solo:this.solos.has(i.id),silenced:u,previewing:c,level:p,loops:o?.info?Mh(o.info.loops,o.info.sample_rate,o.info.duration_secs)!==null:!1,duration:o?.info?.duration_secs??null})}return t}activeCount(){let e=0;for(const t of this.rt.values())t.voice&&e++;return e}cacheBytes(){return this.cache.bytes}}const MM=4e3,wh=1500,wM=600,SM=2e5,EM=300,TM={1:4176208,2:5012723,3:15763518},Oa=n=>new ot().setRGB((n[0]??0)/255,(n[1]??0)/255,(n[2]??0)/255,$t);function Oo(n){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");t&&n(t);const i=new Po(e);return i.colorSpace=$t,i}function Ld(n,e){n.fillStyle="rgba(13,17,23,0.82)",n.beginPath(),n.arc(32,32,29,0,Math.PI*2),n.fill(),n.lineWidth=3,n.strokeStyle=e,n.stroke()}function AM(){return Oo(n=>{Ld(n,"#58a6ff"),n.fillStyle="#e6edf3",n.beginPath(),n.moveTo(17,27),n.lineTo(26,27),n.lineTo(36,19),n.lineTo(36,45),n.lineTo(26,37),n.lineTo(17,37),n.closePath(),n.fill(),n.strokeStyle="#e6edf3",n.lineWidth=3,n.beginPath(),n.arc(37,32,8,-.9,.9),n.stroke(),n.beginPath(),n.arc(37,32,14,-.9,.9),n.stroke()})}function CM(){return Oo(n=>{n.lineWidth=4,n.strokeStyle="#ffffff",n.beginPath(),n.arc(32,32,28,0,Math.PI*2),n.stroke()})}function RM(){return Oo(n=>{Ld(n,"#d29922"),n.strokeStyle="#e6edf3",n.lineWidth=3,n.strokeRect(20,20,24,24),n.beginPath(),n.moveTo(20,32),n.lineTo(44,32),n.moveTo(32,20),n.lineTo(32,44),n.stroke()})}function LM(){return Oo(n=>{Ld(n,"#f2c14e"),n.strokeStyle="#f2c14e",n.lineWidth=3,n.beginPath();for(let e=0;e<4;e++){const t=e*Math.PI/4;n.moveTo(32-Math.cos(t)*18,32-Math.sin(t)*18),n.lineTo(32+Math.cos(t)*18,32+Math.sin(t)*18)}n.stroke()})}const PM=n=>n.map(e=>Math.round(e)).join(" ");class DM{group=new Yt;unit;hullGroups=new Map;hullShared={fill:new Map,wire:new Map};volumeGroup=null;volumeMaterials=[];categories=new Map;volumesTruncated=!1;volumesVisible=!1;groups={lights:new Yt,sprites:new Yt,sounds:new Yt,decals:new Yt,routes:new Yt};lightMesh=null;lights=[];lightColors=[];lightStyleIdx=[];lastLightFrame=-1;styleDefsSeen=null;styleById=new Map;spriteInsts=[];spriteBanks=new Map;spriteRequested=new Set;icons;disposables=[];pickables=[];visibility={lights:!1,sprites:!1,sounds:!1,decals:!1,routes:!1,volumes:!1};ambients=[];soundGroup=null;soundMarkers=[];soundVisible=!1;radiusBall;counts={lights:0,sprites:0,sounds:0,decals:0,routes:0,volumes:0};constructor(e,t){this.unit=t,this.group.name="overlays",this.icons={speaker:AM(),decal:RM(),spark:LM()},this.disposables.push(this.icons.speaker,this.icons.decal,this.icons.spark);for(const s of Object.values(this.groups))s.visible=!1,this.group.add(s);const i=new jt({color:5809919,wireframe:!0,transparent:!0,opacity:.35,depthWrite:!1,fog:!1});this.radiusBall=new Ut(new ts(1,24,14),i),this.radiusBall.visible=!1,this.disposables.push(this.radiusBall.geometry,i),this.group.add(this.radiusBall),this.buildScene(e)}buildScene(e){const t=e.scene.entities,i=[];let s=0;for(const a of t)a.type==="light"?i.length<MM&&i.push(a):a.type==="ambient"?(this.ambients.length<EM&&this.ambients.push(a),s++<wh&&this.addIconMarker("sounds",this.icons.speaker,a,a.origin,2.2)):a.type==="decal"?s++<wh&&this.addIconMarker("decals",this.icons.decal,a,a.origin,1.6):a.type==="sprite"&&this.spriteInsts.length<wM&&this.addSprite(a);this.buildLights(i),this.buildRoutes(e),this.counts.lights=i.length,this.counts.sprites=this.spriteInsts.length,this.counts.sounds=this.groups.sounds.children.length,this.counts.decals=this.groups.decals.children.length,this.counts.routes=e.scene.routes.filter(a=>a.points.length>1).length}buildLights(e){if(!e.length)return;this.lights=e;const t=new ts(1,10,8),i=new jt({color:16777215,fog:!1}),s=new lv(t,i,e.length);s.instanceMatrix.setUsage(po);const a=new At,r=new Wn,o=new H;e.forEach((l,c)=>{const[u,h,p]=nn(l.origin[0],l.origin[1],l.origin[2]),m=this.unit*Math.max(.7,Math.min(1.8,Math.sqrt(Math.max(l.brightness,1)/200)));a.compose(new H(u,h,p),r,o.set(m,m,m)),s.setMatrixAt(c,a);const v=Oa(l.color);this.lightColors.push(v),s.setColorAt(c,v),this.lightStyleIdx.push(l.style)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&s.instanceColor.setUsage(fo),s.frustumCulled=!1,this.lightMesh=s,this.groups.lights.add(s),this.disposables.push(t,i,s),this.pickables.push(s)}addIconMarker(e,t,i,s,a){const r=new ta({map:t,depthTest:!1,transparent:!0,fog:!1}),o=new na(r),[l,c,u]=nn(s[0]??0,s[1]??0,s[2]??0);o.position.set(l,c,u),o.scale.setScalar(this.unit*a*2),o.renderOrder=20,o.userData.pick=i,this.groups[e].add(o),this.disposables.push(r),this.pickables.push(o)}addSprite(e){const t=new ta({map:this.icons.spark,transparent:!0,depthWrite:!1,fog:!1}),i=new na(t),[s,a,r]=nn(e.origin[0],e.origin[1],e.origin[2]);i.position.set(s,a,r),i.scale.setScalar(this.unit*3),i.renderOrder=15,i.userData.pick=e,this.groups.sprites.add(i),this.spriteInsts.push({ent:e,sprite:i,material:t,frameCount:1}),this.disposables.push(t),this.pickables.push(i),e.model&&this.spriteRequested.add(e.model)}buildRoutes(e){for(const t of e.scene.routes){if(t.points.length<2)continue;const i=[];for(const h of t.points)i.push(...nn(h[0],h[1],h[2]));t.looped&&i.push(...nn(t.points[0][0],t.points[0][1],t.points[0][2]));const s=new Tt;s.setAttribute("position",new Dt(i,3));const a=t.broken?16273737:15909198,r=new mi({color:a,depthTest:!1,transparent:!0,opacity:.9,fog:!1}),o=new Lo(s,r);o.renderOrder=18,o.frustumCulled=!1;const l=new Tt;l.setAttribute("position",new Dt(i.slice(0,t.points.length*3),3));const c=new Hp({color:a,size:Math.max(4,this.unit*1.4),sizeAttenuation:!0,depthTest:!1,fog:!1}),u=new hv(l,c);u.renderOrder=19,u.frustumCulled=!1,this.groups.routes.add(o,u),this.disposables.push(s,r,l,c)}}spriteModels(){return[...this.spriteRequested]}setSpriteInfo(e,t){if(!t)return;const i=[];for(const a of t.frames)for(const r of a.images){if(i.length>=64)break;const o=new ko().load(r.png);o.colorSpace=$t,i.push({tex:o,w:r.width,h:r.height}),this.disposables.push(o)}if(!i.length)return;const s=t.total_duration>0?i.length/t.total_duration:10;this.spriteBanks.set(e,{frames:i,additive:t.additive||t.tex_format==="additive",alphaTest:t.tex_format==="alpha_test",fps:s});for(const a of this.spriteInsts){if(a.ent.model!==e)continue;const r=this.spriteBanks.get(e),o=r.frames[0],l=a.ent,c=l.render.mode,u=r.additive||c===5||c===3;a.material.map=o.tex,a.material.blending=u?ws:Ai,a.material.alphaTest=r.alphaTest?.5:0,a.material.opacity=c!==0&&l.render.amount>0?l.render.amount/255:1;const h=l.render.color;c!==0&&(h[0]||h[1]||h[2])&&a.material.color.copy(Oa(h));const p=l.scale>0?l.scale:1;a.sprite.scale.set(o.w*p,o.h*p,1),a.frameCount=r.frames.length,a.material.needsUpdate=!0}}setVisible(e,t){this.visibility[e]=t,e==="volumes"?(this.volumesVisible=t,this.refreshVolumeVisibility()):this.groups[e].visible=t,t||(this.radiusBall.visible=!1)}isVisible(e){return this.visibility[e]}update(e,t,i,s){if(this.groups.sprites.visible)for(const a of this.spriteInsts){if(a.frameCount<2)continue;const r=this.spriteBanks.get(a.ent.model??"");if(!r)continue;const o=a.ent.framerate>0?a.ent.framerate:r.fps,l=Math.floor(e*o)%r.frames.length,c=r.frames[l];a.material.map!==c.tex&&(a.material.map=c.tex)}if(this.lightMesh&&this.groups.lights.visible){const a=Math.floor(e*10);a!==this.lastLightFrame&&(this.lastLightFrame=a,this.refreshLightColors(e,t,i,s))}this.radiusBall.visible&&this.radiusBall.scale.setScalar(this.radiusBall.userData.radius*(1+Math.sin(e*3)*.015))}invalidateLights(){this.lastLightFrame=-1}refreshLightColors(e,t,i,s){const a=this.lightMesh;this.styleDefsSeen!==t&&(this.styleDefsSeen=t,this.styleById=new Map(t.map(l=>[l.id,l])));const r=this.styleById,o=new ot;for(let l=0;l<this.lights.length;l++){const c=this.lightStyleIdx[l];let u=1;if(s.has(c))u=.12;else if(i&&c!==0){const h=r.get(c);h&&(u=Math.min(1,lf(h,e)))}o.copy(this.lightColors[l]).multiplyScalar(.25+.75*u),a.setColorAt(l,o)}a.instanceColor&&(a.instanceColor.needsUpdate=!0)}addHullWindow(e,t){if(!t.indices.length||!t.positions.length)return;let i=this.hullGroups.get(e);i||(i=new Yt,i.name=`hull${e}`,this.hullGroups.set(e,i),this.group.add(i));const s=TM[e]??16777215;let a=this.hullShared.fill.get(e),r=this.hullShared.wire.get(e);(!a||!r)&&(a=new jt({color:s,transparent:!0,opacity:.1,side:pn,depthWrite:!1,fog:!1}),r=new jt({color:s,wireframe:!0,transparent:!0,opacity:.5,depthWrite:!1,fog:!1}),this.hullShared.fill.set(e,a),this.hullShared.wire.set(e,r),this.disposables.push(a,r));const o=new Tt;o.setAttribute("position",new Pt(aM(t.positions),3)),o.setIndex(new Pt(Uint32Array.from(t.indices),1)),o.computeBoundingSphere();const l=new Ut(o,a),c=new Ut(o,r);l.renderOrder=5,c.renderOrder=6,i.add(l,c),this.disposables.push(o)}clearHull(e){const t=this.hullGroups.get(e);if(!t)return;const i=new Set;for(const s of t.children)i.add(s.geometry);for(const s of i)s.dispose();this.group.remove(t),this.hullGroups.delete(e)}setHullVisible(e,t){const i=this.hullGroups.get(e);i&&(i.visible=t)}hullTriangles(e){let t=0;for(const i of this.hullGroups.get(e)?.children??[]){const s=i;s.material===this.hullShared.fill.get(e)&&(t+=(s.geometry.index?.count??0)/3)}return t}setVolumes(e){this.clearVolumes();const t=new Yt;t.name="volumes",t.visible=this.volumesVisible,this.volumeGroup=t,this.group.add(t);const i=new Map(e.legend.map(c=>[c.kind,c])),s=new Map,a=(c,u)=>{let h=s.get(c);if(!h){const p=new ot(u);h={fill:new jt({color:p,transparent:!0,opacity:.2,side:pn,depthWrite:!1,fog:!1}),edge:new mi({color:p,transparent:!0,opacity:.85,fog:!1})},s.set(c,h),this.volumeMaterials.push(h.fill,h.edge)}return h},r=(c,u,h)=>{let p=this.categories.get(c);return p||(p={key:c,label:u,color:h,count:0,on:!0,objects:[]},this.categories.set(c,p)),p};let o=0;this.volumesTruncated=e.truncated;const l=(c,u,h,p,m)=>{const v=Math.floor(p.length/9);if(!v)return;if(o+v>SM){this.volumesTruncated=!0;return}o+=v;const _=r(c,u,h),g=a(c,h),f=new Float32Array(v*9);for(let M=0;M<v*3;M++){const C=nn(p[M*3],p[M*3+1],p[M*3+2]);f[M*3]=C[0],f[M*3+1]=C[1],f[M*3+2]=C[2]}const w=new Tt;w.setAttribute("position",new Pt(f,3)),w.computeBoundingSphere();const E=new Ut(w,g.fill);if(E.renderOrder=7,m&&(E.userData.pick=m),E.userData.cat=c,t.add(E),_.objects.push(E),_.count++,this.disposables.push(w),v<=120){const M=new fv(w,25),C=new bs(M,g.edge);C.renderOrder=8,t.add(C),_.objects.push(C),this.disposables.push(M)}m&&this.pickables.push(E)};for(const c of e.volumes){const u=i.get(c.kind),h=u?.color??c.color,p=gf(c.kind,u?.label??c.kind_label),m=[`${p} · ${c.classname}`];c.targetname&&m.push(d("vw.tip.name",c.targetname)),c.target&&m.push(d("vw.tip.target",c.target)),c.message&&m.push(d("vw.tip.message",c.message)),l(`zone:${c.kind}`,p,h,c.positions,{title:c.label||c.classname,lines:m})}for(const c of e.invisible)l(`inv:${c.texture}`,c.texture,c.color,c.positions,{title:c.texture,lines:[d("vw.tip.invisible",c.faces)]});this.counts.volumes=[...this.categories.values()].reduce((c,u)=>c+u.count,0),this.refreshVolumeVisibility(),this.rebuildPickables()}volumeCategories(){return[...this.categories.values()].map(({key:e,label:t,color:i,count:s,on:a})=>({key:e,label:t,color:i,count:s,on:a}))}get volumesWereTruncated(){return this.volumesTruncated}setVolumeCategory(e,t){const i=this.categories.get(e);if(i){i.on=t;for(const s of i.objects)s.visible=t}}refreshVolumeVisibility(){this.volumeGroup&&(this.volumeGroup.visible=this.volumesVisible)}clearVolumes(){this.volumeGroup&&(this.group.remove(this.volumeGroup),this.volumeGroup=null);for(const e of this.categories.values())for(const t of e.objects)t.geometry?.dispose();for(const e of this.volumeMaterials)e.dispose();this.volumeMaterials.length=0,this.categories.clear(),this.counts.volumes=0,this.rebuildPickables()}rebuildPickables(){const e=t=>{let i=t;for(;i;){if(i===this.group)return!0;i=i.parent}return!1};for(let t=this.pickables.length-1;t>=0;t--)e(this.pickables[t])||this.pickables.splice(t,1)}pick(e){const t=this.pickables.filter(l=>kM(l,this.group)&&this.categories.get(l.userData.cat)?.on!==!1),i=t.filter(l=>l.userData.cat===void 0),s=t.filter(l=>l.userData.cat!==void 0),a=(i.length?e.intersectObjects(i,!1)[0]:void 0)??(s.length?e.intersectObjects(s,!1)[0]:void 0);if(!a)return null;if(a.object===this.lightMesh&&a.instanceId!==void 0){const l=this.lights[a.instanceId];return l?{kind:"light",light:l,info:UM(l)}:null}const r=a.object.userData.pick;if(!r)return null;if(IM(r))return{kind:"volume",info:r};const o=r;return o.type==="ambient"?{kind:"ambient",ambient:o,info:FM(o)}:o.type==="sprite"?{kind:"sprite",info:OM(o)}:{kind:"decal",info:{title:o.classname,lines:[d("vw.tip.decal",o.texture??"—"),o.brush?d("vw.tip.decalBrush"):d("vw.tip.decalPoint")]}}}showRadius(e){if(!e||e.radius===null||!(e.radius>0)){this.radiusBall.visible=!1;return}const[t,i,s]=nn(e.origin[0],e.origin[1],e.origin[2]);this.radiusBall.position.set(t,i,s),this.radiusBall.userData.radius=e.radius,this.radiusBall.scale.setScalar(e.radius),this.radiusBall.visible=!0}ambientSources(){return this.ambients}setSoundVisuals(e){this.soundVisible=e,e&&!this.soundGroup&&this.buildSoundVisuals(),this.soundGroup&&(this.soundGroup.visible=e)}buildSoundVisuals(){const e=new Yt;e.name="sound3d",this.group.add(e),this.soundGroup=e;const t=new ts(1,28,16),i=CM();this.disposables.push(t,i),this.ambients.forEach((s,a)=>{const r=new ot().setHSL(mf(a)/360,.75,.58),[o,l,c]=nn(s.origin[0],s.origin[1],s.origin[2]);let u=null,h=null;if(s.radius!==null&&s.radius>0){u=new jt({color:r,transparent:!0,opacity:.045,side:xn,depthWrite:!1,fog:!1}),h=new jt({color:r,wireframe:!0,transparent:!0,opacity:.22,depthWrite:!1,fog:!1});const f=new Ut(t,u),w=new Ut(t,h);for(const E of[f,w])E.position.set(o,l,c),E.scale.setScalar(s.radius),E.renderOrder=5,E.raycast=()=>{},e.add(E);this.disposables.push(u,h)}const p=new ta({map:this.icons.speaker,color:r,depthTest:!1,transparent:!0,fog:!1}),m=new na(p),v=this.unit*2.2*2;m.position.set(o,l,c),m.scale.setScalar(v),m.renderOrder=22,m.userData.pick=s;const _=new ta({map:i,color:r,depthTest:!1,transparent:!0,opacity:0,fog:!1}),g=new na(_);g.position.set(o,l,c),g.scale.setScalar(v),g.renderOrder=21,g.visible=!1,e.add(m,g),this.pickables.push(m),this.disposables.push(p,_),this.soundMarkers.push({src:s,icon:m,iconMat:p,ring:g,ringMat:_,fill:u,wire:h,baseScale:v})})}updateSoundVisuals(e,t){this.soundVisible&&this.soundMarkers.forEach((i,s)=>{const a=e[s],r=!!a?.playing,o=!!a&&(a.unavailable||a.silenced);if(i.iconMat.opacity=a?.unavailable?.4:o?.55:1,i.icon.scale.setScalar(i.baseScale*(a?.selected?1.35:1)),i.wire&&(i.wire.opacity=a?.selected?.6:r?.32:.18),i.fill&&(i.fill.opacity=a?.selected?.12:r?.075:.04),i.ring.visible=r,r){const l=(t*1.1+s*.37)%1,c=a?a.level:0;i.ring.scale.setScalar(i.baseScale*(1+l*2.4)),i.ringMat.opacity=(1-l)*(.35+.65*c),i.icon.scale.setScalar(i.baseScale*(a?.selected?1.35:1)*(1+c*.35))}})}dispose(){for(const e of this.categories.values())for(const t of e.objects)t.geometry?.dispose();for(const e of this.disposables)e.dispose();this.disposables.length=0;for(const e of this.volumeMaterials)e.dispose();this.volumeMaterials.length=0,this.categories.clear(),this.pickables.length=0,this.spriteInsts.length=0,this.soundMarkers.length=0,this.soundGroup=null,this.spriteBanks.clear(),this.hullGroups.clear(),this.group.removeFromParent()}}function IM(n){return typeof n=="object"&&n!==null&&"title"in n&&"lines"in n}function kM(n,e){for(let t=n;t&&t!==e.parent;t=t.parent)if(!t.visible)return!1;return!0}const NM=new Set(["trigger","buy_zone","bomb_target","hostage_rescue","vip_safety","escape_zone","ladder","water"]);function gf(n,e){return NM.has(n)?d(`vw.zone.${n}`):e}function UM(n){const e=[d("vw.tip.lightColor",PM(n.color),Math.round(n.brightness))];return n.style!==0&&e.push(d("vw.tip.lightStyle",n.style,n.pattern??"—")),n.switchable&&e.push(d("vw.tip.lightSwitch")),{title:n.spot?d("vw.tip.spot"):d("vw.tip.light"),lines:n.targetname?[d("vw.tip.name",n.targetname),...e]:e}}function FM(n){return{title:d("vw.tip.sound"),lines:[d("vw.tip.soundFile",n.sound??"—"),n.radius===null?d("vw.tip.radiusAll"):d("vw.tip.radius",Math.round(n.radius)),d("vw.tip.volume",Math.round(n.volume*100)),...n.start_silent?[d("vw.tip.silent")]:[]]}}function OM(n){return{title:n.glow?"env_glow":"env_sprite",lines:[d("vw.tip.spriteFile",n.model??"—"),d("vw.tip.spriteRender",n.render.mode_name,Math.round(n.render.amount))]}}const BM=2*Math.PI;function zM(n){n.colorSpace=$t,n.flipY=!1,n.wrapS=Es,n.wrapT=Es,n.minFilter=Zi}function HM(n){return n.textures.map(e=>{if(!e.png)return null;const t=new ko().load(e.png);return zM(t),t})}function Sh(n){const e=new ko().load(n);return e.colorSpace=Si,e.flipY=!1,e.channel=1,e.minFilter=fn,e.magFilter=fn,e.generateMipmaps=!1,e}function $M(n,e){n.customProgramCacheKey=()=>"bsp-lightstyles",n.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=t.vertexShader.replace("#include <uv_pars_vertex>",`#include <uv_pars_vertex>
attribute vec4 lmStyles;
varying vec4 vLmStyles;`).replace("#include <uv_vertex>",`#include <uv_vertex>
	vLmStyles = lmStyles;`),t.fragmentShader=t.fragmentShader.replace("#include <lightmap_pars_fragment>",`#include <lightmap_pars_fragment>
#ifdef USE_LIGHTMAP
varying vec4 vLmStyles;
uniform float uStyleVal[${$c}];
uniform sampler2D uLayer1;
uniform sampler2D uLayer2;
uniform sampler2D uLayer3;
uniform float uAnimOn;
float styleMult( float id ) {
	int i = int( id + 0.5 );
	return i < ${$c} ? uStyleVal[ i ] : 0.0;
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
#endif`).replace("vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );","vec4 lightMapTexel = styledLightmap( vLightMapUv, vLmStyles );")}}const VM=new Set(["rotating","door_rotating","rot_button"]),GM=n=>!n[0]&&!n[1]&&!n[2];function WM(n,e){const t=Math.PI/180,i=new Wn().setFromAxisAngle(new H(0,1,0),n[1]*t),s=new Wn().setFromAxisAngle(new H(0,0,-1),n[0]*t),a=new Wn().setFromAxisAngle(new H(1,0,0),n[2]*t);return e.copy(i).multiply(s).multiply(a)}function qM(n,e,t){const i=typeof t=="boolean"?{textured:t}:t,s=i.chunks??(()=>{const{input:P,cellSize:re}=_p(e);return Zl(P,re)})(),a=new Fo({antialias:!0});a.setPixelRatio(Math.min(window.devicePixelRatio,2)),a.outputColorSpace=$t,n.appendChild(a.domElement);const r=new Co;r.background=new ot(856343);const o=new An(60,1,.5,1e5),l=new of(o,a.domElement);l.enableDamping=!0,l.dampingFactor=.08;const c=new Yp(16777215,.6),u=new qp(12573183,3356477,.6);r.add(c,u);const h=new _o(16777215,.9);h.position.set(1,2,1.4),r.add(h);const p=new _o(8952251,.25);p.position.set(-1,-.5,-1),r.add(p);const m=new Wp({vertexColors:!0,roughness:.95,metalness:0,flatShading:!0,side:pn}),v=HM(e),_=[...v.filter(P=>P!==null)];let g=null;e.lightmap&&e.lm_uvs.length&&(g=Sh(e.lightmap),_.push(g));const f=new Float32Array($c).fill(1);let w=null;const E=P=>{const re=e.lightmap_layers.find(Le=>Le.slot===P);if(re){const Le=Sh(re.png);return _.push(Le),Le}return w||(w=new wd(new Uint8Array([0,0,0,255]),1,1),w.needsUpdate=!0,_.push(w)),w},M=g&&s.some(P=>P.styles.length)?{uStyleVal:{value:f},uLayer1:{value:E(1)},uLayer2:{value:E(2)},uLayer3:{value:E(3)},uAnimOn:{value:1}}:null,C=new Map;for(const P of e.brush_models)C.set(P.model,P);const T=new Map;for(const P of e.scene.entities)P.type==="mover"&&P.model!==null&&!T.has(P.model)&&T.set(P.model,P);const D=new Map;for(const P of e.scene.routes)D.set(P.train,P);const x=new Map;for(const P of e.texture_anims){const re=ke=>ke.filter(vt=>vt>=0&&v[vt]).map(vt=>v[vt]),Le={frames:re(P.frame_slots),alt:re(P.alt_slots),interval:P.interval>0?P.interval:Vc};if(!(Le.frames.length<2&&Le.alt.length<2))for(const ke of[...P.frame_slots,...P.alt_slots])ke>=0&&x.set(ke,Le)}const S=new Yt;r.add(S);const L=new Map,U=P=>{let re=L.get(P);if(re)return re;const Le=C.get(P),ke=T.get(P)??null,vt=Le?.origin??[0,0,0];let Lt=[0,0,0];Le&&ke&&VM.has(ke.kind)&&GM(vt)&&(Lt=[(Le.mins[0]+Le.maxs[0])/2,(Le.mins[1]+Le.maxs[1])/2,(Le.mins[2]+Le.maxs[2])/2]);const Un=new Yt,Bi=new Yt;return Un.add(Bi),Un.position.set(...nn(vt[0]+Lt[0],vt[1]+Lt[1],vt[2]+Lt[2])),Bi.position.set(...nn(-Lt[0],-Lt[1],-Lt[2])),r.add(Un),re={model:P,outer:Un,holder:Bi,origin:vt,pivot:Lt,mover:ke,route:ke?D.get(ke.entity)??null:null},L.set(P,re),re},O=[];let $=0;for(const P of s){const re=new Tt;re.setAttribute("position",new Pt(P.positions,3)),re.setAttribute("uv",new Pt(P.uvs,2)),P.lmUvs.length&&re.setAttribute("uv1",new Pt(P.lmUvs,2)),re.setAttribute("color",new Pt(P.colors,3));const Le=P.styles.length>0&&M!==null;Le&&re.setAttribute("lmStyles",new Pt(P.styles,4));const ke=P.triFace.length;$+=ke;const vt=new Uint32Array(ke*3);tu(P.triFace,null,vt);const Lt=new Pt(vt,1);Lt.setUsage(fo),re.setIndex(Lt),re.boundingSphere=new Di(new H(...P.center),P.radius);const Un=P.textureIndex<v.length?v[P.textureIndex]??null:null,Bi=new jt({color:Un?16777215:9148581,side:pn,map:Un,lightMap:g,lightMapIntensity:BM});Le&&$M(Bi,M);const As=P.model>0?C.get(P.model):void 0,ar=(e.textures[P.textureIndex]?.name??"").toLowerCase(),qd=As?.scroll&&As.scroll.textures.some(am=>am.toLowerCase()===ar)?As.scroll:null,Wo=new Ut(re,m);P.model>0?U(P.model).holder.add(Wo):S.add(Wo),O.push({mesh:Wo,chunk:P,indices:vt,drawn:ke,texMaterial:Bi,baseMap:Un,render:As?.render??null,scroll:qd,scrollTex:null,anim:qd?null:x.get(P.textureIndex)??null,styled:Le,baseOpacity:1})}const V=new Yt;for(const P of e.spawns){const[re,Le,ke]=nn(P.position[0],P.position[1],P.position[2]),vt=P.team==="CT"?5012723:P.team==="T"?15763518:4176208,Lt=new Ut(new ts(Me(e),10,10),new jt({color:vt}));Lt.position.set(re,Le,ke),V.add(Lt)}r.add(V);const{center:F,size:Q}=XM(e),Z=F[1]-Q[1]/2-64,ie=Math.max(Q[0],Q[1],Q[2],1),pe=ie/2/Math.tan(o.fov*Math.PI/360)*1.4;o.position.set(F[0]+pe*.8,F[1]+pe*.7,F[2]+pe),o.near=Math.max(.5,pe/1e3),o.far=Math.max(1e4,pe*20),o.updateProjectionMatrix(),l.target.set(F[0],F[1],F[2]),l.update(),l.minDistance=Math.max(4,pe/8),l.maxDistance=pe*6;const j=YM(F,ie,e.skybox);r.add(j);const ne=Math.max(4,Math.min(16,ie/400)),z=new DM(e,ne);r.add(z.group);const ve=new Yt,W=new Ut(new Ed(1,.08,8,40),new jt({color:15909198,depthTest:!1,transparent:!0}));W.rotation.x=Math.PI/2;const ee=new Ut(new Do(.35,1.4,12),new jt({color:15909198,depthTest:!1,transparent:!0}));ee.rotation.x=Math.PI,ee.position.y=1.6,ve.add(W,ee),ve.visible=!1,ve.renderOrder=10,r.add(ve);const N=e.pvs?new nM(e.pvs):null;let k=N!==null,B=-2,X=-1,le=!1;const Se=P=>{const re=N?.predicate(P)??null;for(const Le of O){const ke=tu(Le.chunk.triFace,re,Le.indices),vt=Le.mesh.geometry;vt.setDrawRange(0,ke),vt.index.needsUpdate=!0,Le.drawn=ke/3,Le.mesh.visible=ke>0}le=P!==null},Ve=()=>{if(!N)return;const P=k?N.leafAt(o.position.x,-o.position.z,o.position.y):-1;X=P,P!==B&&(B=P,Se(k&&P>=0?N.facesVisibleFrom(P):null))};let Be="orbit",te=0,ue=0;const _e=new Set,Pe=.0022,Xe=P=>Math.max(-1.55,Math.min(1.55,P));function Fe(){!(document.pointerLockElement===a.domElement)&&Be==="fps"&&(Be="orbit",l.enabled=!0,l.target.set(F[0],F[1],F[2]),l.update())}function st(P){Be!=="fps"||document.pointerLockElement!==a.domElement||(te-=P.movementX*Pe,ue=Xe(ue-P.movementY*Pe))}const Qe=new Set(["KeyW","KeyA","KeyS","KeyD","KeyC","Space","ShiftLeft","ShiftRight","ControlLeft","ControlRight"]);function Ye(P){Be==="fps"&&(Qe.has(P.code)&&P.preventDefault(),_e.add(P.code))}function G(P){_e.delete(P.code)}document.addEventListener("pointerlockchange",Fe),document.addEventListener("mousemove",st),document.addEventListener("keydown",Ye),document.addEventListener("keyup",G);const fe=new Lv,be=new H,R=new H,b=new H;function Y(P){const ke=340*(_e.has("ShiftLeft")||_e.has("ShiftRight")?3.2:1)*P;be.set(-Math.sin(te)*Math.cos(ue),Math.sin(ue),-Math.cos(te)*Math.cos(ue)),R.set(Math.cos(te),0,-Math.sin(te)),b.set(0,0,0),_e.has("KeyW")&&b.add(be),_e.has("KeyS")&&b.sub(be),_e.has("KeyD")&&b.add(R),_e.has("KeyA")&&b.sub(R),b.lengthSq()>0&&b.normalize().multiplyScalar(ke),_e.has("Space")&&(b.y+=ke),(_e.has("ControlLeft")||_e.has("ControlRight")||_e.has("KeyC"))&&(b.y-=ke),o.position.add(b),o.position.y<Z&&(o.position.y=Z),o.rotation.order="YXZ",o.rotation.set(ue,te,0)}function I(){if(Be==="fps")return;Be="fps",l.enabled=!1,J(),document.activeElement?.blur();const P=e.spawns[0],re=P?nn(P.position[0],P.position[1],P.position[2]):[F[0],F[1],F[2]];o.position.set(re[0],re[1],re[2]),o.rotation.order="YXZ",o.lookAt(F[0],F[1],F[2]),te=o.rotation.y,ue=o.rotation.x,a.domElement.requestPointerLock()}function K(){Be==="fps"&&(Be="orbit",_e.clear(),document.pointerLockElement===a.domElement&&document.exitPointerLock(),l.enabled=!0,l.target.set(F[0],F[1],F[2]),l.update())}function he(P){P?n.requestFullscreen?.():document.fullscreenElement&&document.exitFullscreen?.()}function Me(P){const re=P.bounds?P.bounds.size:[256,256,128];return Math.max(2,Math.min(re[0],re[1],re[2])/40)}function oe(P){const[re,Le,ke]=nn(P[0],P[1],P[2]),vt=Math.min(700,Math.max(200,ie/10));Be==="fps"&&K(),l.target.set(re,Le,ke),o.position.set(re+vt*.9,Le+vt*.7,ke+vt*.9),l.update(),ve.position.set(re,Le,ke),ve.scale.setScalar(Math.max(8,vt/8)),ve.visible=!0,B=-2}const de=()=>{const P=n.clientWidth||1,re=n.clientHeight||1;a.setSize(P,re,!1),o.aspect=P/re,o.updateProjectionMatrix()};de();const we=new ResizeObserver(de);we.observe(n);const Re=new Ro,Ee=new At,Ae=new Di,Ke=()=>{o.updateMatrixWorld(),Ee.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),Re.setFromProjectionMatrix(Ee);let P=0;for(const re of O){if(!re.mesh.visible)continue;const Le=re.chunk.model>0?Ae.copy(re.mesh.geometry.boundingSphere).applyMatrix4(re.mesh.matrixWorld):re.mesh.geometry.boundingSphere;Re.intersectsSphere(Le)&&(P+=re.drawn)}return P};let je=i.textured,lt=!0,q=!1;const Te={renderModes:!0,scroll:!0,texAnim:!0,texAlt:!1,lightAnim:!0,movers:!1,fog:!1,sun:!1,sky:!0,lights:!1,sprites:!1,sounds:!1,sound3d:!1,decals:!1,routes:!1,volumes:!1},ge=new Set(e.lightstyles.filter(P=>P.switchable&&P.start_off).map(P=>P.id)),Ie=P=>{const re=P.texMaterial,Le=Te.renderModes?P.render:null,ke=Le?.mode??0;re.map=P.scrollTex??P.baseMap,re.color.set(P.baseMap?16777215:9148581),re.transparent=q,re.depthWrite=!q,re.alphaTest=0,re.blending=Ai,P.baseOpacity=1;let vt=!0;if(Le&&ke!==0){const Lt=Math.max(0,Math.min(1,Le.amount/255));switch(ke){case 1:re.map=null,re.color.copy(Oa(Le.color)),re.transparent=!0,re.depthWrite=!1,P.baseOpacity=Lt,vt=!1;break;case 2:case 3:re.transparent=!0,re.depthWrite=!1,P.baseOpacity=Lt;break;case 4:re.alphaTest=.5,re.transparent=!1,re.depthWrite=!0;break;case 5:re.blending=ws,re.transparent=!0,re.depthWrite=!1,P.baseOpacity=Lt;break}}re.opacity=P.baseOpacity,re.lightMap=lt&&vt?g:null,re.needsUpdate=!0,P.mesh.renderOrder=Le&&ke!==0&&re.transparent?3:0},Ne=()=>{for(const P of O)P.mesh.material=je?P.texMaterial:m,Ie(P);ye()};let xe=0,qe=0,Ge=-1,me=-1;const ye=()=>{Ge=-1,me=-1},We=new Set([1,2,3,4,9,10,11,12,13]),ze=O.filter(P=>P.render&&We.has(P.render.fx)),Ce=O.filter(P=>P.scroll),it=O.filter(P=>P.anim),ht=e.lightstyles,tt=()=>{for(const P of Ce)P.scrollTex&&(P.scrollTex.offset.x=0)},at=()=>{for(const P of Ce){if(!P.scrollTex){if(!P.baseMap?.image)continue;P.scrollTex=P.baseMap.clone(),_.push(P.scrollTex),P.render?.mode!==1&&(P.texMaterial.map=P.scrollTex)}const re=P.baseMap?.image;P.scrollTex.offset.x=Yy(P.scroll.speed,xe,re?.width??64)}},xt=()=>{const P=Math.floor(xe/Vc);if(P!==Ge){Ge=P;for(const re of it){if(re.render?.mode===1&&Te.renderModes)continue;const Le=re.anim,ke=Te.texAlt&&Le.alt.length>1?Le.alt:Le.frames;re.texMaterial.map=Te.texAnim&&ke.length>1?ke[Xy(ke.length,xe,Le.interval)]:re.baseMap}}},Ft=()=>{const P=Math.floor(xe*10);P!==me&&(me=P,qy(f,ht,xe,Te.lightAnim,ge),M&&(M.uAnimOn.value=Te.lightAnim?1:0))},wt=()=>{if(Te.renderModes)for(const P of ze){const re=P.render.mode;re===0||re===4||(P.texMaterial.opacity=P.baseOpacity*Ky(P.render.fx,xe))}},cn=new Wn,Qt=(P,re,Le)=>{P.outer.position.set(...nn(P.origin[0]+P.pivot[0]+re[0],P.origin[1]+P.pivot[1]+re[1],P.origin[2]+P.pivot[2]+re[2])),P.outer.quaternion.copy(WM(Le,cn))},kn=()=>{for(const P of L.values())Qt(P,[0,0,0],[0,0,0])},Zn=()=>{for(const P of L.values()){const re=P.mover;if(re)if((re.kind==="train"||re.kind==="track_train")&&P.route&&P.route.points.length>0){const Le=[(re.mins[0]+re.maxs[0])/2,(re.mins[1]+re.maxs[1])/2,(re.mins[2]+re.maxs[2])/2],ke=jy(P.route,re.speed,qe);Qt(P,[ke[0]-Le[0]-P.origin[0],ke[1]-Le[1]-P.origin[1],ke[2]-Le[2]-P.origin[2]],[0,0,0])}else{const Le=Jy(re,qe);Qt(P,Le.offset,Le.rot)}}},mn=[...L.values()].filter(P=>P.mover).length,Jn=e.scene.entities.find(P=>P.type==="env_fog"),vi=e.scene.entities.find(P=>P.type==="light_environment"),sr=()=>{for(const P of O)P.texMaterial.needsUpdate=!0;m.needsUpdate=!0},Vo=P=>{Jn&&(r.fog=P?new Md(Oa(Jn.color),Jn.start,Math.max(Jn.end,Jn.start+1)):null,sr())};let Nn=null;const Go=P=>{if(!vi)return;const re=nn(vi.direction[0],vi.direction[1],vi.direction[2]),Le=new H(...re).normalize();if(P){if(h.color.copy(Oa(vi.color)),h.position.copy(Le).multiplyScalar(-1),h.intensity=1.6,c.intensity=.25,u.intensity=.25,p.intensity=.05,!Nn){const ke=Math.max(40,ie/6);Nn=new Dv(Le,new H(F[0],F[1]+Q[1]/2+ke,F[2]).addScaledVector(Le,-ke),ke,h.color.getHex(),ke*.3,ke*.16),r.add(Nn)}}else h.color.set(16777215),h.position.set(1,2,1.4),h.intensity=.9,c.intensity=.6,u.intensity=.6,p.intensity=.25,Nn&&(r.remove(Nn),Nn.dispose(),Nn=null)},_n=document.createElement("div");_n.className="v3-tip",_n.hidden=!0,n.appendChild(_n);const A=(P,re,Le,ke)=>{_n.replaceChildren();const vt=document.createElement("strong");vt.textContent=P.title,_n.append(vt);for(const As of P.lines){const ar=document.createElement("div");ar.textContent=As,_n.append(ar)}_n.classList.toggle("pinned",ke),_n.hidden=!1;const Lt=n.getBoundingClientRect(),Un=Math.min(Math.max(4,re-Lt.left+14),Math.max(4,Lt.width-_n.offsetWidth-4)),Bi=Math.min(Math.max(4,Le-Lt.top+14),Math.max(4,Lt.height-_n.offsetHeight-4));_n.style.left=`${Un}px`,_n.style.top=`${Bi}px`};function J(){_n.hidden=!0}const ce=new Kp,ae=new nt;let se=null,Ue=!1,$e=null,De=!1;const Ze=P=>{const re=a.domElement.getBoundingClientRect();ae.set((P.clientX-re.left)/re.width*2-1,-((P.clientY-re.top)/re.height)*2+1),ce.setFromCamera(ae,o)},Je=()=>Te.lights||Te.sprites||Te.sounds||Te.sound3d||Te.decals||Te.volumes,ut=P=>{if(Be==="fps"||P.buttons!==0){De||J();return}se={x:P.clientX,y:P.clientY},Ue=!0},mt=()=>{se=null,Ue=!1,De||J()},et=P=>{$e={x:P.clientX,y:P.clientY,t:performance.now()}},Ct=P=>{const re=$e;if($e=null,!re||Be==="fps"||!Je()||Math.hypot(P.clientX-re.x,P.clientY-re.y)>5||performance.now()-re.t>600)return;Ze(P);const Le=z.pick(ce);if(De=!1,z.showRadius(null),!Le){J();return}if(Le.kind==="light"&&Le.light?.switchable){const ke=Le.light.style;ge.has(ke)?ge.delete(ke):ge.add(ke),ye(),z.invalidateLights()}Le.kind==="ambient"&&Le.ambient&&(z.showRadius(Le.ambient),De=!0),A(Le.info,P.clientX,P.clientY,De)};a.domElement.addEventListener("pointermove",ut),a.domElement.addEventListener("pointerleave",mt),a.domElement.addEventListener("pointerdown",et),a.domElement.addEventListener("pointerup",Ct);let Bt=null,zt=0,Rt=0,Zt=[],He=null;const qt=new H,_t=new H,Sn=()=>{Rt=requestAnimationFrame(Sn);const P=Math.min(fe.getDelta(),.1);if(xe+=P,Be==="fps"?Y(P):l.update(),ve.visible&&(W.rotation.z+=P*1.5,ee.position.y=1.6+Math.sin(performance.now()/300)*.25),Ce.length&&Te.scroll&&je&&at(),it.length&&je&&xt(),M&&Ft(),ze.length&&je&&wt(),Te.movers&&L.size&&(qe+=P,Zn()),z.update(xe,ht,Te.lightAnim,ge),Te.sound3d&&z.updateSoundVisuals(Zt,xe),He&&(o.updateMatrixWorld(),o.getWorldDirection(qt),_t.set(0,1,0).applyQuaternion(o.quaternion),He({pos:[o.position.x,o.position.y,o.position.z],forward:[qt.x,qt.y,qt.z],up:[_t.x,_t.y,_t.z]},performance.now())),Ue&&se&&!De&&Je()){Ue=!1;const Le=a.domElement.getBoundingClientRect();ae.set((se.x-Le.left)/Le.width*2-1,-((se.y-Le.top)/Le.height)*2+1),ce.setFromCamera(ae,o);const ke=z.pick(ce);ke?A(ke.info,se.x,se.y,!1):J()}Ve(),a.render(r,o);const re=performance.now();Bt&&re-zt>400&&(zt=re,o.getWorldDirection(qt),Bt({drawn:Ke(),total:$,leaf:X,pvsActive:le,cam:qm([o.position.x,o.position.y,o.position.z],[qt.x,qt.y,qt.z])}))};Ne(),Sn();const Xn=M!==null,Ht=(P,re)=>({count:P,on:Te[re]}),jn=P=>new Set(P).size;return{setTextured(P){je=P,Ne()},setTransparent(P){q=P,Ne()},setLightmaps(P){lt=P,Ne()},setPvs(P){k=P&&N!==null,B=-2},focusOn:oe,enterFirstPerson:I,exitFirstPerson:K,setFullscreen:he,onStats(P){Bt=P},setLayer(P,re){switch(Te[P]=re,P){case"renderModes":case"texAnim":case"texAlt":Ne();break;case"scroll":re||tt();break;case"lightAnim":ye();break;case"movers":re||(qe=0,kn());break;case"fog":Vo(re);break;case"sun":Go(re);break;case"sky":j.visible=re;break;case"sound3d":z.setSoundVisuals(re),!re&&!Je()&&(J(),De=!1);break;default:z.setVisible(P,re),!re&&!Je()&&(J(),De=!1)}},layers(){return{renderModes:Ht(jn(O.filter(P=>P.render).map(P=>P.chunk.model)),"renderModes"),scroll:Ht(jn(Ce.map(P=>P.chunk.model)),"scroll"),texAnim:Ht(jn(it.map(P=>P.anim)),"texAnim"),texAlt:Ht(jn(it.filter(P=>P.anim.alt.length>1).map(P=>P.anim)),"texAlt"),lightAnim:Ht(Xn?e.lightstyles.filter(P=>P.id!==0).length:0,"lightAnim"),movers:Ht(mn,"movers"),fog:Ht(Jn?1:0,"fog"),sun:Ht(vi?1:0,"sun"),sky:Ht(1,"sky"),lights:Ht(z.counts.lights,"lights"),sprites:Ht(z.counts.sprites,"sprites"),sounds:Ht(z.counts.sounds,"sounds"),sound3d:Ht(z.ambientSources().length,"sound3d"),decals:Ht(z.counts.decals,"decals"),routes:Ht(z.counts.routes,"routes"),volumes:Ht(z.counts.volumes,"volumes")}},addHullWindow:(P,re)=>z.addHullWindow(P,re),clearHull:P=>z.clearHull(P),setHullVisible:(P,re)=>z.setHullVisible(P,re),setVolumes:P=>z.setVolumes(P),volumeCategories:()=>z.volumeCategories(),setVolumeCategory:(P,re)=>z.setVolumeCategory(P,re),volumesTruncated:()=>z.volumesWereTruncated,spriteModels:()=>z.spriteModels(),setSpriteInfo:(P,re)=>z.setSpriteInfo(P,re),soundSources:()=>z.ambientSources(),setSoundVisuals(P){Zt=P},onFrame(P){He=P},dispose(){cancelAnimationFrame(Rt),He=null,Zt=[],we.disconnect(),document.removeEventListener("pointerlockchange",Fe),document.removeEventListener("mousemove",st),document.removeEventListener("keydown",Ye),document.removeEventListener("keyup",G),a.domElement.removeEventListener("pointermove",ut),a.domElement.removeEventListener("pointerleave",mt),a.domElement.removeEventListener("pointerdown",et),a.domElement.removeEventListener("pointerup",Ct),_n.remove(),document.pointerLockElement===a.domElement&&document.exitPointerLock(),l.dispose();for(const P of O)P.mesh.removeFromParent(),P.mesh.geometry.dispose(),P.texMaterial.dispose();for(const P of L.values())P.outer.removeFromParent();for(const P of _)P.dispose();_.length=0,z.dispose(),Nn&&(r.remove(Nn),Nn.dispose(),Nn=null),m.dispose(),r.remove(j),JM(j);for(const P of V.children)P.geometry.dispose(),P.material.dispose();W.geometry.dispose(),ee.geometry.dispose(),W.material.dispose(),ee.material.dispose(),a.dispose(),a.forceContextLoss(),a.domElement.remove()}}}function XM(n){const e=n.bounds;if(!e)return{center:[0,0,0],size:[100,100,100]};const t=nn(e.mins[0],e.mins[1],e.mins[2]),i=nn(e.maxs[0],e.maxs[1],e.maxs[2]),s=Math.min(t[0],i[0]),a=Math.max(t[0],i[0]),r=Math.min(t[1],i[1]),o=Math.max(t[1],i[1]),l=Math.min(t[2],i[2]),c=Math.max(t[2],i[2]);return{center:[(s+a)/2,(r+o)/2,(l+c)/2],size:[a-s,o-r,c-l]}}function YM(n,e,t){const i=Math.max(e*12,600);if(t){const a=[t.right,t.left,t.up,t.down,t.front,t.back].map(o=>new jt({map:KM(o),side:xn,depthWrite:!1,fog:!1})),r=new Ut(new ma(i*2,i*2,i*2),a);return r.position.set(n[0],n[1],n[2]),r.renderOrder=-1,r.frustumCulled=!1,r.name="skybox",r}return ZM(n,i)}function KM(n){const e=new ko().load(n);return e.colorSpace=$t,e}function ZM(n,e){const t=document.createElement("canvas");t.width=2,t.height=256;const i=t.getContext("2d");if(i){const o=i.createLinearGradient(0,0,0,256);o.addColorStop(0,"#3a6ea5"),o.addColorStop(.55,"#9cc4e8"),o.addColorStop(1,"#e3edf6"),i.fillStyle=o,i.fillRect(0,0,2,256)}const s=new Po(t);s.colorSpace=$t;const a=new jt({map:s,side:xn,depthWrite:!1,fog:!1}),r=new Ut(new ts(e,32,16),a);return r.position.set(n[0],n[1],n[2]),r.renderOrder=-1,r.frustumCulled=!1,r.name="sky-dome",r}function JM(n){n.geometry.dispose();const e=Array.isArray(n.material)?n.material:[n.material];for(const t of e){const i=t;i.map?.dispose(),i.dispose()}}function ft(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function jM(n){const e=t=>({modRoot:n,valveRoot:null,rel:t,origin:null});return{async analyze(t){const i=await dt("analyze_mod_file",e(t));if(i.analysis.type!=="audio")throw new Error("não é um arquivo de áudio");return i.analysis},async read(t){const i=await dt("read_mod_audio",e(t));return _M(i.data_url)}}}function QM(n){return n.map((e,t)=>({id:t,entity:e.entity,targetname:e.targetname,file:e.sound,origin:e.origin,radius:e.radius,volume:e.volume,startSilent:e.start_silent}))}const ew=n=>n>=1024*1024?`${(n/1024/1024).toFixed(1)} MB`:`${Math.round(n/1024)} KB`;function tw(n){const{holder:e,viewer:t,modDir:i}=n,s=QM(t.soundSources()),a=new yM(s,jM(i));let r=!1,o=!1,l=null,c=0,u=0,h=!1;const p=ft("section","snd-panel");p.hidden=!0,p.setAttribute("aria-label",d("snd.title"));for(const ee of["pointerdown","pointerup","wheel","dblclick"])p.addEventListener(ee,N=>N.stopPropagation());const m=ft("div","snd-head"),v=ft("strong",void 0,d("snd.title")),_=ft("button","snd-fold","–");_.type="button",_.title=d("snd.collapse"),_.setAttribute("aria-label",d("snd.collapse")),_.setAttribute("aria-expanded","true"),m.append(v,_);const g=ft("div","snd-body");_.addEventListener("click",()=>{g.hidden=!g.hidden,_.textContent=g.hidden?"+":"–";const ee=g.hidden?d("snd.expand"):d("snd.collapse");_.title=ee,_.setAttribute("aria-label",ee),_.setAttribute("aria-expanded",String(!g.hidden))});const f=ft("div","snd-enable"),w=ft("button","snd-enable-btn",d("snd.enable"));w.type="button";const E=ft("span","dim small",d("snd.enableHint"));E.setAttribute("aria-live","polite"),f.append(w,E);const M=ft("div","snd-controls");M.hidden=!0;const C=ft("label","snd-master"),T=ft("input");T.className="snd-slider",T.type="range",T.min="0",T.max="100",T.value=String(Math.round(a.getMasterVolume()*100)),T.setAttribute("aria-label",d("snd.master")),C.append(ft("span","dim small",d("snd.master")),T);const D=ft("label","chk"),x=ft("input");x.type="checkbox",D.append(x,document.createTextNode(` ${d("snd.muteAll")}`));const S=ft("label","chk"),L=ft("input");L.type="checkbox",L.checked=a.isRepeatAll(),S.title=d("snd.repeatHint"),S.append(L,document.createTextNode(` ${d("snd.repeat")}`));const U=ft("label","snd-sort"),O=ft("select");O.append(new Option(d("snd.sort.map"),"map"),new Option(d("snd.sort.dist"),"dist")),U.append(ft("span",void 0,`${d("snd.sort")}: `),O);const $=ft("div","snd-row-master");$.append(C,D),M.append($,S);const V=ft("div","dim small snd-summary");V.setAttribute("aria-live","off"),V.title=d("snd.summaryHint");const F=ft("ul","snd-list");F.setAttribute("role","list");const Q=ft("div","snd-sumrow");Q.append(V,U);const Z=ft("li","dim small snd-note",d("snd.note"));g.append(f,M,Q,F),p.append(m,g),e.append(p);const ie=s.map(ee=>{const N=ft("li","snd-row");N.dataset.id=String(ee.id);const k=ft("div","snd-main"),B=ft("span","snd-dot");B.style.background=bM(ee.id);const X=ft("button","snd-name",dM(ee.file));X.type="button",X.title=`${ee.file??"—"} · ${d("snd.focus")}`,X.addEventListener("click",()=>{l=ee.id,t.focusOn([ee.origin[0],ee.origin[1],ee.origin[2]])}),k.append(B,X);const le=ft("div","snd-tags dim small");le.append(ft("span",void 0,ee.radius===null?d("snd.everywhere"):d("snd.radius",Math.round(ee.radius))));const Se=ft("span","snd-loop",d("snd.loop"));Se.hidden=!0,le.append(Se),ee.startSilent&&le.append(ft("span",void 0,d("snd.silent")));const Ve=ft("div","snd-meta small"),Be=ft("span","snd-dist"),te=ft("span","snd-vol"),ue=ft("span","snd-state dim");Ve.append(Be,te,ue);const _e=ft("div","snd-meter");_e.setAttribute("role","meter"),_e.setAttribute("aria-label",d("snd.level")),_e.setAttribute("aria-valuemin","0"),_e.setAttribute("aria-valuemax","100"),_e.setAttribute("aria-valuenow","0");const Pe=ft("div","snd-meter-fill");_e.append(Pe);const Xe=ft("div","snd-btns"),Fe=ft("button","snd-btn",d("snd.mute"));Fe.type="button",Fe.title=d("snd.muteTitle"),Fe.setAttribute("aria-pressed","false"),Fe.addEventListener("click",()=>{a.setMuted(ee.id,!a.isMuted(ee.id)),W(!0)});const st=ft("button","snd-btn",d("snd.solo"));st.type="button",st.title=d("snd.soloTitle"),st.setAttribute("aria-pressed","false"),st.addEventListener("click",()=>{a.setSolo(ee.id,!a.isSolo(ee.id)),W(!0)});const Qe=ft("button","snd-btn snd-listen",d("snd.listen"));return Qe.type="button",Qe.title=d("snd.listenTitle"),Qe.setAttribute("aria-pressed","false"),Qe.addEventListener("click",()=>{l=ee.id,ne(()=>{a.setPreview(a.getPreview()===ee.id?null:ee.id),W(!0)})}),Xe.append(Fe,st,Qe),N.append(k,Xe,le,Ve,_e),F.append(N),{src:ee,li:N,name:X,dist:Be,vol:te,state:ue,fill:Pe,meter:_e,mute:Fe,solo:st,listen:Qe,shown:0,last:""}});ie.length||F.append(ft("li","dim small",d("snd.empty"))),F.append(Z);let pe=!1;const j=async()=>{if(!(pe||a.enabled)){pe=!0,w.disabled=!0,E.textContent=d("snd.starting");try{if(await a.enable(),o)return;f.hidden=!0,M.hidden=!1}catch(ee){w.disabled=!1,E.textContent=d("snd.error",ee instanceof Error?ee.message:String(ee))}finally{pe=!1}W(!0)}};w.addEventListener("click",()=>void j());const ne=async ee=>{a.enabled||await j(),a.enabled&&ee()};T.addEventListener("input",()=>a.setMasterVolume(Number(T.value)/100)),x.addEventListener("change",()=>{a.setMuteAll(x.checked),W(!0)}),L.addEventListener("change",()=>a.setRepeatAll(L.checked)),O.addEventListener("change",()=>{h=O.value==="dist",u=0,W(!0)});const z=ee=>{if(ee.reason)return d(`snd.un.${ee.reason.code}`,ee.reason.detail??"");if(ee.muted&&!ee.solo)return d("snd.st.muted");switch(ee.status){case"playing":return d("snd.st.playing");case"loading":return d("snd.st.loading");case"done":return d("snd.st.done");default:return ee.inRange?d("snd.st.near"):d("snd.st.idle")}},ve=new Array(s.length);function W(ee=!1){if(o)return;const N=performance.now();if(!ee&&N-c<90)return;c=N;const k=a.states();let B=0;for(const X of k){const le=ie[X.id];if(!le)continue;X.status==="playing"&&B++,le.shown=Math.max(X.level,le.shown*.82);const Se=Math.round(le.shown*100),Ve=[X.status,X.reason?.code,X.muted,X.solo,X.previewing,X.loops,Math.round(X.distance),Math.round(X.gain*100),Se>>2,l===X.id].join("|");if(ve[X.id]={playing:X.status==="playing",level:le.shown,unavailable:X.status==="unavailable",silenced:X.silenced,selected:l===X.id},Ve===le.last)continue;le.last=Ve,le.li.dataset.status=X.status,le.li.classList.toggle("is-unavailable",X.status==="unavailable"),le.li.classList.toggle("is-playing",X.status==="playing"),le.li.classList.toggle("is-selected",l===X.id),le.dist.textContent=d("snd.dist",Math.round(X.distance).toLocaleString(d("locale"))),le.vol.textContent=d("snd.vol",Math.round(X.gain*100)),le.state.textContent=z(X),le.fill.style.width=`${Se}%`,le.meter.setAttribute("aria-valuenow",String(Se)),le.meter.hidden=X.status!=="playing",le.mute.setAttribute("aria-pressed",String(X.muted)),le.solo.setAttribute("aria-pressed",String(X.solo)),le.listen.setAttribute("aria-pressed",String(X.previewing)),le.listen.textContent=X.previewing?d("snd.listenStop"):d("snd.listen"),le.listen.disabled=X.status==="unavailable";const Be=le.li.querySelector(".snd-loop");Be&&(Be.hidden=!X.loops)}if(t.setSoundVisuals(ve),V.textContent=d("snd.summary",B,pf,ew(a.cacheBytes())),h&&(ee||N-u>1e3)){u=N;const X=[...k].sort((Se,Ve)=>Se.distance-Ve.distance||Se.id-Ve.id);let le=null;for(const Se of X){const Ve=ie[Se.id].li;Ve.previousElementSibling!==le&&(le?le.after(Ve):F.prepend(Ve)),le=Ve}F.append(Z)}else if(!h&&ee&&O.value==="map"){for(const X of ie)F.append(X.li);F.append(Z)}}return a.onChange(()=>W(!0)),t.onFrame((ee,N)=>{r&&(a.update(ee.pos,ee.forward,ee.up,N),W())}),{setOpen(ee){o||ee===r||(r=ee,p.hidden=!ee,ee?(a.probe(),a.enabled&&a.enable(),W(!0)):(a.pause(),l=null,t.setSoundVisuals([])))},dispose(){o||(o=!0,t.onFrame(null),a.dispose(),p.remove())}}}function Eh(n){const e=n.split(/[\\/]/);e.pop(),e.pop();const t=n.includes("\\")&&!n.includes("/")?"\\":"/";return e.join(t)}function nw(n,e){const t=n.includes("\\")&&!n.includes("/")?"\\":"/";return`${n}${t}${e.replace(/[\\/]/g,t)}`}function Xt(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}const iw=new Set(["lights","sprites","sounds","sound3d","decals","routes"]);function sw(n){const{holder:e,viewer:t,detail:i,textured:s}=n;let a=!1;const r=i.summary.path,o=Xt("div","layers"),l=Xt("button","layers-btn",d("vw.layers"));l.type="button",l.setAttribute("aria-expanded","false");const c=Xt("div","layers-panel");c.hidden=!0,c.setAttribute("role","group"),c.setAttribute("aria-label",d("vw.layers")),l.addEventListener("click",()=>{c.hidden=!c.hidden,l.setAttribute("aria-expanded",String(!c.hidden))}),o.append(l,c),e.append(o);const u=t.layers(),h=(W,ee,N)=>{if(u[W].count<=0)return null;const k=Xt("label","chk"),B=Xt("input");return B.type="checkbox",B.checked=u[W].on,B.addEventListener("change",()=>t.setLayer(W,B.checked)),k.append(B,document.createTextNode(` ${ee} `)),(iw.has(W)||u[W].count>1)&&k.append(Xt("span","dim",`(${u[W].count})`)),N&&(k.title=N),k},p=(W,ee,N=!1)=>{const k=Xt("details","layers-sec");return k.open=N,k.append(Xt("summary",void 0,W),...ee),k},m=(W,ee,N=!1)=>{const k=ee.filter(B=>B!==null);return k.length?p(W,k,N):null},v=s?m(d("vw.sec.surface"),[h("renderModes",d("vw.l.renderModes")),h("scroll",d("vw.l.scroll")),h("texAnim",d("vw.l.texAnim")),h("texAlt",d("vw.l.texAlt"),d("vw.l.texAltHint")),h("lightAnim",d("vw.l.lightAnim"))],!0):null,_=Xt("div","hull-btns"),g=Xt("div","dim small hull-status");g.setAttribute("aria-live","polite");const f=i.extra?.hulls??[],w=new Map,E=Xt("progress","hull-progress");E.hidden=!0,E.max=1;const M=async(W,ee,N)=>{const k=w.get(W)??{loaded:!1,on:!1,pager:null};if(w.set(W,k),k.on=ee,N.setAttribute("aria-pressed",String(ee)),!ee){k.pager?.cancel(),t.setHullVisible(W,!1);return}if(k.loaded){t.setHullVisible(W,!0);return}if(k.pager)return;const B=new sM;k.pager=B,E.hidden=!1;try{for(let le=B.next();le&&!a&&k.on;le=B.next()){const Se=await dt("map_hulls",{path:r,hull:W,model:0,offset:le.offset,limit:le.limit});if(a||!k.on)break;t.addHullWindow(W,Se),B.accept(Se);const Ve=B.progress();E.value=Ve.fraction,g.textContent=d("vw.hull.progress",W,Ve.loaded.toLocaleString(d("locale")),Ve.total.toLocaleString(d("locale")),Ve.windows,Math.max(Ve.planned,Ve.windows))}if(a)return;const X=B.progress();k.on&&X.done?(k.loaded=!0,g.textContent=(X.capped?d("vw.hull.capped",W,X.loaded.toLocaleString(d("locale"))):d("vw.hull.done",W,X.loaded.toLocaleString(d("locale"))))+(X.truncated?` · ${d("vw.hull.truncated")}`:"")):k.on||(t.clearHull(W),g.textContent="")}catch(X){a||(t.clearHull(W),g.textContent=d("vw.hull.error",W,String(X)),N.setAttribute("aria-pressed","false"),k.on=!1)}finally{k.pager=null,a||(E.hidden=!0)}};for(const W of[1,2,3]){const ee=f.find(k=>k.hull===W),N=Xt("button","ghost2 hull-btn",d("vw.hull.btn",W));if(N.type="button",N.setAttribute("aria-pressed","false"),ee){const k=Math.round(ee.maxs[0]-ee.mins[0]),B=Math.round(ee.maxs[1]-ee.mins[1]),X=Math.round(ee.maxs[2]-ee.mins[2]);N.title=d("vw.hull.size",d(`vw.hull.n${W}`),`${k}×${B}×${X}`),ee.available||(N.disabled=!0,N.title=d("vw.hull.unavailable"))}N.addEventListener("click",()=>void M(W,N.getAttribute("aria-pressed")!=="true",N)),_.append(N)}const C=p(d("vw.sec.collision"),[_,E,g]),T=Xt("label","chk"),D=Xt("input");D.type="checkbox",T.append(D,document.createTextNode(` ${d("vw.l.volumes")}`));const x=Xt("div","vol-legend"),S=Xt("div","dim small"),L=p(d("vw.sec.volumes"),[T,x,S]);let U=!1,O=!1;const $=()=>{x.replaceChildren();const W=t.volumeCategories();if(!W.length){S.textContent=d("vw.vol.empty");return}for(const ee of W){const N=Xt("button","vol-chip");N.type="button",N.setAttribute("aria-pressed",String(ee.on)),N.title=d("vw.vol.legendHint");const k=Xt("span","vol-sw");k.style.background=ee.color,N.append(k,document.createTextNode(`${ee.key.startsWith("zone:")?gf(ee.key.slice(5),ee.label):ee.label} `),Xt("span","dim",String(ee.count))),N.addEventListener("click",()=>{const B=N.getAttribute("aria-pressed")!=="true";N.setAttribute("aria-pressed",String(B)),t.setVolumeCategory(ee.key,B)}),x.append(N)}S.textContent=t.volumesTruncated()?d("vw.vol.truncated"):""};D.addEventListener("change",async()=>{if(t.setLayer("volumes",D.checked),!(!D.checked||U||O)){O=!0,S.textContent=d("common.loading");try{const W=await dt("map_volumes",{path:r});if(a)return;t.setVolumes(W),t.setLayer("volumes",D.checked),U=!0,$()}catch(W){a||(S.textContent=d("vw.vol.error",String(W)))}finally{O=!1}}});const V=Xt("div","dim small");let F=!1;const Q=async()=>{if(F)return;F=!0;const W=t.spriteModels().slice(0,48),ee=Eh(r);let N=0,k=0;for(const B of W){if(a)return;V.textContent=d("vw.sprite.loading",N,W.length);try{const X=await dt("load_sprite",{path:nw(ee,B)});if(a)return;t.setSpriteInfo(B,X)}catch{k++,t.setSpriteInfo(B,null)}N++}V.textContent=k?d("vw.sprite.missing",k):""},Z=h("sprites",d("vw.l.sprites"));Z?.querySelector("input")?.addEventListener("change",W=>{W.target.checked&&Q()});let ie=null;const pe=h("sound3d",d("vw.l.sound3d"),d("vw.l.sound3dHint"));pe?.querySelector("input")?.addEventListener("change",W=>{const ee=W.target.checked;ee&&!ie&&!a&&(ie=tw({holder:e,viewer:t,modDir:Eh(r)})),ie?.setOpen(ee)});const j=m(d("vw.sec.scene"),[h("lights",d("vw.l.lights"),d("vw.l.lightsHint")),Z,h("sounds",d("vw.l.sounds"),d("vw.l.soundsHint")),pe,h("decals",d("vw.l.decals")),h("routes",d("vw.l.routes")),h("movers",d("vw.l.movers")),h("fog",d("vw.l.fog")),h("sun",d("vw.l.sun")),h("sky",d("vw.l.sky"))]);j&&j.append(V);const ne=i.extra,z=!ne?.hulls||ne.hulls.some(W=>W.available),ve=!ne?.zones||Object.keys(ne.zones).length>0||ne.invisible_faces>0;return v&&c.append(v),z&&c.append(C),ve&&c.append(L),j&&c.append(j),c.append(Xt("p","dim small layers-note",d("vw.note"))),{dispose(){a=!0;for(const W of w.values())W.pager?.cancel();ie?.dispose(),ie=null}}}const aw={critical:"✖",warn:"▲",info:"•"},rw=3,Qs=new Map;function ow(n,e){for(Qs.delete(n),Qs.set(n,e);Qs.size>rw;)Qs.delete(Qs.keys().next().value)}let tn=null,Ba=null,Gc=null;function vf(){Gc?.(),Gc=null,Ba?.dispose(),Ba=null,tn?.dispose(),tn=null}function lw(n){return d(`res.kind.${n}`)}function cw(n){return n.length?n.map(e=>{const t=ja(e);return`
      <li class="finding ${e.severity}">
        <div class="finding-head">${aw[e.severity]} ${y(t.title)} <code>${y(e.id)}</code></div>
        <p>${y(t.detail)}</p>
        <p class="hint">→ ${y(t.hint)}</p>
      </li>`}).join(""):`<li class="finding ok">✔ ${y(d("detail.noIssues"))}</li>`}function dw(n){const e=n.resources,t=e.items.map(i=>{const s=i.found?i.shared?"shared":"download":"missing",a=i.found?i.shared?d("res.state.shared"):d("res.state.download"):d("res.state.missing");return`<tr class="res-${s}"><td>${y(lw(i.kind))}</td><td><code>${y(i.path)}</code></td><td>${i.found?Gn(i.size):"—"}</td><td><span class="pill ${s}">${y(a)}</span></td></tr>`}).join("");return`
    <section>
      <h3>${y(d("res.title"))}</h3>
      <p class="dim small">${y(d("res.summary",e.download_count,Gn(e.download_size),e.missing))}</p>
      <div class="table-wrap"><table class="table res-table"><tbody>${t}</tbody></table></div>
      <button id="export-fastdl" class="ghost2">${y(d("res.export"))}</button>
    </section>`}function uw(n,e){const t=n.summary,i=wi(e),s=t.bounds?`${Math.round(t.bounds.size[0])} × ${Math.round(t.bounds.size[1])} × ${Math.round(t.bounds.size[2])} ${d("detail.units")}`:"—",a=n.histogram.slice(0,14).map(([o,l])=>`<tr><td><code>${y(o)}</code></td><td>${l}</td></tr>`).join(""),r=n.lumps.filter(o=>o.length>0).slice(0,8).map(o=>`<tr>
        <td>${y(o.name)}</td>
        <td>${Gn(o.length)}</td>
        <td><div class="bar" style="width:${Math.max(2,o.percent).toFixed(1)}%"></div>${o.percent.toFixed(1)}%</td>
      </tr>`).join("");return`
    <header class="detail-head">
      <h2>${y(t.name)}</h2>
      <span class="chip mode-${t.mode}">${y(qn(t.mode))}</span>
      ${t.bsp_version===29?'<span class="chip">Quake BSP v29</span>':""}
      <button id="fav" class="ghost2 fav" aria-pressed="${i.favorite}" title="${y(d("note.favorite"))}">${i.favorite?"★":"☆"}</button>
      <button id="export" class="ghost">${y(d("detail.exportSvg"))}</button>
    </header>
    ${t.title?`<p class="title">“${y(t.title)}”</p>`:""}

    <div class="plan-toolbar">
      <div class="seg" role="group" aria-label="${y(d("view.label"))}">
        <button type="button" data-view="plan" class="active" aria-pressed="true">${y(d("view.plan"))}</button>
        <button type="button" data-view="3d" aria-pressed="false">${y(d("view.3d"))}</button>
        <button type="button" data-view="tex" aria-pressed="false">${y(d("view.tex"))}</button>
      </div>
      <span class="dim">${y(d("detail.polygons",n.polygons))}</span>
    </div>
    <div class="viewer-controls" id="viewer-controls" hidden>
      <label class="chk" id="lm-wrap"><input type="checkbox" id="lm-toggle" checked /> ${y(d("viewer.lightmaps"))}</label>
      <label class="chk" id="pvs-wrap"><input type="checkbox" id="pvs-toggle" checked /> ${y(d("viewer.pvs"))}</label>
      <label class="chk"><input type="checkbox" id="tex-alpha" /> ${y(d("viewer.alpha"))}</label>
      <button id="fps" class="ghost2">${y(d("viewer.fps"))}</button>
      <button id="fullscreen" class="ghost2">${y(d("viewer.fullscreen"))}</button>
      <code id="camera-label" class="hintc">${y(d("viewer.orbitHint"))}</code>
    </div>
    <div class="plan" id="plan-holder">${n.svg}</div>
    <div class="viewer3d" id="viewer3d" hidden><div class="hud" id="hud" aria-live="off"></div></div>
    <p class="legend">
      <span class="key ct"></span> ${y(d("legend.ct"))}
      <span class="key t"></span> ${y(d("legend.t"))}
      <span class="key grad"></span> ${y(d("legend.height"))}
      <span class="dim">${y(d("viewer.orbitHint"))}</span>
    </p>

    <section>
      <h3>${y(d("detail.diagnosis"))}</h3>
      <ul class="findings">${cw(n.findings)}</ul>
    </section>

    <section class="notes">
      <h3>${y(d("note.title"))}</h3>
      <div class="tags" id="tags"></div>
      <div class="tag-add">
        <input id="tag-input" type="text" maxlength="32" placeholder="${y(d("note.tagPlaceholder"))}" aria-label="${y(d("note.tagPlaceholder"))}" />
        <button id="tag-add" class="ghost2">${y(d("note.addTag"))}</button>
      </div>
      <label class="sr-only" for="note-text">${y(d("note.note"))}</label>
      <textarea id="note-text" rows="3" placeholder="${y(d("note.notePlaceholder"))}">${y(i.note)}</textarea>
    </section>

    <section class="grid-2">
      <div>
        <h3>${y(d("detail.geometry"))}</h3>
        <dl class="facts col">
          <div><dt>${y(d("detail.dimensions"))}</dt><dd>${s}</dd></div>
          <div><dt>${y(d("detail.faces"))}</dt><dd>${n.face_count.toLocaleString(d("locale"))}</dd></div>
          <div><dt>${y(d("detail.vertices"))}</dt><dd>${n.vertex_count.toLocaleString(d("locale"))}</dd></div>
          <div><dt>${y(d("detail.models"))}</dt><dd>${n.model_count}</dd></div>
          <div><dt>${y(d("detail.file"))}</dt><dd>${Gn(t.file_size)}</dd></div>
        </dl>
      </div>
      <div>
        <h3>${y(d("detail.textures"))}</h3>
        <dl class="facts col">
          <div><dt>${y(d("detail.texTotal"))}</dt><dd>${n.texture_count}</dd></div>
          <div><dt>${y(d("detail.texEmbedded"))}</dt><dd>${n.embedded_textures}</dd></div>
          <div><dt>${y(d("detail.sky"))}</dt><dd>${n.sky?y(n.sky):"—"}</dd></div>
          <div><dt>${y(d("detail.wads"))}</dt><dd>${n.wads.length?y(n.wads.join(", ")):y(d("detail.none"))}</dd></div>
        </dl>
      </div>
    </section>

    <section class="grid-2">
      <div>
        <h3>${y(d("detail.topEntities"))}</h3>
        <table class="table"><tbody>${a}</tbody></table>
      </div>
      <div>
        <h3>${y(d("detail.lumps"))}</h3>
        <table class="table lumps"><tbody>${r}</tbody></table>
      </div>
    </section>

    ${dw(n)}

    <section>
      <h3>${y(d("ent.title"))}</h3>
      <details id="ent-panel" class="panel">
        <summary>${y(d("ent.open",n.summary.entity_count))}</summary>
        <div class="ent-tools">
          <input id="ent-search" type="search" placeholder="${y(d("ent.search"))}" aria-label="${y(d("ent.search"))}" />
          <span class="dim small" id="ent-count"></span>
        </div>
        <div id="ent-list" class="ent-list"></div>
      </details>
    </section>

    <section>
      <h3>${y(d("radar.title"))}</h3>
      <p class="dim small">${y(d("radar.desc"))}</p>
      <div class="radar-actions">
        <button id="radar-preview" class="ghost2">${y(d("radar.preview"))}</button>
        <button id="radar-export" class="ghost2" disabled>${y(d("radar.export"))}</button>
      </div>
      <div id="radar-holder" class="radar-holder" hidden></div>
    </section>

    <details class="texlist">
      <summary>${y(d("detail.texUsed",n.textures.length))}</summary>
      <p>${n.textures.map(o=>`<code>${y(o)}</code>`).join(" ")}</p>
    </details>`}function hw(n,e,t,i){const s=Ot(n,"#plan-holder"),a=Ot(n,"#viewer3d"),r=Ot(n,"#viewer-controls"),o=Ot(n,"#tex-alpha"),l=Ot(n,"#lm-toggle"),c=Ot(n,"#pvs-toggle"),u=Ot(n,"#fps"),h=Ot(n,"#fullscreen"),p=Ot(n,"#camera-label"),m=Array.from(n.querySelectorAll("[data-view]"));let v=null,_=0;Ot(n,"#export").addEventListener("click",async()=>{const z=await Vl({defaultPath:`${e.summary.name}.svg`,filters:[{name:"SVG",extensions:["svg"]}]});z&&(await dt("export_text",{target:z,content:e.svg}),i.setStatus(d("status.exported",z)))});const g=z=>p.textContent=d(z);o.addEventListener("change",()=>tn?.setTransparent(o.checked)),l.addEventListener("change",()=>tn?.setLightmaps(l.checked)),c.addEventListener("change",()=>tn?.setPvs(c.checked));const f=()=>{u.dataset.on="0",u.textContent=d("viewer.fps"),g("viewer.orbitHint")};u.addEventListener("click",()=>{tn&&(u.dataset.on==="1"?(tn.exitFirstPerson(),f()):(tn.enterFirstPerson(),u.dataset.on="1",u.textContent=d("viewer.fpsExit"),g("viewer.fpsHint")))});const w=()=>{document.pointerLockElement||f()};document.addEventListener("pointerlockchange",w),h.addEventListener("click",()=>tn?.setFullscreen(!document.fullscreenElement));const E=()=>{h.textContent=document.fullscreenElement?d("viewer.fullscreenExit"):d("viewer.fullscreen")};document.addEventListener("fullscreenchange",E);const M=async z=>{const ve=++_;Ba?.dispose(),Ba=null,tn?.dispose(),tn=null,s.hidden=z!=="plan",a.hidden=z==="plan";for(const k of m){const B=k.dataset.view===z;k.classList.toggle("active",B),k.setAttribute("aria-pressed",String(B))}if(r.hidden=z==="plan",Ot(n,"#lm-wrap").hidden=z!=="tex",z==="plan"){o.checked=!1,f();return}g("viewer.orbitHint");let W=Qs.get(e.summary.path);if(!W){a.innerHTML=`<div class="loading">${y(d("viewer.loading"))}</div>`;try{const k=ig(await dt("map_mesh",{path:e.summary.path}));W={mesh:k,chunks:await tg(k)},ow(e.summary.path,W)}catch(k){if(ve!==_)return;a.innerHTML=`<div class="loading error">${y(String(k))}</div>`;return}}if(ve!==_)return;a.replaceChildren(),v=document.createElement("div"),v.className="hud",a.append(v);const{mesh:ee,chunks:N}=W;Ot(n,"#lm-wrap").hidden=z!=="tex"||!ee.lightmap,Ot(n,"#pvs-wrap").hidden=!ee.pvs,tn=qM(a,ee,{textured:z==="tex",chunks:N}),tn.setLightmaps(l.checked),tn.setPvs(c.checked),tn.setTransparent(o.checked),Ba=sw({holder:a,viewer:tn,detail:e,textured:z==="tex"}),tn.onStats(k=>{if(!v)return;const B=k.leaf>=0?` · ${d("viewer.leaf",k.leaf)}`:"",X=Xm(k.cam);v.textContent=`${d("viewer.tris",k.drawn.toLocaleString(d("locale")),k.total.toLocaleString(d("locale")))}${B}${k.pvsActive?" · PVS":""} · ${d("viewer.cam",X.pos,X.yaw)}`})};for(const z of m)z.addEventListener("click",()=>void M(z.dataset.view));const C=Ot(n,"#fav"),T=Ot(n,"#tags"),D=Ot(n,"#tag-input"),x=Ot(n,"#note-text"),S=()=>{T.replaceChildren();for(const z of wi(t).tags){const ve=document.createElement("span");ve.className="tag",ve.textContent=z;const W=document.createElement("button");W.type="button",W.className="tag-x",W.textContent="×",W.setAttribute("aria-label",d("note.removeTag",z)),W.addEventListener("click",async()=>{await Da(t,{tags:wi(t).tags.filter(ee=>ee!==z)}),S(),i.onAnnotationChange()}),ve.append(W),T.append(ve)}},L=async()=>{const z=Am(D.value);D.value="",!(!z||wi(t).tags.includes(z))&&(await Da(t,{tags:[...wi(t).tags,z]}),S(),i.onAnnotationChange())};Ot(n,"#tag-add").addEventListener("click",()=>void L()),D.addEventListener("keydown",z=>{z.key==="Enter"&&(z.preventDefault(),L())}),C.addEventListener("click",async()=>{const z=!wi(t).favorite;await Da(t,{favorite:z}),C.textContent=z?"★":"☆",C.setAttribute("aria-pressed",String(z)),i.onAnnotationChange()}),x.addEventListener("change",async()=>{await Da(t,{note:x.value}),i.onAnnotationChange()}),S(),Ot(n,"#export-fastdl").addEventListener("click",async()=>{const z=await Vl({defaultPath:`${e.summary.name}-fastdl.txt`,filters:[{name:"TXT",extensions:["txt"]}]});z&&(await dt("export_text",{target:z,content:Im(e.resources)}),i.setStatus(d("status.exported",z)))});const U=Ot(n,"#ent-panel"),O=Ot(n,"#ent-list"),$=Ot(n,"#ent-search"),V=Ot(n,"#ent-count");let F=null;const Q=async z=>{z.origin&&(tn||await M("tex"),tn?.focusOn(z.origin),a.scrollIntoView({block:"center",behavior:"smooth"}))},Z=()=>{if(!F)return;const z=$.value.trim().toLowerCase(),ve=F.filter(W=>!z||W.classname.toLowerCase().includes(z)||(W.targetname??"").toLowerCase().includes(z)||W.keys.some(([ee,N])=>ee.toLowerCase().includes(z)||N.toLowerCase().includes(z)));V.textContent=d("ent.count",ve.length,F.length),O.replaceChildren();for(const W of ve.slice(0,300)){const ee=document.createElement("div");ee.className="ent-row";const N=W.origin?W.origin.map(k=>Math.round(k)).join(" "):"—";ee.innerHTML=`
        <div class="ent-main">
          <code class="ent-class">${y(W.classname)}</code>
          ${W.targetname?`<span class="ent-name">${y(W.targetname)}</span>`:""}
          <span class="dim small">${y(N)}</span>
          <button class="ghost2 ent-go" ${W.origin?"":"disabled"}>${y(d("ent.go"))}</button>
        </div>
        <details class="ent-keys"><summary>${y(d("ent.keys",W.keys.length))}</summary>
          <table class="table"><tbody>${W.keys.map(([k,B])=>`<tr><td><code>${y(k)}</code></td><td>${y(B)}</td></tr>`).join("")}</tbody></table>
        </details>`,ee.querySelector(".ent-go").addEventListener("click",()=>void Q(W)),O.append(ee)}if(ve.length>300){const W=document.createElement("p");W.className="dim small",W.textContent=d("ent.more",ve.length-300),O.append(W)}};U.addEventListener("toggle",async()=>{if(!(!U.open||F)){O.innerHTML=`<div class="loading">${y(d("common.loading"))}</div>`;try{F=await dt("map_entities",{path:e.summary.path}),Z()}catch(z){O.innerHTML=`<div class="loading error">${y(String(z))}</div>`}}});let ie=0;$.addEventListener("input",()=>{window.clearTimeout(ie),ie=window.setTimeout(Z,120)});const pe=Ot(n,"#radar-preview"),j=Ot(n,"#radar-export"),ne=Ot(n,"#radar-holder");pe.addEventListener("click",async()=>{ne.hidden=!1,ne.innerHTML=`<div class="loading">${y(d("common.loading"))}</div>`;try{const z=await dt("map_radar",{path:e.summary.path});ne.innerHTML=`<img alt="${y(d("radar.alt",e.summary.name))}" src="${z}" />`,j.disabled=!1}catch(z){ne.innerHTML=`<div class="loading error">${y(String(z))}</div>`}}),j.addEventListener("click",async()=>{const z=await pa({directory:!0,multiple:!1,title:d("radar.pickDir")});if(typeof z=="string")try{const ve=await dt("export_radar",{path:e.summary.path,outDir:z});i.setStatus(d("radar.done",ve.length,z))}catch(ve){i.setStatus(String(ve),"error")}}),Gc=()=>{_++,document.removeEventListener("pointerlockchange",w),document.removeEventListener("fullscreenchange",E),window.clearTimeout(ie)}}const Dl=n=>n.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();function Il(n,e){const t=Dl(n).replace(/\s+/g,""),i=Dl(e);if(!t)return 0;let s=0,a=0,r=-2;for(const o of t){const l=i.indexOf(o,a);if(l<0)return-1;const c=l===0||/[\s_\-./]/.test(i[l-1]??"");s+=1+(l===r+1?4:0)+(c?3:0)+(l===0?4:0),r=l,a=l+1}return i.includes(Dl(n).trim())&&(s+=10),s-(i.length-t.length)*.05}function pw(n,e,t=40){if(!e.trim())return n.slice(0,t);const i=[];for(const s of n){const a=Il(e,s.label),r=Math.max(Il(e,s.hint??""),Il(e,s.keywords??""))-6,o=Math.max(a,r);o>=0&&i.push({item:s,score:o+(s.group==="action"?.5:0)})}return i.sort((s,a)=>a.score-s.score||s.item.label.localeCompare(a.item.label)),i.slice(0,t).map(s=>s.item)}function fw(n,e){const t=document.createElement("div");t.className="palette-scrim",t.hidden=!0,t.innerHTML=`
    <div class="palette" role="dialog" aria-modal="true">
      <input class="palette-input" type="text" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" />
      <ul class="palette-list" id="palette-list" role="listbox"></ul>
      <footer class="palette-foot"><span class="palette-hint"></span><span class="palette-count"></span></footer>
    </div>`,document.body.append(t);const i=t.querySelector(".palette"),s=t.querySelector(".palette-input"),a=t.querySelector(".palette-list"),r=t.querySelector(".palette-count");let o=[],l=[],c=0,u=null;const h=()=>!t.hidden;function p(){const f=s.value;if(l=pw(o,f,50),c=Math.min(c,Math.max(l.length-1,0)),!l.length)a.innerHTML=`<li class="palette-empty" role="presentation">${y(d("pal.empty",f.trim()))}</li>`;else{let w="",E="";l.forEach((M,C)=>{M.group!==w&&(w=M.group,E+=`<li class="palette-group" role="presentation">${y(d(`pal.group.${w}`))}</li>`),E+=`<li id="pal-${C}" role="option" class="palette-item${C===c?" active":""}" aria-selected="${C===c}" data-i="${C}">
          <span class="palette-label">${y(M.label)}</span>${M.hint?`<span class="palette-sub">${y(M.hint)}</span>`:""}</li>`}),a.innerHTML=E}s.setAttribute("aria-activedescendant",l.length?`pal-${c}`:""),r.textContent=l.length?d("pal.count",l.length):"",a.querySelector(".active")?.scrollIntoView({block:"nearest"})}function m(f=""){h()||(o=n(),u=document.activeElement,s.placeholder=d("pal.ph"),i.setAttribute("aria-label",d("pal.aria")),t.querySelector(".palette-hint").textContent=d("pal.hint"),s.value=f,c=0,t.hidden=!1,p(),s.focus())}function v(f=!0){h()&&(t.hidden=!0,f&&u?.focus(),u=null)}async function _(f){const w=l[f];w&&(v(!1),await w.run())}s.addEventListener("input",()=>{c=0,p()}),s.addEventListener("keydown",f=>{if(f.key==="ArrowDown"||f.key==="ArrowUp"){if(f.preventDefault(),!l.length)return;c=(c+(f.key==="ArrowDown"?1:-1)+l.length)%l.length,p()}else f.key==="Home"||f.key==="End"?(f.ctrlKey||!s.value)&&(f.preventDefault(),c=f.key==="Home"?0:Math.max(l.length-1,0),p()):f.key==="Enter"&&(f.preventDefault(),_(c))}),a.addEventListener("mousemove",f=>{const w=f.target.closest(".palette-item");if(!w)return;const E=Number(w.dataset.i);if(E!==c){const M=a.querySelector(".active");M?.classList.remove("active"),M?.setAttribute("aria-selected","false"),w.classList.add("active"),w.setAttribute("aria-selected","true"),s.setAttribute("aria-activedescendant",w.id),c=E}}),a.addEventListener("click",f=>{const w=f.target.closest(".palette-item");w&&_(Number(w.dataset.i))}),t.addEventListener("mousedown",f=>{f.target===t&&v()}),i.addEventListener("keydown",f=>{f.key==="Escape"?(f.stopPropagation(),v()):od(i,f)});const g=f=>{const w=f;return!!w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA"||w.tagName==="SELECT"||w.isContentEditable)};return document.addEventListener("keydown",f=>{(f.ctrlKey||f.metaKey)&&!f.altKey&&f.key.toLowerCase()==="k"?(f.preventDefault(),h()?v():m()):f.key==="/"&&!f.ctrlKey&&!f.metaKey&&!g(f.target)&&!h()&&(f.preventDefault(),m())}),e?.addEventListener("click",()=>m()),{open:m,close:v,isOpen:h}}function mw(n,e="pt-BR"){if(!Number.isFinite(n)||n<0)return"–";const t=["B","KB","MB","GB","TB"];let i=n,s=0;for(;i>=1024&&s<t.length-1;)i/=1024,s++;if(s===0)return`${Math.round(i)} B`;const a=i<10?1:0;return`${i.toLocaleString(e,{minimumFractionDigits:a,maximumFractionDigits:a})} ${t[s]}`}function ji(n){if(!Number.isFinite(n)||n<0)return"–";const e=Math.round(n*100),t=e%100,i=Math.floor(e/100)%60,s=Math.floor(e/6e3)%60,a=Math.floor(e/36e4),r=o=>String(o).padStart(2,"0");return a>0?`${a}:${r(s)}:${r(i)}`:`${s}:${r(i)}.${r(t)}`}function gw(n){return n.replace(/[^\w.-]+/g,"_")||"arquivo"}function vw(n){return n==null||!(n>0)?null:20*Math.log10(Math.min(n,1))}function xf(n){const e=n.replace(/[\\/]+$/,""),t=/^(.*)[\\/]maps$/i.exec(e);return t&&t[1]?t[1]:e}function _f(n,e){const t=n.includes("\\")?"\\":"/",i=n.replace(/[\\/]+$/,""),s=e.replace(/^[\\/]+/,"");return`${i}${t}${t==="\\"?s.replace(/\//g,"\\"):s}`}function Ii(n){return n.split(/[\\/]/).pop()??n}function Ri(n){const e=n.lastIndexOf("/");return e<0?"":n.slice(0,e)}function bf(n){const e=n.lastIndexOf(".");return e<=0?"":n.slice(e+1).toLowerCase()}function Pd(n){switch(bf(n)){case"bsp":return"map";case"wad":return"wad";case"mdl":return"model";case"spr":return"sprite";case"wav":case"mp3":case"ogg":return"sound";case"bmp":case"tga":case"png":case"jpg":case"jpeg":case"gif":case"pcx":case"dds":case"lmp":return"image";case"nav":return"nav";case"dem":return"demo";case"txt":case"res":case"lst":case"log":case"html":case"htm":case"xml":case"md":case"json":case"csv":case"inf":return"text";case"pak":return"pak";case"dll":case"so":case"dylib":case"exe":return"dll";case"cfg":case"rc":case"ini":case"gam":case"scr":case"vdf":return"cfg";default:return"other"}}function ki(n){return n.kind==="other"?Pd(n.name):n.kind}function di(n){return`${n.origin}:${n.layer}:${n.pak??""}:${n.path}`}const xw={query:"",kind:"",layer:"",sort:"path",desc:!1};function Bo(n,e){const t=e.toLowerCase().split(/\s+/).filter(Boolean);if(!t.length)return!0;const i=(n.pak?`${n.pak}/${n.path}`:n.path).toLowerCase();return t.every(s=>i.includes(s))}function _w(n,e){return n.filter(t=>(!e.kind||ki(t)===e.kind)&&(!e.layer||t.layer===e.layer)&&Bo(t,e.query))}const Th={mod:0,valve:1,pak:2};function bw(n,e,t=!1){const i=(o,l)=>o.localeCompare(l,"en",{numeric:!0,sensitivity:"base"}),s=(o,l)=>i(o.path,l.path)||Th[o.layer]-Th[l.layer]||i(o.pak??"",l.pak??""),a=(o,l)=>{switch(e){case"name":return i(o.name,l.name)||s(o,l);case"size":return o.size-l.size||s(o,l);case"kind":return i(ki(o),ki(l))||s(o,l);default:return s(o,l)}},r=[...n].sort(a);return t?r.reverse():r}function yw(n,e){return bw(_w(n,e),e.sort,e.desc)}function Mw(n){const e=new Map;for(const t of n){const i=ki(t),s=e.get(i)??{count:0,bytes:0};s.count++,s.bytes+=t.size,e.set(i,s)}return e}function ww(n){const e={name:"",path:"",isDir:!0,size:0,fileCount:0,entry:null,children:[]},t=new Map([["",e]]),i=a=>{const r=t.get(a);if(r)return r;const o=i(Ri(a)),l={name:Ii(a),path:a,isDir:!0,size:0,fileCount:0,entry:null,children:[]};return o.children.push(l),t.set(a,l),l};for(const a of n){const r=a.pak?`${a.pak}/${a.path}`:a.path,o=i(Ri(r));o.children.push({name:a.name,path:r,isDir:!1,size:a.size,fileCount:1,entry:a,children:[]});let l=o;for(;l.size+=a.size,l.fileCount++,l!==e;)l=t.get(Ri(l.path))??e}const s=a=>{a.children.sort((r,o)=>Number(o.isDir)-Number(r.isDir)||r.name.localeCompare(o.name,"en",{numeric:!0,sensitivity:"base"})),a.children.forEach(s)};return s(e),e}function Sw(n,e,t=!1){const i=[],s=(a,r)=>{for(const o of a.children)i.push({node:o,depth:r}),o.isDir&&(t||e.has(o.path))&&s(o,r+1)};return s(n,0),i}function Ew(n,e,t,i,s=6){if(i<=0||t<=0)return[0,0];const a=Math.min(i,Math.ceil((n+e)/t)+s);return[Math.min(a,Math.max(0,Math.floor(n/t)-s)),a]}function Tw(n,e){const t=n.length,i=Math.max(1,Math.floor(e));if(t<=i)return n.map(([a,r])=>[a,r]);const s=[];for(let a=0;a<i;a++){const r=Math.floor(a*t/i),o=Math.max(r+1,Math.floor((a+1)*t/i));let l=1,c=-1;for(let u=r;u<o&&u<t;u++){const[h,p]=n[u];h<l&&(l=h),p>c&&(c=p)}s.push([l,c])}return s}function Aw(n,e,t,i=1){if(!n.length||e<=0||t<=0)return[];const s=Tw(n,Math.max(1,Math.floor(e))),a=t/2,r=u=>Math.max(-1,Math.min(1,u*i)),o=u=>s.length===1?0:u*e/(s.length-1),l=s.map(([,u],h)=>[o(h),a-r(u)*a]),c=s.map(([u],h)=>[o(h),a-r(u)*a]).reverse();return[...l,...c]}function Cw(n){return n==null||!(n>0)?1:Math.max(1,Math.min(8,.9/n))}function Ra(n,e,t){return e>0?Math.max(0,Math.min(1,n/e))*t:0}function Rw(n,e,t){return t>0?Math.max(0,Math.min(1,n/t))*e:0}function yf(n,e,t){return e>0?n.map(i=>({start:i.start_sample/e,end:i.end_sample==null?t:i.end_sample/e,source:i.source})):[]}const Lw=.1;function Pw(n,e){const t=1/Math.max(.1,e),i=[];let s=0;return n.forEach((a,r)=>{a.kind==="group"?a.images.forEach((o,l)=>{const c=a.durations[l],u=c!=null&&c>0?c:Lw;i.push({frame:r,image:l,start:s,duration:u}),s+=u}):(i.push({frame:r,image:0,start:s,duration:t}),s+=t)}),i}function Mf(n){const e=n[n.length-1];return e?e.start+e.duration:0}function Dw(n,e,t=!0){if(!n.length)return-1;const i=Mf(n);if(!(i>0))return 0;let s=e;t?s=(e%i+i)%i:s=Math.max(0,Math.min(e,i-1e-9));let a=0,r=n.length-1;for(;a<r;){const o=a+r+1>>1;n[o].start<=s?a=o:r=o-1}return a}function Iw(n,e=16,t=0){const i=[];for(let s=0;s<n.length;s+=e){const a=n.subarray(s,s+e),r=Array.from(a,c=>c.toString(16).padStart(2,"0"));for(;r.length<e;)r.push("  ");const o=Array.from(a,c=>c>=32&&c<127?String.fromCharCode(c):".").join(""),l=e/2;i.push(`${(t+s).toString(16).padStart(8,"0")}  ${r.slice(0,l).join(" ")}  ${r.slice(l).join(" ")}  |${o}|`)}return i.join(`
`)}function kw(n){const e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}const Wc=[{id:"maps",title:"claude.group.maps",tools:[{name:"list_maps",desc:["Lista os .bsp de uma pasta com resumo barato.","Lists the .bsp files in a folder with a cheap summary."]},{name:"map_summary",desc:["Detalhe completo do mapa: modo, spawns, céu, WADs, lumps, achados.","Full map detail: mode, spawns, sky, WADs, lumps, findings."]},{name:"map_diagnostics",desc:["Todas as regras do diagnóstico, por gravidade.","Every diagnostic rule, by severity."]},{name:"map_entities",desc:["Entidades com chaves e posição; filtra por classe ou texto.","Entities with keys and position; filter by class or text."]},{name:"map_resources",desc:["O que o mapa precisa para rodar: FastDL, ausentes, tamanhos.","What the map needs to run: FastDL, missing files, sizes."]},{name:"map_textures",desc:["Texturas da tabela do BSP e de onde vêm (embutida, WAD, ausente).","BSP texture table and where each comes from (embedded, WAD, missing)."]},{name:"map_scene",desc:["Fog, céu, luzes, decals, sprites, sons, movers e rotas de trem.","Fog, sky, lights, decals, sprites, sounds, movers and train paths."]},{name:"map_volumes",desc:["Zonas e gatilhos com caixa; superfícies invisíveis por contagem.","Zones and triggers with boxes; invisible surfaces by count."]},{name:"map_hulls_info",desc:["Contagens de colisão: hulls 1 a 3, planos, nós, folhas.","Collision counts: hulls 1-3, planes, nodes, leaves."]},{name:"map_nearby",desc:["Entidades e superfícies perto de um ponto do mapa.","Entities and surfaces near a point in the map."]},{name:"compare_maps",desc:["Compara dois mapas: lumps, entidades, texturas, WADs e achados.","Compares two maps: lumps, entities, textures, WADs and findings."]},{name:"audit_folder",desc:["Auditoria da pasta inteira, com duplicados.","Whole-folder audit, with duplicates."]},{name:"server_checklist",desc:["Auditoria, ausentes, FastDL total e próximos passos.","Audit, missing files, total FastDL and next steps."]}]},{id:"files",title:"claude.group.files",tools:[{name:"list_roots",desc:["Pastas que o servidor pode ler. Comece por aqui.","Folders the server may read. Start here."]},{name:"mod_files",desc:["Arquivos do mod, inclusive dentro de .pak.","Mod files, including those inside .pak."]},{name:"mod_file_analyze",desc:["Análise por formato: áudio, nav, demo, pak, liblist, texto.","Per-format analysis: audio, nav, demo, pak, liblist, text."]},{name:"wad_list",desc:["Diretório de um WAD2/WAD3: nome, tipo, dimensões.","Directory of a WAD2/WAD3: name, type, size."]},{name:"wad_usage",desc:["Quais mapas usam cada textura de um WAD.","Which maps use each texture of a WAD."]},{name:"texture_usage",desc:["Em quais mapas e WADs uma textura aparece.","Which maps and WADs a texture appears in."]},{name:"model_info",desc:["Bones, sequências, bodyparts, hitboxes e texturas de um .mdl.","Bones, sequences, bodyparts, hitboxes and textures of a .mdl."]},{name:"sprite_info",image:!0,desc:["Cabeçalho e quadros de um .spr; com `frame`, a imagem.","Header and frames of a .spr; with `frame`, the image."]},{name:"audio_info",desc:["Metadados de WAV/MP3: codec, taxa, duração, loops.","WAV/MP3 metadata: codec, rate, duration, loops."]},{name:"nav_info",desc:["Áreas, conexões e lugares de um .nav dos bots.","Areas, connections and places of a bot .nav."]},{name:"demo_info",desc:["Cabeçalho e diretório de uma demo .dem.","Header and directory of a .dem demo."]}]},{id:"visual",title:"claude.group.visual",tools:[{name:"map_view",image:!0,desc:["Render 3D do mapa com texturas e lightmap: visão geral, planta, spawn ou câmera livre.","3D render of the map with textures and lightmap: overview, plan, spawn or free camera."]},{name:"map_radar",image:!0,desc:["Radar verde do mapa; grava overviews/ só com --allow-write.","Green radar of the map; writes overviews/ only with --allow-write."]},{name:"map_texture_sheet",image:!0,desc:["Folha com as texturas que o mapa usa.","Contact sheet of the textures the map uses."]},{name:"map_skybox",image:!0,desc:["Os 6 lados do céu do mapa numa imagem.","The map's 6 sky sides in one image."]},{name:"map_lightmap",image:!0,desc:["Atlas de lightmaps do mapa.","The map's lightmap atlas."]},{name:"model_view",image:!0,desc:["Modelo .mdl com skin, em repouso ou num quadro de sequência.","A .mdl model with skin, at rest or on a sequence frame."]},{name:"model_turnaround",image:!0,desc:["O modelo visto de vários ângulos numa imagem.","The model seen from several angles in one image."]},{name:"model_filmstrip",image:!0,desc:["Quadros de uma sequência lado a lado.","Frames of a sequence side by side."]},{name:"model_texture",image:!0,desc:["Textura (skin) de um modelo.","A model's texture (skin)."]},{name:"sprite_sheet",image:!0,desc:["Todos os quadros de um .spr numa folha.","All frames of a .spr on one sheet."]},{name:"wad_texture",image:!0,desc:["Uma textura de WAD como imagem.","A WAD texture as an image."]},{name:"wad_sheet",image:!0,desc:["Folha de contato das texturas de um WAD.","Contact sheet of a WAD's textures."]},{name:"image_view",image:!0,desc:["TGA, BMP ou LMP decodificado (céu, spray, HUD).","Decoded TGA, BMP or LMP (sky, spray, HUD)."]},{name:"audio_waveform",image:!0,desc:["Forma de onda de um WAV como imagem.","A WAV's waveform as an image."]}]}];function Nw(n,e){const t=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(),i=t(n.trim());return i?Wc.map(s=>({...s,tools:s.tools.filter(a=>t(a.name).includes(i)||t(a.desc[e]).includes(i))})).filter(s=>s.tools.length):Wc}function Ah(n){const e=n&&n.trim()?n.trim():"/caminho/cstrike";return`claude mcp add bsp-museum -- /caminho/bsp-museum-mcp serve --root ${/\s/.test(e)?`"${e}"`:e}`}function Ch(n){const e=n&&n.trim()?n.trim():"/caminho/cstrike";return JSON.stringify({mcpServers:{"bsp-museum":{command:"/caminho/bsp-museum-mcp",args:["serve","--root",e]}}},null,2)}const Pn=(n=d("common.loading"))=>`<div class="exp-state"><div class="spinner" aria-hidden="true"></div><span>${y(n)}</span></div>`,Dn=n=>`<div class="exp-state exp-error" role="alert">${y(n)}</div>`,Mn=n=>`<div class="exp-state exp-empty">${y(n)}</div>`,wn=(n,e="warn")=>`<div class="exp-notice" data-tone="${e}" role="note">${y(n)}</div>`,Uw={map:"BSP",wad:"WAD",model:"MDL",sprite:"SPR",sound:"SND",image:"IMG",nav:"NAV",demo:"DEM",text:"TXT",pak:"PAK",dll:"BIN",cfg:"CFG",other:"···"};function tr(n){return`<span class="kbadge" data-kind="${n}" title="${y(d(`exp.kind.${n}`))}" aria-hidden="true">${Uw[n]}</span>`}function zo(n){return`<span class="chip layer-chip" data-layer="${n}">${y(d(`exp.layer.${n}`))}</span>`}const an=n=>mw(n,d("locale"));function si(n){return`<dl class="exp-facts">${n.filter(([,e])=>e!=="").map(([e,t])=>`<div><dt>${y(e)}</dt><dd>${t}</dd></div>`).join("")}</dl>`}function Ni(n){return n.length?`<details class="exp-warnings"><summary>${y(d("exp.warnings",n.length))}</summary><ul>${n.map(e=>`<li>${y(e)}</li>`).join("")}</ul></details>`:""}function Fw(n,e){const t=document.createElement("a");t.href=n,t.download=e,document.body.append(t),t.click(),t.remove()}async function Ow(n){try{return await navigator.clipboard.writeText(n),!0}catch{return!1}}async function Dd(n,e){const t=await Ow(e),i=n.textContent;n.textContent=d(t?"exp.copied":"exp.copyFail"),window.setTimeout(()=>{n.textContent=i},1200)}const Bw=1e5,ct={modRoot:null,mapsDir:null,listing:null,loading:!1,error:null},qc=new Set;let kl=0;function zw(n){return qc.add(n),()=>qc.delete(n)}function Rh(){for(const n of[...qc])n()}function Vn(n){return typeof n=="string"?n:n instanceof Error?n.message:String(n)}async function Xc(n){const e=++kl;if(ct.modRoot=n,ct.mapsDir=n?_f(n,"maps"):null,ct.listing=null,ct.error=null,ct.loading=!!n,Rh(),!!n){try{const t=await dt("list_mod_files",{modRoot:n,includePaks:!0,maxEntries:Bw});if(e!==kl)return;ct.listing=t}catch(t){if(e!==kl)return;ct.error=Vn(t)}ct.loading=!1,Rh()}}function Hw(){return Xc(ct.modRoot)}async function $w(){const n=await pa({directory:!0,multiple:!1,title:d("exp.pickTitle")});return typeof n=="string"?n:null}function ss(){return ct.listing?.entries??[]}function ua(n){const e=ct.listing;if(!e||n.layer==="pak")return null;const t=n.origin==="valve"?e.valve_root:e.mod_root;return t?_f(t,n.path):null}function Ya(n){const e=ct.listing;return{modRoot:e?.mod_root??ct.modRoot??"",valveRoot:e?.valve_root??null,rel:n.pak?`${n.pak}/${n.path}`:n.path,origin:n.origin}}const Vw=Wc.reduce((n,e)=>n+e.tools.length,0);function Gw(n,e){let t=!1,i="";const s=()=>{if(ct.modRoot)return ct.modRoot;const o=e.getLastDir();return o?xf(o):null};function a(){const o=Nw(i,ra()==="pt"?0:1);if(!o.length)return`<p class="claude-none dim">${y(d("claude.none"))}</p>`;const l=ra()==="pt"?0:1;return o.map(c=>`<section class="claude-group" data-group="${c.id}">
          <h3>${y(d(c.title))} <span class="dim">${c.tools.length}</span></h3>
          <ul>${c.tools.map(u=>`<li class="claude-tool">
                <code>${y(u.name)}</code>${u.image?`<span class="claude-badge">${y(d("claude.badge.image"))}</span>`:""}
                <p>${y(u.desc[l])}</p></li>`).join("")}</ul></section>`).join("")}function r(){if(!t)return;const o=s();n.innerHTML=`
      <header class="claude-hero">
        <div>
          <div class="eyebrow">${y(d("claude.eyebrow"))}</div>
          <h2 class="hero-title">${y(d("claude.title"))}</h2>
          <p class="hero-sub">${y(d("claude.sub"))}</p>
        </div>
      </header>
      <p class="claude-honest">${y(d("claude.honest"))}</p>
      <div class="claude-grid">
        <section class="claude-card" aria-labelledby="claude-connect">
          <h3 id="claude-connect">${y(d("claude.connect"))}</h3>
          <p class="claude-step">${y(d("claude.step1"))}</p>
          <div class="claude-code"><code>cd src-tauri &amp;&amp; cargo build --release --no-default-features --bin bsp-museum-mcp</code>
            <button type="button" class="ghost2 claude-copy" data-copy="cd src-tauri && cargo build --release --no-default-features --bin bsp-museum-mcp">${y(d("claude.copy"))}</button></div>
          <p class="claude-step">${y(d("claude.step2"))}</p>
          <div class="claude-code"><code>${y(Ah(o))}</code>
            <button type="button" class="ghost2 claude-copy" data-copy="${y(Ah(o))}">${y(d("claude.copy"))}</button></div>
          <p class="claude-step">${y(d("claude.step3"))}</p>
          <div class="claude-code is-block"><pre>${y(Ch(o))}</pre>
            <button type="button" class="ghost2 claude-copy" data-copy="${y(Ch(o))}">${y(d("claude.copy"))}</button></div>
          <p class="dim small">${y(d(o?"claude.rootNote":"claude.noRoot"))}</p>
        </section>
        <section class="claude-card" aria-labelledby="claude-prompt">
          <h3 id="claude-prompt">${y(d("claude.prompt.title"))}</h3>
          <p>${y(d("claude.prompt.desc"))}</p>
          <p class="claude-step">${y(d("claude.prompt.use"))}</p>
          <div class="claude-code"><code>/mcp__bsp-museum__tour_map</code>
            <button type="button" class="ghost2 claude-copy" data-copy="/mcp__bsp-museum__tour_map">${y(d("claude.copy"))}</button></div>
        </section>
      </div>
      <section class="claude-tools" aria-labelledby="claude-tools-h">
        <header class="claude-tools-head">
          <h3 id="claude-tools-h">${y(d("claude.tools"))} <span class="dim">${y(d("claude.tools.count",Vw))}</span></h3>
          <input type="search" class="claude-search" placeholder="${y(d("claude.search"))}" aria-label="${y(d("claude.search"))}" autocomplete="off" value="${y(i)}" />
        </header>
        <div class="claude-list">${a()}</div>
      </section>`;for(const c of n.querySelectorAll(".claude-copy"))c.addEventListener("click",()=>void Dd(c,c.dataset.copy??""));const l=n.querySelector(".claude-search");l.addEventListener("input",()=>{i=l.value,n.querySelector(".claude-list").innerHTML=a()})}return{show(){t=!0,r()},hide(){t=!1},refreshLanguage(){r()}}}const Id=["p","v","w","tr","ct","zombie"],Ww=["terror","terrorist","leet","arctic","guerilla","militia","phoenix","anarch"],qw=["urban","gign","gsg9","sas","vip","spetsnaz","seal","swat","fbi","nighthawk"],Xw=["zomb","zumb","zp","zclass"],Yw=/(^|[\\/])models[\\/]player([\\/]|$)/i;function wf(n){const e=n.split(/[\\/]/).pop()??n,t=e.lastIndexOf(".");return(t>0?e.slice(0,t):e).toLowerCase()}function Sf(n){const e=wf(n);return e.startsWith("v_")?"v":e.startsWith("w_")?"w":e.startsWith("p_")?"p":null}function Kw(n,e){return Sf(e)==="p"||Yw.test(n.replace(/\\/g,"/"))}function Zw(n,e){return[wf(e),...Ri(n).split("/")].flatMap(i=>i.toLowerCase().split(/[^a-z0-9]+/)).filter(i=>i.length>1)}function Nl(n,e){return n.some(t=>e.some(i=>t.startsWith(i)))}function Jw(n,e){const t=Zw(n,e);return Nl(t,Xw)?"zombie":Nl(t,qw)?"ct":Nl(t,Ww)?"tr":null}function Ef(n,e){switch(n){case"p":return Kw(e.path,e.name);case"v":case"w":return Sf(e.name)===n;default:return Jw(e.path,e.name)===n}}function kd(n,e){return n.filter(t=>ki(t)==="model"&&t.layer!=="pak"&&(e===null||Ef(e,t)))}function jw(n){const e=new Intl.Collator("en",{numeric:!0,sensitivity:"base"}),t=new Map;for(const i of n){const s=Ri(i.path),a=t.get(s);a?a.push(i):t.set(s,[i])}for(const i of t.values())i.sort((s,a)=>e.compare(s.name,a.name));return new Map([...t].sort((i,s)=>e.compare(i[0],s[0])))}function Qw(n){const e=kd(n,null),t={p:0,v:0,w:0,tr:0,ct:0,zombie:0};for(const i of Id)t[i]=e.filter(s=>Ef(i,s)).length;return t}const Na=["up","dn","lf","rt","ft","bk"],eS=/^(.+?)(up|dn|lf|rt|ft|bk)\.(tga|bmp)$/i;function Tf(n){return/(^|[\\/])gfx[\\/]env[\\/][^\\/]+$/i.test(n)}function tS(n){if(!Tf(n))return null;const e=Math.max(n.lastIndexOf("/"),n.lastIndexOf("\\")),t=n.slice(0,e+1),i=eS.exec(n.slice(e+1));if(!i)return null;const s=i[2];return{dir:t,prefix:i[1],ext:i[3],face:s.toLowerCase(),upper:s===s.toUpperCase()&&s!==s.toLowerCase()}}function nS(n,e,t=n.ext){return`${n.dir}${n.prefix}${n.upper?e.toUpperCase():e}.${t}`}function iS(n){const e=n.toLowerCase(),t=e==="tga"?"bmp":"tga";return[n,e===n?t:t.toUpperCase()]}function sS(n){return Na.filter(e=>n[e]).length}const aS=1,rS=2,oS=4,lS=8,Ln=140;function ds(n,e){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()||e}function cS(n){const e=vw(n.peak),t=`${ji(n.duration_secs)}${n.duration_approx?" ≈":""}`,i=[[d("exp.aud.container"),`${y(n.container.toUpperCase())} · ${y(n.codec)}`],[d("exp.aud.channels"),n.channels===1?d("exp.aud.mono"):n.channels===2?d("exp.aud.stereo"):String(n.channels)],[d("exp.aud.rate"),`${n.sample_rate.toLocaleString(d("locale"))} Hz`],[d("exp.aud.bits"),n.bits_per_sample?`${n.bits_per_sample} bit`:""],[d("exp.aud.bitrate"),n.bitrate_kbps?`${n.bitrate_kbps} kbps`:""],[d("exp.aud.duration"),t],[d("exp.aud.frames"),n.sample_frames!=null?n.sample_frames.toLocaleString(d("locale")):""],[d("exp.aud.peak"),n.peak!=null?`${(n.peak*100).toFixed(1)}%${e!=null?` (${e.toFixed(1)} dBFS)`:""}`:""],[d("exp.aud.size"),an(n.size_bytes)]],s=n.tags.length?`<h4>${y(d("exp.aud.tags"))}</h4>${si(n.tags.map(l=>[l.key,y(l.value)]))}`:"",a=yf(n.loops,n.sample_rate,n.duration_secs),r=a.length?`<h4>${y(d("exp.aud.loops"))}</h4><ul class="exp-list-plain">${a.map(l=>`<li><span class="dot loop"></span>${y(ji(l.start))} → ${y(ji(l.end))} <small class="dim">(${y(l.source)})</small></li>`).join("")}</ul>`:"",o=n.cue_points.length?`<h4>${y(d("exp.aud.cues"))}</h4><ul class="exp-list-plain">${n.cue_points.map(l=>`<li><span class="dot cue"></span>#${l.id} · ${y(ji(l.sample_offset/(n.sample_rate||1)))}</li>`).join("")}</ul>`:"";return`${si(i)}${r}${o}${s}${Ni(n.warnings)}`}function Af(n,e){let t=!1,i=0,s=null;const a=[];n.innerHTML=Pn(d("exp.aud.loading"));const r=Ya(e);Promise.all([dt("analyze_mod_file",r),dt("read_mod_audio",r).then(l=>({ok:!0,v:l}),l=>({ok:!1,e:Vn(l)}))]).then(([l,c])=>{if(!t){if(l.analysis.type!=="audio"){n.innerHTML=Mn(d("exp.aud.unsupported"));return}o(l.analysis,c)}},l=>{t||(n.innerHTML=Dn(Vn(l)))});function o(l,c){const u=l.duration_secs,h=yf(l.loops,l.sample_rate,u);n.innerHTML=`
      <div class="aud-player">
        <h3 class="exp-title">${y(e.name)}</h3>
        <div class="aud-wave-wrap"><canvas class="aud-wave" height="${Ln}" aria-label="${y(d("exp.aud.waveAria"))}"></canvas></div>
        <div class="aud-legend">
          <span><span class="dot loop"></span>${y(d("exp.aud.legend.loop"))}</span>
          <span><span class="dot cue"></span>${y(d("exp.aud.legend.cue"))}</span>
          <span><span class="dot head"></span>${y(d("exp.aud.legend.head"))}</span>
          ${h.length?`<label class="chk"><input type="checkbox" class="aud-honor" /> ${y(d("exp.aud.honorLoop"))}</label>`:""}
          <label class="chk"><input type="checkbox" class="aud-boost" checked /> ${y(d("exp.aud.boost"))}</label>
        </div>
        ${c.ok&&l.playable?`<audio class="aud-el" controls preload="auto" src="${c.v.data_url}"></audio>`:`<div class="exp-notice" data-tone="warn">${y(c.ok?d("exp.aud.notPlayable",l.codec):`${d("exp.aud.readFail")}: ${c.e}`)}</div>`}
        <div class="aud-time"><output class="aud-pos">0:00.00</output> / <span>${y(ji(u))}</span></div>
        <div class="aud-meta">${cS(l)}</div>
      </div>`;const p=n.querySelector(".aud-wave");s=n.querySelector(".aud-el");const m=n.querySelector(".aud-pos"),v=n.querySelector(".aud-honor"),_=n.querySelector(".aud-boost");let g=0;function f(){const x=window.devicePixelRatio||1,S=Math.max(200,Math.floor(p.parentElement.clientWidth));g=S,(p.width!==Math.round(S*x)||p.height!==Math.round(Ln*x))&&(p.width=Math.round(S*x),p.height=Math.round(Ln*x),p.style.width=`${S}px`,p.style.height=`${Ln}px`);const L=p.getContext("2d");L.setTransform(x,0,0,x,0,0),L.clearRect(0,0,S,Ln),L.fillStyle=ds("--well","#0a0e14"),L.fillRect(0,0,S,Ln);for(const $ of h){const V=Ra($.start,u,S),F=Ra($.end,u,S);L.fillStyle="rgba(242, 193, 78, 0.14)",L.fillRect(V,0,Math.max(1,F-V),Ln)}if(L.strokeStyle=ds("--line","#232c38"),L.beginPath(),L.moveTo(0,Ln/2+.5),L.lineTo(S,Ln/2+.5),L.stroke(),l.envelope&&l.envelope.length){const $=Aw(l.envelope,S,Ln,_.checked?Cw(l.peak):1);L.beginPath(),$.forEach(([V,F],Q)=>Q?L.lineTo(V,F):L.moveTo(V,F)),L.closePath(),L.fillStyle=ds("--accent","#1f7a8c"),L.fill()}else L.fillStyle=ds("--dim","#8b98a5"),L.font="12px ui-sans-serif, system-ui, sans-serif",L.textAlign="center",L.fillText(d("exp.aud.noWave"),S/2,Ln/2-8);for(const $ of h){L.strokeStyle=ds("--warm","#f2c14e"),L.lineWidth=2;for(const V of[$.start,...$.end<u?[$.end]:[]]){const F=Math.round(Ra(V,u,S))+.5;L.beginPath(),L.moveTo(F,0),L.lineTo(F,Ln),L.stroke()}}L.lineWidth=1,L.strokeStyle=ds("--t","#f0883e");for(const $ of l.cue_points){const V=Math.round(Ra($.sample_offset/(l.sample_rate||1),u,S))+.5;L.beginPath(),L.setLineDash([3,3]),L.moveTo(V,0),L.lineTo(V,Ln),L.stroke(),L.setLineDash([])}const U=s?.currentTime??0,O=Math.round(Ra(U,u,S))+.5;L.strokeStyle=ds("--text","#e6edf3"),L.lineWidth=1.5,L.beginPath(),L.moveTo(O,0),L.lineTo(O,Ln),L.stroke(),m.textContent=ji(U)}function w(){if(i=0,!(t||!s)){if(v?.checked&&!s.paused){const x=h[0];x&&s.currentTime>=x.end-.005&&(s.currentTime=x.start)}f(),!s.paused&&!s.ended&&(i=requestAnimationFrame(w))}}const E=()=>{!i&&!t&&(i=requestAnimationFrame(w))};if(s)for(const x of["play","playing","seeking","seeked","timeupdate","pause","ended"])s.addEventListener(x,E);_.addEventListener("change",f);let M=!1;const C=x=>{if(!s)return;const S=p.getBoundingClientRect();s.currentTime=Rw(x.clientX-S.left,u||s.duration||0,g||S.width),f()};p.addEventListener("pointerdown",x=>{M=!0,p.setPointerCapture(x.pointerId),C(x)}),p.addEventListener("pointermove",x=>{M&&C(x)}),p.addEventListener("pointerup",()=>{M=!1});const T=new ResizeObserver(f);T.observe(p.parentElement);const D=new MutationObserver(f);D.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),a.push(()=>{T.disconnect(),D.disconnect()}),f()}return()=>{t=!0,i&&cancelAnimationFrame(i),s&&(s.pause(),s.removeAttribute("src"),s.load());for(const l of a)l()}}async function dS(n,e){for(const t of iS(n.ext))try{return(await dt("load_image",{path:nS(n,e,t)})).png}catch{}return null}function us(n,e,t){const i=y(d(`exp.sky.face.${n}`));return e?`<div class="${t} sky-face sky-${n}" title="${i}"><img src="${e}" alt="${i}" draggable="false" /><i>${y(n)}</i></div>`:`<div class="${t} sky-face sky-${n} is-missing" title="${i}"><span>${y(d("exp.sky.missing"))}</span><i>${y(n)}</i></div>`}function uS(n,e){let t=!0;n.innerHTML=`<section class="sky-block" aria-label="${y(d("exp.sky.title"))}">
    <header class="sky-head"><h4>${y(d("exp.sky.title"))} <code>${y(e.prefix)}</code></h4><span class="sky-count dim">${y(d("exp.sky.loading"))}</span></header>
  </section>`;const i=n.querySelector(".sky-block");return Promise.all(Na.map(s=>dS(e,s))).then(s=>{if(!t)return;const a=Object.fromEntries(Na.map((l,c)=>[l,s[c]??null])),r=sS(Object.fromEntries(Na.map(l=>[l,a[l]!==null]))),o=r===6;i.innerHTML=`
      <header class="sky-head">
        <h4>${y(d("exp.sky.title"))} <code>${y(e.prefix)}</code></h4>
        <span class="sky-count ${o?"ok":"warn"}">${y(d("exp.sky.found",r))}</span>
      </header>
      <div class="sky-body">
        <div class="sky-scene" role="img" aria-label="${y(d("exp.sky.cube"))}">
          <div class="sky-cube">${Na.map(l=>us(l,a[l],"sky-cface")).join("")}</div>
        </div>
        <div class="sky-net" role="group" aria-label="${y(d("exp.sky.net"))}">
          <span></span>${us("up",a.up,"sky-nface")}<span></span><span></span>
          ${us("lf",a.lf,"sky-nface")}${us("ft",a.ft,"sky-nface")}${us("rt",a.rt,"sky-nface")}${us("bk",a.bk,"sky-nface")}
          <span></span>${us("dn",a.dn,"sky-nface")}<span></span><span></span>
        </div>
      </div>
      <p class="sky-note ${o?"ok":"warn"}">${y(o?d("exp.sky.complete",e.prefix):d("exp.sky.incomplete"))}</p>`}),()=>{t=!1}}const Kn=Math.PI/180,za=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],hS=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],vs=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],Lh=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],pS=n=>Math.hypot(n[0],n[1],n[2]);function bo(n,e=[1,0,0]){const t=pS(n);return t>1e-9?[n[0]/t,n[1]/t,n[2]/t]:e}function Cf(n,e,t){const i=Math.sin(t*Kn),s=Math.cos(t*Kn);return{right:za(vs(n,s),vs(e,i)),up:za(vs(n,-i),vs(e,s))}}function Ph(n,e,t=0){const i=bo(hS(e,n)),s=bo(Lh(i,[0,0,1]),[0,-1,0]),a=Lh(s,i);if(!t)return{forward:i,right:s,up:a};const r=Cf(s,a,t);return{forward:i,right:r.right,up:r.up}}function Dh(n,e,t,i){const s=Math.cos(t*Kn);return[n[0]+i*s*Math.cos(e*Kn),n[1]+i*s*Math.sin(e*Kn),n[2]+i*Math.sin(t*Kn)]}function Ul(n,e=89.5){return Math.max(-e,Math.min(e,n))}function fS(n){const e=Math.sin(n[0]*Kn),t=Math.cos(n[0]*Kn),i=Math.sin(n[1]*Kn),s=Math.cos(n[1]*Kn),a=Math.sin(n[2]*Kn),r=Math.cos(n[2]*Kn);return{forward:[t*s,t*i,-e],right:[-a*e*s+r*i,-a*e*i-r*s,-a*t],up:[r*e*s+a*i,r*e*i-a*s,r*t]}}const Ih=.999848;function mS(n,e,t,i=[0,0,0]){const s=[0,0,0];switch(n){case"parallel_upright":{const a=e.basis.forward;return a[2]>Ih||a[2]<-Ih?{right:[0,-1,0],up:[0,0,1],offset:s,valid:!1}:{right:bo([a[1],-a[0],0],[0,-1,0]),up:[0,0,1],offset:s,valid:!0}}case"facing_upright":{const a=t[0]-e.eye[0],r=t[1]-e.eye[1];return Math.hypot(a,r)<1e-6?{right:[0,-1,0],up:[0,0,1],offset:s,valid:!1}:{right:bo([r,-a,0],[0,-1,0]),up:[0,0,1],offset:s,valid:!0}}case"oriented":{const a=fS(i);return{right:a.right,up:a.up,offset:vs(a.forward,-.01),valid:!0}}case"parallel_oriented":{const a=Cf(e.basis.right,e.basis.up,i[2]);return{right:a.right,up:a.up,offset:s,valid:!0}}case"parallel":default:return{right:e.basis.right,up:e.basis.up,offset:s,valid:!0}}}function gS(n,e,t,i=1){const s=za(e,n.offset),a=t.origin_x*i,r=(t.origin_x+t.width)*i,o=(t.origin_y-t.height)*i,l=t.origin_y*i,c=(u,h)=>za(s,za(vs(n.right,u),vs(n.up,h)));return[c(a,o),c(r,o),c(r,l),c(a,l)]}function vS(n,e="auto",t=1){const i=e==="additive"?"additive":e==="normal"&&n==="additive"?"normal":n,s=t<1;switch(i){case"additive":return{mode:"additive",additive:!0,transparent:!0,depthWrite:!1,depthTest:!1,alphaTest:0};case"index_alpha":return{mode:"alpha",additive:!1,transparent:!0,depthWrite:!1,depthTest:!0,alphaTest:0};case"alpha_test":return{mode:"alphaTest",additive:!1,transparent:s,depthWrite:!s,depthTest:!0,alphaTest:.5};case"normal":default:return{mode:"opaque",additive:!1,transparent:s,depthWrite:!s,depthTest:!0,alphaTest:0}}}const xS=n=>Math.max(0,Math.min(255,n))/255;function _S(n){return n?`${n.frame}:${n.image}`:""}function bS(n){const e=Math.max(128,Math.ceil(Math.max(1,n)*4/64)*64),t=Math.min(64,Math.max(4,Math.round(e/16)));return{size:e,divisions:t}}const kh={dark:[4872812,2502973],light:[7043205,11845320],sky:[15397626,10205136]},yS={dark:725014,light:15330801},MS=48,wS=24;function SS(){const n=document.createElement("canvas");n.width=2,n.height=256;const e=n.getContext("2d");if(e){const i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"#4f88c6"),i.addColorStop(1,"#d3e6f5"),e.fillStyle=i,e.fillRect(0,0,2,256)}const t=new Po(n);return t.colorSpace=$t,t}function Vr(n,e,t,i,s,a){return`<label class="spr-ctl"><span>${y(e)}</span>
    <input type="range" class="${n}" min="${t}" max="${i}" step="${s}" value="${a}" aria-label="${y(e)}" />
    <output class="${n}-out">${a}</output></label>`}function ES(n){const e=n.sprite_type,t=e==="oriented"?[d("exp.spr3d.pitch"),d("exp.spr3d.yaw"),d("exp.spr3d.roll")]:e==="parallel_oriented"?[null,null,d("exp.spr3d.roll")]:null,i=(s,a)=>a===null?"":Vr(`s3d-angle s3d-angle${s}`,a,-180,180,1,0);return`
    <div class="spr-controls s3d-row">
      <label class="spr-ctl"><span>${y(d("exp.spr3d.view"))}</span>
        <select class="s3d-view">
          <option value="observer">${y(d("exp.spr3d.view.observer"))}</option>
          <option value="game">${y(d("exp.spr3d.view.game"))}</option>
        </select></label>
      <label class="spr-ctl chk"><input type="checkbox" class="s3d-auto" /> <span>${y(d("exp.spr3d.autoRotate"))}</span></label>
      ${Vr("s3d-roll",d("exp.spr3d.camRoll"),-180,180,1,0)}
      <label class="spr-ctl chk"><input type="checkbox" class="s3d-showcam" checked /> <span>${y(d("exp.spr3d.showCamera"))}</span></label>
      <label class="spr-ctl chk"><input type="checkbox" class="s3d-sphere" checked /> <span>${y(d("exp.spr3d.showSphere"))}</span></label>
      <button type="button" class="s3d-reset">${y(d("exp.spr3d.resetCamera"))}</button>
    </div>
    <div class="spr-controls s3d-row">
      ${Vr("s3d-scale",d("exp.spr3d.scale"),.25,4,.05,1)}
      ${Vr("s3d-amt",d("exp.spr3d.renderamt"),0,255,1,255)}
      <label class="spr-ctl"><span>${y(d("exp.spr3d.rendercolor"))}</span>
        <input type="color" class="s3d-color" value="#ffffff" aria-label="${y(d("exp.spr3d.rendercolor"))}" /></label>
      <label class="spr-ctl"><span>${y(d("exp.spr3d.bg"))}</span>
        <select class="s3d-bg">
          <option value="dark">${y(d("exp.spr3d.bg.dark"))}</option>
          <option value="light">${y(d("exp.spr3d.bg.light"))}</option>
          <option value="sky">${y(d("exp.spr3d.bg.sky"))}</option>
        </select></label>
      ${t?`<span class="spr-ctl s3d-angles" title="${y(d(e==="oriented"?"exp.spr3d.angles":"exp.spr3d.anglesRollOnly"))}"><b>${y(d("exp.spr3d.angles"))}</b>
          ${t.map((s,a)=>i(a,s)).join("")}</span>`:""}
    </div>
    <p class="s3d-rule dim">${y(d(`exp.spr3d.rule.${e}`))}</p>
    <p class="s3d-note dim">${y(d("exp.spr3d.legend",String(n.bounding_radius),"1.00×"))}</p>
    <p class="s3d-warn" hidden>${y(d("exp.spr3d.degenerate"))}</p>`}function TS(n,e,t,i,s){const a=t.tex_format==="additive"?"dark":"sky";e.innerHTML=ES(t);const r=fe=>e.querySelector(fe),o=fe=>r(fe);let l;try{l=new Fo({antialias:!0,powerPreference:"low-power"})}catch{return n.innerHTML=`<p class="dim">${y(d("exp.spr3d.noWebgl"))}</p>`,{setActive(){},setSegment(){},setBlend(){},dispose(){}}}l.setPixelRatio(Math.min(window.devicePixelRatio||1,2));const c=l.domElement;c.className="s3d-canvas",c.tabIndex=0,c.setAttribute("role","img"),c.setAttribute("aria-label",d("exp.spr3d.stageAria")),n.replaceChildren(c);const u=Math.max(1,t.max_width,t.max_height),h=[0,0,Math.round(u*.75)],p={game:{yaw:210,pitch:16,dist:u*2.6},observer:{yaw:168,pitch:22,dist:u*4.2}},m={game:{...p.game},observer:{...p.observer}},v={view:"observer",autoRotate:!1,camRoll:0,showCam:!0,showSphere:!0,scale:1,amt:255,color:"#ffffff",bg:a,angles:[0,0,0],blend:s};o(".s3d-bg").value=a,o(".s3d-view").value=v.view;const _=new Co;let g=null;const f=new An(50,1,.5,6e4);f.up.set(0,0,1);let w=null;function E(){v.bg==="sky"?(g??=SS(),_.background=g):_.background=new ot(yS[v.bg]),w&&(_.remove(w),w.geometry.dispose(),w.material.dispose());const{size:fe,divisions:be}=bS(u);w=new Pv(fe,be,kh[v.bg][0],kh[v.bg][1]),w.rotation.x=Math.PI/2,_.add(w)}const M=new Iv(u*.6);M.position.set(...h),_.add(M);const C=new Tt().setFromPoints([new H(h[0],h[1],0),new H(...h)]),T=new mi({color:9147550,transparent:!0,opacity:.6}),D=new Lo(C,T);_.add(D);const x=new ts(1,16,12),S=new jt({color:5809919,wireframe:!0,transparent:!0,opacity:.22,depthWrite:!1}),L=new Ut(x,S);L.position.set(...h),L.renderOrder=5,_.add(L);const U=new Float32Array(12),O=new Tt;O.setAttribute("position",new Pt(U,3).setUsage(fo)),O.setAttribute("uv",new Pt(new Float32Array([0,0,1,0,1,1,0,1]),2)),O.setIndex([0,1,2,0,2,3]);const $=new jt({side:pn,toneMapped:!1}),V=new Ut(O,$);V.frustumCulled=!1,V.renderOrder=10,V.visible=!1,_.add(V);const F=new Float32Array(72),Q=new Tt;Q.setAttribute("position",new Pt(F,3).setUsage(fo));const Z=new mi({color:15763518}),ie=new bs(Q,Z);ie.frustumCulled=!1,ie.renderOrder=6,_.add(ie);function pe(fe,be){const R=u*.35,b=R*1.2,Y=R*.6,I=R*.45,K=(Ee,Ae)=>[fe[0]+be.forward[0]*b+be.right[0]*Y*Ee+be.up[0]*I*Ae,fe[1]+be.forward[1]*b+be.right[1]*Y*Ee+be.up[1]*I*Ae,fe[2]+be.forward[2]*b+be.right[2]*Y*Ee+be.up[2]*I*Ae],he=[K(-1,-1),K(1,-1),K(1,1),K(-1,1)],Me=K(0,1),oe=[Me[0]+be.up[0]*I*.6,Me[1]+be.up[1]*I*.6,Me[2]+be.up[2]*I*.6],de=K(-.35,1),we=K(.35,1);[fe,he[0],fe,he[1],fe,he[2],fe,he[3],he[0],he[1],he[1],he[2],he[2],he[3],he[3],he[0],de,oe,oe,we,we,de,fe,h].forEach((Ee,Ae)=>F.set(Ee,Ae*3)),Q.attributes.position.needsUpdate=!0}const j=new Map;let ne,z="";function ve(fe,be){const R=j.get(be);if(R)return R;const b=i[fe.frame]?.[fe.image];if(!b||!b.complete||!b.naturalWidth)return null;const Y=new rn(b);if(Y.colorSpace=$t,Y.magFilter=sn,Y.minFilter=sn,Y.generateMipmaps=!1,Y.needsUpdate=!0,j.set(be,Y),j.size>MS){for(const[I,K]of j)if(I!==be){K.dispose(),j.delete(I);break}}return Y}let W="";function ee(){const fe=xS(v.amt),be=vS(t.tex_format,v.blend,fe);$.opacity=fe,$.color.set(v.color);const R=`${be.mode}|${be.transparent}|${be.depthWrite}|${be.depthTest}|${be.alphaTest}`;R!==W&&(W=R,$.transparent=be.transparent,$.blending=be.additive?ws:Ai,$.depthWrite=be.depthWrite,$.depthTest=be.depthTest,$.alphaTest=be.alphaTest,$.needsUpdate=!0)}let N=!1,k=!1,B=0,X=0;const le=o(".s3d-warn"),Se=o(".s3d-note");let Ve=!1;function Be(){if(k||!N)return;const fe=Dh(h,m.game.yaw,m.game.pitch,m.game.dist),be=Ph(fe,h,v.camRoll),R=mS(t.sprite_type,{eye:fe,basis:be},h,v.angles),b=ne?t.frames[ne.frame]?.images[ne.image]:void 0,Y=!!b&&!!$.map;V.visible=Y&&R.valid,Y&&b&&R.valid&&(gS(R,h,b,v.scale).forEach((Me,oe)=>U.set(Me,oe*3)),O.attributes.position.needsUpdate=!0),Ve===R.valid&&(Ve=!R.valid,le.hidden=R.valid),L.visible=v.showSphere&&t.bounding_radius>0,L.scale.setScalar(Math.max(.001,t.bounding_radius*v.scale));let I=fe,K=be;v.view==="observer"&&(I=Dh(h,m.observer.yaw,m.observer.pitch,m.observer.dist),K=Ph(I,h),pe(fe,be)),ie.visible=v.view==="observer"&&v.showCam,f.position.set(...I),f.up.set(...K.up),f.lookAt(h[0],h[1],h[2]),l.render(_,f)}function te(fe){if(B=0,!(k||!N)){if(v.autoRotate){const be=X?Math.min(.1,(fe-X)/1e3):0;X=fe,m.game.yaw=(m.game.yaw+wS*be)%360}else X=0;Be(),v.autoRotate&&(B=requestAnimationFrame(te))}}function ue(){B||k||!N||(B=requestAnimationFrame(te))}function _e(){const fe=n.clientWidth,be=n.clientHeight;fe<2||be<2||(l.setSize(fe,be,!1),f.aspect=fe/be,f.updateProjectionMatrix(),ue())}const Pe=new ResizeObserver(_e);Pe.observe(n);const Xe=()=>m[v.view];let Fe=null;c.addEventListener("pointerdown",fe=>{Fe={id:fe.pointerId,x:fe.clientX,y:fe.clientY},c.setPointerCapture(fe.pointerId),c.focus({preventScroll:!0})}),c.addEventListener("pointermove",fe=>{if(!Fe||Fe.id!==fe.pointerId)return;const be=Xe();be.yaw-=(fe.clientX-Fe.x)*.4,be.pitch=Ul(be.pitch+(fe.clientY-Fe.y)*.4),Fe.x=fe.clientX,Fe.y=fe.clientY,ue()});const st=fe=>{Fe&&Fe.id===fe.pointerId&&(Fe=null)};c.addEventListener("pointerup",st),c.addEventListener("pointercancel",st);const Qe=fe=>{const be=Xe();be.dist=Math.max(u*.5,Math.min(u*40,be.dist*fe)),ue()};c.addEventListener("wheel",fe=>{fe.preventDefault(),Qe(Math.exp(fe.deltaY*.001))},{passive:!1}),c.addEventListener("keydown",fe=>{const be=Xe(),R=5;if(fe.key==="ArrowLeft")be.yaw+=R;else if(fe.key==="ArrowRight")be.yaw-=R;else if(fe.key==="ArrowUp")be.pitch=Ul(be.pitch+R);else if(fe.key==="ArrowDown")be.pitch=Ul(be.pitch-R);else if(fe.key==="+"||fe.key==="=")Qe(.9);else if(fe.key==="-")Qe(1.1);else return;fe.preventDefault(),ue()});const Ye=(fe,be,R)=>{const b=r(fe);b&&b.addEventListener(be,()=>R(b))},G=(fe,be)=>{const R=r(`${fe}-out`);R&&(R.textContent=be)};Ye(".s3d-view","change",fe=>{v.view=fe.value,ue()}),Ye(".s3d-auto","change",fe=>{v.autoRotate=fe.checked,X=0,ue()}),Ye(".s3d-roll","input",fe=>{v.camRoll=Number(fe.value),G(".s3d-roll",`${v.camRoll}°`),ue()}),Ye(".s3d-showcam","change",fe=>{v.showCam=fe.checked,ue()}),Ye(".s3d-sphere","change",fe=>{v.showSphere=fe.checked,ue()}),Ye(".s3d-reset","click",()=>{m.game={...p.game},m.observer={...p.observer},ue()}),Ye(".s3d-scale","input",fe=>{v.scale=Number(fe.value),G(".s3d-scale",`${v.scale.toFixed(2)}×`),Se.textContent=d("exp.spr3d.legend",String(t.bounding_radius),`${v.scale.toFixed(2)}×`),ue()}),Ye(".s3d-amt","input",fe=>{v.amt=Number(fe.value),G(".s3d-amt",String(v.amt)),ee(),ue()}),Ye(".s3d-color","input",fe=>{v.color=fe.value,ee(),ue()}),Ye(".s3d-bg","change",fe=>{v.bg=fe.value,E(),ue()});for(let fe=0;fe<3;fe++)Ye(`.s3d-angle${fe}`,"input",be=>{v.angles[fe]=Number(be.value),G(`.s3d-angle${fe}`,`${v.angles[fe]}°`),ue()});G(".s3d-roll","0°"),G(".s3d-scale","1.00×");for(let fe=0;fe<3;fe++)G(`.s3d-angle${fe}`,"0°");return E(),ee(),{setActive(fe){k||fe===N||(N=fe,X=0,fe?(_e(),ue()):B&&(cancelAnimationFrame(B),B=0))},setSegment(fe){ne=fe;const be=_S(fe);if(!(be!==""&&be===z)){if(fe&&be){const R=ve(fe,be);R&&($.map||($.needsUpdate=!0),$.map=R,z=be)}else fe||(z="");ue()}},setBlend(fe){v.blend=fe,ee(),ue()},dispose(){if(!k){k=!0,B&&cancelAnimationFrame(B),Pe.disconnect();for(const fe of j.values())fe.dispose();j.clear(),g?.dispose(),w&&(w.geometry.dispose(),w.material.dispose()),M.dispose();for(const fe of[C,x,O,Q])fe.dispose();for(const fe of[T,S,$,Z])fe.dispose();l.dispose(),l.forceContextLoss(),c.remove()}}}}function AS(n){return n==="additive"?"dark":"checker"}const CS={dark:"#05080c",light:"#f1f3f5",gray:"#7a8793",green:"#2b6b3a"};function RS(n,e,t,i){if(i!=="checker"){n.fillStyle=CS[i],n.fillRect(0,0,e,t);return}const s=8;for(let a=0;a<t;a+=s)for(let r=0;r<e;r+=s)n.fillStyle=(r/s+a/s)%2===0?"#2a323c":"#39434f",n.fillRect(r,a,s,s)}function LS(n){return d(`exp.spr.type.${n}`)}function Nh(n){return d(`exp.spr.tex.${n}`)}function Rf(n,e,t){const i=e.frames.filter(k=>k.kind==="group").length;n.innerHTML=`
    <div class="spr-player">
      <h3 class="exp-title">${y(t)}</h3>
      <div class="spr-controls">
        <span class="spr-mode" role="group" aria-label="${y(d("exp.spr3d.mode"))}">
          <button type="button" class="spr-mode-btn active" data-mode="2d" aria-pressed="true">${y(d("exp.spr3d.2d"))}</button><button type="button" class="spr-mode-btn" data-mode="3d" aria-pressed="false">${y(d("exp.spr3d.3d"))}</button>
        </span>
        <button type="button" class="spr-play" aria-label="${y(d("exp.spr.pause"))}">${y(d("exp.spr.pause"))}</button>
        <label class="spr-ctl"><span>${y(d("exp.spr.frame"))}</span>
          <input type="range" class="spr-scrub" min="0" max="0" step="1" value="0" aria-label="${y(d("exp.spr.frame"))}" />
          <output class="spr-frame-label">–</output></label>
        <label class="spr-ctl"><span>${y(d("exp.spr.fps"))}</span>
          <input type="range" class="spr-fps" min="1" max="60" step="1" value="10" aria-label="${y(d("exp.spr.fps"))}" />
          <output class="spr-fps-label">10</output></label>
        <label class="spr-ctl only-2d"><span>${y(d("exp.spr.zoom"))}</span>
          <select class="spr-zoom">
            <option value="1">1×</option><option value="2" selected>2×</option><option value="4">4×</option><option value="8">8×</option>
          </select></label>
        <label class="spr-ctl only-2d"><span>${y(d("exp.spr.bg"))}</span>
          <select class="spr-bg">
            <option value="checker">${y(d("exp.spr.bg.checker"))}</option>
            <option value="dark">${y(d("exp.spr.bg.dark"))}</option>
            <option value="light">${y(d("exp.spr.bg.light"))}</option>
            <option value="gray">${y(d("exp.spr.bg.gray"))}</option>
            <option value="green">${y(d("exp.spr.bg.green"))}</option>
          </select></label>
        <label class="spr-ctl"><span>${y(d("exp.spr.blend"))}</span>
          <select class="spr-blend">
            <option value="auto">${y(d("exp.spr.blend.auto",Nh(e.tex_format)))}</option>
            <option value="normal">${y(d("exp.spr.blend.normal"))}</option>
            <option value="additive">${y(d("exp.spr.blend.additive"))}</option>
          </select></label>
        <label class="spr-ctl chk only-2d"><input type="checkbox" class="spr-origin" /> <span>${y(d("exp.spr.origin"))}</span></label>
      </div>
      <div class="spr-stage"><canvas class="spr-canvas" aria-label="${y(t)}"></canvas></div>
      <div class="spr3d-stage" hidden></div>
      <div class="spr3d-panel" role="group" aria-label="${y(d("exp.spr3d.panelAria"))}" hidden></div>
      <div class="spr-strip" role="group" aria-label="${y(d("exp.spr.strip"))}"></div>
      ${si([[d("exp.spr.version"),String(e.version)],[d("exp.spr.type"),y(LS(e.sprite_type))],[d("exp.spr.texFormat"),`${y(Nh(e.tex_format))} <code>${y(e.tex_format)}</code>`],[d("exp.spr.size"),`${e.max_width} × ${e.max_height}`],[d("exp.spr.frames"),`${e.frame_count}${i?` (${y(d("exp.spr.groups",i))})`:""}`],[d("exp.spr.duration"),e.total_duration>0?`${e.total_duration.toFixed(2)} s`:""],[d("exp.spr.radius"),String(e.bounding_radius)],[d("exp.spr.sync"),y(d(`exp.spr.sync.${e.sync_type}`))],[d("exp.spr.palette"),String(e.palette_colors)],[d("exp.spr.beam"),e.beam_length?String(e.beam_length):""]])}
    </div>`;const s=k=>n.querySelector(k),a=s(".spr-canvas"),r=a.getContext("2d"),o=s(".spr-play"),l=s(".spr-scrub"),c=s(".spr-frame-label"),u=s(".spr-fps"),h=s(".spr-fps-label"),p=s(".spr-zoom"),m=s(".spr-bg"),v=s(".spr-blend"),_=s(".spr-origin"),g=s(".spr-strip"),f=s(".spr-stage"),w=s(".spr3d-stage"),E=s(".spr3d-panel"),M=[...n.querySelectorAll(".spr-mode-btn")],C=s(".spr-player"),T=e.frames.map(k=>k.images.map(B=>{const X=new Image;return X.src=B.png,X.addEventListener("load",()=>ne()),X}));let D=10,x=[],S=0,L=0,U=e.frame_count>1||Z(),O=0,$=0,V=!1,F="2d",Q=null;m.value=AS(e.tex_format);function Z(){return e.frames.some(k=>k.images.length>1)}function ie(){x=Pw(e.frames,D),S=Mf(x),l.max=String(Math.max(0,x.length-1)),x.length||(U=!1)}function pe(){return Math.max(0,Dw(x,L,!0))}function j(){const k=v.value;return k==="additive"||k==="auto"&&e.additive}function ne(){if(V)return;if(F==="3d"){Q?.setSegment(x[pe()]),z();return}const k=Number(p.value)||1,B=Math.max(64,e.max_width+16),X=Math.max(64,e.max_height+16);(a.width!==B*k||a.height!==X*k)&&(a.width=B*k,a.height=X*k),r.setTransform(1,0,0,1,0,0),r.imageSmoothingEnabled=!1,RS(r,a.width,a.height,m.value);const le=x[pe()];if(!le)return;const Se=e.frames[le.frame]?.images[le.image],Ve=T[le.frame]?.[le.image],Be=Math.floor(B/2)*k,te=Math.floor(X/2)*k;Se&&Ve?.complete&&Ve.naturalWidth&&(r.globalCompositeOperation=j()?"lighter":"source-over",r.drawImage(Ve,Be+Se.origin_x*k,te-Se.origin_y*k,Se.width*k,Se.height*k),r.globalCompositeOperation="source-over"),_.checked&&(r.strokeStyle="rgba(255, 80, 80, 0.9)",r.lineWidth=1,r.beginPath(),r.moveTo(Be-6*k,te+.5),r.lineTo(Be+6*k,te+.5),r.moveTo(Be+.5,te-6*k),r.lineTo(Be+.5,te+6*k),r.stroke()),z()}function z(){const k=x[pe()];if(!k)return;l.value=String(pe());const B=k.frame+1,X=e.frames[k.frame]?.kind==="group";c.textContent=X?`${B}/${e.frames.length} · ${k.image+1}/${e.frames[k.frame].images.length}`:`${B}/${e.frames.length}`;for(const[le,Se]of[...g.children].entries())Se.classList.toggle("active",le===pe())}function ve(k){O=0,!V&&U&&S>0&&(L+=$?(k-$)/1e3:0,$=k,ne(),O=requestAnimationFrame(ve))}function W(k){U=k&&x.length>0,o.textContent=d(U?"exp.spr.pause":"exp.spr.play"),o.setAttribute("aria-label",o.textContent),$=0,U&&!O&&(O=requestAnimationFrame(ve))}function ee(){g.replaceChildren();const k=x.slice(0,96);for(const[B,X]of k.entries()){const le=e.frames[X.frame]?.images[X.image];if(!le)continue;const Se=document.createElement("button");Se.type="button",Se.className="spr-thumb",Se.title=`${X.frame+1}${e.frames[X.frame].kind==="group"?`.${X.image+1}`:""} — ${le.width}×${le.height}`,Se.innerHTML=`<img alt="" src="${le.png}" />`,Se.addEventListener("click",()=>{W(!1),L=x[B].start+1e-6,ne()}),g.append(Se)}if(x.length>k.length){const B=document.createElement("span");B.className="dim",B.textContent=d("exp.spr.more",x.length-k.length),g.append(B)}}o.addEventListener("click",()=>W(!U)),l.addEventListener("input",()=>{W(!1);const k=x[Number(l.value)];k&&(L=k.start+1e-6),ne()}),u.addEventListener("input",()=>{D=Number(u.value)||10,h.textContent=String(D);const k=pe(),B=x[k];ie();const X=x[k];B&&X&&(L=X.start+1e-6),ee(),ne()});for(const k of[p,m,_])k.addEventListener("change",ne);v.addEventListener("change",()=>{Q?.setBlend(v.value),ne()});function N(k){if(k===F)return;F=k;const B=k==="3d";B&&!Q&&(Q=TS(w,E,e,T,v.value)),C.dataset.mode=k,f.hidden=B,w.hidden=!B,E.hidden=!B;for(const X of M){const le=X.dataset.mode===k;X.classList.toggle("active",le),X.setAttribute("aria-pressed",String(le))}Q?.setActive(B),ne()}for(const k of M)k.addEventListener("click",()=>N(k.dataset.mode==="3d"?"3d":"2d"));return ie(),ee(),W(U),ne(),()=>{V=!0,O&&cancelAnimationFrame(O),Q?.dispose(),Q=null}}function Ho(n){const e=document.createElement("div");e.className="vlist",e.tabIndex=0,e.setAttribute("role","listbox"),e.setAttribute("aria-label",n.ariaLabel);const t=document.createElement("div");t.className="vlist-spacer",e.append(t),n.host.replaceChildren(e);let i=[],s=-1,a=0;const r=new Map;function o(){a=0;const[_,g]=Ew(e.scrollTop,e.clientHeight,n.rowHeight,i.length);for(const[f,w]of r)(f<_||f>=g)&&(w.remove(),r.delete(f));for(let f=_;f<g;f++){if(r.has(f))continue;const w=n.render(i[f],f,f===s);w.classList.add("vrow"),w.style.position="absolute",w.style.top=`${f*n.rowHeight}px`,w.style.height=`${n.rowHeight}px`,w.setAttribute("role","option"),w.setAttribute("aria-selected",String(f===s)),w.dataset.index=String(f),t.append(w),r.set(f,w)}}function l(){a||(a=requestAnimationFrame(o))}function c(){for(const _ of r.values())_.remove();r.clear(),o()}function u(_){const g=_*n.rowHeight;g<e.scrollTop?e.scrollTop=g:g+n.rowHeight>e.scrollTop+e.clientHeight&&(e.scrollTop=g+n.rowHeight-e.clientHeight)}function h(_,g){_<0||_>=i.length||(s=_,u(_),n.onSelect(i[_],_,g),i[_]&&c())}const p=_=>{const g=_.target.closest(".vrow");g&&h(Number(g.dataset.index),"click")},m=_=>{const g=Math.max(1,Math.floor(e.clientHeight/n.rowHeight)-1),f={ArrowDown:1,ArrowUp:-1,PageDown:g,PageUp:-g};_.key in f?(_.preventDefault(),h(Math.max(0,Math.min(i.length-1,(s<0?0:s)+(s<0?0:f[_.key]))),"key")):_.key==="Home"||_.key==="End"?(_.preventDefault(),h(_.key==="Home"?0:i.length-1,"key")):_.key==="Enter"&&s>=0&&(_.preventDefault(),n.onSelect(i[s],s,"key"))};e.addEventListener("scroll",l,{passive:!0}),e.addEventListener("click",p),e.addEventListener("keydown",m);const v=new ResizeObserver(l);return v.observe(e),{setItems(_,g=!1){i=_,t.style.height=`${_.length*n.rowHeight}px`,g||(e.scrollTop=0),s>=_.length&&(s=-1),c()},setActive(_){s=_,_>=0&&u(_),c()},refresh:c,items:()=>i,dispose(){a&&cancelAnimationFrame(a),v.disconnect(),e.remove(),r.clear()}}}const PS=256*1024,DS=4096,Uh=64*1024,Fh=8*1024*1024,Fl=300,Oh={png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",gif:"image/gif",bmp:"image/bmp"};function Lf(n){const e=n.toLowerCase();return ss().find(t=>!t.pak&&t.path.toLowerCase()===e)}function IS(n,e,t){return{path:e,name:Ii(e),kind:Pd(Ii(e)),size:t,layer:"pak",origin:n.origin,pak:n.pak?`${n.pak}/${n.path}`:n.path}}function Yc(n,e,t){const i=ki(e),s=[];let a=!1;const r=()=>!a,o=e.pak?`${e.pak} › ${e.path}`:e.path;n.innerHTML=`
    <header class="exp-fhead">
      ${tr(i)}
      <div class="exp-fhead-main">
        <h3 class="exp-title" title="${y(o)}">${y(e.name)}</h3>
        <div class="dim exp-path">${y(o)}</div>
      </div>
      <div class="exp-fhead-chips">${zo(e.layer)}<span class="chip">${y(an(e.size))}</span></div>
    </header>
    <div class="exp-actions">
      <button type="button" class="ghost2 act-copy">${y(d("exp.copyPath"))}</button>
      <button type="button" class="ghost2 act-raw" aria-expanded="false">${y(d("exp.viewBytes"))}</button>
    </div>
    <div class="exp-fbody"></div>
    <div class="exp-raw" hidden></div>`;const l=n.querySelector(".exp-fbody"),c=n.querySelector(".exp-raw"),u=n.querySelector(".act-copy"),h=n.querySelector(".act-raw");u.addEventListener("click",()=>void Dd(u,ua(e)??o)),h.addEventListener("click",()=>{const v=c.hidden;c.hidden=!v,h.setAttribute("aria-expanded",String(v)),v&&!c.dataset.loaded&&(c.dataset.loaded="1",Nd(c,e,r))});const p=v=>{v&&s.push(v)},m=ua(e);switch(i){case"image":kS(l,e,m,r,p);break;case"sprite":m?NS(l,e,m,r,p):l.innerHTML=wn(d("exp.view.inPakUnsupported"));break;case"sound":p(Af(l,e));break;case"model":US(l,e,t);break;case"wad":FS(l,e,m,t);break;case"map":l.innerHTML=wn(d("exp.view.map"),"info");break;case"pak":case"nav":case"demo":case"text":case"cfg":BS(l,e,t,r,p);break;default:OS(l,e,r)}return()=>{a=!0;for(const v of s)v()}}async function kS(n,e,t,i,s){n.innerHTML=Pn();const a=bf(e.name);try{let r,o=[],l="";if(a in Oh&&a!=="bmp"){const h=await dt("read_mod_file",{...Ya(e),maxBytes:Fh});if(!i())return;if(h.truncated||!h.base64)throw new Error(d("exp.view.imageTooBig"));r=`data:${Oh[a]};base64,${h.base64}`}else if(t&&["bmp","tga","lmp"].includes(a)){const h=await dt("load_image",{path:t});if(!i())return;r=h.png,o=[[d("exp.img.format"),y(h.format.toUpperCase())],[d("exp.img.size"),`${h.width} × ${h.height}`],[d("exp.img.bpp"),`${h.bits_per_pixel} bit`],[d("exp.img.alpha"),y(h.has_alpha?d("common.yes"):d("common.no"))],[d("exp.img.rle"),y(h.rle?d("common.yes"):d("common.no"))],[d("exp.img.palette"),y(d(`exp.img.palette.${h.palette}`))]],h.palette==="grayscale"&&(l=wn(d("exp.img.grayNote"),"info"))}else if(a==="bmp"){const h=await dt("read_mod_file",{...Ya(e),maxBytes:Fh});if(!i())return;if(h.truncated||!h.base64)throw new Error(d("exp.view.imageTooBig"));r=`data:image/bmp;base64,${h.base64}`}else{n.innerHTML=wn(e.layer==="pak"?d("exp.view.inPakUnsupported"):d("exp.view.noPreview",a.toUpperCase()));return}n.innerHTML=`
      <div class="img-tools">
        <label class="spr-ctl"><span>${y(d("exp.spr.zoom"))}</span>
          <select class="img-zoom"><option value="fit">${y(d("exp.img.fit"))}</option><option value="1">1×</option><option value="2">2×</option><option value="4">4×</option></select></label>
      </div>
      ${l}
      <div class="img-stage checker"><img class="img-el fit" alt="${y(e.name)}" src="${r}" /></div>
      ${si(o)}
      <div class="sky-host"></div>`;const c=t&&e.layer!=="pak"&&Tf(e.path)?tS(t):null;c&&s(uS(n.querySelector(".sky-host"),c));const u=n.querySelector(".img-el");n.querySelector(".img-zoom").addEventListener("change",h=>{const p=h.target.value;u.classList.toggle("fit",p==="fit"),u.style.width=p==="fit"?"":`${u.naturalWidth*Number(p)}px`}),o.length||u.addEventListener("load",()=>{n.insertAdjacentHTML("beforeend",si([[d("exp.img.size"),`${u.naturalWidth} × ${u.naturalHeight}`]]))})}catch(r){i()&&(n.innerHTML=Dn(Vn(r)))}}async function NS(n,e,t,i,s){n.innerHTML=Pn();try{const a=await dt("load_sprite",{path:t});if(!i())return;s(Rf(n,a,e.name))}catch(a){i()&&(n.innerHTML=Dn(Vn(a)))}}function US(n,e,t){const i=e.layer==="pak"?d("exp.view.model.inPak"):d("exp.view.model.hint");n.innerHTML=`${wn(i,"info")}
    <button type="button" class="act-res">${y(d("exp.view.model.open"))}</button>`,n.querySelector(".act-res").addEventListener("click",t.gotoResources)}function FS(n,e,t,i){if(!t){n.innerHTML=wn(d("exp.view.inPakUnsupported"));return}n.innerHTML=`${wn(d("exp.view.wad"),"info")}
    <button type="button" class="act-wad">${y(d("exp.view.wad.open"))}</button>`,n.querySelector(".act-wad").addEventListener("click",()=>i.gotoWad(e))}async function OS(n,e,t){n.innerHTML='<div class="exp-raw-inline"></div>',await Nd(n.firstElementChild,e,t)}async function Nd(n,e,t,i=DS){n.innerHTML=Pn();try{const s=await dt("read_mod_file",{...Ya(e),maxBytes:ki(e)==="text"||ki(e)==="cfg"?PS:i});if(!t())return;const a=s.truncated?wn(d("exp.raw.truncated",an(s.bytes_read),an(s.size)),"info"):"";if(s.is_text&&s.text!=null){n.innerHTML=`${a}<pre class="exp-pre" tabindex="0">${y(s.text)}</pre>`;return}const r=kw(s.base64??"");n.innerHTML=`${a}<pre class="exp-pre hex" tabindex="0">${y(Iw(r))}</pre>
      ${s.truncated&&i<Uh?`<button type="button" class="ghost2 act-more">${y(d("exp.raw.more"))}</button>`:""}`,n.querySelector(".act-more")?.addEventListener("click",()=>void Nd(n,e,t,Uh))}catch(s){t()&&(n.innerHTML=Dn(Vn(s)))}}async function BS(n,e,t,i,s){n.innerHTML=Pn();try{const a=await dt("analyze_mod_file",Ya(e));if(!i())return;zS(n,e,a.analysis,t,s)}catch(a){i()&&(n.innerHTML=Dn(Vn(a)))}}function zS(n,e,t,i,s){switch(t.type){case"nav":n.innerHTML=$S(t);return;case"demo":n.innerHTML=VS(t);return;case"pak":XS(n,e,t,i,s);return;case"liblist":n.innerHTML=GS(t);return;case"hud_sprites":n.innerHTML=WS(t),qS(n,i);return;case"detail_textures":n.innerHTML=`<h4>${y(d("exp.an.detail",t.entries.length))}</h4>${ha([d("exp.an.texture"),d("exp.an.detailTex"),d("exp.an.scale")],t.entries.map(a=>[`<code>${y(a.texture)}</code>`,`<code>${y(a.detail_path)}</code>`,`${a.x_scale} × ${a.y_scale}`]))}${Pf(t.skipped)}${Ni(t.warnings)}`;return;case"map_cycle":n.innerHTML=`<h4>${y(d("exp.an.mapcycle",t.entries.length))}</h4>${ha([d("exp.an.map"),d("exp.an.minPlayers"),d("exp.an.maxPlayers")],t.entries.map(a=>[`<code>${y(a.map)}</code>`,a.min_players==null?"–":String(a.min_players),a.max_players==null?"–":String(a.max_players)]))}${Ni(t.warnings)}`;return;case"text":n.innerHTML=`${si([[d("exp.an.lines"),String(t.line_count)],[d("exp.an.bytes"),an(t.bytes)]])}${t.truncated?wn(d("exp.an.textTruncated"),"info"):""}<pre class="exp-pre" tabindex="0">${y(t.text)}</pre>`;return;case"audio":n.innerHTML=Mn(d("exp.view.noAnalysis"));return;default:n.innerHTML=Mn(d("exp.view.noAnalysis"))}}const Pf=n=>n>0?wn(d("exp.an.skipped",n),"info"):"";function ha(n,e){return e.length?`<div class="table-wrap"><table class="table exp-table"><thead><tr>${n.map(t=>`<th>${y(t)}</th>`).join("")}</tr></thead><tbody>${e.map(t=>`<tr>${t.map(i=>`<td>${i}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:Mn(d("exp.an.noRows"))}function HS(n){const e=[];return n&aS&&e.push(d("exp.nav.crouch")),n&rS&&e.push(d("exp.nav.jump")),n&oS&&e.push(d("exp.nav.precise")),n&lS&&e.push(d("exp.nav.noJump")),e.join(", ")}function $S(n){const e=n.bsp_size_matches==null?"":n.bsp_size_matches?d("exp.nav.bspMatch"):d("exp.nav.bspMismatch"),t=n.bounds,i=si([[d("exp.nav.version"),String(n.version)],[d("exp.nav.areas"),n.area_count.toLocaleString(d("locale"))],[d("exp.nav.connections"),n.connection_count.toLocaleString(d("locale"))],[d("exp.nav.hiding"),n.hiding_spot_count.toLocaleString(d("locale"))],[d("exp.nav.approach"),String(n.approach_count)],[d("exp.nav.encounters"),String(n.encounter_count)],[d("exp.nav.bspSize"),n.bsp_size==null?"":`${an(n.bsp_size)} ${e?`<span class="${n.bsp_size_matches?"ok":"bad"}">${y(e)}</span>`:""}`],[d("exp.nav.bounds"),t?`<code>${t[0].toFixed(0)}, ${t[1].toFixed(0)}, ${t[2].toFixed(0)}</code> → <code>${t[3].toFixed(0)}, ${t[4].toFixed(0)}, ${t[5].toFixed(0)}</code>`:""]]),s=n.places.length?`<h4>${y(d("exp.nav.places",n.places.length))}</h4><ul class="exp-chips">${n.places.map(l=>`<li class="chip">${y(l)}</li>`).join("")}</ul>`:"",a=n.parsed?"":wn(d("exp.nav.unparsed")),r=n.areas.slice(0,Fl).map(l=>[String(l.id),y(l.place??""),y(HS(l.attributes)),`${(l.max[0]-l.min[0]).toFixed(0)} × ${(l.max[1]-l.min[1]).toFixed(0)}`,String(l.connections.filter(c=>c>0).length),String(l.hiding_spots)]),o=n.areas.length?`<h4>${y(d("exp.nav.areaList"))}</h4>${ha([d("exp.nav.id"),d("exp.nav.place"),d("exp.nav.attrs"),d("exp.nav.extent"),d("exp.nav.links"),d("exp.nav.hidingShort")],r)}${n.areas.length>Fl||n.areas_truncated?wn(d("exp.nav.areasCut",Fl,n.area_count),"info"):""}`:"";return`${a}${i}${s}${o}${Ni(n.warnings)}`}function VS(n){const e=si([[d("exp.demo.map"),`<code>${y(n.map_name)}</code>`],[d("exp.demo.gameDir"),`<code>${y(n.game_dir)}</code>`],[d("exp.demo.protocol"),`demo ${n.demo_protocol} · net ${n.network_protocol}${n.network_version_hint?` (${y(n.network_version_hint)})`:""}`],[d("exp.demo.duration"),y(ji(n.duration_secs))],[d("exp.demo.frames"),n.frames.toLocaleString(d("locale"))],[d("exp.demo.crc"),`<code>${(n.map_crc>>>0).toString(16).padStart(8,"0")}</code>`],[d("exp.demo.size"),an(n.file_size)]]),t=n.entries.map(i=>[String(i.index+1),y(i.title||"–"),y(d(`exp.demo.kind.${i.kind_name}`)),y(ji(i.duration_secs)),String(i.frames)]);return`${e}<h4>${y(d("exp.demo.segments",n.entries.length))}</h4>${ha(["#",d("exp.demo.title"),d("exp.demo.type"),d("exp.demo.duration"),d("exp.demo.frames")],t)}${Ni(n.warnings)}`}function GS(n){return`${si([[d("exp.lib.game"),y(n.game??"")],[d("exp.lib.type"),y(n.game_type??"")],[d("exp.lib.version"),y(n.version??"")],[d("exp.lib.startmap"),n.startmap?`<code>${y(n.startmap)}</code>`:""],[d("exp.lib.trainmap"),n.trainmap?`<code>${y(n.trainmap)}</code>`:""],[d("exp.lib.gamedll"),n.gamedll?`<code>${y(n.gamedll)}</code>`:""],[d("exp.lib.gamedllLinux"),n.gamedll_linux?`<code>${y(n.gamedll_linux)}</code>`:""],[d("exp.lib.urlInfo"),y(n.url_info??"")],[d("exp.lib.urlDl"),y(n.url_dl??"")]])}<h4>${y(d("exp.lib.all",n.entries.length))}</h4>${ha([d("exp.an.key"),d("exp.an.value")],n.entries.map(t=>[`<code>${y(t.key)}</code>`,y(t.value)]))}${Ni(n.warnings)}`}function WS(n){const e=n.entries.map(t=>{const s=Lf(t.sprite_path)?`<button type="button" class="link act-open" data-path="${y(t.sprite_path)}">${y(t.sprite_path)}</button>`:`<span class="dim" title="${y(d("exp.an.spriteMissing"))}">${y(t.sprite_path)}</span>`;return[`<code>${y(t.name)}</code>`,String(t.resolution),s,`${t.x}, ${t.y}`,`${t.width} × ${t.height}`]});return`${n.declared_count!=null?`<p class="dim">${y(d("exp.an.hudDeclared",n.declared_count,n.entries.length))}</p>`:""}${ha([d("exp.an.name"),d("exp.an.res"),d("exp.an.sprite"),d("exp.an.pos"),d("exp.an.rect")],e)}${Pf(n.skipped)}${Ni(n.warnings)}`}function qS(n,e){for(const t of n.querySelectorAll(".act-open"))t.addEventListener("click",()=>{const i=Lf(t.dataset.path??"");i&&e.open(i)})}function XS(n,e,t,i,s){const a=t.entries.reduce((p,m)=>p+m.size,0);n.innerHTML=`
    ${si([[d("exp.pak.members"),t.entries.length.toLocaleString(d("locale"))],[d("exp.pak.content"),an(a)],[d("exp.pak.file"),an(t.file_size)]])}
    ${t.skipped?wn(d("exp.an.skipped",t.skipped),"info"):""}
    ${Ni(t.warnings)}
    <input type="search" class="pak-search" placeholder="${y(d("exp.pak.search"))}" aria-label="${y(d("exp.pak.search"))}" autocomplete="off" />
    <div class="pak-list"></div>
    <div class="dim pak-count"></div>`;const r=n.querySelector(".pak-search"),o=n.querySelector(".pak-count");let l=t.entries;const c=Ho({host:n.querySelector(".pak-list"),rowHeight:28,ariaLabel:d("exp.pak.members"),render:(p,m,v)=>{const _=document.createElement("div");_.className=`frow${v?" selected":""}`;const g=Pd(Ii(p.name));return _.innerHTML=`${tr(g)}<span class="fname"><b>${y(Ii(p.name))}</b><small>${y(Ri(p.name))}</small></span><span class="fsize">${y(an(p.size))}</span>`,_},onSelect:p=>i.open(IS(e,p.name,p.size))});s(()=>c.dispose());const u=()=>{l=t.entries.filter(p=>Bo({path:p.name,pak:null},r.value)),c.setItems(l),o.textContent=d("exp.pak.count",l.length,t.entries.length)};let h=0;r.addEventListener("input",()=>{window.clearTimeout(h),h=window.setTimeout(u,120)}),u()}const Bh=["map","wad","model","sprite","sound","image","nav","demo","text","cfg","pak","dll","other"],YS=["mod","valve","pak"],KS=["path","name","size","kind"],ZS=3e3,Gt={...xw};let Gr="list";const La=new Set;let Wr=null;function JS(n,e){const t=ct.listing;if(ct.loading)return n.innerHTML=Pn(d("exp.files.loading")),()=>{};if(ct.error)return n.innerHTML=Dn(ct.error),()=>{};if(!t)return n.innerHTML=Mn(d("exp.needFolder")),()=>{};const i=t.entries.length;n.innerHTML=`
    <div class="exp-split">
      <section class="exp-listpane" aria-label="${y(d("exp.files.listAria"))}">
        <div class="exp-chips-row" role="group" aria-label="${y(d("exp.files.kindChips"))}"></div>
        ${t.truncated?wn(d("exp.files.truncated",i.toLocaleString(d("locale")))):""}
        ${Ni(t.warnings)}
        <div class="exp-filters">
          <input type="search" class="f-query" placeholder="${y(d("exp.files.search"))}" aria-label="${y(d("exp.files.search"))}" autocomplete="off" value="${y(Gt.query)}" />
          <select class="f-kind" aria-label="${y(d("exp.files.kind"))}">
            <option value="">${y(d("exp.files.allKinds"))}</option>
            ${Bh.map(x=>`<option value="${x}">${y(d(`exp.kind.${x}`))}</option>`).join("")}
          </select>
          <select class="f-layer" aria-label="${y(d("exp.files.layer"))}">
            <option value="">${y(d("exp.files.allLayers"))}</option>
            ${YS.map(x=>`<option value="${x}">${y(d(`exp.layer.${x}`))}</option>`).join("")}
          </select>
          <select class="f-sort" aria-label="${y(d("exp.files.sort"))}">
            ${KS.map(x=>`<option value="${x}">${y(d(`exp.sort.${x}`))}</option>`).join("")}
          </select>
          <button type="button" class="ghost2 f-desc" aria-pressed="false" title="${y(d("exp.files.desc"))}">↓</button>
          <div class="seg f-mode" role="group" aria-label="${y(d("exp.files.mode"))}">
            <button type="button" data-mode="list">${y(d("exp.files.modeList"))}</button>
            <button type="button" data-mode="tree">${y(d("exp.files.modeTree"))}</button>
          </div>
        </div>
        <div class="exp-list"></div>
        <div class="exp-nomatch" hidden>${Mn(d("exp.files.noMatch"))}</div>
        <div class="exp-count dim" aria-live="polite"></div>
      </section>
      <section class="exp-viewer" aria-live="polite" aria-label="${y(d("exp.files.viewerAria"))}">
        <div class="exp-state exp-empty">${y(d("exp.files.pick"))}</div>
      </section>
    </div>`;const s=x=>n.querySelector(x),a=s(".exp-chips-row"),r=s(".f-query"),o=s(".f-kind"),l=s(".f-layer"),c=s(".f-sort"),u=s(".f-desc"),h=n.querySelectorAll(".f-mode button"),p=s(".exp-count"),m=s(".exp-viewer"),v=s(".exp-nomatch");let _=!1;o.value=Gt.kind,l.value=Gt.layer,c.value=Gt.sort;let g=null;const f={...e,open:x=>w(x,!0)};function w(x,S=!1){g?.(),Wr=di(x),m.scrollTop=0,g=Yc(m,x,f),S&&E(x)}function E(x){const S=di(x),L=M.items().findIndex(U=>(U.type==="file"||U.type==="treefile")&&di(U.entry)===S);M.setActive(L)}const M=Ho({host:s(".exp-list"),rowHeight:30,ariaLabel:d("exp.files.listAria"),render:(x,S,L)=>{const U=document.createElement("div"),O=x.type==="dir"?null:x.entry,$=O?di(O)===Wr:L;if(U.className=`frow${$?" selected":""}`,x.type==="dir"){const Z=x.row.node,ie=La.has(Z.path)||_;return U.style.paddingLeft=`${8+x.row.depth*16}px`,U.innerHTML=`<span class="caret" aria-hidden="true">${ie?"▾":"▸"}</span><span class="fname"><b>${y(Z.name)}</b></span><span class="dim fcount">${y(d("exp.files.nFiles",Z.fileCount))}</span><span class="fsize">${y(an(Z.size))}</span>`,U.setAttribute("aria-expanded",String(ie)),U}const V=x.entry,F=x.type==="treefile"?x.row.depth:0;F&&(U.style.paddingLeft=`${8+F*16+14}px`);const Q=x.type==="treefile"?"":Ri(V.pak?`${V.pak}/${V.path}`:V.path);return U.innerHTML=`${tr(ki(V))}<span class="fname"><b>${y(V.name)}</b>${Q?`<small>${y(Q)}</small>`:""}</span>${zo(V.layer)}<span class="fsize">${y(an(V.size))}</span>`,U},onSelect:x=>{if(x.type==="dir"){const S=x.row.node.path;La.has(S)?La.delete(S):La.add(S),C(!0);return}w(x.entry)}});function C(x=!1){const S=yw(t.entries,Gt),L=!!(Gt.query.trim()||Gt.kind||Gt.layer);let U;Gr==="tree"?(_=L&&S.length<=ZS,U=Sw(ww(S),La,_).map(V=>V.node.isDir?{type:"dir",row:V}:{type:"treefile",row:V,entry:V.node.entry})):(_=!1,U=S.map($=>({type:"file",entry:$}))),M.setItems(U,x);const O=S.reduce(($,V)=>$+V.size,0);p.textContent=S.length?d("exp.files.count",S.length.toLocaleString(d("locale")),i.toLocaleString(d("locale")),an(O)):"",v.hidden=S.length>0,T();for(const $ of h)$.classList.toggle("active",$.dataset.mode===Gr),$.setAttribute("aria-pressed",String($.dataset.mode===Gr))}function T(){const x=Mw(t.entries);a.innerHTML=Bh.filter(S=>x.has(S)).map(S=>{const L=x.get(S);return`<button type="button" class="chip-btn${Gt.kind===S?" active":""}" data-kind="${S}" aria-pressed="${Gt.kind===S}" title="${y(an(L.bytes))}">${y(d(`exp.kind.${S}`))} <b>${L.count.toLocaleString(d("locale"))}</b></button>`}).join("")}let D=0;r.addEventListener("input",()=>{window.clearTimeout(D),D=window.setTimeout(()=>{Gt.query=r.value,C()},120)}),o.addEventListener("change",()=>{Gt.kind=o.value,C()}),l.addEventListener("change",()=>{Gt.layer=l.value,C()}),c.addEventListener("change",()=>{Gt.sort=c.value,C()}),u.setAttribute("aria-pressed",String(Gt.desc)),u.textContent=Gt.desc?"↑":"↓",u.addEventListener("click",()=>{Gt.desc=!Gt.desc,u.setAttribute("aria-pressed",String(Gt.desc)),u.textContent=Gt.desc?"↑":"↓",C()});for(const x of h)x.addEventListener("click",()=>{Gr=x.dataset.mode==="tree"?"tree":"list",C()});if(a.addEventListener("click",x=>{const S=x.target.closest("[data-kind]");S&&(Gt.kind=Gt.kind===S.dataset.kind?"":S.dataset.kind,o.value=Gt.kind,C())}),C(),Wr){const x=ss().find(S=>di(S)===Wr);x&&(w(x),E(x))}return()=>{window.clearTimeout(D),g?.(),M.dispose()}}const Kc={sprite:["sprite"],sound:["sound"],image:["image"],map:["map"],data:["nav","demo","text","cfg"]};function jS(n){return ss().filter(e=>Kc[n].includes(e.kind)&&(n!=="sprite"||e.layer!=="pak")).length}const QS=30,eE=new Intl.Collator("en",{numeric:!0,sensitivity:"base"});function tE(n){const e=n.pak?`${n.pak}/${n.path}`:n.path;return{key:di(n),name:n.name,dir:Ri(e),layer:n.layer,size:n.size,entry:n,abs:ua(n)}}function Ud(n,e){if(ct.loading)return n.innerHTML=Pn(d("exp.files.loading")),()=>{};if(!ct.listing&&!e.extras.length)return n.innerHTML=ct.error?Dn(ct.error):Mn(d("exp.needFolder")),()=>{};const t=()=>{const f=ss().filter(w=>Kc[e.kind].includes(w.kind)&&(e.kind!=="sprite"||w.layer!=="pak")).map(tE);return[...e.extras,...f]},i=t();n.innerHTML=`
    <div class="exp-split">
      <section class="exp-listpane" aria-label="${y(d(`exp.${e.kind}.listAria`))}">
        ${ct.listing?.truncated?wn(d("exp.files.truncated",ct.listing.entries.length.toLocaleString(d("locale")))):""}
        <div class="exp-filters">
          <input type="search" class="m-query" placeholder="${y(d(`exp.${e.kind}.search`))}" aria-label="${y(d(`exp.${e.kind}.search`))}" autocomplete="off" value="${y(e.mem.query)}" />
          <select class="m-layer" aria-label="${y(d("exp.files.layer"))}">
            <option value="">${y(d("exp.files.allLayers"))}</option>
            <option value="mod">${y(d("exp.layer.mod"))}</option>
            <option value="valve">${y(d("exp.layer.valve"))}</option>
            ${e.kind!=="sprite"?`<option value="pak">${y(d("exp.layer.pak"))}</option>`:""}
          </select>
          ${e.browse?`<button type="button" class="ghost2 m-browse">${y(e.browse.label)}</button>`:""}
        </div>
        <div class="exp-list"></div>
        <div class="exp-count dim" aria-live="polite"></div>
      </section>
      <section class="exp-viewer" aria-live="polite" aria-label="${y(d("exp.files.viewerAria"))}">
        <div class="exp-state exp-empty">${y(d(`exp.${e.kind}.pick`))}</div>
      </section>
    </div>`;const s=f=>n.querySelector(f),a=s(".m-query"),r=s(".m-layer"),o=s(".exp-count"),l=s(".exp-viewer");r.value=e.mem.layer;let c=null,u=0,h=i;function p(f){c?.(),e.mem.selected=f.key;const w=++u;l.scrollTop=0,c=e.mountViewer(l,f,()=>w===u)}const m=Ho({host:s(".exp-list"),rowHeight:QS,ariaLabel:d(`exp.${e.kind}.listAria`),render:f=>{const w=document.createElement("div");return w.className=`frow${f.key===e.mem.selected?" selected":""}`,w.innerHTML=`${tr(f.entry?.kind??Kc[e.kind][0])}<span class="fname"><b>${y(f.name)}</b>${f.dir?`<small>${y(f.dir)}</small>`:""}</span>${f.layer?zo(f.layer):""}<span class="fsize">${f.size!=null?y(an(f.size)):""}</span>`,w},onSelect:f=>p(f)});function v(){const f=t();h=[...f].sort((E,M)=>+!!E.entry-+!!M.entry||(E.entry?eE.compare(`${E.dir}/${E.name}`,`${M.dir}/${M.name}`):0)).filter(E=>(!e.mem.layer||E.layer===e.mem.layer)&&(E.entry?Bo(E.entry,e.mem.query):e.mem.query.split(/\s+/).every(M=>E.name.toLowerCase().includes(M.toLowerCase())))),m.setItems(h),o.textContent=h.length?d(`exp.${e.kind}.count`,h.length.toLocaleString(d("locale")),f.length.toLocaleString(d("locale"))):d(`exp.${e.kind}.none`)}let _=0;a.addEventListener("input",()=>{window.clearTimeout(_),_=window.setTimeout(()=>{e.mem.query=a.value,v()},120)}),r.addEventListener("change",()=>{e.mem.layer=r.value,v()}),n.querySelector(".m-browse")?.addEventListener("click",async()=>{if(!e.browse)return;const f=await pa({multiple:!1,directory:!1,title:e.browse.label,filters:[{name:e.browse.label,extensions:e.browse.extensions}]});if(typeof f!="string")return;const w={key:`abs:${f}`,name:Ii(f),dir:"",layer:null,size:null,entry:null,abs:f};e.extras.some(E=>E.key===w.key)||e.extras.unshift(w),e.mem.query="",a.value="",v(),m.setActive(0),p(w)}),v();const g=h.findIndex(f=>f.key===e.mem.selected);return g>=0&&(m.setActive(g),p(h[g])),()=>{window.clearTimeout(_),u++,c?.(),m.dispose()}}const zh={kind:"sprite",extras:[],browse:null,mem:{query:"",layer:"",selected:null},mountViewer(n,e,t){if(!e.abs)return n.innerHTML=Mn(d("exp.view.inPakUnsupported")),()=>{};n.innerHTML=Pn();let i=null;return dt("load_sprite",{path:e.abs}).then(s=>{t()&&(i=Rf(n,s,e.name))},s=>{t()&&(n.innerHTML=Dn(Vn(s)))}),()=>i?.()}};function nE(n){return zh.browse={label:d("exp.sprite.browse"),extensions:["spr"]},Ud(n,zh)}const iE={kind:"sound",extras:[],browse:null,mem:{query:"",layer:"",selected:null},mountViewer(n,e){return e.entry?e.name.toLowerCase().split(".").pop()==="ogg"?(n.innerHTML=Mn(d("exp.sound.ogg")),()=>{}):Af(n,e.entry):(n.innerHTML=Mn(d("exp.view.noPreview","WAV")),()=>{})}};function sE(n){return Ud(n,iE)}const Hh=new Map;function Fd(n,e,t){let i=Hh.get(e);return i||Hh.set(e,i={query:"",layer:"",selected:null}),Ud(n,{kind:e,extras:[],browse:null,mem:i,mountViewer(a,r){if(!r.entry)return()=>{};let o=Yc(a,r.entry,{...t,open:l=>{o(),o=Yc(a,l,{...t,open:()=>{}})}});return()=>o()}})}const aE=(n,e)=>Fd(n,"image",e),rE=(n,e)=>Fd(n,"map",e),oE=(n,e)=>Fd(n,"data",e),lE=6,cE=3e3;let gn=null,Ol="",Bl=!1,qr=!1,Ks="";const no=[],zl=new Map,$h=new Map;function Vh(n){return`${n}\0${ct.mapsDir??""}`}function dE(n){const e=ua(n);e&&(gn=e)}function Hl(){const n=[],e=new Set;for(const i of ss()){if(i.kind!=="wad"||i.layer==="pak")continue;const s=ua(i);!s||e.has(s)||(e.add(s),n.push({label:`${i.name}${i.layer==="valve"?` (${d("exp.layer.valve")})`:""}`,path:s}))}const t=["halflife.wad","cstrike.wad","decals.wad","liquids.wad","xeno.wad"];n.sort((i,s)=>{const a=t.indexOf(Ii(i.path).toLowerCase()),r=t.indexOf(Ii(s.path).toLowerCase());return(a<0?99:a)-(r<0?99:r)||i.label.localeCompare(s.label)});for(const i of no)e.has(i.path)||n.push(i);return n}function uE(n){if(ct.loading)return n.innerHTML=Pn(d("exp.files.loading")),()=>{};if(!ct.listing&&!no.length)return n.innerHTML=ct.error?Dn(ct.error):Mn(d("exp.needFolder")),()=>{};const e=Hl();(!gn||!e.some(j=>j.path===gn))&&(gn=e[0]?.path??null),n.innerHTML=`
    <div class="wad-toolbar">
      <label class="spr-ctl"><span>${y(d("exp.wad.file"))}</span>
        <select class="wad-pick" ${e.length?"":"disabled"} aria-label="${y(d("exp.wad.file"))}">
          ${e.map(j=>`<option value="${y(j.path)}">${y(j.label)}</option>`).join("")}
        </select></label>
      <button type="button" class="ghost2 wad-browse">${y(d("exp.wad.browse"))}</button>
      <input type="search" class="wad-q" placeholder="${y(d("exp.wad.search"))}" aria-label="${y(d("exp.wad.search"))}" autocomplete="off" value="${y(Ol)}" />
      <select class="wad-kind" aria-label="${y(d("exp.wad.kind"))}"></select>
      <label class="chk"><input type="checkbox" class="wad-transp" ${Bl?"checked":""} /> ${y(d("exp.wad.onlyTransp"))}</label>
      <label class="chk wad-unused-wrap"><input type="checkbox" class="wad-unused" ${qr?"checked":""} disabled /> ${y(d("exp.wad.onlyUnused"))}</label>
      <button type="button" class="ghost2 wad-usage-btn" title="${y(d("exp.wad.usageTitle"))}">${y(d("exp.wad.usageRun"))}</button>
      <span class="wad-usage-state dim" role="status" aria-live="polite"></span>
    </div>
    <div class="wad-info dim"></div>
    <div class="wad-grid-wrap"><div class="wad-grid" role="list"></div></div>`;const t=j=>n.querySelector(j),i=t(".wad-pick"),s=t(".wad-q"),a=t(".wad-kind"),r=t(".wad-transp"),o=t(".wad-unused"),l=t(".wad-usage-btn"),c=t(".wad-usage-state"),u=t(".wad-info"),h=t(".wad-grid-wrap"),p=t(".wad-grid");gn&&(i.value=gn);let m=!1,v=0,_=null,g=null;const f=new Map;let w=[],E=0,M=null;function C(j){return $h.get(Vh(j))}function T(j){return j?new Map(j.textures.map(ne=>[ne.name.toLowerCase(),ne])):null}function D(j){const ne=Vh(j);let z=zl.get(ne);if(!z){if(!ct.mapsDir)return Promise.reject(new Error(d("exp.wad.noMapsDir")));z=dt("wad_usage",{wadPath:j,mapsDir:ct.mapsDir}),zl.set(ne,z),z.then(ve=>$h.set(ne,ve),()=>zl.delete(ne))}return z}function x(){const j=gn;if(!j)return;const ne=C(j);o.disabled=!ne,ne||(o.checked=!1,qr=!1),ne&&(l.textContent=d("exp.wad.usageDone"),c.textContent=d("exp.wad.usageSummary",ne.maps_scanned,ne.unused_count)+(ne.truncated?` — ${d("exp.wad.usageTruncated")}`:""))}l.addEventListener("click",async()=>{const j=gn;if(j){l.disabled=!0,c.innerHTML=`<span class="spinner inline" aria-hidden="true"></span> ${y(d("exp.wad.usageRunning",ct.mapsDir??""))}`;try{if(await D(j),m||j!==gn)return;x(),V()}catch(ne){m||(c.textContent=`${d("exp.wad.usageFail")}: ${Vn(ne)}`)}finally{m||(l.disabled=!1)}}});function S(){for(;E<lE&&w.length;){const j=w.shift(),ne=j.dataset.name,z=gn,ve=v;if(!z||!j.isConnected)continue;const W=f.get(ne);if(W){L(j,W);continue}E++,dt("wad_texture",{path:z,name:ne,withMips:!1}).then(ee=>{ve===v&&(f.set(ne,ee.png),L(j,ee.png))}).catch(ee=>{ve===v&&(j.classList.add("failed"),j.title=Vn(ee))}).finally(()=>{E--,m||S()})}}function L(j,ne){const z=j.querySelector(".wad-thumb");z.innerHTML=`<img alt="" src="${ne}" />`,j.classList.add("loaded")}function U(j){g||(g=new IntersectionObserver(ne=>{for(const z of ne)z.isIntersecting&&(g.unobserve(z.target),w.push(z.target));S()},{root:h,rootMargin:"300px"})),g.observe(j)}function O(){return[...new Set((_?.entries??[]).map(j=>j.kind))]}function $(){if(!_)return[];const j=Ol.toLowerCase().split(/\s+/).filter(Boolean),ne=qr?T(C(_.path)):null;return _.entries.filter(z=>(!Ks||z.kind===Ks)&&(!Bl||z.transparent)&&j.every(ve=>z.name.toLowerCase().includes(ve))&&(!ne||(ne.get(z.name.toLowerCase())?.map_count??0)===0))}function V(){if(g?.disconnect(),g=null,w=[],p.replaceChildren(),!_)return;const j=$(),ne=j.slice(0,cE),z=T(C(_.path)),ve=document.createDocumentFragment();for(const W of ne){const ee=document.createElement("button");ee.type="button",ee.className=`wad-tile${W.decodable?"":" disabled"}${W.transparent?" transp":""}`,ee.dataset.name=W.name,ee.setAttribute("role","listitem");const N=z?.get(W.name.toLowerCase()),k=W.width&&W.height?`${W.width}×${W.height}`:d(`exp.wad.k.${W.kind}`),B=W.width&&W.height?Math.min(2,Math.max(.5,W.width/W.height)):1;ee.innerHTML=`
        <span class="wad-thumb checker" style="aspect-ratio:${B}">${W.decodable?'<span class="spinner" aria-hidden="true"></span>':`<span class="dim">${y(d(`exp.wad.k.${W.kind}`))}</span>`}</span>
        <span class="wad-name" title="${y(W.name)}">${y(W.name)}</span>
        <span class="wad-dims dim">${y(k)}${N?` · <span class="${N.map_count?"":"bad"}">${y(d("exp.wad.maps",N.map_count))}</span>`:""}</span>`,ee.setAttribute("aria-label",`${W.name}, ${k}`),W.decodable?(ee.addEventListener("click",()=>void Z(W)),U(ee)):(ee.disabled=!0,ee.title=W.compressed?d("exp.wad.compressed"):d("exp.wad.notDecodable")),ve.append(ee)}p.append(ve),u.innerHTML=F(j.length,ne.length),j.length||(p.innerHTML=Mn(d("exp.wad.noMatch")))}function F(j,ne){if(!_)return"";const z=d("exp.wad.summary",y(_.name),y(_.magic),_.texture_count.toLocaleString(d("locale")),_.lump_count.toLocaleString(d("locale")),y(an(_.file_size))),ve=j>ne?` · ${y(d("exp.wad.cut",ne,j))}`:j!==_.entries.length?` · ${y(d("exp.wad.matching",j))}`:"";return z+ve}async function Q(j){const ne=++v;f.clear(),w=[],_=null,g?.disconnect(),g=null,p.innerHTML=Pn(d("exp.wad.loading")),u.textContent="",c.textContent="",l.textContent=d("exp.wad.usageRun");try{const z=await dt("list_wad",{path:j});if(ne!==v||m)return;_=z,a.replaceChildren(new Option(d("exp.wad.allKinds"),""));for(const ve of O())a.append(new Option(d(`exp.wad.k.${ve}`),ve));O().includes(Ks)||(Ks=""),a.value=Ks,x(),V()}catch(z){ne===v&&!m&&(p.innerHTML=Dn(Vn(z)))}}async function Z(j){const ne=gn;if(!ne)return;const z=j.name,ve=Qa(z);M=ve,ve.body.innerHTML=Pn();try{const W=await dt("wad_texture",{path:ne,name:j.name,withMips:!0});if(!ve.alive())return;const ee=`${gw(W.name)}.png`;ve.body.innerHTML=`
        <div class="wad-big">
          <div class="wad-big-main">
            <div class="img-tools">
              <label class="spr-ctl"><span>${y(d("exp.spr.zoom"))}</span>
                <select class="big-zoom"><option value="fit">${y(d("exp.img.fit"))}</option><option value="1">1×</option><option value="2" selected>2×</option><option value="4">4×</option></select></label>
              <button type="button" class="act-dl">${y(d("exp.wad.exportPng"))}</button>
              <button type="button" class="ghost2 act-copyname">${y(d("exp.wad.copyName"))}</button>
            </div>
            <div class="img-stage checker"><img class="big-img" alt="${y(W.name)}" src="${W.png}" /></div>
            ${W.mips.length?`<h4>${y(d("exp.wad.mips"))}</h4><div class="wad-mips">${W.mips.map(X=>`<figure class="checker"><img alt="" src="${X.png}" style="width:${X.width*2}px" /><figcaption>mip ${X.level} · ${X.width}×${X.height}</figcaption></figure>`).join("")}</div>`:""}
          </div>
          <div class="wad-big-side">
            ${si([[d("exp.wad.name"),`<code>${y(W.name)}</code>`],[d("exp.wad.dims"),`${W.width} × ${W.height}`],[d("exp.wad.type"),y(d(`exp.wad.k.${W.kind}`))],[d("exp.wad.transp"),y(W.transparent?d("common.yes"):d("common.no"))],[d("exp.wad.lump"),y(an(j.size))]])}
            <h4>${y(d("exp.wad.usedBy"))}</h4>
            <div class="wad-usedby" aria-live="polite"></div>
          </div>
        </div>`;const N=ve.body.querySelector(".big-img"),k=X=>{N.classList.toggle("fit",X==="fit"),N.style.width=X==="fit"?"":`${W.width*Number(X)}px`};k("2"),ve.body.querySelector(".big-zoom").addEventListener("change",X=>k(X.target.value)),ve.body.querySelector(".act-dl").addEventListener("click",()=>Fw(W.png,ee));const B=ve.body.querySelector(".act-copyname");B.addEventListener("click",()=>void Dd(B,W.name)),ie(ve.body.querySelector(".wad-usedby"),W.name,ne,ve.alive)}catch(W){ve.alive()&&(ve.body.innerHTML=Dn(Vn(W)))}}async function ie(j,ne,z,ve){const W=N=>{const k=N.textures.find(B=>B.name.toLowerCase()===ne.toLowerCase());if(!k||k.map_count===0){j.innerHTML=`<p class="dim">${y(d("exp.wad.unused",N.maps_scanned))}</p>`;return}j.innerHTML=`<p>${y(d("exp.wad.usedIn",k.map_count,N.maps_scanned))}</p>
        <ul class="exp-chips">${k.maps.map(B=>`<li class="chip">${y(B)}</li>`).join("")}</ul>
        ${k.map_count>k.maps.length?`<p class="dim">${y(d("exp.wad.usedCut",k.maps.length))}</p>`:""}
        ${N.truncated?wn(d("exp.wad.usageTruncated")):""}`},ee=C(z);if(ee){W(ee);return}j.innerHTML=`<button type="button" class="act-usage">${y(d("exp.wad.usageRun"))}</button><p class="dim">${y(d("exp.wad.usageHint",ct.mapsDir??"–"))}</p>`,j.querySelector(".act-usage").addEventListener("click",async()=>{j.innerHTML=Pn(d("exp.wad.usageRunning",ct.mapsDir??""));try{const N=await D(z);if(!ve()){!m&&z===gn&&(x(),V());return}W(N),!m&&z===gn&&(x(),V())}catch(N){ve()&&(j.innerHTML=Dn(Vn(N)))}})}i.addEventListener("change",()=>{gn=i.value,Q(i.value)}),t(".wad-browse").addEventListener("click",async()=>{const j=await pa({multiple:!1,directory:!1,title:d("exp.wad.browse"),filters:[{name:"WAD",extensions:["wad"]}]});typeof j=="string"&&(!no.some(ne=>ne.path===j)&&!Hl().some(ne=>ne.path===j)&&no.push({label:Ii(j),path:j}),gn=j,i.replaceChildren(...Hl().map(ne=>new Option(ne.label,ne.path))),i.disabled=!1,i.value=j,Q(j))});let pe=0;return s.addEventListener("input",()=>{window.clearTimeout(pe),pe=window.setTimeout(()=>{Ol=s.value,V()},120)}),a.addEventListener("change",()=>{Ks=a.value,V()}),r.addEventListener("change",()=>{Bl=r.checked,V()}),o.addEventListener("change",()=>{qr=o.checked,V()}),gn?Q(gn):p.innerHTML=Mn(d("exp.wad.none")),()=>{m=!0,v++,window.clearTimeout(pe),g?.disconnect(),M?.alive()&&$a()}}const Gh=5;function hE(n,e){const t=nr(e);if(Df(n)){const s=Math.min(t/64,1);return(1-s)*n.start+s*n.end}if(n.wrap)return t*(360/256)+n.start;const i=Math.min(Math.max(t/255,0),1);return(1-i)*n.start+i*n.end}function Df(n){return n.index>3}function If(n){return n.wrap&&!Df(n)?255:Math.max(1,n.input_max)}function pE(n,e){return Math.min(Math.max(0,Math.round(e)),If(n))}function Wh(n,e){const t=hE(n,e),i=Math.abs(t)<.05?"0":t.toFixed(1).replace(/\.0$/,"");return n.unit==="deg"?`${i}°`:i}function Zc(n){const e=new Array(Gh).fill(0);for(const t of n)t.index>=0&&t.index<Gh&&(e[t.index]=nr(t.rest));return e}function fE(n,e){const t=Zc(n);let i=!1;const s=t.map((a,r)=>{const l=n.some(c=>c.index===r)?nr(e[r]??a):0;return l!==a&&(i=!0),l});return i?s:void 0}function qh(n,e){if(n<=1)return[];const t=[];if(e)for(const i of[0,1])e.blend_type[i]!==0&&t.push({which:i,axis:e.blend_axis[i]??"",start:e.blend_start[i],end:e.blend_end[i]});return t.length===0&&t.push({which:0,axis:"",start:0,end:255}),t}function mE(n,e){return n.start+nr(e)/255*(n.end-n.start)}function gE(n,e){if(!n||n.blend_type[e.which]===0)return 0;const t=Math.min(e.start,e.end),i=Math.max(e.start,e.end);return t<0&&i>0?Math.trunc(255*(0-e.start)/(e.end-e.start)):0}function Xh(n,e,t,i){const s=e??[0,0];return`${n}|${s[0]},${s[1]}|${t?t.join(","):"-"}|${i?"h":"-"}`}class vE{constructor(e){this.max=e}map=new Map;get(e){return this.map.get(e)}set(e,t){for(this.map.delete(e),this.map.set(e,t);this.map.size>this.max;){const i=this.map.keys().next().value;if(i===void 0)break;this.map.delete(i)}}get size(){return this.map.size}}function xE(n,e){return n.map(t=>{const i=t.models.length;return i===0?0:Math.floor(e/Math.max(1,t.base|0))%i})}function _E(n){if(!n)return{shade:"lit",flat:!1,blend:"masked"};const e=n.chrome?"matcap":n.fullbright?"basic":"lit",t=n.additive?"additive":n.masked?"masked":"opaque";return{shade:e,flat:n.flatshade,blend:t}}function bE(n){return`hsl(${Math.round(nr(n)/255*360)} 85% 50%)`}const Yh=[10134961,16735324,16757575,16048205,7266926,5231045,5020415,11568383];function kf(n){const e=Math.max(0,Math.trunc(n));if(e<Yh.length)return Yh[e];const t=e*47%360;return yE(t/360,.7,.62)}function yE(n,e,t){const i=a=>{const r=(a+n*12)%12,o=e*Math.min(t,1-t);return t-o*Math.max(-1,Math.min(r-3,9-r,1))},s=a=>Math.round(a*255);return s(i(0))<<16|s(i(8))<<8|s(i(4))}const Qi=10;function Kh(n,e,t,i,s,a=Qi){if(e<=0||t<=0)return;const r=Math.max(0,Math.min(Math.floor(i),e-1)),o=Math.min(r+1,e-1),l=Math.max(0,Math.min(i-r,1));for(let c=0;c<t;c++){const u=(r*t+c)*a,h=(o*t+c)*a,p=c*a;for(let m=0;m<6&&m<a;m++)s[p+m]=n[u+m]+(n[h+m]-n[u+m])*l;if(a>=10){const v=n[u+6]*n[h+6]+n[u+7]*n[h+7]+n[u+8]*n[h+8]+n[u+9]*n[h+9]<0?-1:1;let _=n[u+6]+(v*n[h+6]-n[u+6])*l,g=n[u+7]+(v*n[h+7]-n[u+7])*l,f=n[u+8]+(v*n[h+8]-n[u+8])*l,w=n[u+9]+(v*n[h+9]-n[u+9])*l;const E=Math.hypot(_,g,f,w)||1;_/=E,g/=E,f/=E,w/=E,s[p+6]=_,s[p+7]=g,s[p+8]=f,s[p+9]=w}}}function ME(n,e){return e<2?0:Math.max(0,Math.min(100,n/(e-1)*100))}function nr(n){return Math.min(255,Math.max(0,Math.round(Number.isFinite(n)?n:0)))}function Zh(n,e){let t;const i=(...s)=>{t!==void 0&&clearTimeout(t),t=setTimeout(()=>{t=void 0,n(...s)},e)};return i.cancel=()=>{t!==void 0&&clearTimeout(t),t=void 0},i}function xs(n,e,t){return[n,t,-e]}const wE=.5;function Jc(n){return{textures:new Array(n).fill(null),dispose(){}}}async function io(n){const e=await Promise.all(n.textures.map(async t=>{if(!t.png)return null;const i=new Image;i.src=t.png;try{await i.decode()}catch{return null}const s=new rn(i);return s.colorSpace=$t,s.flipY=!1,s.wrapS=Es,s.wrapT=Es,s.needsUpdate=!0,s}));return{textures:e,dispose(){for(const t of e)t?.dispose()}}}function SE(n,e){let t;return n.shade==="matcap"&&e?t=new Mv({matcap:e,side:pn,flatShading:n.flat}):n.shade==="basic"?t=new jt({map:e,color:e?16777215:9148581,side:pn}):t=new Wp({map:e,color:e?16777215:9148581,roughness:.9,metalness:0,side:pn,flatShading:n.flat}),n.blend==="masked"?t.alphaTest=.5:n.blend==="additive"&&(t.transparent=!0,t.blending=ws,t.depthWrite=!1),t}function Nf(n){const e=[new Yp(16777215,.7),new qp(12573183,3356477,.6),new _o(16777215,.9),new _o(8952251,.3)];e[2].position.set(1,2,1.4),e[3].position.set(-1,-.5,-1);for(const t of e)t.layers.enable(1),n.add(t)}function EE(n){const e=new Fi,t=n.positions,i=new H;for(let s=0;s+2<t.length;s+=3)e.expandByPoint(i.set(...xs(t[s],t[s+1],t[s+2])));return e.isEmpty()&&e.set(new H(-50,-50,-50),new H(50,50,50)),e}class jc{constructor(e){this.model=e;const t=new Map;for(let s=0;s<e.texindex.length;s++){const a=e.texindex[s];let r=t.get(a);r||t.set(a,r={tris:[],uvs:[]}),r.tris.push(s);for(let o=0;o<6;o++)r.uvs.push(e.uvs[s*6+o])}for(const[s,a]of t){const r=new Tt;r.setAttribute("position",new Pt(new Float32Array(a.tris.length*9),3)),r.setAttribute("normal",new Pt(new Float32Array(a.tris.length*9),3)),r.setAttribute("uv",new Dt(a.uvs,2)),this.buckets.push({textureIndex:s,tris:a.tris,geometry:r})}({cornerGroup:this.cornerGroup,groupStart:this.groupStart,groupCorners:this.groupCorners}=TE(e.positions)),this.flat=e.positions;const i=new Tt;i.setAttribute("position",new Pt(new Float32Array(0),3)),this.highlight=new Ut(i,new jt({color:16765514,transparent:!0,opacity:.55,depthTest:!1,side:pn})),this.highlight.frustumCulled=!1,this.highlight.renderOrder=9,this.highlight.visible=!1,this.highlight.layers.enable(1),this.root.add(this.highlight),this.setVertexPositions(e.positions)}root=new Yt;buckets=[];looks=new Set;cornerGroup;groupStart;groupCorners;normals=new Float32Array(0);faceCross=new Float32Array(0);faceUnit=new Float32Array(0);flat;highlight;highlighted=[];raycaster=new Kp;addLook(e,t,i=0){const s=new Yt,a=[];for(const o of this.buckets){const l=e[o.textureIndex]??o.textureIndex,c=SE(_E(this.model.texture_info?.[l]),t.textures[l]??null);a.push(c);const u=new Ut(o.geometry,c);u.frustumCulled=!1,u.renderOrder=c.blending===ws?1:0,u.userData.bucket=o,s.add(u)}const r={group:s,setLayer:o=>s.children.forEach(l=>l.layers.set(o)),dispose:()=>{if(this.looks.delete(r)){this.root.remove(s);for(const o of a)o.dispose()}}};return r.setLayer(i),this.looks.add(r),this.root.add(s),r}setVertexPositions(e){this.flat=e;const t=Math.floor(this.model.positions.length/9);this.faceCross.length!==t*3&&(this.faceCross=new Float32Array(t*3),this.faceUnit=new Float32Array(t*3),this.normals=new Float32Array(t*9));const{faceCross:i,faceUnit:s,normals:a}=this;for(let c=0;c<t;c++){const u=c*9,h=e[u+3]-e[u],p=e[u+4]-e[u+1],m=e[u+5]-e[u+2],v=e[u+6]-e[u],_=e[u+7]-e[u+1],g=e[u+8]-e[u+2],f=p*g-m*_,w=m*v-h*g,E=h*_-p*v,M=Math.hypot(f,w,E);i[c*3]=f,i[c*3+1]=w,i[c*3+2]=E,s[c*3]=M>1e-9?f/M:0,s[c*3+1]=M>1e-9?w/M:0,s[c*3+2]=M>1e-9?E/M:1}const{cornerGroup:r,groupStart:o,groupCorners:l}=this;for(let c=0;c<t*3;c++){const u=c/3|0,h=s[u*3],p=s[u*3+1],m=s[u*3+2],v=r[c];let _=0,g=0,f=0;for(let E=o[v];E<o[v+1];E++){const M=l[E]/3|0;h*s[M*3]+p*s[M*3+1]+m*s[M*3+2]>=wE&&(_+=i[M*3],g+=i[M*3+1],f+=i[M*3+2])}const w=Math.hypot(_,g,f);a[c*3]=w>1e-9?_/w:h,a[c*3+1]=w>1e-9?g/w:p,a[c*3+2]=w>1e-9?f/w:m}for(const c of this.buckets){const u=c.geometry.getAttribute("position"),h=c.geometry.getAttribute("normal");for(let p=0;p<c.tris.length;p++){const m=c.tris[p];for(let v=0;v<3;v++){const _=m*9+v*3,[g,f,w]=xs(e[_],e[_+1],e[_+2]);u.setXYZ(p*3+v,g,f,w);const[E,M,C]=xs(a[m*9+v*3],a[m*9+v*3+1],a[m*9+v*3+2]);h.setXYZ(p*3+v,E,M,C)}}u.needsUpdate=!0,h.needsUpdate=!0,c.geometry.boundingSphere=null,c.geometry.boundingBox=null}this.highlighted.length>0&&this.refreshHighlight()}bounds(){const e=new Fi,t=this.flat,i=new H;for(let s=0;s+2<t.length;s+=3)e.expandByPoint(i.set(...xs(t[s],t[s+1],t[s+2])));return e.isEmpty()&&e.set(new H(-50,-50,-50),new H(50,50,50)),e}pick(e,t,i,s=0){this.raycaster.setFromCamera(new nt(e,t),i),this.raycaster.layers.set(s);const a=[...this.looks].filter(o=>o.group.visible&&o.group.children[0]?.layers.isEnabled(s)),r=this.raycaster.intersectObjects(a.flatMap(o=>o.group.children),!1);for(const o of r){const l=o.object.userData.bucket;if(l&&o.faceIndex!=null)return l.tris[o.faceIndex]??-1}return-1}setHighlight(e){this.highlighted=e,this.refreshHighlight()}refreshHighlight(){const e=this.highlighted,t=e.length;if(this.highlight.visible=t>0,t===0)return;const i=this.highlight.geometry;let s=i.getAttribute("position");s.count<t*3&&(s=new Pt(new Float32Array(Math.max(t,16)*9),3),i.setAttribute("position",s));let a=0;for(const r of e)for(let o=0;o<3;o++){const l=r*9+o*3,[c,u,h]=xs(this.flat[l]??0,this.flat[l+1]??0,this.flat[l+2]??0);s.setXYZ(a++,c,u,h)}s.needsUpdate=!0,i.setDrawRange(0,t*3),i.boundingSphere=null}dispose(){for(const e of[...this.looks])e.dispose();for(const e of this.buckets)e.geometry.dispose();this.highlight.geometry.dispose(),this.highlight.material.dispose(),this.root.removeFromParent()}}function TE(n){const e=Math.floor(n.length/3),t=new Map,i=new Uint32Array(e),s=[];for(let l=0;l<e;l++){const c=`${Math.round(n[l*3]*50)},${Math.round(n[l*3+1]*50)},${Math.round(n[l*3+2]*50)}`;let u=t.get(c);u===void 0&&(u=s.length,t.set(c,u),s.push(0)),i[l]=u,s[u]++}const a=new Uint32Array(s.length+1);for(let l=0;l<s.length;l++)a[l+1]=a[l]+s[l];const r=a.slice(0,s.length),o=new Uint32Array(e);for(let l=0;l<e;l++)o[r[i[l]]++]=l;return{cornerGroup:i,groupStart:a,groupCorners:o}}const Zs=(()=>{const n=[];for(let e=0;e<8;e++)for(let t=1;t<8;t<<=1)e&t||n.push([e,e|t]);return n})();function AE(n,e,t,i,s){const a=n[e],r=n[e+1],o=n[e+2],l=n[e+3],c=2*(r*s-o*i),u=2*(o*t-a*s),h=2*(a*i-r*t);return[t+l*c+(r*h-o*u),i+l*u+(o*c-a*h),s+l*h+(a*u-r*c)]}function CE(n){const e=document.createElement("canvas");e.width=256,e.height=64;const t=e.getContext("2d");t&&(t.font="bold 34px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=6,t.strokeStyle="rgba(13,17,23,0.9)",t.strokeText(n,128,32),t.fillStyle="#ffd24a",t.fillText(n,128,32));const i=new Po(e);i.colorSpace=$t;const s=new na(new ta({map:i,depthTest:!1,transparent:!0}));return s.renderOrder=12,s}function RE(n,e){const t=new Fo({antialias:!0});t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.outputColorSpace=$t,n.appendChild(t.domElement);const i=new Co;i.background=new ot(856343),Nf(i);let s=new jc(e);i.add(s.root);let a=Jc(e.textures.length),r=s.addLook([],a),o=[],l=!1,c=0,u=null,h=[],p=0,m=new Map;const v=new Set,_=I=>s.setVertexPositions(I);function g(){r.dispose(),r=s.addLook(o,a),r.group.visible=u===null}const f=I=>{o=I,g()};io(e).then(I=>{if(l||s.model!==e){I.dispose();return}a=I,g(),u&&_e()});const w=new An(60,1,.5,1e5),E=new of(w,t.domElement);E.enableDamping=!0,E.dampingFactor=.08;const M={center:new H,radius:40};let C=80;const T={hero:[1,.22,.55],front:[1,0,0],side:[0,0,1],back:[-1,0,0],top:[0,1,1e-4]};function D(){const I=s.bounds(),K=I.getSize(new H);M.center.copy(I.getCenter(new H)),M.radius=Math.max(K.length()/2,1),C=Math.max(K.x,K.y,K.z,1),E.minDistance=M.radius*.35,E.maxDistance=M.radius*12}function x(){return M.radius/Math.sin(w.fov*Math.PI/360)*1.1}function S(I,K=x()){const he=new H(I[0],I[1],I[2]).normalize();w.up.set(0,1,0),E.target.copy(M.center),w.position.copy(M.center).addScaledVector(he,Math.max(K,M.radius*.6)),w.near=Math.max(.1,K/200),w.far=Math.max(1e3,K*40),w.updateProjectionMatrix(),E.update()}D(),S(T.hero);const L=document.createElement("div");L.className="mdl-views",L.setAttribute("role","group"),L.setAttribute("aria-label",d("mdl.viewsAria"));const U=[["hero","mdl.view.hero"],["front","mdl.view.front"],["side","mdl.view.side"],["back","mdl.view.back"],["top","mdl.view.top"],["fit","mdl.view.fit"]];for(const[I,K]of U){const he=document.createElement("button");he.type="button",he.className="mdl-view-btn",he.dataset.view=I,he.textContent=d(K),he.title=d(`${K}.hint`),he.addEventListener("click",()=>{I==="fit"?O():S(T[I],I==="hero"?x():w.position.distanceTo(E.target))}),L.append(he)}n.append(L);function O(){D(),S(T.hero)}const $=new bs(new Tt,new mi({vertexColors:!0,depthTest:!1,transparent:!0,opacity:.95}));$.frustumCulled=!1,$.renderOrder=10,$.visible=!1,$.layers.enable(1),i.add($);let V=-1,F="";const Q=(I,K=[])=>{if(!I||I.length<Qi){$.visible=!1;return}const he=Math.floor(I.length/Qi),Me=K.join(","),oe=new Float32Array(he*Zs.length*6);if(he!==V||Me!==F){const we=new Float32Array(he*Zs.length*6),Re=new ot;for(let Ee=0;Ee<he;Ee++){Re.setHex(kf(K[Ee]??0));for(let Ae=0;Ae<Zs.length*2;Ae++)we.set([Re.r,Re.g,Re.b],(Ee*Zs.length*2+Ae)*3)}$.geometry.dispose(),$.geometry=new Tt,$.geometry.setAttribute("color",new Pt(we,3)),V=he,F=Me}const de=new Array(8);for(let we=0;we<he;we++){const Re=we*Qi;for(let Ee=0;Ee<8;Ee++){const Ae=(Ee&1?1:-1)*I[Re+3],Ke=(Ee&2?1:-1)*I[Re+4],je=(Ee&4?1:-1)*I[Re+5],[lt,q,Te]=AE(I,Re+6,Ae,Ke,je);de[Ee]=xs(I[Re]+lt,I[Re+1]+q,I[Re+2]+Te)}Zs.forEach(([Ee,Ae],Ke)=>oe.set([...de[Ee],...de[Ae]],(we*Zs.length+Ke)*6))}$.geometry.setAttribute("position",new Pt(oe,3)),$.visible=!0},Z=new Yt;Z.visible=!1,i.add(Z);let ie="";const pe=()=>C*.025,j=()=>{for(const I of[...Z.children])Z.remove(I),I instanceof na?(I.material.map?.dispose(),I.material.dispose()):I instanceof bs&&(I.geometry.dispose(),I.material.dispose())},ne=(I,K=[])=>{if(!I||I.length<3){Z.visible=!1;return}const he=Math.floor(I.length/3),Me=K.slice(0,he).join("\0")+`#${he}`;if(Me!==ie){j();for(let oe=0;oe<he;oe++){const de=pe(),we=new bs(new Tt().setAttribute("position",new Dt([-de,0,0,de,0,0,0,-de,0,0,de,0,0,0,-de,0,0,de],3)),new mi({color:16765514,depthTest:!1,transparent:!0}));we.renderOrder=11,we.frustumCulled=!1;const Re=CE(K[oe]||`#${oe}`);Re.scale.set(C*.16,C*.04,1),Re.frustumCulled=!1,we.layers.enable(1),Re.layers.enable(1),Z.add(we,Re)}ie=Me}for(let oe=0;oe<he;oe++){const[de,we,Re]=xs(I[oe*3],I[oe*3+1],I[oe*3+2]);Z.children[oe*2].position.set(de,we,Re),Z.children[oe*2+1].position.set(de,we+C*.04,Re)}Z.visible=!0},z=document.createElement("div");z.className="skin-cmp",z.hidden=!0;const ve=document.createElement("div");ve.className="skin-cmp-divider";const W=document.createElement("div");W.className="skin-cmp-handle",W.setAttribute("role","separator"),W.tabIndex=0,ve.append(W);const ee=document.createElement("span"),N=document.createElement("span");ee.className="skin-cmp-tag a",N.className="skin-cmp-tag b",z.append(ve,ee,N),n.appendChild(z);function k(){if(!u)return;const I=u.mode==="split"?u.pos??.5:.5;ve.style.left=`${I*100}%`,ve.classList.toggle("fixed",u.mode==="side"),ee.textContent=u.labels[0],N.textContent=u.labels[1],ee.style.left="0.5rem",N.style.left=u.mode==="side"?"calc(50% + 0.5rem)":"",N.style.right=u.mode==="side"?"":"0.5rem",W.setAttribute("aria-orientation","vertical"),W.setAttribute("aria-valuenow",String(Math.round(I*100)))}const B=new AbortController,X={signal:B.signal};let le=!1;const Se=I=>{if(!u||u.mode!=="split")return;const K=n.getBoundingClientRect();u.pos=Math.min(.95,Math.max(.05,(I-K.left)/Math.max(1,K.width))),k()};W.addEventListener("pointerdown",I=>{!u||u.mode!=="split"||(le=!0,W.setPointerCapture(I.pointerId),I.preventDefault())},X),W.addEventListener("pointermove",I=>le&&Se(I.clientX),X);const Ve=()=>le=!1;W.addEventListener("pointerup",Ve,X),W.addEventListener("pointercancel",Ve,X),W.addEventListener("keydown",I=>{!u||u.mode!=="split"||I.key!=="ArrowLeft"&&I.key!=="ArrowRight"||(u.pos=Math.min(.95,Math.max(.05,(u.pos??.5)+(I.key==="ArrowLeft"?-.03:.03))),k(),I.preventDefault())},X);function Be(I){if(!I.model||I.model===s.model)return Promise.resolve(a);let K=m.get(I.model);return K||m.set(I.model,K=io(I.model)),K}function te(){for(const I of h)I.dispose();h=[]}function ue(I){for(const[K,he]of[...m])I.includes(K)||(m.delete(K),he.then(Me=>Me.dispose()))}async function _e(){const I=++p,K=u;if(!K)return;const[he,Me]=await Promise.all([Be(K.a),Be(K.b)]);l||I!==p||u!==K||(te(),h=[s.addLook(K.a.map,he,0),s.addLook(K.b.map,Me,1)],r.group.visible=!1,z.hidden=!1,k())}const Pe=async I=>{if(u=I?{...I,pos:I.pos??.5}:null,!u){p++,te(),ue([]),z.hidden=!0,r.group.visible=!0;return}ue([u.a.model,u.b.model]),await _e()};let Xe=null;const Fe=t.domElement;Fe.addEventListener("pointerdown",I=>Xe={x:I.clientX,y:I.clientY},X),Fe.addEventListener("pointerup",I=>{const K=Xe;if(Xe=null,!K||v.size===0||Math.hypot(I.clientX-K.x,I.clientY-K.y)>4)return;const he=Fe.getBoundingClientRect();let Me=(I.clientX-he.left)/Math.max(1,he.width);const oe=(I.clientY-he.top)/Math.max(1,he.height);let de=0,we=he.width/Math.max(1,he.height);u&&h.length===2&&(u.mode==="side"?(de=Me>=.5?1:0,Me=(Me-de*.5)*2,we=he.width/2/Math.max(1,he.height)):de=Me>=(u.pos??.5)?1:0);const Re=w.aspect;w.aspect=we,w.updateProjectionMatrix();const Ee=s.pick(Me*2-1,-(oe*2-1),w,de);if(w.aspect=Re,w.updateProjectionMatrix(),Ee>=0)for(const Ae of v)Ae(Ee)},X);const st=async I=>{const K=++c,he=await io(I);if(l||K!==c){he.dispose();return}const Me=a,oe=m;r.dispose(),te(),s.dispose(),s=new jc(I),i.add(s.root),D(),a=he,m=new Map,r=s.addLook(o,a),r.group.visible=u===null,Me.dispose();for(const de of oe.values())de.then(we=>we.dispose());u&&_e()};let Qe=1,Ye=1;const G=()=>{Qe=n.clientWidth||1,Ye=n.clientHeight||1,t.setSize(Qe,Ye,!1),w.aspect=Qe/Ye,w.updateProjectionMatrix()};G();const fe=new ResizeObserver(G);fe.observe(n);function be(I,K,he){t.setViewport(I,0,K,Ye),t.setScissor(I,0,K,Ye),w.layers.set(he),w.aspect=K/Ye,w.updateProjectionMatrix(),t.render(i,w)}const R=()=>{if(!u||h.length<2){t.setScissorTest(!1),t.setViewport(0,0,Qe,Ye),w.layers.set(0),w.aspect=Qe/Ye,w.updateProjectionMatrix(),t.render(i,w);return}if(t.setScissorTest(!0),u.mode==="side"){const I=Math.floor(Qe/2);be(0,I,0),be(I,Qe-I,1)}else{const I=Math.round(Qe*(u.pos??.5));t.setViewport(0,0,Qe,Ye),w.aspect=Qe/Ye,w.updateProjectionMatrix(),w.layers.set(0),t.setScissor(0,0,I,Ye),t.render(i,w),w.layers.set(1),t.setScissor(I,0,Qe-I,Ye),t.render(i,w)}t.setScissorTest(!1),w.layers.set(0),w.aspect=Qe/Ye,w.updateProjectionMatrix()};let b=0;const Y=()=>{b=requestAnimationFrame(Y),E.update(),R()};return Y(),{setVertexPositions:_,frame:O,setTextureMap:f,setModel:st,setHitboxes:Q,setAttachments:ne,setCompare:Pe,setHighlight:I=>s.setHighlight(I),onPick(I){return v.add(I),()=>v.delete(I)},dispose(){l=!0,cancelAnimationFrame(b),fe.disconnect(),B.abort(),E.dispose(),p++,te(),r.dispose(),s.dispose(),a.dispose(),ue([]),v.clear(),z.remove(),L.remove(),$.geometry.dispose(),$.material.dispose(),j(),t.dispose(),t.forceContextLoss(),t.domElement.remove()}}}function Jh(n,e){let t=0;return n.forEach((i,s)=>{if(i.models.length===0)return;const a=Math.min(Math.max(0,e[s]??0),i.models.length-1);t+=a*Math.max(1,i.base|0)}),t}class LE{constructor(e=128){this.size=e,this.renderer=new Fo({antialias:!0,alpha:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=$t,this.renderer.setClearColor(0,0),this.renderer.setSize(e,e,!1),Nf(this.scene)}renderer;scene=new Co;camera=new An(32,1,.1,1e4);rig=null;textures=Jc(0);looks=new Map;center=new H;distance=100;swap=0;disposed=!1;get pixels(){return this.renderer.domElement.width}async setModel(e,t){const i=++this.swap,s=await io(e);if(this.disposed||i!==this.swap){s.dispose();return}this.clear();const a=new jc(e);t&&a.setVertexPositions(t),this.scene.add(a.root),this.rig=a,this.textures=s;const r=EE(e);r.getCenter(this.center);const o=Math.max(r.getSize(new H).length()/2,1);this.distance=o/Math.sin(this.camera.fov*Math.PI/360)*1.05,this.camera.near=Math.max(.05,this.distance/200),this.camera.far=this.distance*20,this.camera.updateProjectionMatrix()}get ready(){return this.rig!==null}draw(e,t,i){const s=this.rig;if(!s||this.disposed)return;const a=t.join(",");let r=this.looks.get(a);r||(r=s.addLook(t,this.textures),this.looks.set(a,r));for(const c of this.looks.values())c.group.visible=c===r;const o=.32;this.camera.position.set(this.center.x+this.distance*Math.sin(i)*Math.cos(o),this.center.y+this.distance*Math.sin(o),this.center.z+this.distance*Math.cos(i)*Math.cos(o)),this.camera.lookAt(this.center),this.renderer.render(this.scene,this.camera);const l=e.getContext("2d");l&&(l.clearRect(0,0,e.width,e.height),l.drawImage(this.renderer.domElement,0,0,e.width,e.height))}get lookCount(){return this.looks.size}clear(){for(const e of this.looks.values())e.dispose();this.looks.clear(),this.rig?.dispose(),this.rig=null,this.textures.dispose(),this.textures=Jc(0)}dispose(){this.disposed=!0,this.swap++,this.clear(),this.renderer.dispose(),this.renderer.forceContextLoss()}}function PE(n){return Array.from({length:Math.max(0,n)},(e,t)=>t)}function Xr(n,e,t){const i=n[e>=0&&e<n.length?e:0];return i?[...i]:PE(t)}function Uf(n,e,t){const i=n[t];return i===void 0?-1:e[i]??i}function DE(n,e){const t=new Map;for(let i=0;i<n.length;i++){const s=Uf(n,e,i);let a=t.get(s);a||t.set(s,a=[]),a.push(i)}return new Map([...t].sort((i,s)=>i[0]-s[0]))}function IE(n){const e=new Set,t=[];return n.forEach((i,s)=>{const a=i.join(",");e.has(a)||(e.add(a),t.push(s))}),t}function kE(n,e){const t=n[0]??[],i=n[e]??[],s=[];for(let a=0;a<Math.max(t.length,i.length);a++)(i[a]??a)!==(t[a]??a)&&s.push(a);return s}function NE(n){if(!n)return[];const e=[];return n.chrome&&e.push("chrome"),n.additive&&e.push("additive"),n.masked&&e.push("masked"),n.fullbright&&e.push("fullbright"),n.flatshade&&e.push("flatshade"),n.nomips&&e.push("nomips"),n.alpha&&e.push("alpha"),n.remap&&e.push("remap"),e}const Yr=[{id:"blue",label:"skins.team.blue",top:140,bottom:140},{id:"red",label:"skins.team.red",top:0,bottom:0}];function UE(n,e,t){return`${n}|${e??"-"}|${t??"-"}`}const FE=.05,OE=256;function $l(n,e,t,i,s){return[s.ox+n*t*s.scale,s.oy+e*i*s.scale]}function BE(n,e,t,i,s){const a=Math.max(1,t)*s.scale,r=Math.max(1,i)*s.scale;return[(n-s.ox)/a,(e-s.oy)/r]}function zE(n,e,t,i,s=12){const a=Math.max(1,n),r=Math.max(1,e),o=Ff(Math.min(Math.max(1,t-s*2)/a,Math.max(1,i-s*2)/r));return{scale:o,ox:(t-a*o)/2,oy:(i-r*o)/2}}function Ff(n){return Math.min(OE,Math.max(FE,n))}function jh(n,e,t,i){const s=Ff(n.scale*e),a=s/n.scale;return{scale:s,ox:t-(t-n.ox)*a,oy:i-(i-n.oy)*a}}function HE(n,e,t){return{...n,ox:n.ox+e,oy:n.oy+t}}function $E(n,e,t,i,s,a,r,o){const l=(a-o)*(t-r)+(r-s)*(i-o);if(Math.abs(l)<1e-12)return null;const c=((a-o)*(n-r)+(r-s)*(e-o))/l,u=((o-i)*(n-r)+(t-r)*(e-o))/l;return[c,u,1-c-u]}function VE(n,e,t,i,s=0){const a=e*6;if(a+5>=n.length)return!1;const r=$E(t,i,n[a],n[a+1],n[a+2],n[a+3],n[a+4],n[a+5]);return!!r&&r[0]>=-s&&r[1]>=-s&&r[2]>=-s}function GE(n,e,t,i,s=0){for(let a=e.length-1;a>=0;a--){const r=e[a];if(VE(n,r,t,i,s))return r}return-1}function WE(n,e,t,i){return n/(Math.max(1,Math.min(e,t))*i.scale)}function qE(n){for(let e=0;e<n.length;e+=4){const t=n[e+3];n[e]=t,n[e+1]=t,n[e+2]=t,n[e+3]=255}}function XE(n){for(let e=3;e<n.length;e+=4)if(n[e]<255)return!0;return!1}function YE(n,e="textura"){return`${n.replace(/\.(bmp|png|tga)$/i,"").replace(/[^\p{L}\p{N}._-]+/gu,"_").replace(/^[._]+|[._]+$/g,"")||e}.png`}const hs=8;function Vt(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function KE(n){const e=new AbortController,t={signal:e.signal},i=Vt("div","uv"),s=Vt("ul","uv-list"),a=Vt("div","uv-stage"),r=Vt("div","uv-tools"),o=Vt("div","uv-canvas-wrap"),l=Vt("canvas","uv-canvas"),c=Vt("div","uv-info");o.append(l),a.append(r,o,c),i.append(s,a);let u=-1,h=null,p=0,m={ox:0,oy:0,scale:1},v=!1,_=!0,g=!0,f=!1,w=-1,E=-1,M=[],C=new Map,T=[],D=1,x=1,S=1;const L=(()=>{const te=Vt("canvas");te.width=te.height=hs*2;const ue=te.getContext("2d");return ue&&(ue.fillStyle="#3a424d",ue.fillRect(0,0,te.width,te.height),ue.fillStyle="#2a3039",ue.fillRect(0,0,hs,hs),ue.fillRect(hs,hs,hs,hs)),te})();function U(te){let ue=C.get(te);return ue||(ue=(async()=>{const _e=n.model().textures[te]?.png;if(!_e)return null;const Pe=new Image;Pe.src=_e;try{await Pe.decode()}catch{return null}const Xe=Vt("canvas");Xe.width=Pe.naturalWidth,Xe.height=Pe.naturalHeight;const Fe=Xe.getContext("2d",{willReadFrequently:!0});let st=!1;return Fe&&(Fe.drawImage(Pe,0,0),st=XE(Fe.getImageData(0,0,Xe.width,Xe.height).data)),{img:Pe,w:Pe.naturalWidth,h:Pe.naturalHeight,alpha:null,transparent:st}})(),C.set(te,ue)),ue}function O(te){if(te.alpha)return te.alpha;const ue=Vt("canvas");ue.width=te.w,ue.height=te.h;const _e=ue.getContext("2d",{willReadFrequently:!0});if(!_e)return null;_e.drawImage(te.img,0,0);const Pe=_e.getImageData(0,0,te.w,te.h);return qE(Pe.data),_e.putImageData(Pe,0,0),te.alpha=ue}function $(){h&&(m=zE(h.w,h.h,D,x)),v=!1}function V(te,ue,_e){const Pe=n.model().uvs;for(const Xe of ue){const Fe=Xe*6,[st,Qe]=$l(Pe[Fe],Pe[Fe+1],_e.w,_e.h,m),[Ye,G]=$l(Pe[Fe+2],Pe[Fe+3],_e.w,_e.h,m),[fe,be]=$l(Pe[Fe+4],Pe[Fe+5],_e.w,_e.h,m);te.moveTo(st,Qe),te.lineTo(Ye,G),te.lineTo(fe,be),te.closePath()}}function F(){const te=l.getContext("2d");if(!te)return;te.setTransform(S,0,0,S,0,0),te.clearRect(0,0,D,x);const ue=h;if(!ue)return;const _e=m.ox,Pe=m.oy,Xe=ue.w*m.scale,Fe=ue.h*m.scale;g&&(te.save(),te.beginPath(),te.rect(_e,Pe,Xe,Fe),te.clip(),te.fillStyle=te.createPattern(L,"repeat")??"#333",te.fillRect(_e,Pe,Xe,Fe),te.restore()),te.imageSmoothingEnabled=m.scale<1;const st=f?O(ue)??ue.img:ue.img;te.drawImage(st,_e,Pe,Xe,Fe),te.strokeStyle="rgba(255,255,255,0.35)",te.lineWidth=1,te.strokeRect(_e-.5,Pe-.5,Xe+1,Fe+1),_&&M.length>0&&(te.beginPath(),V(te,M,ue),te.strokeStyle="rgba(76, 201, 240, 0.85)",te.lineWidth=1,te.stroke());for(const[Qe,Ye,G]of[[E,"rgba(255, 140, 40, 0.30)","#ff8c28"],[w,"rgba(255, 210, 74, 0.35)","#ffd24a"]])Qe<0||(te.beginPath(),V(te,[Qe],ue),te.fillStyle=Ye,te.fill(),te.strokeStyle=G,te.lineWidth=2,te.stroke())}function Q(){D=o.clientWidth||1,x=o.clientHeight||1,S=Math.min(window.devicePixelRatio||1,2),l.width=Math.round(D*S),l.height=Math.round(x*S),v||$(),F()}const Z=new ResizeObserver(Q);Z.observe(o);function ie(){const te=n.model();return DE(te.texindex,n.map())}function pe(){const te=w>=0?w:E;n.highlight(te>=0?[te]:[])}async function j(te){const ue=++p;u=te,w=-1,E=-1,M=ie().get(te)??[],T.forEach((Pe,Xe)=>Pe.classList.toggle("on",Xe===te)),pe();const _e=await U(te);ue===p&&(h=_e,_e?.transparent||(f=!1),N(),k(),$(),F())}function ne(){const te=n.model(),ue=ie();T=[],s.replaceChildren(),te.textures.forEach((_e,Pe)=>{const Xe=ue.get(Pe)?.length??0,Fe=Vt("li"),st=Vt("button","uv-item");st.type="button",st.classList.toggle("unused",Xe===0),st.classList.toggle("on",Pe===u);const Qe=Vt("img","uv-thumb");Qe.alt="",_e.png&&(Qe.src=_e.png);const Ye=Vt("span","uv-item-body"),G=Vt("span","uv-name",_e.name);G.title=_e.name;const fe=Vt("span","uv-meta"),be=Vt("span","uv-size","…");U(Pe).then(b=>{be.textContent=b?`${b.w}×${b.h}`:"–"}),fe.append(be,Vt("span","uv-tris",Xe>0?d("skins.uv.tris",Xe):d("skins.uv.unused"))),Ye.append(G,fe);const R=NE(te.texture_info?.[Pe]);if(R.length>0){const b=Vt("span","uv-flags");for(const Y of R){const I=Vt("span",`uv-flag f-${Y}`,d(`skins.flag.${Y}`));I.title=d(`skins.flagHint.${Y}`),b.append(I)}Ye.append(b)}st.append(Qe,Ye),st.addEventListener("click",()=>void j(Pe),t),st.addEventListener("mouseenter",()=>n.highlight(ue.get(Pe)??[]),t),st.addEventListener("mouseleave",pe,t),st.addEventListener("focus",()=>n.highlight(ue.get(Pe)??[]),t),st.addEventListener("blur",pe,t),Fe.append(st),s.append(Fe),T.push(st)})}function z(te,ue,_e,Pe){const Xe=Vt("label","uv-check");Pe&&(Xe.title=Pe);const Fe=Vt("input");return Fe.type="checkbox",Fe.checked=ue(),Fe.addEventListener("change",()=>{_e(Fe.checked),F()},t),Xe.append(Fe,Vt("span",void 0,te)),Xe}function ve(te,ue,_e){const Pe=Vt("button","mdl-mini",te);return Pe.type="button",Pe.title=ue,Pe.setAttribute("aria-label",ue),Pe.addEventListener("click",_e,t),Pe}function W(te){v=!0,m=jh(m,te,D/2,x/2),F()}function ee(){const te=n.model().textures[u];if(!te?.png)return;const ue=document.createElement("a");ue.href=te.png,ue.download=YE(te.name,`textura-${u}`),document.body.append(ue),ue.click(),ue.remove()}function N(){r.replaceChildren(),!(u<0)&&(r.append(z(d("skins.uv.wire"),()=>_,te=>_=te),z(d("skins.uv.checker"),()=>g,te=>g=te)),h?.transparent&&r.append(z(d("skins.uv.alpha"),()=>f,te=>f=te,d("skins.uv.alphaHint"))),r.append(ve("+",d("skins.uv.zoomIn"),()=>W(1.25)),ve("−",d("skins.uv.zoomOut"),()=>W(.8)),ve(d("skins.uv.fit"),d("skins.uv.fitHint"),()=>{$(),F()}),ve(d("skins.uv.export"),d("skins.uv.exportHint"),ee)))}function k(){const ue=n.model().textures[u];if(!ue){c.textContent=d("skins.uv.pick");return}const _e=h?`${h.w}×${h.h}`:"–";c.textContent=`${ue.name} · ${_e} · ${d("skins.uv.tris",M.length)} · ${d("skins.uv.hint")}`}function B(te){const ue=l.getBoundingClientRect();return[te.clientX-ue.left,te.clientY-ue.top]}function X(te,ue){if(!h)return-1;const[_e,Pe]=BE(te,ue,h.w,h.h,m);return GE(n.model().uvs,M,_e,Pe,WE(2,h.w,h.h,m))}let le=null;l.addEventListener("pointerdown",te=>{le={x:te.clientX,y:te.clientY,moved:0},l.setPointerCapture(te.pointerId)},t),l.addEventListener("pointermove",te=>{if(le){const Xe=te.clientX-le.x,Fe=te.clientY-le.y;le.moved+=Math.abs(Xe)+Math.abs(Fe),le.x=te.clientX,le.y=te.clientY,le.moved>4&&(v=!0,m=HE(m,Xe,Fe),l.classList.add("panning"),F());return}const[ue,_e]=B(te),Pe=X(ue,_e);Pe!==w&&(w=Pe,pe(),F())},t);const Se=te=>{const ue=le;if(le=null,l.classList.remove("panning"),ue&&ue.moved<=4&&te.type==="pointerup"){const[_e,Pe]=B(te);E=X(_e,Pe),pe(),F()}};l.addEventListener("pointerup",Se,t),l.addEventListener("pointercancel",Se,t),l.addEventListener("pointerleave",()=>{w<0||(w=-1,pe(),F())},t),l.addEventListener("wheel",te=>{te.preventDefault();const[ue,_e]=B(te);v=!0,m=jh(m,Math.exp(-te.deltaY*.0015),ue,_e),F()},{...t,passive:!1}),l.addEventListener("dblclick",()=>{$(),F()},t);function Ve(){const te=ie();for(const ue of te.keys())if(ue<n.model().textures.length)return ue;return n.model().textures.length>0?0:-1}function Be(){C=new Map,h=null;const te=u>=0&&u<n.model().textures.length?u:Ve();u=-1,ne(),te>=0?j(te):(r.replaceChildren(),c.textContent=d("skins.uv.none"),F())}return Be(),{el:i,setModel:Be,setMap(){if(u<0)return;ne();const te=u;u=-1,j(te)},selectTri(te){const ue=n.model(),_e=Uf(ue.texindex,n.map(),te);_e<0||_e>=ue.textures.length||j(_e).then(()=>{E=te,pe(),F(),T[_e]?.scrollIntoView({block:"nearest"})})},refresh(){ne(),N(),k()},dispose(){e.abort(),Z.disconnect(),p++,n.highlight([]),i.remove()}}}const ZE=24,JE=6,jE=.9;function hn(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function QE(n){const e=new AbortController,t={signal:e.signal},i=hn("section","skins-dock");n.anchor.append(i);let s=n.model(),a=n.skin();const r=()=>(s.texture_info??[]).some(N=>N.remap),o=()=>s.skin_families;let l=null,c=!1,u=[],h=0,p=0,m=0,v=!1,_="side",g={skin:0,team:"model"},f={skin:0,team:"model"},w=new Map,E=0,M="",C=null,T=!1;const D=n.viewer.onPick(N=>{C&&T&&C.selectTri(N)});function x(N){const k=Yr.find(le=>le.id===N);if(!k)return null;const B=UE(s.selection?.body??0,k.top,k.bottom);let X=w.get(B);return X||w.set(B,X=n.loadVariant(k.top,k.bottom)),X}async function S(N){const k=Xr(o(),N.skin,s.textures.length),B=x(N.team);let X=d("mdl.skinN",N.skin+1);if(!B)return{spec:{map:k},label:X};const le=Yr.find(Se=>Se.id===N.team);return X+=` · ${d(le.label)}`,{spec:{map:k,model:await B},label:X}}async function L(){const N=++E;if(!v){n.viewer.setCompare(null);return}M=d("common.loading"),Q();try{const[k,B]=await Promise.all([S(g),S(f)]);if(N!==E||(await n.viewer.setCompare({mode:_,a:k.spec,b:B.spec,labels:[k.label,B.label]}),N!==E))return;M=""}catch(k){if(N!==E)return;w=new Map,M=d("skins.cmp.failed"),F.title=String(k)}Q()}function U(N){v=N,L(),W()}function O(){const N=Yr;g={skin:a,team:N[0].id},f={skin:a,team:N[1].id},_="side",U(!0)}function $(N){if(h=requestAnimationFrame($),!l||!c||document.hidden||u.length===0||N-p<1e3/ZE)return;p=N;const k=N/1e3*jE;let B=0;for(let X=0;X<u.length&&B<JE;X++){const le=u[(m+X)%u.length];le.visible&&(l.draw(le.canvas,le.map,k),B++)}m=(m+Math.max(B,1))%Math.max(u.length,1)}function V(){l||o().length<2||(l=new LE(128),c=!1,l.setModel(s).then(()=>c=!!l?.ready))}const F=hn("span","skins-status");function Q(){F.textContent=M,M||F.removeAttribute("title")}let Z=null;function ie(N,k,B,X){const le=hn("button","skins-toggle",N);return le.type="button",le.title=k,le.setAttribute("aria-pressed",String(B)),le.addEventListener("click",X,t),le}function pe(N,k){const B=hn("select");return o().forEach((X,le)=>B.append(new Option(d("mdl.skinN",le+1),String(le)))),B.value=String(N.skin),B.addEventListener("change",()=>{N.skin=Number(B.value),k()},t),B}function j(N,k){const B=hn("select");B.append(new Option(d("skins.team.model"),"model"));for(const X of Yr)B.append(new Option(`${d(X.label)} (${X.top}/${X.bottom})`,X.id));return B.value=N.team,B.title=d("skins.team.hint"),B.addEventListener("change",()=>{N.team=B.value,k()},t),B}function ne(){Z?.disconnect(),Z=null,u=[];const N=o();if(N.length<2)return null;V();const k=hn("div","skins-gallery");k.setAttribute("role","group"),k.setAttribute("aria-label",d("skins.gallery")),typeof IntersectionObserver<"u"&&(Z=new IntersectionObserver(B=>{for(const X of B){const le=u.find(Se=>Se.canvas===X.target);le&&(le.visible=X.isIntersecting)}},{root:k}));for(const B of IE(N)){const X=Xr(N,B,s.textures.length),le=hn("button","skin-tile");le.type="button";const Se=Xr(N,a,s.textures.length).join(",")===X.join(",");le.classList.toggle("on",Se),le.setAttribute("aria-pressed",String(Se)),le.title=d("skins.tile.hint");const Ve=hn("canvas","skin-tile-canvas");Ve.width=Ve.height=128,Ve.setAttribute("aria-hidden","true");const Be=kE(N,B).length;le.append(Ve,hn("span","skin-tile-name",d("mdl.skinN",B+1)),hn("span","skin-tile-sub",B===0?d("skins.tile.base"):d("skins.tile.changed",Be))),le.addEventListener("click",ue=>{if(ue.shiftKey){f={...f,skin:B},v||(g={...g,skin:a},v=!0),L(),W();return}v&&(g={...g,skin:B},L()),n.setSkin(B)},t);const te={button:le,canvas:Ve,index:B,map:X,visible:typeof IntersectionObserver>"u"};u.push(te),Z?.observe(Ve),k.append(le)}return k}function z(){if(!v)return null;const N=hn("div","skins-compare"),k=(le,Se)=>{const Ve=hn("div","skins-side");return Ve.append(hn("strong",void 0,le),pe(Se,()=>void L())),r()&&Ve.append(j(Se,()=>void L())),Ve},B=hn("select");B.append(new Option(d("skins.cmp.side"),"side"),new Option(d("skins.cmp.split"),"split")),B.value=_,B.title=d("skins.cmp.modeHint"),B.addEventListener("change",()=>{_=B.value,L()},t);const X=hn("button","mdl-mini","⇄");return X.type="button",X.title=d("skins.cmp.swap"),X.setAttribute("aria-label",d("skins.cmp.swap")),X.addEventListener("click",()=>{[g,f]=[f,g],L(),W()},t),N.append(k("A",g),X,k("B",f),B,F),N}function ve(){return T?(C||(C=KE({model:()=>s,map:()=>Xr(o(),a,s.textures.length),highlight:N=>n.viewer.setHighlight(N)})),C.el):null}function W(){C&&C.el.remove();const N=hn("div","skins-head");N.append(hn("h4",void 0,d("skins.title")));const k=hn("div","skins-tools");k.append(ie(d("skins.cmp.title"),d("skins.cmp.hint"),v,()=>U(!v)),...r()?[ie(d("skins.teams"),d("skins.teamsHint"),!1,O)]:[],ie(d("skins.uv.title"),d("skins.uv.titleHint"),T,()=>{T=!T,T||n.viewer.setHighlight([]),W()})),N.append(k);const B=ne(),X=z(),le=ve();i.replaceChildren(N,...[B,X,le].filter(Se=>Se!==null)),Q()}const ee=new MutationObserver(()=>{W(),C?.refresh(),v&&L()});return ee.observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]}),W(),h=requestAnimationFrame($),{setModel(N){s=N,w=new Map,a=Math.min(a,Math.max(0,N.skin_families.length-1)),g.skin=Math.min(g.skin,Math.max(0,N.skin_families.length-1)),f.skin=Math.min(f.skin,Math.max(0,N.skin_families.length-1)),l&&(c=!1,l.setModel(N).then(()=>c=!!l?.ready)),C?.setModel(),W(),v&&L()},setSkin(N){a=N,v||(g={...g,skin:N}),C?.setMap(),W()},dispose(){e.abort(),ee.disconnect(),cancelAnimationFrame(h),E++,Z?.disconnect(),D(),C?.dispose(),C=null,l?.dispose(),l=null,i.remove(),n.viewer.setCompare(null),n.viewer.setHighlight([])}}}const Qh=7,eT=48,ep=120;function tT(n,e,t){const i=RE(n,e),s=nT(i,e,t);return{dispose(){s.dispose(),i.dispose()}}}function Et(n,e,t){const i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.textContent=t),i}function nT(n,e,t){const i=me=>document.querySelector(`#${me}`),s=i("res-sequence"),a=i("res-play"),r=i("res-frame"),o=i("res-frame-label"),l=i("res-frame-ticks"),c=i("res-speed"),u=i("res-skin-wrap"),h=i("res-skin"),p=i("res-anim-note"),m=i("res-panel"),v=new AbortController,_={signal:v.signal},g=new vE(eT);let f=e,w=new Float32Array(f.local_positions.length),E=new Float32Array(f.num_bones*12),M=null,C=0,T=!1,D=1,x=0,S=!1,L=!1,U=0,O=0,$=0,V=performance.now();const F=e.bodyparts??[],Q=[...e.controllers??[]].sort((me,ye)=>me.index-ye.index),Z=e.hitboxes??[],ie=e.attachments??[],pe=(e.texture_info??[]).some(me=>me.remap),j=xE(F,e.selection?.body??0);let ne=e.selection?.top??null,z=e.selection?.bottom??null;const ve=Zc(Q),W=[0,0];let ee=!1,N=!1,k=[],B=0,X=null;const le=Z.map(me=>me.group),Se=new Float32Array(Z.length*Qi);Z.forEach((me,ye)=>Se.set([...me.rest.center,...me.rest.half,...me.rest.rot],ye*Qi));const Ve=new Float32Array(ie.flatMap(me=>me.rest)),Be=new Float32Array(Z.length*Qi),te=new Float32Array(ie.length*3);function ue(me){T=me,a.textContent=d(me?"mdl.pause":"mdl.play"),a.setAttribute("aria-label",d(me?"mdl.pauseAria":"mdl.playAria"))}function _e(me){a.disabled=!me,r.disabled=!me}function Pe(me){if(!M||M.bones!==f.num_bones)return;const ye=Math.max(0,Math.min(Math.floor(me),M.frames-1)),We=Math.min(ye+1,M.frames-1),ze=Math.max(0,Math.min(me-ye,1)),Ce=M.data;for(let tt=0;tt<M.bones;tt++){const at=(ye*M.bones+tt)*Qh,xt=(We*M.bones+tt)*Qh,Ft=Ce[at+3]*Ce[xt+3]+Ce[at+4]*Ce[xt+4]+Ce[at+5]*Ce[xt+5]+Ce[at+6]*Ce[xt+6]<0?-1:1;let wt=Ce[at+3]+(Ft*Ce[xt+3]-Ce[at+3])*ze,cn=Ce[at+4]+(Ft*Ce[xt+4]-Ce[at+4])*ze,Qt=Ce[at+5]+(Ft*Ce[xt+5]-Ce[at+5])*ze,kn=Ce[at+6]+(Ft*Ce[xt+6]-Ce[at+6])*ze;const Zn=Math.hypot(wt,cn,Qt,kn)||1;wt/=Zn,cn/=Zn,Qt/=Zn,kn/=Zn;const mn=tt*12;E[mn]=1-2*(cn*cn+Qt*Qt),E[mn+1]=2*(wt*cn-kn*Qt),E[mn+2]=2*(wt*Qt+kn*cn),E[mn+3]=2*(wt*cn+kn*Qt),E[mn+4]=1-2*(wt*wt+Qt*Qt),E[mn+5]=2*(cn*Qt-kn*wt),E[mn+6]=2*(wt*Qt-kn*cn),E[mn+7]=2*(cn*Qt+kn*wt),E[mn+8]=1-2*(wt*wt+cn*cn),E[mn+9]=Ce[at]+(Ce[xt]-Ce[at])*ze,E[mn+10]=Ce[at+1]+(Ce[xt+1]-Ce[at+1])*ze,E[mn+11]=Ce[at+2]+(Ce[xt+2]-Ce[at+2])*ze}const it=f.local_positions,ht=f.vert_bones;for(let tt=0;tt<ht.length;tt++){const at=ht[tt]%f.num_bones*12,xt=it[tt*3],Ft=it[tt*3+1],wt=it[tt*3+2];w[tt*3]=E[at]*xt+E[at+1]*Ft+E[at+2]*wt+E[at+9],w[tt*3+1]=E[at+3]*xt+E[at+4]*Ft+E[at+5]*wt+E[at+10],w[tt*3+2]=E[at+6]*xt+E[at+7]*Ft+E[at+8]*wt+E[at+11]}n.setVertexPositions(w),L||(L=!0,n.frame())}function Xe(me){ee&&Z.length>0?M?M.hitboxes?(Kh(M.hitboxes,M.frames,Z.length,me,Be),n.setHitboxes(Be,le)):n.setHitboxes(null):n.setHitboxes(Se,le):n.setHitboxes(null),N&&ie.length>0?M?.attachments?(Kh(M.attachments,M.frames,ie.length,me,te,3),n.setAttachments(te,ie.map(ye=>ye.name))):n.setAttachments(Ve,ie.map(ye=>ye.name)):n.setAttachments(null)}function Fe(){if(Pe(C),Xe(C),!M)return;const me=Math.round(C);r.value=String(me),o.textContent=`${me+1}/${M.frames}`,q(me)}function st(me){const We=(f.sequence_info[me]?.blends??1)>1?[W[0],W[1]]:void 0,ze=fE(Q,ve),Ce=ee&&Z.length>0;return{blendArg:We,controllersParam:ze,hitboxes:Ce}}async function Qe(me){const{blendArg:ye,controllersParam:We,hitboxes:ze}=st(me),Ce=Xh(me,ye,We,ze),it=g.get(Ce)??(ze?void 0:g.get(Xh(me,ye,We,!0)));if(it)return it;const ht={path:t,index:me};ye&&(ht.blend=ye),We&&(ht.controllers=We),ze&&(ht.hitboxes=!0);const tt=await dt("load_sequence",ht),at=(Ft,wt)=>Ft&&Ft.length===tt.frames*wt?Float32Array.from(Ft):null,xt={frames:tt.frames,bones:tt.bones,fps:tt.fps,looping:tt.looping,data:Float32Array.from(tt.data),attachments:at(tt.attachments,ie.length*3),hitboxes:at(tt.hitboxes,Z.length*Qi)};return g.set(Ce,xt),xt}async function Ye(me,ye){const We=++U;ye&&(S=!0),ye=S,ye&&(p.textContent=d("common.loading"),p.title="");let ze;try{ze=await Qe(me)}catch(Ce){if(We!==U)return;if(p.title=String(Ce),!ye&&M){p.textContent=d("mdl.unavailable");return}M=null,ue(!1),_e(!1),o.textContent="–",p.textContent=d("mdl.unavailable"),n.setVertexPositions(f.positions),L||(L=!0,n.frame()),Xe(0);return}We===U&&(M=ze,S=!1,r.max=String(Math.max(0,M.frames-1)),_e(M.frames>1),ye?(C=0,ue(M.frames>1)):(C=Math.min(C,Math.max(0,M.frames-1)),M.frames<2&&ue(!1)),p.textContent=M.looping?d("mdl.loop"):d("mdl.once"),p.title="",Fe())}const G=Zh(()=>void Ye(x,!1),ep);async function fe(){const me=++O,ye={path:t,body:Jh(F,j)};ne!==null&&(ye.top=ne),z!==null&&(ye.bottom=z);try{const We=await dt("load_model",ye);if(me!==O||(await n.setModel(We),me!==O))return;f=We,w=new Float32Array(f.local_positions.length),E=new Float32Array(f.num_bones*12),n.setTextureMap(k),X?.setModel(We),M?Fe():(n.setVertexPositions(f.positions),Xe(0))}catch(We){if(me!==O)return;p.textContent=d("mdl.reloadFailed"),p.title=String(We)}}const be=Zh(()=>void fe(),ep),R=Et("div","mdl-blend"),b=Et("div","mdl-events");let Y=[];function I(me,ye){const We=Et("section","mdl-sec"),ze=Et("h4",void 0,me);ye&&(ze.title=ye);const Ce=Et("div","mdl-sec-body");return We.append(ze,Ce),{root:We,body:Ce}}function K(me,ye,We,ze){const Ce=Et("label","mdl-row");ze&&(Ce.title=ze);const it=Et("span","mdl-name",me),ht=Et("input");ht.type="range",ht.min="0",ht.max=String(ye),ht.step="1",ht.value=String(We);const tt=Et("span","mdl-val");return Ce.append(it,ht,tt),{row:Ce,input:ht,val:tt}}function he(){const me=F.map((ze,Ce)=>({p:ze,i:Ce})).filter(({p:ze})=>ze.models.length>=2);if(me.length===0)return null;const{root:ye,body:We}=I(d("mdl.bodygroups"));for(const{p:ze,i:Ce}of me){const it=Et("label","mdl-row");it.append(Et("span","mdl-name",ze.name||d("mdl.bodypartN",Ce+1)));const ht=Et("select");ze.models.forEach((tt,at)=>ht.append(new Option(tt||`#${at}`,String(at)))),ht.value=String(j[Ce]??0),ht.addEventListener("change",()=>{j[Ce]=Number(ht.value),be()},_),it.append(ht),We.append(it)}return ye}function Me(){if(!pe)return null;const{root:me,body:ye}=I(d("mdl.teamColors"),d("mdl.teamColorsHint")),We=(ze,Ce,it)=>{const{row:ht,input:tt,val:at}=K(ze,255,Ce()??0),xt=Et("button","mdl-swatch");xt.type="button",xt.title=d("mdl.default"),xt.setAttribute("aria-label",d("mdl.default")),ht.querySelector(".mdl-name").prepend(xt);const Ft=()=>{const wt=Ce();xt.style.background=wt===null?"transparent":bE(wt),xt.classList.toggle("off",wt===null),at.textContent=wt===null?d("mdl.default"):String(wt)};tt.addEventListener("input",()=>{it(Number(tt.value)),Ft(),be()},_),xt.addEventListener("click",()=>{Ce()!==null&&(it(null),Ft(),be())},_),Ft(),ye.append(ht)};return We(d("mdl.teamTop"),()=>ne,ze=>ne=ze),We(d("mdl.teamBottom"),()=>z,ze=>z=ze),me}function oe(){if(Q.length===0)return null;const{root:me,body:ye}=I(d("mdl.controllers"),d("mdl.controllersHint")),We=[];for(const Ce of Q){const it=Ce.index>3?d("mdl.mouth"):d("mdl.controllerN",Ce.index+1),ht=`${Ce.kind}: ${Ce.start} … ${Ce.end}${Ce.unit==="deg"?"°":""}${Ce.wrap?" (360°)":""}`,{row:tt,input:at,val:xt}=K(it,If(Ce),ve[Ce.index]??0,ht),Ft=()=>xt.textContent=Wh(Ce,ve[Ce.index]??0);at.addEventListener("input",()=>{ve[Ce.index]=pE(Ce,Number(at.value)),Ft(),G()},_),Ft(),We.push({c:Ce,input:at,val:xt}),ye.append(tt)}const ze=Et("button","mdl-mini",d("mdl.resetControllers"));return ze.type="button",ze.addEventListener("click",()=>{const Ce=Zc(Q);for(const it of We)ve[it.c.index]=Ce[it.c.index]??0,it.input.value=String(ve[it.c.index]),it.val.textContent=Wh(it.c,ve[it.c.index]??0);G()},_),ye.append(ze),me}function de(){R.replaceChildren();const me=qh(f.sequence_info[x]?.blends??1,f.seq_details?.[x]);if(R.hidden=me.length===0,me.length===0)return;const{root:ye,body:We}=I(d("mdl.blends"),d("mdl.blendsHint",f.sequence_info[x]?.blends??1));for(const ze of me){const Ce=me.length>1?d("mdl.blendN",ze.which+1):d("mdl.blend"),{row:it,input:ht,val:tt}=K(we(Ce,ze),255,W[ze.which]),at=()=>tt.textContent=Re(ze,W[ze.which]);ht.addEventListener("input",()=>{W[ze.which]=Number(ht.value),at(),G()},_),at(),We.append(it)}R.append(ye)}function we(me,ye){return ye.axis?`${me} (${ye.axis})`:me}function Re(me,ye){if(!me.axis)return String(ye);const We=Math.round(mE(me,ye));return me.axis.endsWith("r")?`${We}°`:String(We)}function Ee(){const me=f.seq_details?.[x],ye=qh(f.sequence_info[x]?.blends??1,me);W[0]=0,W[1]=0;for(const We of ye)W[We.which]=gE(me,We)}function Ae(){if(Z.length===0&&ie.length===0)return null;const{root:me,body:ye}=I(d("mdl.overlays")),We=(ze,Ce,it)=>{const ht=Et("label","mdl-check"),tt=Et("input");return tt.type="checkbox",tt.checked=Ce(),tt.addEventListener("change",()=>{it(tt.checked),ee&&M&&!M.hitboxes?Ye(x,!1):Xe(C)},_),ht.append(tt,Et("span",void 0,ze)),ye.append(ht),ht};if(Z.length>0){We(d("mdl.hitboxes",Z.length),()=>ee,Ce=>ee=Ce);const ze=Et("div","mdl-legend");for(const Ce of[...new Set(le)].sort((it,ht)=>it-ht)){const it=Et("span","mdl-chip",String(Ce));it.style.borderColor=`#${kf(Ce).toString(16).padStart(6,"0")}`,it.title=Ke(Ce),ze.append(it)}ye.append(ze)}return ie.length>0&&We(d("mdl.attachments",ie.length),()=>N,ze=>N=ze),me}function Ke(me){return me>=0&&me<=7?d(`mdl.hitgroup${me}`):d("mdl.hitgroupN",me)}function je(){b.replaceChildren(),l.replaceChildren(),Y=[];const me=f.seq_details?.[x]?.events??[];if(b.hidden=me.length===0,me.length===0)return;const ye=f.sequence_info[x]?.frames??0,{root:We,body:ze}=I(d("mdl.events",me.length)),Ce=Et("ul","mdl-ev-list");for(const it of me){const ht=Et("li"),tt=Et("button","mdl-ev");tt.type="button";const at=it.name??`#${it.event}`;tt.title=`${d("mdl.eventId",it.event)} · ${d(it.side==="client"?"mdl.eventClient":"mdl.eventServer")}`,tt.append(Et("span","mdl-ev-frame",d("mdl.eventFrame",it.frame)),Et("span","mdl-ev-name",at)),it.options&&tt.append(Et("span","mdl-ev-opt",it.options)),tt.addEventListener("click",()=>lt(it.frame),_),ht.append(tt),Ce.append(ht),Y.push({frame:it.frame,row:tt});const xt=Et("span","frame-tick");xt.title=`${d("mdl.eventFrame",it.frame)} · ${at}`;const Ft=ME(it.frame,ye)/100;xt.style.left=`calc(${Ft} * (100% - 14px) + 7px)`,l.append(xt)}ze.append(Ce),b.append(We)}function lt(me){M&&(ue(!1),C=Math.max(0,Math.min(me,M.frames-1)),Fe())}function q(me){for(const ye of Y)ye.row.classList.toggle("now",ye.frame===me)}function Te(){const me=f.warnings??[];if(me.length===0&&!f.external_textures)return null;const ye=Et("div","mdl-notes");if(f.external_textures&&ye.append(Et("p","mdl-note",d("mdl.externalTextures"))),me.length>0){const We=Et("details","mdl-warn");We.append(Et("summary",void 0,d("mdl.warnings",me.length)));const ze=Et("ul");for(const Ce of me)ze.append(Et("li",void 0,Ce));We.append(ze),ye.append(We)}return ye}function ge(){const me=[he(),Me(),oe(),Ae()];de(),je();const ye=Te();m.replaceChildren(...me.filter(We=>We!==null),R,b,...ye?[ye]:[]),m.hidden=m.children.length===0||[...m.children].every(We=>We.hidden)}function Ie(me){$=requestAnimationFrame(Ie);const ye=Math.min((me-V)/1e3,.1);if(V=me,!T||!M||M.frames<2)return;const We=M.frames-1;C+=ye*M.fps*D,M.looping?C%=We:C>=We&&(C=We,ue(!1)),Fe()}function Ne(me){x=me,Ee(),de(),je(),m.hidden=[...m.children].every(ye=>ye.hidden),Ye(me,!0)}s.replaceChildren(),f.sequence_info.forEach((me,ye)=>s.append(new Option(me.name||d("mdl.seqN",ye),String(ye)))),s.addEventListener("change",()=>Ne(Number(s.value)),_),a.addEventListener("click",()=>{M&&(!T&&!M.looping&&C>=M.frames-1&&(C=0),ue(!T))},_),r.addEventListener("input",()=>{ue(!1),C=Number(r.value),Fe()},_),c.value="1",c.addEventListener("change",()=>D=Number(c.value)||1,_),h.replaceChildren(),f.skin_families.forEach((me,ye)=>h.append(new Option(d("mdl.skinN",ye+1),String(ye)))),u.hidden=f.skin_families.length<2;function xe(me){B=me,k=f.skin_families[me]??[],h.value=String(me),n.setTextureMap(k),X?.setSkin(me)}h.addEventListener("change",()=>xe(Number(h.value)),_);const qe=u.closest(".res-viewer-wrap");qe&&(X=QE({viewer:n,anchor:qe,model:()=>f,skin:()=>B,setSkin:xe,loadVariant:(me,ye)=>dt("load_model",{path:t,body:Jh(F,j),top:me,bottom:ye})}));const Ge=new MutationObserver(()=>{ge(),ue(T),M&&(p.textContent=M.looping?d("mdl.loop"):d("mdl.once"))});return Ge.observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]}),_e(!1),ue(!1),o.textContent="–",p.textContent="",Ee(),ge(),f.sequence_info.length>0&&Ye(0,!0),$=requestAnimationFrame(Ie),{dispose(){v.abort(),X?.dispose(),X=null,Ge.disconnect(),G.cancel(),be.cancel(),cancelAnimationFrame($),U++,O++,m.replaceChildren(),m.hidden=!0,l.replaceChildren()}}}const iT=30,tp=new Map;function sT(n){let e=tp.get(n);return e||tp.set(n,e={dir:null,query:"",selected:null}),e}function aT(){return`
    <div class="res-viewer-toolbar" id="res-viewer-toolbar" hidden>
      <label class="chk-seq">
        <span>${y(d("mdl.sequence"))}</span>
        <select id="res-sequence"></select>
      </label>
      <button id="res-play" type="button">${y(d("mdl.play"))}</button>
      <span class="frame-track">
        <input id="res-frame" type="range" min="0" max="0" step="1" value="0" aria-label="${y(d("mdl.frame"))}" />
        <span id="res-frame-ticks" class="frame-ticks" aria-hidden="true"></span>
      </span>
      <span id="res-frame-label" class="hintc">–</span>
      <label class="chk-seq">
        <span>${y(d("mdl.speed"))}</span>
        <select id="res-speed">
          <option value="0.25">0,25×</option>
          <option value="0.5">0,5×</option>
          <option value="1" selected>1×</option>
          <option value="2">2×</option>
        </select>
      </label>
      <label class="chk-seq" id="res-skin-wrap" hidden>
        <span>${y(d("mdl.skin"))}</span>
        <select id="res-skin"></select>
      </label>
      <span id="res-anim-note" class="hintc"></span>
    </div>
    <div class="res-viewer-body">
      <div class="res-viewer3d" id="res-viewer3d"></div>
      <aside class="res-panel" id="res-panel" hidden aria-label="${y(d("mdl.panelAria"))}"></aside>
    </div>`}function np(n,e){if(ct.loading)return n.innerHTML=Pn(d("exp.files.loading")),()=>{};if(ct.error)return n.innerHTML=Dn(ct.error),()=>{};if(!ct.listing)return n.innerHTML=Mn(d("skins.needFolder")),()=>{};const t=kd(ss(),e.scope);if(!t.length)return n.innerHTML=Mn(e.scope?d(`skins.none.${e.scope}`):d("mdl.noneFound")),()=>{};const i=e.scope??"all",s=sT(i),a=jw(t),r=[...a.keys()];(!s.dir||!a.has(s.dir))&&(s.dir=r[0]??null),n.innerHTML=`
    <div class="skins-models">
      <div class="exp-filters">
        <input type="search" class="m-query" placeholder="${y(d("skins.search"))}" aria-label="${y(d("skins.search"))}" autocomplete="off" value="${y(s.query)}" />
        <span class="m-count dim" aria-live="polite"></span>
      </div>
      <div class="res-layout">
        <div class="res-col" id="res-dirs" aria-label="${y(d("skins.dirsAria"))}"></div>
        <div class="res-col" id="res-files" aria-label="${y(d("skins.listAria"))}"></div>
        <div class="res-viewer-wrap">${aT()}</div>
      </div>
    </div>`;const o=T=>n.querySelector(T),l=o("#res-dirs"),c=o("#res-files"),u=o(".m-count"),h=o(".m-query"),p=o("#res-viewer3d"),m=o("#res-viewer-toolbar");function v(){l.replaceChildren();for(const T of r){const D=document.createElement("button");D.type="button",D.className="res-item",D.classList.toggle("active",!h.value.trim()&&T===s.dir);const x=T||d("skins.rootDir");D.textContent=`${x} (${a.get(T).length})`,D.title=T,D.addEventListener("click",()=>{s.dir=T,h.value="",s.query="",v(),E()}),l.append(D)}}let _=null,g=0;const f=Ho({host:c,rowHeight:iT,ariaLabel:d("skins.listAria"),render:T=>{const D=document.createElement("div");D.className=`frow${di(T)===s.selected?" selected":""}`;const x=Ri(T.path);return D.innerHTML=`${tr("model")}<span class="fname"><b>${y(T.name)}</b>${x?`<small>${y(x)}</small>`:""}</span>${zo(T.layer)}<span class="fsize">${y(an(T.size))}</span>`,D},onSelect:T=>void M(T)});function w(){const T=s.query.trim();return T?t.filter(D=>Bo(D,T)):a.get(s.dir??"")??[]}function E(){const T=w();f.setItems(T),u.textContent=T.length?d("skins.count",T.length.toLocaleString(d("locale")),t.length.toLocaleString(d("locale"))):d("skins.noMatch");const D=T.findIndex(x=>di(x)===s.selected);D>=0&&f.setActive(D)}async function M(T){s.selected=di(T);const D=ua(T);if(!D){_?.(),_=null,p.innerHTML=Mn(d("exp.view.model.inPak"));return}const x=++g;_?.(),_=null,m.hidden=!0,p.innerHTML=Pn(d("mdl.decoding"));try{const S=await dt("load_model",{path:D});if(x!==g)return;p.replaceChildren();const L=tT(p,S,D);_=()=>L.dispose(),m.hidden=S.sequences.length===0}catch(S){if(x!==g)return;p.innerHTML=Dn(String(S))}}let C=0;if(h.addEventListener("input",()=>{window.clearTimeout(C),C=window.setTimeout(()=>{s.query=h.value,v(),E()},120)}),v(),E(),s.selected){const T=t.find(D=>di(D)===s.selected);T&&M(T)}return()=>{window.clearTimeout(C),g++,_?.(),f.dispose()}}function rT(){const n=Qw(ss());return{all:kd(ss(),null).length,...n}}const Pa=[...Id,"models","wad","images","sprites","audio","maps","data","files"],ip={images:"image",sprites:"sprite",audio:"sound",maps:"map",data:"data"},oT={p:"skins.tab.p",v:"skins.tab.v",w:"skins.tab.w",tr:"skins.tab.tr",ct:"skins.tab.ct",zombie:"skins.tab.zombie",models:"skins.tab.models",wad:"exp.tab.wad",images:"exp.tab.images",sprites:"exp.tab.sprites",audio:"exp.tab.audio",maps:"exp.tab.maps",data:"exp.tab.data",files:"exp.tab.files"},lT={p:"M12 3l8 4.5v9L12 21l-8-4.5v-9z",v:"M12 3l8 4.5v9L12 21l-8-4.5v-9z",w:"M12 3l8 4.5v9L12 21l-8-4.5v-9z",tr:"M12 3l8 4.5v9L12 21l-8-4.5v-9z",ct:"M12 3l8 4.5v9L12 21l-8-4.5v-9z",zombie:"M12 3l8 4.5v9L12 21l-8-4.5v-9z",models:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",wad:"M4 4h16v16H4zM4 12h16M12 4v16",images:"M4 5h16v14H4zM20 16l-5-5-8 8",sprites:"M12 3l2.5 6 6.5.5-5 4.3 1.6 6.4L12 17l-5.6 3.2L8 13.8 3 9.5 9.5 9z",audio:"M4 10v4M8 6v12M12 3v18M16 8v8M20 11v2",maps:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14",data:"M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6",files:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"},sp={p:"skins.group.models",wad:"skins.group.media",maps:"skins.group.data"};function ap(n){return n==="models"||Id.includes(n)}function cT(n,e){let t="p",i=!1,s=!1,a=null;function r(){n.innerHTML=`
      <div class="exp-toolbar">
        <button type="button" class="exp-pick">${y(d("exp.pick"))}</button>
        <button type="button" class="ghost2 exp-reload" ${ct.modRoot?"":"disabled"}>${y(d("exp.reload"))}</button>
        <span class="exp-root dim" title="${y(ct.modRoot??"")}"></span>
        <span class="exp-sum dim" role="status"></span>
      </div>
      <nav class="seg exp-tabs skins-tabs" role="tablist" aria-label="${y(d("skins.tabsAria"))}">
        ${Pa.map(m=>`${sp[m]?`<div class="tabs-group" role="presentation">${y(d(sp[m]))}</div>`:""}<button type="button" role="tab" id="skins-tab-${m}" data-tab="${m}" aria-controls="skins-pane"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${lT[m]}"/></svg><span class="tab-label">${y(d(oT[m]))}</span>${ap(m)||ip[m]?'<span class="tab-count dim" aria-hidden="true"></span>':""}</button>`).join("")}
      </nav>
      <div class="exp-pane" id="skins-pane" role="tabpanel"></div>`,n.querySelector(".exp-pick").addEventListener("click",async()=>{const m=await $w();m&&(s=!0,await Xc(m))}),n.querySelector(".exp-reload").addEventListener("click",()=>void Hw());for(const m of n.querySelectorAll("[data-tab]"))m.addEventListener("click",()=>h(m.dataset.tab));o(),c()}function o(){const m=n.querySelector(".exp-root"),v=n.querySelector(".exp-sum"),_=n.querySelector(".exp-reload");if(!m||!v)return;m.textContent=ct.modRoot??d("exp.noFolder"),m.title=ct.modRoot??"",_&&(_.disabled=!ct.modRoot||ct.loading);const g=ct.listing;if(ct.loading)v.textContent=d("exp.files.loading");else if(g){const f=g.entries.reduce((E,M)=>E+M.size,0),w=[d("exp.sum",g.entries.length.toLocaleString(d("locale")),an(f))];g.valve_root&&w.push(d("exp.sum.valve",g.valve_root)),v.textContent=w.join(" · ")}else v.textContent="";l()}function l(){if(!ct.listing)return;const m=rT();for(const v of n.querySelectorAll("[data-tab]")){const _=v.dataset.tab,g=v.querySelector(".tab-count");if(!g)continue;const f=ip[_],w=f?jS(f):_==="models"?m.all:ap(_)?m[_]:0;g.textContent=w?w.toLocaleString(d("locale")):""}}function c(){for(const m of n.querySelectorAll("[data-tab]")){const v=m.dataset.tab===t;m.classList.toggle("active",v),m.setAttribute("aria-selected",String(v)),m.tabIndex=v?0:-1,v&&m.scrollIntoView?.({block:"nearest",inline:"nearest"})}}function u(){if(a?.(),a=null,!i)return;const m=n.querySelector("#skins-pane");if(!m)return;m.setAttribute("aria-labelledby",`skins-tab-${t}`),m.replaceChildren();const v=_=>{dE(_),h("wad")};switch(t){case"wad":a=uE(m);break;case"images":a=aE(m,{gotoWad:v,gotoResources:()=>h("models")});break;case"maps":a=rE(m,{gotoWad:v,gotoResources:()=>h("models")});break;case"data":a=oE(m,{gotoWad:v,gotoResources:()=>h("models")});break;case"sprites":a=nE(m);break;case"audio":a=sE(m);break;case"files":a=JS(m,{gotoWad:v,gotoResources:()=>h("models")});break;case"models":a=np(m,{scope:null});break;default:a=np(m,{scope:t});break}}function h(m){t=m,c(),u()}n.addEventListener("keydown",m=>{const v=m.target,_=m.key==="ArrowRight"||m.key==="ArrowDown",g=m.key==="ArrowLeft"||m.key==="ArrowUp";if(!v.matches?.("[data-tab]")||!_&&!g)return;m.preventDefault();const f=Pa[(Pa.indexOf(t)+(_?1:Pa.length-1))%Pa.length];h(f),n.querySelector(`#skins-tab-${f}`)?.focus()}),zw(()=>{o(),u()});function p(){const m=e.getLastDir();return m?xf(m):null}return r(),{show(){i=!0;const m=p();!s&&m&&m!==ct.modRoot?Xc(m):u()},hide(){i=!1,a?.(),a=null},refreshLanguage(){r(),u()},select:h}}const Xi=document.querySelector("#gallery"),Qc=document.querySelector("#status"),ys=document.querySelector("#search"),Ui=document.querySelector("#mode-filter"),ed=document.querySelector("#sev-filter"),Ka=document.querySelector("#rule-filter"),Za=document.querySelector("#tag-filter"),Ms=document.querySelector("#fav-only"),rp=document.querySelector("#sort"),Of=document.querySelector("#pick"),yo=document.querySelector("#compare"),Bf=document.querySelector("#audit"),Od=document.querySelector("#lang-toggle"),Mo=document.querySelector("#theme-toggle"),zf=document.querySelector("#update-toggle"),so=document.querySelector("#slots"),ir=document.querySelector("#drawer"),Ja=document.querySelector("#drawer-body"),Bd=document.querySelector("#scrim"),Hf=document.querySelector("#close-drawer"),$f=document.querySelector("#nav-maps"),Vf=document.querySelector("#nav-skins"),zd=document.querySelector("#map-controls"),dT=document.querySelector("#hero"),uT=document.querySelector("#hero-stats"),wo=document.querySelector("#mode-chips"),Gf=document.querySelector("#skins"),Wf=document.querySelector("#claude"),qf=document.querySelector("#nav-claude");let td=null;const Cn={...dp},Bn=[];let Yi=null;function zn(n,e="info"){Qc.textContent=n,Qc.dataset.tone=e}function hT(){return window.matchMedia?.("(prefers-color-scheme: light)").matches?"light":"dark"}function Hd(n){document.documentElement.dataset.theme=n,Mo.textContent=n==="dark"?"☾":"☀",Mo.setAttribute("aria-label",d("tools.theme"))}function Xf(){wm(),Od.textContent=ra().toUpperCase(),jf(),Wd(),$o(),Hd(document.documentElement.dataset.theme||"dark"),Ms.title=d("filter.fav"),In(),$d(),Yi&&!ir.hidden&&Kf(),nd.refreshLanguage(),id.refreshLanguage()}function pT(){return Tm(vn,Cn,St.annotations,St.slots,n=>qn(n.mode))}const Yf=new IntersectionObserver(n=>{for(const e of n){if(!e.isIntersecting)continue;const t=e.target;Yf.unobserve(t);const i=t.dataset.path,s=t.querySelector(".thumb");!i||!s||s.dataset.loaded||(s.dataset.loaded="1",dt("map_thumbnail",{path:i}).then(a=>{s.innerHTML=a}).catch(a=>{s.classList.add("thumb-error"),s.textContent=String(a)}))}},{rootMargin:"300px"});function $d(){yo.disabled=Bn.length!==2,yo.textContent=Bn.length?d("compare.buttonN",Bn.length):d("compare.button")}function fT(n,e){const t=Bn.indexOf(n.path);e&&t<0?(Bn.length===2&&Bn.shift(),Bn.push(n.path)):!e&&t>=0&&Bn.splice(t,1),$d();for(const i of Xi.querySelectorAll(".cmp-check"))i.checked=Bn.includes(i.closest(".card").dataset.path)}function mT(){const n=vn.length;let e=0,t=0;for(const r of vn){const o=Wl(r,St.slots);o.some(l=>l.severity==="critical")?e++:o.length&&t++}const i=n-e-t,s=n?Math.round(i/n*100):0,a=189*(1-s/100);uT.innerHTML=n?`<div class="stat"><strong>${n}</strong><span>${y(d("hero.maps"))}</span></div>
       <div class="stat crit"><strong>${e}</strong><span>${y(d("hero.critical"))}</span></div>
       <div class="stat warn"><strong>${t}</strong><span>${y(d("hero.warn"))}</span></div>
       <div class="ringcard">
         <svg class="ring" viewBox="0 0 70 70" aria-hidden="true"><defs><linearGradient id="obs-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#38d9c3"/><stop offset="1" stop-color="#f6b93b"/></linearGradient></defs><circle class="bg" cx="35" cy="35" r="30"/><circle class="fg" cx="35" cy="35" r="30" style="--ring-off:${a.toFixed(1)}"/></svg>
         <div><strong>${s}%</strong><span>${y(d("hero.healthy"))}</span></div>
       </div>`:""}function gT(){const n=new Map;for(const i of vn)n.set(i.mode,(n.get(i.mode)??0)+1);const e=Array.from(Ui.options).filter(i=>i.value),t=(i,s,a)=>`<button type="button" class="mchip" data-mode="${y(i)}" aria-pressed="${Ui.value===i}">${y(s)} <b>${a}</b></button>`;wo.innerHTML=vn.length?t("",d("filter.mode.all"),vn.length)+e.map(i=>t(i.value,i.textContent??i.value,n.get(i.value)??0)).join(""):"",wo.hidden=!vn.length||zd.hidden}wo.addEventListener("click",n=>{const e=n.target.closest(".mchip");e&&(Ui.value=e.dataset.mode??"",Ui.dispatchEvent(new Event("change")))});function In(){const n=pT();if(mT(),gT(),Xi.replaceChildren(),!vn.length){Xi.innerHTML=`<p class="empty">${d("gallery.empty")}</p>`;return}if(!n.length){Xi.innerHTML=`<p class="empty">${y(d("gallery.noMatch"))}</p>`;return}for(const t of n){const i=Wl(t,St.slots),s=wi(t),a=document.createElement("article");a.className=n.length>=5&&!Xi.children.length?"card feat":"card",a.style.setProperty("--i",String(Math.min(Xi.children.length,14))),a.dataset.path=t.path,i.length&&(a.dataset.problem=i.some(o=>o.severity==="critical")?"critical":"warn"),a.innerHTML=`
      <div class="card-open" role="button" tabindex="0" aria-label="${y(d("card.open",t.name))}">
        <div class="thumb"><div class="spinner"></div></div>
        <div class="meta">
          <div class="row">
            <h2>${y(t.name)}</h2>
            <span class="chip mode-${t.mode}">${y(qn(t.mode))}</span>
          </div>
          ${t.title?`<p class="title">${y(t.title)}</p>`:""}
          <dl class="facts">
            <div><dt>${y(d("card.spawns"))}</dt><dd>${t.ct_spawns} CT · ${t.t_spawns} T</dd></div>
            <div><dt>${y(d("card.entities"))}</dt><dd>${t.entity_count}</dd></div>
            <div><dt>${y(d("card.file"))}</dt><dd>${Gn(t.file_size)}</dd></div>
          </dl>
          ${i.length?`<ul class="flags">${i.map(o=>`<li class="${o.severity}">${y(sd(o.id))}</li>`).join("")}</ul>`:""}
          ${s.tags.length?`<ul class="card-tags">${s.tags.map(o=>`<li>${y(o)}</li>`).join("")}</ul>`:""}
        </div>
      </div>
      <div class="card-tools">
        <label class="cmp-label" title="${y(d("card.compare"))}">
          <input type="checkbox" class="cmp-check" aria-label="${y(d("card.compareAria",t.name))}" ${Bn.includes(t.path)?"checked":""} />
        </label>
        <button class="fav-btn" aria-pressed="${s.favorite}" aria-label="${y(d("note.favorite"))}" title="${y(d("note.favorite"))}">${s.favorite?"★":"☆"}</button>
      </div>`;const r=a.querySelector(".card-open");r.addEventListener("click",()=>So(t,r)),r.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),So(t,r))}),a.querySelector(".cmp-check").addEventListener("change",o=>fT(t,o.target.checked)),a.querySelector(".fav-btn").addEventListener("click",async()=>{await Da(t,{favorite:!wi(t).favorite}),In(),$o()}),Xi.append(a),Yf.observe(a)}const e=n.filter(t=>Wl(t,St.slots).length).length;zn(e?d("status.count.problems",n.length,vn.length,e):d("status.count",n.length,vn.length))}let ao=0;async function So(n,e){const t=++ao;td=e??document.activeElement,ir.hidden=!1,Bd.hidden=!1,Ja.innerHTML=`<div class="loading">${y(d("detail.reading",n.name))}</div>`,document.addEventListener("keydown",Zf),Hf.focus();try{const i=await dt("map_detail",{path:n.path,slots:St.slots});if(t!==ao)return;Yi={map:n,detail:i},Kf()}catch(i){if(t!==ao)return;Ja.innerHTML=`<div class="loading error">${y(String(i))}</div>`}}function Kf(){Yi&&(vf(),Ja.innerHTML=uw(Yi.detail,Yi.map),hw(Ja,Yi.detail,Yi.map,{slots:St.slots,setStatus:zn,onAnnotationChange:()=>{In(),$o()}}))}function Zf(n){cd()||od(ir,n)}function Vd(){ao++,vf(),Yi=null,ir.hidden=!0,Bd.hidden=!0,Ja.replaceChildren(),document.removeEventListener("keydown",Zf),td?.focus(),td=null}async function Jf(n){zn(d("status.reading",n));try{Bm(await dt("scan_maps",{dir:n})),St.last_dir=n,await fa(),Bn.length=0,$d(),jf(),Wd(),$o(),In()}catch(e){zn(String(e),"error")}}function Gd(n,e,t){const i=n.value;n.replaceChildren(new Option(e[1],e[0]));for(const[s,a]of t)n.append(new Option(a,s));n.value=t.some(([s])=>s===i)?i:""}function jf(){const n=new Map;for(const e of vn)n.set(e.mode,qn(e.mode));Gd(Ui,["",d("filter.mode.all")],[...n].sort((e,t)=>e[1].localeCompare(t[1]))),Cn.mode=Ui.value}function Wd(){const n=Sm(vn,St.slots).map(e=>[e,sd(e)]);Gd(Ka,["",d("filter.rule.any")],n.sort((e,t)=>e[1].localeCompare(t[1]))),Cn.rule=Ka.value}function $o(){const n=Em(St.annotations).map(e=>[e,e]);Gd(Za,["",d("filter.tag.any")],n),Cn.tag=Za.value}function Ki(n){const e=n==="maps",t=n==="skins",i=n==="claude";for(const[s,a]of[[$f,e],[Vf,t],[qf,i]])s.classList.toggle("active",a),s.setAttribute("aria-pressed",String(a));zd.hidden=!e,dT.hidden=!e,wo.hidden=!e||!vn.length,Xi.hidden=!e,Qc.hidden=!e,Gf.hidden=!t,Wf.hidden=!i,t?nd.show():nd.hide(),i?id.show():id.hide()}const nd=cT(Gf,{getLastDir:()=>St.last_dir}),id=Gw(Wf,{getLastDir:()=>St.last_dir});$f.addEventListener("click",()=>Ki("maps"));Vf.addEventListener("click",()=>Ki("skins"));qf.addEventListener("click",()=>Ki("claude"));Of.addEventListener("click",async()=>{const n=await pa({directory:!0,multiple:!1,title:d("pick.title")});typeof n=="string"&&await Jf(n)});so.addEventListener("change",async()=>{const n=Number.parseInt(so.value,10);St.slots=Number.isFinite(n)?Math.min(128,Math.max(2,n)):32,so.value=String(St.slots),await fa(),Wd(),In()});let op=0;ys.addEventListener("input",()=>{window.clearTimeout(op),op=window.setTimeout(()=>{Cn.query=ys.value,In()},120)});Ui.addEventListener("change",()=>{Cn.mode=Ui.value,In()});ed.addEventListener("change",()=>{Cn.severity=ed.value,In()});Ka.addEventListener("change",()=>{Cn.rule=Ka.value,In()});Za.addEventListener("change",()=>{Cn.tag=Za.value,In()});rp.addEventListener("change",()=>{Cn.sort=rp.value,In()});Ms.addEventListener("click",()=>{Cn.favoritesOnly=!Cn.favoritesOnly,Ms.setAttribute("aria-pressed",String(Cn.favoritesOnly)),Ms.textContent=Cn.favoritesOnly?"★":"☆",In()});yo.addEventListener("click",()=>{const[n,e]=Bn.map(t=>vn.find(i=>i.path===t));n&&e&&Wm(n,e,St.slots)});Bf.addEventListener("click",()=>{if(!St.last_dir){zn(d("audit.needFolder"),"error");return}Vm(St.last_dir,St.slots,n=>{const e=vn.find(t=>t.path===n);e&&So(e)},zn)});async function Qf(){const n=ra()==="pt"?"en":"pt";St.lang=n,cp(n),Xf(),await fa()}Od.addEventListener("click",()=>void Qf());async function em(){const n=document.documentElement.dataset.theme==="light"?"dark":"light";St.theme=n,Hd(n),await fa()}Mo.addEventListener("click",()=>void em());let tm=null;fp().then(n=>{document.querySelector("#app-version").textContent=`v${n}`});document.querySelector("#settings-btn").addEventListener("click",()=>void xp({toggleLang:Qf,toggleTheme:em,setAutoUpdate:async n=>{St.auto_update=n,await fa()},autoUpdate:()=>St.auto_update,isDark:()=>document.documentElement.dataset.theme!=="light",langLabel:()=>ra()==="pt"?"Português":"English",known:()=>tm,setStatus:zn}));async function nm(n){n&&zn(d("update.checking"));try{const e=await hp();if(tm=e.available?e:null,!e.available){n&&zn(d("update.upToDate",e.current));return}if(!n){zn(d("update.available",e.latest));return}const t=e.notes?`

${e.notes}`:"";if(!await cm(d("update.confirm",e.latest,t),{title:d("update.title"),kind:"info"}))return;zn(d("update.installing",e.latest));const s=await mp(a=>{const r=gp(a);zn(a.done?d("update.verifying"):d("update.downloading",e.latest,r===null?"":`${r}%`))});try{await pp()}finally{s()}}catch(e){n&&zn(d("update.failed",String(e)),"error")}}zf.addEventListener("click",()=>void nm(!0));setTimeout(()=>{St.auto_update&&nm(!1)},8e3);Hf.addEventListener("click",Vd);Bd.addEventListener("click",Vd);Om();document.addEventListener("keydown",n=>{n.key==="Escape"&&!cd()&&!ir.hidden&&!sm.isOpen()&&Vd()});function im(){const{body:n}=Qa(d("sc.title")),e=[["Ctrl/⌘ + K",d("sc.palette")],["/",d("sc.palette")],["↑ ↓ Enter",d("sc.arrows")],["F",d("sc.search")],["?",d("sc.help")],["Esc",d("sc.esc")]];n.innerHTML=`<dl class="shortcuts">${e.map(([t,i])=>`<dt><kbd>${y(t)}</kbd></dt><dd>${y(i)}</dd>`).join("")}</dl><p class="dim">${y(d("sc.view3d"))}</p>`}function vT(){const n=(t,i,s,a="")=>({id:t,label:i,group:"action",keywords:a,run:s}),e=[n("go-maps",d("pal.go.maps"),()=>Ki("maps")),n("go-skins",d("pal.go.skins"),()=>Ki("skins"),"mdl wad spr sprite sound audio modelo skin textura"),n("go-claude",d("pal.go.claude"),()=>Ki("claude"),d("pal.go.claude.kw")),n("focus-search",d("pal.focusSearch"),()=>{Ki("maps"),ys.focus(),ys.select()}),n("audit",d("pal.audit"),()=>Bf.click()),n("pick",d("pal.pick"),()=>Of.click()),n("theme",d("pal.theme"),()=>Mo.click(),d("pal.theme.kw")),n("lang",d("pal.lang"),()=>Od.click(),d("pal.lang.kw")),n("update",d("pal.update"),()=>zf.click()),n("favs",d("pal.favs"),()=>Ms.click()),n("clear",d("pal.clear"),()=>{Object.assign(Cn,dp),ys.value="";for(const t of[Ui,ed,Ka,Za])t.value="";Ms.setAttribute("aria-pressed","false"),Ms.textContent="☆",In()}),n("shortcuts",d("pal.shortcuts"),im,"help ajuda ? keys teclas")];Bn.length===2&&e.push(n("compare",d("pal.compare"),()=>yo.click()));for(const t of vn)e.push({id:`map:${t.path}`,label:t.name,hint:[t.title,qn(t.mode)].filter(Boolean).join(" · "),group:"map",keywords:t.path,run:()=>(Ki("maps"),So(t))});return e}const sm=fw(vT,document.querySelector("#palette-btn"));document.addEventListener("keydown",n=>{const e=n.target;e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"||e.isContentEditable)||n.ctrlKey||n.metaKey||n.altKey||sm.isOpen()||cd()||(n.key==="?"?(n.preventDefault(),im()):n.key.toLowerCase()==="f"&&!zd.hidden&&(n.preventDefault(),ys.focus(),ys.select()))});(async()=>{try{zm(await dt("load_settings"))}catch{}cp(ym(St.lang,navigator.language)),Hd(St.theme??hT()),so.value=String(St.slots),Xf(),St.last_dir?await Jf(St.last_dir):In()})();
