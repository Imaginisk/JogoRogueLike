# Progresso

## Teste em pixel com luz HD-2D (branch `teste-pixel-hd2d`, aguardando avaliação)

Vertente separada, feita por cima do Refino 1.1. O jogo original não muda: a versão 1.0 está em `main` e em `versao-1.0-guardada`, e a 1.1 em `claude/quinta-potencia`. Os salvamentos deste teste usam outro nome (`veupx.`) e não se misturam.

- **Sprites (`src/40-sprites.js`):** 14 classes, 14 raças, todos os inimigos, guardiões, aliados e moradores desenhados por código em plantas de 16x16 (arma e chapéu podem passar da borda). 29 quadros em três direções (33 nos guardiões), com o perfil espelhado. Guardiões têm desenho próprio em 32x32, com pixel do mesmo tamanho: cabeça pequena, ombros enormes, pedra, musgo, pelo, ouro gasto e uma runa acesa. O espírito é o dos colossos e da realeza em ruína (referências pedidas: Shadow of the Colossus e Elden Ring), sem copiar chefe nenhum. Chifres, coroas, velas e armas passam da grade. Cada um tem uma aura de fogo de alma na própria cor, que cresce quando ele prepara um golpe e quando se enfurece, e apaga quando cai. Animação própria: 4 quadros parado, 6 andando com peso no passo, golpe com rastro, susto ao apanhar e 6 quadros de queda até virar um monte de destroços com a alma acesa em cima. Os inimigos pequenos também ganharam rastro no golpe e a mesma queda em quadros. O rosto volta em cinco estágios, como no original.
- **Corpo no mundo (`src/41-corpo-pixel.js`):** cada sprite tem relevo por pixel, recebe a luz das tochas e projeta a própria sombra. Os retratos das conversas e do diário saem do mesmo desenho.
- **Folhas do autor (`assets/folhas/originais`, `tools/folhas.py`, `src/39-folhas.js`, `src/44-guardioes.js`):** 11 imagens geradas pelo dono do projeto, recortadas, limpas, reduzidas e ligadas à luz, à sombra e à aura do jogo. Oito guardiões novos entram no sorteio e aparecem antes dos outros: Gorm (orc), Velho Musgo, A Boca do Charco, Serafa, Ossada, Brasa-Velha, Medula e O Conselho dos Olhos. O Coveiro de Bico usa o médico com lampião. Mago e Feiticeiro usam a bruxa e a moça do fogo quando a raça é humano, elfo, meio-orc ou aasimar; nas outras raças fica o boneco de 16x16. Da bruxa só existia um quadro: os outros foram derivados dele. Essas folhas ficaram com cerca de 32 pixels de altura nos heróis e 62 nos guardiões, porque em 32 o detalhe delas sumia.
- **Luz HD-2D (`src/42-hd2d.js`):** textura do cenário em pixel do mesmo tamanho dos sprites, desfoque de lente, brilho, feixes de luz, sombra fria com luz quente e câmera mais baixa. Lente e feixes podem ser desligados em Opções, Vídeo.
- **Itens (`src/43-itens-pixel.js`):** 79 ícones de 16x16 (armas e variantes, peças, poções, comida, materiais e ouro), no menu e no chão.
- **O que não mudou:** regras, combate, campanha, mapas, sons e a dificuldade. O cenário continua 3D. A capa e as cenas da história continuam no traço de tinta.
- **Testado:** `keys.py`, `campanha.py`, `historia.py`, `refino.py` e `combos.py` (196 combinações) passam; dois robôs terminaram a campanha inteira (11 e 12 descidas) numa montagem de minutos antes, com as mesmas regras e sem a última arte dos guardiões.
- **Não testado:** o `.exe` num Windows de verdade, placa de vídeo e celular reais, pessoa jogando.

## Etapa 1.1: refino (branch `claude/quinta-potencia`, aguardando avaliação)

- **Controles:** WASD ou setas, troca de qualquer tecla e controle de videogame com menus e vibração. As setas continuam sendo o padrão. Ctrl é recusado junto com W, N ou T, porque o navegador fecharia a aba.
- **Contragolpe:** aparar ou esquivar por um triz faz o próximo acerto doer 1,9 vez. Aparar um tiro devolve o tiro.
- **Reações:** fogo com gelo, fogo com veneno, sangramento com gelo e sangramento com veneno têm efeito próprio.
- **Atiradores:** procuram outro ângulo quando há pilar ou pedra no caminho. Antes, em 20 posições bloqueadas, 7 ficavam presos por 20 s; agora, nenhum em 9.
- **Leitura:** base escura e cor à escolha nos avisos de ataque, seta na borda quando o golpe vem de fora da tela, aro de luz sob o herói, opção de brilho.
- **Modelos:** baú e barril da Poly Haven (CC0) no lugar dos antigos.
- **Ingredientes:** o que está perto voa para a mão, mesmo atrás de uma pedra.
- **Dificuldade:** não mudou de propósito. O robô que erra 85% das defesas terminou 5 de 8 descidas antes; durante o refino, terminou 11 de 15 (fora duas em que o robô travou). Classes e sementes não são todas as mesmas, e a amostra é pequena.
- **Não testado:** controle físico (só simulado), placa de vídeo e celular reais, pessoa jogando.

Última atualização: 31/12/2026. Etapa atual: **campanha completa com o Limiar (versão 1.0). Aguardando avaliação.** Branch: `lobby-e-campanha`, já em `main`.

## Nesta etapa: o Limiar e a campanha

- **Limiar:** lugar em 3D onde o herói sempre acorda. Cela com a parede riscada, porta de cinco trancas, forja, espelho, biblioteca com diário, barraca, boneco de treino, braseiro e a escada. Flores crescem entre as pedras conforme a história avança.
- **Campanha de oito chegadas:** em cada uma das cinco primeiras, um pedaço da alma fica preso para sempre, com rosto, atributos e poder. Nas três últimas, o chefe final é a Casca: o corpo que o herói largou, de porcelana rachada, com a classe e a raça dele.
- **O que fica entre as descidas:** 18 melhorias na parede (43 níveis), forja com três níveis e runa à escolha, mantimentos, encomendas com objetivo e sete nós que deixam a descida mais difícil e mais generosa.
- **Gente:** seis moradores chegam aos poucos, com 45 conversas em ordem e um fim para cada história.
- **Masmorra:** cresce a cada pedaço preso. Salas novas: duelo, ninho, emboscada, escolha e fonte. Do segundo andar em diante, um tenente guarda o selo do guardião.
- **Guardiões:** um segundo possível nos quatro primeiros andares, mais a forma "de olhos abertos" a partir da terceira chegada. Cinco inimigos novos.
- **Direção de arte:** elmos inimigos agora têm escuro e olhos acesos no lugar de rosto; goblin e saqueador usam casca; chamas de vela e centelhas perderam as quinas; livros deixaram de brilhar; miniaturas de item com exposição automática. Cena do coração refeita e duas cenas novas.
- **Encaixe para ilustrações:** `assets/cutscenes/` mais `tools/pack_cenas.py`. Nenhuma imagem do ChatGPT chegou ao repositório até agora.

## Duração

Medida com um robô que joga a campanha inteira (`tests/campanha_bot.py`) e conta só o tempo de ação, sem menus, conversas ou cenas.

| Robô | Resultado |
|---|---|
| Erra 85% das esquivas (bárbaro) | 7 descidas medidas, nenhuma derrota, 2,8 h só de ação até a segunda vitória sobre a Casca. Cada descida: 18 a 29 min |
| Erra 97% das esquivas (mago) | final em 14 descidas, 4 derrotas e uma em que o robô travou, cerca de 5 h só de ação. Cada descida completa: 20 a 33 min |

O robô anda pelo caminho mais curto, não lê, não hesita e não para para escolher item. Uma pessoa leva bem mais por descida e cai mais. A estimativa para o primeiro final é de **10 a 14 horas** na dificuldade Cinzas. É estimativa, não medição com jogadores.

## Testado nesta etapa

- `tests/campanha.py`: da primeira cela ao final e de volta ao Limiar, sem erro.
- `tests/keys.py`, `tests/historia.py` e `tests/combos.py` (196 combinações e 27 runas) passam.
- `tests/salas.py`: 70 andares, 56 selos, nenhum tenente, guardião ou sala inalcançável. `tests/passagem.py`: 120 andares com o corpo mais largo, nada bloqueado.
- Partida guardada da versão anterior entra na campanha e mantém as melhorias.

## Não testado

- O `.exe` num Windows de verdade, placa de vídeo e celular reais, som ouvido por alguém, dificuldade com jogadores.
- O robô às vezes se enrola e para. Essas descidas não contam como derrota.

## Próximos passos sugeridos

1. Jogar as três primeiras descidas e dizer onde a dificuldade incomoda.
2. Colocar as ilustrações das cenas.
3. Um quarto conjunto de salas por bioma e música própria para a Casca em cada luta.

---

# Etapa anterior (versão 0.9)

## O que a análise mostrou

Fiz partidas automáticas com as 14 classes (`tests/medir.py`), com um jogador que erra 85% das esquivas, e medi cada andar.

| Problema encontrado | O que mudou |
|---|---|
| Itens eram enfeite: porcentagens pequenas, às vezes de atributo que a classe não usa, e uma nota "+12" sem explicação | 27 runas que mudam o jeito de jogar, atributos sempre úteis para a classe e comparação clara ("Golpes +18%, Vida −14") |
| Ouro sobrava: até 1.800 por andar sem onde gastar | Barraca da Mirela no acampamento: peças, frasco extra, vela da alma, troca de runa, mantimentos |
| O último andar cobrava o dobro do anterior e, com itens novos, virou o mais fácil | Vida e dano refeitos por andar |
| Quem começa não recebia explicação | 16 dicas que aparecem na hora em que fazem sentido, uma vez só |
| Morrer não deixava nada | A cela: riscos na parede compram 10 lembranças permanentes |
| Salas parecidas | Sala do sino: tranca, três ondas, baú raro e bênção. Letras no mapa mostram o tipo de sala |
| Trava grave: apertar E no portal durante a absorção perdia a saída | Corrigido |

Dano recebido por andar, em vidas cheias (últimas partidas automáticas que chegaram ao fim; amostra pequena): 1,0 · 1,8 · 3,2 · 1,6 · 2,8. Antes: 0,9 · 1,3 · 1,8 · 1,8 · 3,6. Depois dessa medição ainda baixei um pouco o andar 3 e subi o 4. Luta com guardião: de 20 s no primeiro a cerca de 50 s nos últimos.

## Concluído nesta etapa

- **História:** abertura em cinco quadros ilustrados com legenda, lembrança a cada guardião, três finais, créditos rolando. Texto em `src/26-historia.js`.
- **Absorção:** o guardião cai, a alma passa para o herói por fios de sombra e ele ganha um poder e atributos. Em troca, o Véu cresce no corpo e o estresse mínimo sobe.
- **Rosto fragmentado:** toda raça começa com uma casca rachada e dois olhos pintados. A cada guardião cai um pedaço; no quinto, o rosto inteiro volta. Rostos, cabelos, barbas e elmos refeitos. Retratos das conversas agora são o próprio personagem de perto.
- **Falas do personagem** durante o jogo, com legenda, por bioma, luta, fome, cansaço, estresse e itens.
- **Loucura:** acima de 70 de estresse aparecem vultos que ferem a mente; acima de 88 ferem o corpo. As bordas da tela fecham, olhos piscam, números mentem.
- **Comida com qualidade:** três mexidas no tempo certo. Queimado, comível, bom ou no ponto mudam o estresse e a força do efeito. Comida crua tem efeito próprio.
- **Menu:** continuar, novo jogo, criar personagem com nome, rever a abertura, a cela, opções (interface, som, vídeo, controles), créditos e sair. Três dificuldades.
- **Som:** 143 efeitos gravados e oito instrumentos reais, todos CC0. Ver `CREDITOS.md`.
- **Windows:** pasta pronta com `Veu das Cinzas.exe` (Electron), tela cheia e salvamento.

## Testado

- `tests/keys.py`: 46 verificações passam. `tests/historia.py`: abertura, guardião, lembrança, final e créditos em tempo real.
- `tests/combos.py`: 196 combinações de classe e raça com 0, 3 e 5 pedaços da alma, e as 27 runas, sem erro.
- A mesma pasta do Windows, na versão Linux, abre, joga e fecha.

## Não testado

- O `.exe` num Windows de verdade, placa de vídeo real e celular real.
- O som foi medido (volume, sem estouro), mas não ouvido por uma pessoa.
- A dificuldade com jogadores reais. As partidas automáticas às vezes param por falha do próprio robô, não do jogo.

## Próximos passos sugeridos

1. Ajustar a dificuldade com partidas suas.
2. Assinatura digital do `.exe`, para tirar o aviso do Windows (é paga, depende de você).
3. Mais variação de salas por bioma e um segundo guardião possível por andar.
4. Página do jogo no itch.io.

## Etapa anterior: personagens realistas e câmera

**Personagens no mesmo padrão do cenário**
- Saíram o contorno preto, a cor chapada e o traço no cenário. As formas dos bonecos foram mantidas.
- Materiais próprios, com os mapas do cenário: metal com ferrugem e desgaste, tecido com trama, vincos e barra suja, couro, osso velho, pele com rugas e manchas, pelo em fios.
- Olhos com íris, pupila, pálpebra e brilho úmido. Crânio e queixo numa malha só. Cabelo e barba em mechas finas. Capas rasgadas.
- Luz de verdade: recebem tochas, sombras e reflexo. Oclusão calculada por vértice no próprio corpo.
- Efeitos de habilidade e de impacto sem borda preta. Céu do acampamento com lua, nuvens e serras realistas.

**Câmera**
- Distância padrão de 17 para 27 (o herói ocupa cerca de 60% da altura de antes). Roda do mouse ou − e + ajustam, e a escolha fica guardada. No celular, 23.
- Névoa, sombra e chuva acompanham a distância. Painel de baixo 16% menor no computador. Bordas da tela menos escuras.

**Testado**
- `tests/keys.py`: 42 verificações, todas passam em três rodadas seguidas. As 196 combinações de classe e raça montam sem erro.
- Em 53 de 53 encontros medidos o inimigo ataca quando tem visão do herói.
- Custo de desenho: de 0,9 a 1,8 milhão de triângulos por quadro, igual ou um pouco abaixo da etapa anterior, mesmo mostrando mais cenário.
- Não testado: placa de vídeo real, celular real e a dificuldade com a visão nova.

## Etapa anterior: comentários da gravação

- Modelos refeitos: 14 classes, 14 raças, inimigos, guardiões e NPCs com cabeça grande, silhueta própria e cor chapada em três tons, sem grão.
- Capa 2D animada na tela inicial, com o desenho das setas e das teclas.
- Retrato 2D grande de quem conversa: Tavo, Mirela, Osvaldo, Ilse, Odo e a criança.
- Teclas: Espaço bate, Shift rola, Ctrl defende. S é o golpe pesado.
- Inimigos com vigor: gastam para atacar, cansam e param para respirar. Preparam o golpe mais devagar, poucos atacam ao mesmo tempo e desistem da perseguição.
- Três tentativas por andar. Cada queda tira 12% da vida máxima e soma 22 de estresse; na terceira o personagem se perde. Dormir ou costurar a alma no acampamento remenda.
- Dificuldade menor no começo e crescente por andar.
- Zumbido antigo removido. Valsa sombria gerada por bioma, com camadas de luta e de guardião. Volumes separados na ajuda.
- Painel se ajusta quando a janela que hospeda o jogo corta a parte de baixo.

## Testado na etapa anterior

- `tests/keys.py`: 41 verificações de teclado, mouse, toque, quedas, vigor dos inimigos, retrato e acampamento, todas passam.
- As 196 combinações de classe e raça montam sem erro (o clérigo dragonborn travava; corrigido).
- `tests/passagem.py`: 120 andares; nenhum trava a passagem. Em 4 deles um ingrediente ficou fora de alcance.
- `tests/bot2.py`, robô descuidado com as 14 classes: 7 terminaram os cinco andares, 7 pararam porque o robô se enrolou, 2 quedas (as duas na Rainha Velada), nenhum personagem perdido. Para o robô o jogo está fácil.
- `tests/som.py`: trilha renderizada e medida; sem estouro e com quase nada acima de 1.500 Hz.

## Não testado

- Placa de vídeo real e celular real. Taxa de quadros desconhecida; o jogo baixa a qualidade sozinho se ficar lento.
- Dificuldade jogada por uma pessoa.
- Som ouvido por alguém: só foi medido.

## Pendências

- Pacotes do itch.io indicados: não foi possível baixar daqui. Quando os arquivos chegarem, dá para converter os GLB. Licenças vistas nas páginas: sigilsvault modular dungeon v10 (CC0), dark magic fx e magic projectiles (CC0, feitos para Godot), samgrady armas (CC-BY 4.0, exige crédito), dusk stronghold e dimtorch graveyard (uso livre, sem redistribuir os modelos soltos). Hellfire slash (Unity) sem licença visível.
- Repositório `Imaginisk/veu-das-cinzas`: sem acesso nesta sessão. O histórico vai no pacote do projeto.
- Equipamento visível no corpo (elmo, peitoral, botas).

## Etapa anterior: tinta, andares e acampamento

**Arte**
- Personagens em tinta: contorno preto, sombra chapada com hachura, cores por classe, proporção de quadrinho. O cenário continua realista.
- Inimigos novos por bioma: sapos e ratos (brejo), coveiros-corvo e lobos (cemitério), floridos e lanceiros rubros (ermo), velados e guardas (corte), além de sentinela, goblin, saqueador, acólito e aranha (cripta).
- Cinco guardiões: Carcereiro das Cinzas, Rei Coaxo, Dona Corva, Sir Ombro-de-Flor, A Rainha Velada.
- Efeitos de habilidade refeitos em faixas de cor com borda de tinta: cortes, ondas, selos no chão, gelo, fogo, raio, veneno, sangue.

**Andares procedurais**
- Cinco biomas: cripta, brejo, cemitério ao luar, ermo escarlate, corte. Cada um tem luz, cor, névoa, clima, piso, peças, formato de sala, tamanho e inimigos próprios.
- O primeiro andar é a cripta e o quinto é a corte; os três do meio trocam de ordem a cada partida. Depois do quinto dá para continuar descendo.
- Condições sorteadas: Breu, Névoa cerrada, Infestação, Fartura, Armado, Vigília de elite.
- Salas de luta, tesouro, fogueira, mercado, NPC, altar, passagem secreta e arena do guardião. O mapa desenha só o que foi visitado.

**Corpo e acampamento**
- Fome, cansaço e estresse sobem com o tempo e enfraquecem o herói em 60% e 85%.
- A experiência acumula; o nível só sobe ao dormir. Por nível: um atributo e uma habilidade nova ou aprimorada. Subclasse no nível 3.
- Quatro horas por acampamento: dormir (2), cozinhar (1), contar histórias (1), afiar (1).
- 9 ingredientes e 12 pratos; o prato dá bônus no andar seguinte.
- Fim de andar: escolher uma entre três habilidades, inclusive de outras classes.
- A partida é gravada no acampamento. Perder o personagem apaga.

**Controles e painel**
- Globo de vida e de éter, vigor no meio, barra de experiência embaixo.
