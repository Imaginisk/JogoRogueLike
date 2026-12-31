# Véu das Cinzas

Roguelike 3D de masmorra, fantasia sombria, câmera isométrica em perspectiva. Roda no navegador (computador e celular), em JavaScript com three.js, sem servidor e sem APIs pagas.

**Estado atual: sala demonstrativa (vertical slice).** Veja `PROGRESSO.md`.

## Jogar

- `dist/VeuDasCinzas.html`: arquivo único, abra com dois cliques. Funciona sem internet.
- `dist/web/`: mesma coisa em arquivos separados, para hospedar (GitHub Pages, por exemplo).

| Ação | Teclado e mouse | Celular |
|---|---|---|
| Andar | WASD ou setas | alavanca à esquerda |
| Mirar | cursor | automático |
| Ataque leve / pesado | clique ou J / Shift+clique ou K | espada / martelo |
| Defender (aparar no instante certo) | botão direito, Shift ou L | escudo |
| Esquivar | Espaço | pegadas |
| Habilidades | 1 a 4 | 4 botões |
| Frasco / item | F / R | frasco / coração |
| Interagir | E | toque no aviso |
| Mochila | Tab | mochila |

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
- `src/13-sala.js`: a cripta. `src/14-demo.js`: fluxo, câmera, defesa, controles.
- `tests/`: `keys.py` (teclado, mouse, toque), `bot.py` (joga a sala sozinho), `prints.sh`.
- `docs/prints/`: prints reais do jogo.

Bibliotecas: three.js (MIT), ícones Lucide (ISC), fontes Grenze Gotisch e Alegreya Sans (OFL).
