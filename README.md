# Véu das Cinzas

Roguelike 3D de masmorra, fantasia sombria, câmera isométrica em perspectiva. Roda no navegador (computador e celular), em JavaScript com three.js, sem servidor e sem APIs pagas.

**Estado atual: jogo completo do menu aos créditos, com história, cinco guardiões e três finais.** Veja `PROGRESSO.md` e `CREDITOS.md`.

## Jogar

- `dist/VeuDasCinzas.html`: arquivo único, abra com dois cliques. Funciona sem internet.
- `dist/web/`: mesma coisa em arquivos separados, para hospedar (GitHub Pages, por exemplo).
- **Windows:** o zip pronto passa do limite de arquivo do GitHub, então não fica nesta pasta. Monte com `tools/desktop.py` (abaixo) ou use o zip entregue: extraia tudo e abra `Veu das Cinzas.exe`. F11 alterna a tela cheia.

| Ação | Teclado | Celular |
|---|---|---|
| Andar | setas | alavanca à esquerda |
| Bater (segurar repete) | Espaço (ou A) | espada |
| Golpe pesado | S | martelo |
| Rolar | Shift (ou D) | pegadas |
| Defender (aparar no instante certo) | Ctrl | escudo |
| Habilidades | Z X C V (ou 1 a 4) | 4 botões |
| Frasco / item | F / R | frasco / coração |
| Travar mira | Q | automático |
| Interagir | E | toque no aviso |
| Mochila / ficha | Tab / N | mochila |
| Pausa e opções | Esc | mochila, aba Controles |

O mouse é opcional: clique ataca na direção do cursor, botão direito defende. A roda do mouse ou as teclas − e + mudam a distância da câmera.

## Montar

```
./build.sh                                   # junta src/ em dist/
python3 tools/gen_pack.py  <pasta do pacote>  # refaz src/10-pack.js
python3 tools/pack_textures.py <pasta do pacote>
python3 tools/pack_som.py <pasta dos sons>    # refaz src/08-amostras.js
```

Versão para Windows: baixe `electron-vXX-win32-x64.zip` das releases do Electron, salve como `win.zip` numa pasta, rode `npm i resedit` em outra e depois:

```
VEU_NM=<pasta do resedit> python3 tools/desktop.py <pasta do win.zip> <saida>
```

## Pastas

- `src/00` a `07`: jogo original (dados de classes e raças, combate, IA, itens, interface).
- `src/09-materiais.js`: mapas PBR de `dark_fantasy/materials`.
- `src/10-pack.js`: gerador de geometria do pacote v2, adaptado.
- `src/11-dark.js`: materiais envelhecidos, sombras das tochas, oclusão, gradação de cor.
- `src/12-actors.js`: personagens, armas e inimigos refinados, com pele articulada.
- `src/13-sala.js`: a cripta da tela inicial. `src/14-demo.js`: câmera, defesa, mouse e toque.
- `src/15-tinta.js`: material realista dos personagens (pele, pelo, tecido, metal, olho) e efeitos de habilidade. O nome do arquivo é antigo.
- `src/16-criaturas.js`: paletas dos heróis, inimigos e guardiões por bioma.
- `src/17-andares.js`: gerador de andares (traçado, biomas, luz, clima, peças, povoamento, mapa).
- `src/18-acampamento.js`: fome, cansaço, estresse, cozinha, sono, níveis, habilidades, gravação.
- `src/19-hud.js`: painel com globos, vigor, experiência e teclas.
- `src/21-bonecos.js`: corpos de heróis, raças, inimigos e guardiões.
- `src/22-regras.js`: vigor e desistência dos inimigos, dificuldade por andar, tentativas e desgaste da alma.
- `src/23-arte2d.js`: capa e retratos 2D em SVG.
- `src/08-amostras.js`: gravações CC0 de instrumentos e efeitos. `src/24-som.js`: trilha tocada em tempo real com elas.
- `src/25-quadros.js`: as 13 ilustrações da história. `src/26-historia.js`: cenas, falas, absorção dos guardiões, poderes, finais, menu, opções e créditos.
- `src/27-mente.js`: loucura (vultos, bordas, sussurros) e cozinha por qualidade.
- `src/28-itens.js`: 27 runas, comparação de itens e a barraca da Mirela.
- `src/29-jornada.js`: sala do sino, dicas, a cela (melhorias entre partidas) e equilíbrio.
- `src/30-rosto.js`: casca, rosto pintado, cabelo, barba, elmos e retratos das conversas.
- `desktop/`: janela da versão para Windows.
- `tests/`: `keys.py` (controles e fluxo), `bot2.py` (joga a descida inteira), `andares.py` e `passagem.py` (conferem os andares gerados), `shot.py` (prints), `som.py` (mede volume e brilho da trilha), `historia.py` (abertura, guardião, finais e créditos), `combos.py` (196 combinações e 27 runas), `medir.py` e `resumo.py` (jogam sozinhos e medem dificuldade, itens e economia).
- `docs/prints-jogo/`: prints reais desta etapa. `docs/prints-realistas/`, `docs/prints-bonecos/`, `docs/prints-andares/` e `docs/prints/`: etapas anteriores.

Autores e licenças de tudo que veio de fora: `CREDITOS.md`.
