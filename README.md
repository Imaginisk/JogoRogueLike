# Véu das Cinzas

Roguelike 3D de masmorra, fantasia sombria, câmera isométrica em perspectiva. Roda no navegador (computador e celular), em JavaScript com three.js, sem servidor e sem APIs pagas.

**Estado atual: descida completa de cinco andares, com acampamento entre eles.** Veja `PROGRESSO.md`.

## Jogar

- `dist/VeuDasCinzas.html`: arquivo único, abra com dois cliques. Funciona sem internet.
- `dist/web/`: mesma coisa em arquivos separados, para hospedar (GitHub Pages, por exemplo).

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

O mouse é opcional: clique ataca na direção do cursor, botão direito defende. A roda do mouse ou as teclas − e + mudam a distância da câmera.

## Montar

```
./build.sh                                   # junta src/ em dist/
python3 tools/gen_pack.py  <pasta do pacote>  # refaz src/10-pack.js
python3 tools/pack_textures.py <pasta do pacote>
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
- `src/24-som.js`: trilha gerada em tempo real e efeitos sonoros.
- `tests/`: `keys.py` (controles e fluxo), `bot2.py` (joga a descida inteira), `andares.py` e `passagem.py` (conferem os andares gerados), `shot.py` (prints), `som.py` (mede volume e brilho da trilha).
- `docs/prints-realistas/`: prints reais desta etapa. `docs/prints-bonecos/`, `docs/prints-andares/` e `docs/prints/`: etapas anteriores.

Bibliotecas: three.js (MIT), ícones Lucide (ISC), fontes Grenze Gotisch e Alegreya Sans (OFL).
