# Progresso

Última atualização: 31/12/2026. Etapa atual: **sala demonstrativa, aguardando avaliação da direção artística.**

## Concluído

**Integração**
- Auditoria do jogo existente e do pacote v2 (CLAUDE.md, README.md, assets_all.json, manifestos, geradores).
- Combate, IA, atributos, itens, ofício, bênçãos, 14 classes, 14 raças e 56 subclasses do jogo anterior mantidos.
- Dos assets `dark_fantasy`: gerador de classes, raças e inimigos; pilares, estátuas, sarcófagos, braseiros, suporte de tocha e círculo ritual; os 9 conjuntos de textura PBR.
- Do pacote antigo: variações de arma e itens de inventário.

**Arte**
- Personagens refeitos sobre a base do pacote: cabeça esculpida, elmos, capuz, chapéu, armadura em lâminas, manto e saia rasgados, mãos, botas. Uma malha articulada por personagem, arma separada e trocável, capa com simulação de pano.
- Materiais com ferrugem, sujeira, musgo, poças e desgaste de quina.
- Luz de tocha com sombra dinâmica, facho frio, brasas, poeira, névoa, oclusão de ambiente.
- Câmera isométrica em perspectiva; pilar na frente do herói fica vazado.

**Jogo**
- Cripta com duas levas, chefe em duas fases, 3 armadilhas, 2 baús, vasos e uma passagem secreta.
- Defesa e aparo (novo), esquiva, golpe leve e pesado, 4 habilidades, vigor e mana.
- 5 inimigos com comportamentos diferentes: sentinela, goblin, saqueador, acólito, aranha. Chefe: Carcereiro das Cinzas.
- Teclado, mouse e toque (celular deitado ou em pé).
- Ao vencer: repetir a sala mais difícil com uma bênção, ou trocar de personagem.

## Testado

- `tests/keys.py`: 24 verificações de teclado, mouse e toque, todas passam.
- `tests/bot.py`: com o robô atento, 13 das 14 classes venceram a sala; o Ranger morreu com o chefe em 10% de vida. Com o robô desatento, 3 de 6 morreram no chefe.
- Todas as raças com 3 classes e todas as classes montadas sem erro.
- Versão única e versão web abrem sem erro.

## Não testado

- Placa de vídeo real e celular real: o ambiente de desenvolvimento só tem vídeo por software. Taxa de quadros desconhecida. O jogo baixa a qualidade sozinho se ficar lento.
- Cerca de 1,8 milhão de triângulos por quadro no pior caso medido, somando as passadas de sombra.
- Dificuldade avaliada por uma pessoa.

## Erros encontrados e corrigidos

- Habilidades de teleporte e empurrões tiravam o herói da sala: agora há limite rígido por área.
- Inimigos caíam rápido demais: vida aumentada.
- Quinas dos polígonos apareciam como grade nos modelos: cor por vértice e limiar no desgaste.
- Tocha saía deitada da mão: pose própria para quem carrega tocha.

## Pendências

- Repositório `Imaginisk/veu-das-cinzas`: sem acesso nesta sessão. O histórico está pronto na branch `integracao/sala-demo`.
- Andares procedurais ainda não usam o visual novo; a geração anterior está em `src/04-world.js`.
- Inimigos do pacote ainda fora do jogo: ogro carrasco, drow caçador, ceifador, cavaleiro caído.
- NPCs e comércio não aparecem na demonstração.
- Os clipes de animação dos GLB não são usados: os corpos novos têm articulação própria.
- O pacote lista 42 subclasses; o jogo tem 56. Falta decidir qual lista vale.
- Trilha sonora: hoje só há efeitos sintetizados.

## Próximos passos

1. Receber a avaliação da direção artística e ajustar.
2. Gerador de andares com salas ligadas: vestíbulo, cripta, salão, relicário, santuário.
3. Entrar com os 4 inimigos restantes e variações de sala.
4. NPCs, comércio e descanso no visual novo.
5. Equipamento visível no corpo (elmo, peitoral, botas).
