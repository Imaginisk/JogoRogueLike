# Progresso

Última atualização: 31/12/2026. Etapa atual: **personagens com acabamento realista e câmera mais afastada, aguardando avaliação.** Branch: `bonecos-realistas`.

## Concluído nesta etapa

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
- Inimigos à distância não procuram outro ângulo quando um pilar bloqueia o tiro.
- Ingredientes fora de alcance em poucos andares.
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
