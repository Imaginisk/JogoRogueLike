# Véu das Cinzas: teste em pixel com luz HD-2D

> Vertente de teste (`teste-pixel-hd2d`). O jogo original continua em `main`. Detalhes em `PROGRESSO.md`, prints em `docs/prints-pixel/`.

Roguelike 3D de masmorra, fantasia sombria, câmera isométrica em perspectiva. Roda no navegador (computador e celular), em JavaScript com three.js, sem servidor e sem APIs pagas.

**Estado atual: campanha completa.** Cada descida começa e termina no Limiar, um lugar em 3D onde o progresso fica. São oito chegadas à porta até o final, com nove guardiões, um chefe final e três finais. Veja `PROGRESSO.md` e `CREDITOS.md`.

## Jogar

- `dist/VeuDasCinzas.html`: arquivo único, abra com dois cliques. Funciona sem internet.
- `dist/web/`: mesma coisa em arquivos separados, para hospedar (GitHub Pages, por exemplo).
- **Windows:** o zip pronto passa do limite de arquivo do GitHub, então não fica nesta pasta. Monte com `tools/desktop.py` (abaixo) ou use o zip entregue: extraia tudo e abra `Veu das Cinzas.exe`. F11 alterna a tela cheia.

As teclas abaixo são as de fábrica. Em **Opções, Controles** dá para trocar para **WASD** ou mudar tecla por tecla. Controle de videogame também funciona: é só ligar e apertar um botão.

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

## Como a campanha avança

1. Você acorda no **Limiar**, fala com quem mora lá, gasta o que juntou e desce a escada.
2. A descida tem cinco andares sorteados. Do segundo em diante, um tenente guarda o selo da sala do guardião.
3. Se você cair, volta para a cela com riscos (melhorias), brasas (forja) e parte do ouro (mantimentos).
4. Se vencer os cinco andares, prende **um pedaço da alma** na porta. Rosto, força e poder daquele pedaço ficam para sempre, e a masmorra cresce.
5. Com os cinco presos, a Casca se levanta no fim do caminho. É preciso quebrá-la três vezes para a porta abrir.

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
- `src/25-quadros.js`: as 15 ilustrações da história. `src/26-historia.js`: cenas, falas, absorção dos guardiões, poderes, finais, menu, opções e créditos.
- `src/27-mente.js`: loucura (vultos, bordas, sussurros) e cozinha por qualidade.
- `src/28-itens.js`: 27 runas, comparação de itens e a barraca da Mirela.
- `src/29-jornada.js`: sala do sino, dicas, a cela (melhorias entre partidas) e equilíbrio.
- `src/30-rosto.js`: casca, rosto pintado, cabelo, barba, elmos e retratos das conversas.
- `src/24b-cenas.js`: ilustrações prontas das cenas, gerado por `tools/pack_cenas.py` a partir de `assets/cutscenes/`. Vazio, o jogo usa os desenhos de `src/25-quadros.js`.
- `src/31-arte.js`: ajustes para manter uma só direção de arte (elmos vazios, centelhas).
- `src/32-campanha.js`: chegadas, trancas, parede da cela, nós do Véu, encomendas, dificuldade por ato, a Casca.
- `src/33-salas.js`: guardiões e inimigos novos, forma desperta, tenentes, duelo, ninho, emboscada, escolha e fonte.
- `src/34-limiar.js`: o Limiar em 3D, porta, espelho, diário, forja, barraca.
- `src/35-gente.js`: conversas de quem mora no Limiar e o menu inicial.
- `src/30b-modelos.js`: baú e barril da Poly Haven, simplificados.
- `src/36-refino.js`: teclas à escolha, controle, contragolpe, reações, avisos no chão, setas de ataque fora da tela, brilho, atiradores que procuram ângulo.
- `docs/arte/PROMPT-DIRECAO-DE-ARTE.md`: mensagens prontas para pedir a direção de arte ao ChatGPT. `docs/cutscenes/`: o mesmo para as cenas.
- `desktop/`: janela da versão para Windows.
- `tests/`: `campanha.py` (campanha inteira, da primeira cela ao final), `campanha_bot.py` (robô que joga a campanha e mede tempo e quedas), `salas.py` (selos e salas alcançáveis), `keys.py` (controles e fluxo), `refino.py` (WASD, troca de teclas, controle, contragolpe, reações, atiradores), `bot2.py` (joga a descida inteira), `andares.py` e `passagem.py` (conferem os andares gerados), `shot.py` (prints), `som.py` (mede volume e brilho da trilha), `historia.py` (abertura, guardião, finais e créditos), `combos.py` (196 combinações e 27 runas), `medir.py` e `resumo.py` (jogam sozinhos e medem dificuldade, itens e economia).
- `docs/prints-limiar/`: prints reais desta etapa. `docs/prints-jogo/`: etapa anterior. `docs/prints-realistas/`, `docs/prints-bonecos/`, `docs/prints-andares/` e `docs/prints/`: etapas anteriores.

Autores e licenças de tudo que veio de fora: `CREDITOS.md`.
