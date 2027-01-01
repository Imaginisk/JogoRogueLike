# Prompt de direção de arte para o ChatGPT

**Faça esta etapa antes das cutscenes.** O guia das cenas (`docs/cutscenes/INSTRUCOES-CHATGPT.md`) usa a capa como referência de estilo. Se a capa mudar depois, as imagens das cenas ficam destoando.

## Como usar

1. Abra uma conversa nova no ChatGPT, com geração de imagem ligada.
2. Anexe estas oito imagens, nesta ordem:
   1. `docs/prints-jogo/01_menu.png` (capa)
   2. `docs/prints-jogo/04_cripta.png`
   3. `docs/prints-jogo/05_brejo.png`
   4. `docs/prints-jogo/07_guardiao.png`
   5. `docs/prints-limiar/01_cela.jpg`
   6. `docs/prints-limiar/06_a_casca.jpg`
   7. `docs/prints-limiar/15_criaturas_novas.jpg`
   8. `docs/prints-limiar/16_guardioes_novos.jpg`
3. Cole a **Mensagem 1**. Discuta até gostar de um caminho.
4. Cole a **Mensagem 2** com o caminho escolhido, e depois a **Mensagem 3**.
5. Salve o resultado em `docs/arte/` (nomes no fim deste arquivo) e peça para o Claude aplicar.

## Mensagem 1: diagnóstico e três caminhos

```
Você é o diretor de arte do meu jogo, "Véu das Cinzas", um roguelike de ação que roda no navegador. Anexei a capa e sete prints reais. Responda em português.

A HISTÓRIA
Um pai fez um acordo para salvar a filha doente: a alma dele no lugar da dela. Agora ele está em coma, e a masmorra é o lugar onde a alma dele ficou presa. Ele perdeu o rosto, a voz, os olhos, o coração e o nome. Cada guardião vencido devolve um pedaço. A filha envelhece ao lado da cama dele: a contagem começa no dia 3.652 e termina no 4.113. O tom é triste, teimoso e carinhoso, nunca cínico.

COMO O JOGO É
- Câmera isométrica alta. O herói ocupa cerca de um décimo da altura da tela.
- 3D em tempo real com three.js, num arquivo só, e precisa rodar em celular.
- Personagens cabeçudos, estilo miniatura, montados por código. Cenário com texturas realistas de pedra, madeira e terra.
- Capa e cutscenes em tinta chapada: contorno preto grosso, hachura, poucas cores.
- Cinco andares: cripta (pedra azulada e tocha), brejo (verde-azulado e chuva), cemitério ao luar (azul), ermo escarlate (vermelho com pétalas), corte (vinho e dourado). Mais o Limiar, a cela onde se volta ao morrer, e o Vão da Porta, a luta final.
- Os ataques inimigos desenham uma área luminosa no chão, vermelha ou laranja.

PROBLEMAS QUE EU JÁ VEJO
1. A capa e as cenas parecem de um jogo, e a partida parece de outro: tinta chapada de um lado, 3D com material realista do outro.
2. Personagens fofos sobre cenário realista. Falta uma regra que una os dois.
3. O herói some nos andares escuros, principalmente na cripta e no luar.
4. No ermo, chão vermelho, pétalas rosas e aviso de ataque laranja competem entre si.
5. Cada andar é quase de uma cor só.

O QUE EU QUERO AGORA (só texto, sem imagem ainda)
A. Diga o que funciona e deve ficar, e se concorda com os cinco problemas. Aponte outros se houver, sempre citando o número da imagem.
B. Proponha três caminhos de direção de arte bem diferentes entre si. Para cada um: uma frase que resume, como ficam os personagens, o cenário, a luz, a interface e as cutscenes, o que se ganha, o que se perde e quanto trabalho dá.
C. Recomende um e explique por quê.

REGRAS
- Não copie o estilo de um jogo ou artista específico. Inspiração pode, imitação não.
- Não proponha trocar os personagens por modelos realistas nem animação quadro a quadro.
- Tudo precisa ser possível com: cor, luz, névoa, contorno, textura de até 1024 px, formas simples e efeitos de pós-processamento leves.
```

## Mensagem 2: a prancha de estilo

Troque `[CAMINHO]` pelo escolhido.

```
Vamos com o caminho [CAMINHO]. Gere as imagens abaixo, uma por vez, e espere meu "ok" antes da próxima. Nenhuma pode ter texto, letras, logotipo ou marca d'água.

1. PRANCHA DO HERÓI (quadrada): o cavaleiro de elmo com penacho vermelho, de frente, de costas e visto de cima no ângulo do jogo. Dentro do elmo só há escuro e dois olhos acesos.
2. CRIPTA (16:9, câmera do jogo): herói, dois inimigos, um baú, barris, uma tocha e uma área de ataque no chão. O herói tem que ser a primeira coisa que o olho acha.
3. ERMO ESCARLATE (16:9, mesma câmera e mesma composição): resolva aqui o problema do vermelho sobre vermelho.
4. CEMITÉRIO AO LUAR (16:9, mesma câmera e mesma composição): resolva aqui o herói que some no azul.
5. GUARDIÃO (16:9): A Rainha Velada na arena da corte, com o herói pequeno na frente.
6. CAPA NOVA (16:9): o herói diante da porta com cinco trancas. Deixe o terço esquerdo calmo e escuro, porque o título e o menu ficam ali.
7. CAPA EM PÉ (9:16): a mesma ideia para celular, com o terço de cima livre.

Antes de mostrar cada imagem, confira: o herói se destaca em menos de um segundo? A área de ataque é a coisa mais saturada do chão? Parece o mesmo jogo da imagem anterior?
```

## Mensagem 3: as regras em números

```
Agora escreva o guia que o programador vai seguir. Ele não vê as imagens do jeito que você vê, então use números e não adjetivos. Entregue em Markdown, com estas seções:

1. REGRA DE UMA FRASE: o que faz qualquer coisa parecer deste jogo.
2. PALETA POR LUGAR: uma tabela com uma linha para cada um (cripta, brejo, luar, ermo, corte, limiar, vão da porta) e as colunas: névoa, luz do céu, luz do chão, luz principal, luz de contorno, fogo, três tons de pedra ou terra, e uma cor de destaque que só aparece em coisas importantes. Tudo em hexadecimal.
3. HERÓI: cores, contorno (cor e espessura em relação à altura dele), força da luz de contorno e o que fazer para ele nunca sumir.
4. INIMIGOS: como diferenciar comum, elite, tenente e guardião só pela silhueta e por uma cor.
5. AVISOS DE ATAQUE: cor, borda e preenchimento em cada andar. Diga também uma alternativa para quem não distingue vermelho de verde.
6. CONTRASTE: de 0 a 100, a claridade média do chão, do herói e do inimigo em cada andar.
7. TEXTURAS: quanto detalhe, quanta saturação e o que apagar das atuais.
8. INTERFACE: cores, bordas, cantos e tamanho mínimo de texto.
9. CUTSCENES: traço, sombra, quantidade de cores e enquadramento, para eu trocar a seção de estilo do meu guia de cenas.
10. LISTA DE MUDANÇAS: da que mais melhora o jogo para a que menos melhora, com o esforço de cada uma (pequeno, médio, grande).

Não invente o que você não consegue ver nas imagens. Se faltar informação, pergunte.
```

## Onde salvar

| O que | Arquivo |
|---|---|
| Prancha do herói | `docs/arte/heroi.png` |
| Cripta, ermo, luar | `docs/arte/cripta.png`, `docs/arte/ermo.png`, `docs/arte/luar.png` |
| Guardião | `docs/arte/guardiao.png` |
| Capas | `docs/arte/capa.png`, `docs/arte/capa-em-pe.png` |
| Guia em números | `docs/arte/GUIA.md` |

Depois peça ao Claude: **"Aplique a direção de arte que está em docs/arte e troque a seção de estilo do guia de cutscenes."** O que dá para aplicar direto é cor, luz, névoa, contorno, avisos, interface e capa. Formas novas de personagem são mais trabalhosas, porque os modelos são feitos por código.
