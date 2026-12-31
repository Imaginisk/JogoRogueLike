# Progresso

Última atualização: 31/12/2026. Etapa atual: **descida completa no estilo novo, aguardando avaliação.** Branch: `estilo-tinta-e-andares`.

## Concluído nesta etapa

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
- A partida é gravada no acampamento. Morrer apaga.

**Controles e painel**
- Setas, Espaço, A, S, D e Z X C V. Globo de vida e de éter, vigor no meio, barra de experiência embaixo.

## Testado

- `tests/keys.py`: 36 verificações de teclado, mouse, toque, acampamento, cozinha e gravação, todas passam.
- `tests/andares.py`: 2.000 traçados gerados, nenhum com sala desligada.
- `tests/passagem.py`: 120 andares montados com as colisões reais; em 1 deles um ingrediente ficou fora de alcance (corrigido).
- `tests/bot2.py`: robô jogando a descida inteira com as 14 classes. Na última rodada 6 terminaram os cinco andares, nenhuma morreu e 8 pararam no limite de tempo, várias porque o robô se enrolou em obstáculos ou atirou contra um pilar.
- Custo de desenho: média de cerca de 640 mil triângulos por quadro no andar mais pesado medido, pico de 1,1 milhão.

## Não testado

- Placa de vídeo real e celular real. Taxa de quadros desconhecida; o jogo baixa a qualidade sozinho se ficar lento.
- Dificuldade jogada por uma pessoa.

## Pendências

- Pacotes do itch.io indicados: não foi possível baixar daqui. Quando os arquivos chegarem, dá para converter os GLB. Licenças vistas nas páginas: sigilsvault modular dungeon v10 (CC0), dark magic fx e magic projectiles (CC0, feitos para Godot), samgrady armas (CC-BY 4.0, exige crédito), dusk stronghold e dimtorch graveyard (uso livre, sem redistribuir os modelos soltos). Hellfire slash (Unity) sem licença visível.
- Repositório `Imaginisk/veu-das-cinzas`: sem acesso nesta sessão. O histórico vai no pacote do projeto.
- Inimigos à distância não procuram outro ângulo quando um pilar bloqueia o tiro.
- Trilha sonora: hoje só há efeitos sintetizados.
- Equipamento visível no corpo (elmo, peitoral, botas).
