# Véu das Cinzas

Roguelike 3D de masmorra, fantasia sombria, câmera isométrica em perspectiva. Roda no navegador (computador e celular), em JavaScript com three.js, sem servidor e sem APIs pagas.

**Estado atual: descida completa de cinco andares, com acampamento entre eles.** Veja `PROGRESSO.md`.

## Jogar

- `dist/VeuDasCinzas.html`: arquivo único, abra com dois cliques. Funciona sem internet.
- `dist/web/`: mesma coisa em arquivos separados, para hospedar (GitHub Pages, por exemplo).

| Ação | Teclado | Celular |
|---|---|---|
| Andar | setas | alavanca à esquerda |
| Rolar | Espaço | pegadas |
| Ataque leve (segurar repete) / pesado | A / S | espada / martelo |
| Defender (aparar no instante certo) | D ou Shift | escudo |
| Habilidades | Z X C V (ou 1 a 4) | 4 botões |
| Frasco / item | F / R | frasco / coração |
| Travar mira | Q | automático |
| Interagir | E | toque no aviso |
| Mochila / ficha | Tab / N | mochila |

O mouse é opcional: clique ataca na direção do cursor, botão direito defende, roda aproxima.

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
- `src/15-tinta.js`: estilo de tinta dos personagens e efeitos de habilidade.
- `src/16-criaturas.js`: paletas dos heróis, inimigos e guardiões por bioma.
- `src/17-andares.js`: gerador de andares (traçado, biomas, luz, clima, peças, povoamento, mapa).
- `src/18-acampamento.js`: fome, cansaço, estresse, cozinha, sono, níveis, habilidades, gravação.
- `src/19-hud.js`: painel com globos, vigor, experiência e teclas.
- `tests/`: `keys.py` (controles e fluxo), `bot2.py` (joga a descida inteira), `andares.py` e `passagem.py` (conferem os andares gerados), `shot.py` (prints).
- `docs/prints-andares/`: prints reais desta etapa. `docs/prints/`: etapa anterior.

Bibliotecas: three.js (MIT), ícones Lucide (ISC), fontes Grenze Gotisch e Alegreya Sans (OFL).
