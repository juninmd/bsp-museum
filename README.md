# <img src="public/icon.svg" width="36" align="absmiddle" alt="" /> bsp-museum

App de computador (e PWA no modo web) que transforma uma pasta de mapas de Half-Life e Counter-Strike 1.6 em uma galeria.
Cada `.bsp` vira um cartão com a planta baixa desenhada a partir do próprio arquivo, os dados do mapa e os problemas que
impedem uma partida de funcionar.

**[Baixar para Windows, Linux ou macOS](https://github.com/juninmd/bsp-museum/releases/latest)**

![Tour visual do bsp-museum: galeria escura, paleta de comandos, gaveta de detalhe, Claude Link e tema claro](prints/pr-web-polish/demo-walkthrough.gif)

| Desktop (escuro) | Desktop (claro) | Tablet | Mobile |
| :---: | :---: | :---: | :---: |
| ![Galeria no tema escuro](prints/pr-web-polish/desktop-dark.png) | ![Galeria no tema claro](prints/pr-web-polish/desktop-light.png) | ![Layout responsivo em tablet](prints/pr-web-polish/tablet-maps.png) | ![Layout responsivo no celular](prints/pr-web-polish/mobile-maps.png) |

## O que dá para fazer

**Ver o mapa antes de abrir o jogo.** A planta mostra as alturas e os pontos de nascimento. A vista 3D usa as texturas e
a luz do mapa, gira com o mouse e tem um modo para voar por dentro em primeira pessoa.

![Sala de um mapa em 3D, com texturas, luz e o marcador de uma entidade](prints/vista-3d.png)

**Descobrir por que um mapa não joga bem.** O diagnóstico aponta mapa `de_` sem alvo de bomba, time sem lugar para
nascer, jogador preso na parede, textura ou modelo que falta e vários outros casos, com o que fazer em cada um.

![Detalhe de um mapa com um ponto de nascimento dentro da parede](prints/detalhe.png)

**Revisar a pasta inteira de uma vez.** A auditoria passa por todos os mapas, encontra arquivos repetidos e exporta em
Markdown, CSV ou HTML.

![Auditoria de nove mapas com os achados de cada um](prints/auditoria.png)

E também:

- comparar dois mapas lado a lado;
- listar o que o jogador baixa em um servidor com FastDL;
- gerar o radar no estilo do CS e exportar a planta em SVG;
- navegar pelos modelos, sprites, sons, texturas e arquivos `.pak` do mod, na seção **Skins**;
- marcar favoritos, etiquetas e notas, em português ou inglês, com tema claro ou escuro;
- achar tudo com **Ctrl+K**.

Cada tela está explicada em [docs/funcionalidades.md](docs/funcionalidades.md).

## Começar

1. Baixe o instalador na [página de versões](https://github.com/juninmd/bsp-museum/releases/latest): `.exe` ou `.msi`
   no Windows, `.dmg` no macOS, `.deb`, `.rpm` ou `.AppImage` no Linux.
2. Abra o app e clique em **escolher pasta…**.
3. Aponte para a pasta com os `.bsp`, por exemplo `cstrike/maps`. As subpastas entram junto, e a escolha fica salva.

Para ver texturas e céu, deixe os mapas na pasta do jogo: o app procura os `.wad` e o `gfx/env` na pasta do mod. Os seus
arquivos não saem do computador.

## Usar com o Claude Code e outros agentes

O `bsp-museum-mcp` deixa um agente consultar o acervo: diagnóstico, entidades, texturas e até imagens renderizadas do
mapa. São 37 ferramentas, e o servidor não acessa a rede. Só a que gera o radar pode gravar arquivos, e apenas se você
liberar.

```bash
claude mcp add bsp-museum -- /caminho/bsp-museum-mcp serve --root /caminho/cstrike
```

O executável está na mesma página de versões. As outras formas de instalar e a lista de ferramentas estão em
[docs/MCP.md](docs/MCP.md).

## O que esperar

- Abre mapas GoldSrc (versão 30) e do Quake (versão 29). Mapas do Source, como os do CS:S, não abrem, e o app avisa.
- As regras de formato foram escritas a partir do SDK e do Xash3D e testadas com arquivos sintéticos. Parte delas ainda
  não foi comparada com o jogo.

A lista completa está em [Limitações](docs/formatos.md#limitações).

## Rodar a partir do código

Precisa de [Bun](https://bun.sh) e Rust (no Windows, com o toolchain MSVC). No Linux, também das bibliotecas do Tauri.

```bash
bun install
bun run app        # abre o app em modo de desenvolvimento
bun run test       # testes do frontend
```

Requisitos, arquitetura, testes do núcleo em Rust, CI e publicação estão em
[docs/desenvolvimento.md](docs/desenvolvimento.md). As regras para contribuir estão em [AGENTS.md](AGENTS.md).

| Documento | Conteúdo |
|---|---|
| [docs/funcionalidades.md](docs/funcionalidades.md) | Todas as telas, com capturas |
| [docs/formatos.md](docs/formatos.md) | Leitura de BSP e MDL, e limitações |
| [docs/MCP.md](docs/MCP.md) | Servidor MCP e exportação para agentes |
| [docs/desenvolvimento.md](docs/desenvolvimento.md) | Código, testes, CI e releases |
| [zp-replay/](zp-replay/README.md) | Prova de conceito que abre demos no navegador |
