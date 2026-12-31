# Cutscenes de Véu das Cinzas: instruções para o ChatGPT

São **14 ilustrações**: 5 da abertura, 5 lembranças (uma por guardião vencido) e 4 dos finais. O jogo já mostra as cenas, escreve as legendas, toca a música e move a câmera. Falta trocar os desenhos atuais, feitos em código, por ilustrações melhores.

## Como usar (Imaginisk)

1. Abra uma conversa nova no ChatGPT e anexe estes quatro arquivos:
   - este documento;
   - `docs/prints-jogo/01_menu.png`, a capa, que define o **estilo**;
   - `docs/cutscenes/guardioes.jpg`, os cinco guardiões como são no jogo, na ordem: Carcereiro, Rei Coaxo, Dona Corva, Sir Ombro-de-Flor, Rainha Velada;
   - `docs/cutscenes/cenas-atuais.jpg`, os desenhos de hoje, só para entender a **ideia** de cada cena.
2. Cole a mensagem abaixo.
3. Aprove uma imagem por vez. Se uma sair do estilo, peça para refazer antes de seguir.
4. Baixe cada imagem com o nome indicado e guarde todas em `assets/cutscenes/`.
5. Para colocá-las no jogo, passe a seção "Colocar no jogo" a quem for mexer no código.

> Leia o documento anexado inteiro. Você vai ilustrar as 14 cutscenes do jogo Véu das Cinzas. Siga o estilo da capa anexada e as regras fixas do documento. Primeiro gere só a ficha de personagens e espere minha aprovação. Depois faça uma cena por vez, na ordem do documento, e espere eu aprovar cada uma antes da próxima. Em cada cena, diga o nome do arquivo. Não escreva nenhum texto dentro das imagens.

---

## A história

Um pai fez uma troca com o Véu, um outro plano, para salvar a filha doente: o lugar dele pelo dela. O corpo dele dorme numa cama no mundo real. A alma caiu na masmorra e foi partida em cinco pedaços, um com cada guardião: as mãos, a voz, os olhos, o coração e o nome. Ele acorda sem memória e desce cinco andares para se recuperar. A filha segura a mão dele e conta os dias em voz alta. Quando ele chega à última porta, ela está em 4.113, pouco mais de onze anos.

O tom é melancólico e terno, com medo. Nunca sangrento.

## Regras fixas

**Estilo.** Ilustração 2D em tinta, como na capa: contorno preto grosso e irregular de pincel, cor chapada em dois ou três tons, sombras pretas grandes, hachura à mão. Formas simples que se leem num segundo. Nada de foto, 3D, anime, pintura suave ou degradê liso. Não imite o estilo de um artista ou de outro jogo.

**Formato**
- Horizontal 16:9. Se não houver essa opção, use a horizontal mais larga e deixe sobra em cima e embaixo, porque o jogo corta para 16:9 pelo centro.
- Pelo menos 1536 pixels de largura.
- Tudo o que importa fica nos **70% centrais**. A câmera se aproxima e corta as bordas.
- Os **25% de baixo** ficam escuros e calmos. A legenda aparece ali.
- Sem texto, letras, números, assinatura, moldura ou balão.

**O pai: nunca mostre o rosto.** O jogador escolhe entre 14 raças e 14 classes, então o rosto, a pele e o cabelo dele mudam. Use costas, silhueta, capuz, sombra ou enquadramento.
- No mundo real: homem de porte médio, camisa de dormir clara, sempre com o rosto virado ou na sombra.
- No Véu: capa escura com capuz. Se algo aparecer dentro do capuz, é uma casca branca rachada com dois olhos pretos pintados, sem boca.
- Mãos: cobertas por faixas de pano, para servir a qualquer raça.

**A filha.** Cabelo castanho, longo e solto, caindo no rosto. Sempre de laranja queimado (`#d8a05a`), que é a cor dela na história.
- **Criança, uns 7 anos:** cenas 1, 7, 8 e 9.
- **Jovem adulta, uns 18 anos:** cenas 10, 11, 12 e 14. É a mesma pessoa: mesmo cabelo, mesma cor.

**O quarto.** O mesmo em todas as cenas do mundo real: cama de madeira escura com colcha azul, janela de quatro vidros à direita da cama, vela numa mesinha à esquerda, livros no chão.

**A porta.** Arco de pedra, madeira escura, faixas de ferro. **Sem maçaneta deste lado.** Um fio de luz dourada passa pelo meio.

**Os guardiões e a cor do pedaço de alma de cada um**

| Guardião | Como é | Pedaço | Cor |
|---|---|---|---|
| Carcereiro das Cinzas | armadura de ferro, elmo com chifres e pontas douradas, capa vermelho-escura | mãos | laranja `#ff7a3a` |
| Rei Coaxo, o Afundado | sapo enorme e gordo, coroa dourada, martelo | voz | verde-limão `#a8f04a` |
| Dona Corva, a Coveira | corvo de manto azul, chapéu de aba enorme, foice | olhos | azul-claro `#5ad8ff` |
| Sir Ombro-de-Flor | cavaleiro com uma flor pálida no lugar da cabeça, espada grande | coração | rosa `#ff8ad8` |
| A Rainha Velada | vestido e véu pretos, coroa de pontas, dois olhos vermelhos | nome | vermelho `#ff3a4a` |

A alma do pai, inteira, é uma chama azul-clara.

---

## Antes das cenas: ficha de personagens

Arquivo: `ficha.png` (não entra no jogo). Numa imagem só, fundo cinza liso: o pai de costas no mundo real, o pai de capa e capuz no Véu, a casca branca rachada, a filha aos 7 anos, a filha aos 18 anos, a cama e a porta. Use essa ficha como referência em todas as cenas.

---

## Abertura

### 1. `leito.png`
**Legendas:** "Em algum lugar, um homem dorme há muito tempo." / "O corpo respira. Uma menina segura a mão dele e conta os dias em voz alta."
**Câmera:** aproxima devagar da cama.
**Cena:** quarto à noite. O pai deitado, rosto virado para o outro lado, na sombra do travesseiro. A filha criança, sentada ao lado, segura a mão enfaixada dele com as duas mãos. Vela quente à esquerda, luar azul pela janela à direita. As duas luzes se encontram nas mãos, no centro.
**Sentimento:** espera e carinho.

### 2. `queda.png`
**Legendas:** "A alma não está ali. Ela caiu por um rasgo entre as coisas e nasceu de novo em outro plano." / "Eu lembro de cair. Não lembro de onde."
**Câmera:** começa perto, desce e se afasta.
**Cena:** o pai cai de costas, pequeno, de camisa clara, braços soltos, rosto escondido pelo próprio braço. No alto, um rasgo de luz azul em forma de olho que se fecha; dentro dele, a janela do quarto, minúscula. Em volta, cortinas roxas gigantes e estrelas.
**Sentimento:** vertigem e silêncio.

### 3. `partida.png`
**Legendas:** "O Véu não aceita ninguém inteiro. Partiu o recém-chegado e deu um pedaço a cada guardião." / "As mãos. A voz. Os olhos. O coração. O nome." / "Do rosto sobrou uma casca. Nela, alguém pintou dois olhos."
**Câmera:** aproxima devagar do centro.
**Cena:** no centro, a chama azul se parte. Cinco fios de luz saem dela, um de cada cor, até os cinco guardiões em semicírculo, enormes, quase só silhueta. Da esquerda para a direita: Carcereiro, Rei Coaxo, Dona Corva, Sir Ombro-de-Flor, Rainha Velada. Embaixo da chama, no chão, a casca branca com os dois olhos pintados.
**Sentimento:** um julgamento.

### 4. `cela.png`
**Legendas:** "Estas mãos não são minhas. Mas obedecem." / "Alguém riscou a parede, um risco por dia. A letra é a minha."
**Câmera:** começa perto e se afasta.
**Cena:** visão de quem acorda. Duas mãos enfaixadas abertas, no centro. Ao fundo, a parede de pedra coberta de cima a baixo por riscos de giz em grupos de cinco. Correntes soltas à esquerda, grade à direita, luz fria.
**Sentimento:** estranhar o próprio corpo.

### 5. `descida.png`
**Legendas:** "Cinco andares para baixo. Cinco guardiões." / "Se cada um carrega um pedaço meu, eu vou buscar todos." / "E depois vou para casa."
**Câmera:** desce e se aproxima do fundo.
**Cena:** a masmorra em corte, como um poço. O pai de capa, minúsculo, no alto da escada em espiral, com uma lanterna. Cinco andares, cada um com sua luz: cripta de brasa laranja, brejo verde, cemitério azul de luar, campo de flores vermelhas, corte roxa. No fundo, o fio dourado da porta.
**Sentimento:** decisão.

---

## Lembranças

Aparecem quando um guardião cai. A ordem das três do meio muda a cada partida, então **cada imagem precisa funcionar sozinha**. Em cada uma, a cor do guardião domina.

### 6. `maos.png` (Carcereiro, laranja)
**Legendas:** "Um calor antigo volta para os dedos." / "Estas mãos sabem fazer fechaduras." / "Ele fez uma porta sem maçaneta do lado de dentro." / "Quem tranca uma porta por dentro?"
**Cena:** oficina com forja acesa. De perto, as mãos enfaixadas do pai martelam uma fechadura presa à porta. Faíscas laranja no centro. O rosto fica fora do quadro.
**Sentimento:** orgulho que vira suspeita.

### 7. `voz.png` (Rei Coaxo, verde)
**Legendas:** "Eu cantava. Mal. E ela ria." / "Toda noite, um sapo de sombra contava a mesma história na parede, até a menina dormir." / "Quem era ela?"
**Cena:** o quarto, à noite, com luz esverdeada. O pai, de costas, faz sombra com as mãos diante da vela. Na parede, a sombra vira um sapo enorme e simpático, de coroa. A filha criança ri na cama.
**Sentimento:** a cena mais feliz do jogo.

### 8. `olhos.png` (Dona Corva, azul)
**Legendas:** "Agora eu a vejo. O livro torto no colo, o cabelo no rosto." / "Naquele inverno um corvo pousou na janela e não quis as migalhas." / "Ele não veio pelas migalhas. Veio por ela."
**Cena:** inverno. A filha criança lê junto à janela, livro torto no colo, cabelo cobrindo parte do rosto. Do lado de fora, no parapeito com neve, um corvo olha para ela, não para as migalhas. A sombra do corvo entra no quarto e é grande demais.
**Sentimento:** beleza com ameaça.

### 9. `coracao.png` (Sir Ombro-de-Flor, rosa e vermelho)
**Legendas:** "Primeiro murcharam as flores. Depois, a menina." / "Eu fiz uma troca. O meu lugar pelo dela." / "O Véu aceitou. Só não disse que ele ficaria vivo para sentir falta."
**Cena:** quem está na cama é **a filha**, criança, doente e dormindo. O pai ajoelhado ao lado, de costas, segura a mão dela. Do peito dele sai um fio de luz rosa que entra nela. No vaso ao lado, flores murchas; uma já reabre.
**Sentimento:** sacrifício. É o centro da história.
**Atenção:** o desenho atual mostra o pai na cama, o que contradiz a legenda. Não copie.

### 10. `nome.png` (Rainha Velada, roxo e vermelho)
**Legendas:** "A Rainha ergue o véu. Embaixo não há rosto. Há a porta." / "Fui eu que fechei. Para que nada daqui fosse atrás dela." / "Do outro lado, uma voz conta em voz alta: quatro mil cento e treze." / "Meu nome é {nome}. E alguém ainda está contando os dias."
**Cena:** a Rainha, gigantesca, abre o véu preto com as duas mãos como uma cortina. Dentro, no lugar do rosto, está a porta com o fio de luz dourada. O pai de capa, pequeno e de costas, diante dela. Na luz da fresta, a silhueta da filha **jovem adulta**.
**Sentimento:** revelação.

---

## Finais

### 11. `volta.png` (final "Voltar para o corpo")
**Legendas:** "Ele abre os olhos. A mão ainda está ali, maior do que ele lembrava." / "Quatro mil cento e treze, pai." / "{nome}. É o meu nome. E você cresceu." / "Debaixo da cama, alguma coisa aprende a respirar no mesmo ritmo."
**Câmera:** começa perto das mãos e se afasta, revelando o chão.
**Cena:** o quarto, de manhã. A filha jovem adulta segura a mão enfaixada do pai e sorri, chorando. Ele se senta na cama, de costas para nós. Debaixo da cama, escuridão funda demais, com cinco pares de olhos pequenos nas cores dos guardiões. Discreto: percebe-se só depois. Os olhos ficam **acima** da faixa da legenda.
**Sentimento:** alegria com um erro no canto.

### 12. `trono.png` (final "Ficar e segurar a porta")
**Legendas:** "Se eu passar, isto passa comigo." / "Ele se senta diante da porta e segura." / "Do outro lado, a mão que dormia aperta a dela. Uma vez." / "Eu sei que você está aí." / "E numa cela, lá em cima, alguém acorda sem lembrar de nada."
**Câmera:** aproxima devagar.
**Cena:** o pai num trono, de costas para a porta fechada, coroa de pontas sobre o capuz, dois pontos azuis no lugar dos olhos. Velas acesas em volta. Pela fresta da porta, em luz dourada, a filha jovem adulta segura uma mão enfaixada.
**Sentimento:** solidão escolhida.

### 13. `devolucao.png` (final "Devolver os pedaços", parte 1)
**Legendas:** "Podem levar. Não preciso de poder para ir para casa." / "Um por um, os guardiões recebem de volta o que nunca foi deles."
**Câmera:** começa perto e se afasta.
**Cena:** o espelho da cena 3. O pai de capa, no centro e de costas, braços abertos. Cinco luzes saem dele **para** os guardiões, que agora se curvam. O fundo clareia de roxo para dourado. A casca branca está quebrada no chão.
**Sentimento:** alívio.
**Atenção:** hoje o jogo repete aqui a imagem da cena 3. Esta é nova.

### 14. `aurora.png` (final "Devolver os pedaços", parte 2)
**Legendas:** "Ele acorda sem lembrar do plano, das lutas, nem do próprio nome." / "Você é o meu pai." / "Então é isso que eu sou."
**Câmera:** aproxima e sobe um pouco.
**Cena:** amanhecer dourado numa colina. O pai e a filha jovem adulta, de costas, lado a lado, de mãos dadas. Bem longe no céu, cinco pontos de luz coloridos se apagam. É a única cena sem preto pesado.
**Sentimento:** paz. Esta imagem também é o fundo dos créditos.

---

## Conferência de cada imagem

- [ ] O rosto do pai não aparece.
- [ ] A filha tem a idade certa e está de laranja.
- [ ] Não há letras nem números.
- [ ] Os 25% de baixo aguentam uma legenda clara por cima.
- [ ] Cortando 15% de cada borda, a cena ainda se entende.
- [ ] Parece da mesma mão que fez a capa.

---

## Colocar no jogo

Para quem mexer no código, ChatGPT com acesso ao repositório ou Claude. As imagens podem chegar aos poucos: a cena que ainda não tem arquivo continua com o desenho atual.

1. Salve as imagens em `assets/cutscenes/` com os nomes acima (`.png`, `.jpg` ou `.webp`).

2. Crie `tools/pack_cenas.py`. Precisa de Pillow (`pip install pillow`):

```python
"""Corta para 16:9, comprime e junta as cutscenes em src/31-cenas.js"""
import base64, glob, io, json, os
from PIL import Image
IDS = 'leito queda partida cela descida maos voz olhos coracao nome volta trono devolucao aurora'.split()
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
out = {}
for i in IDS:
    f = [p for e in ('png', 'jpg', 'jpeg', 'webp') for p in glob.glob(f'assets/cutscenes/{i}.{e}')]
    if not f:
        print('falta', i); continue
    im = Image.open(f[0]).convert('RGB'); w, h = im.size
    if w * 9 > h * 16: n = h * 16 // 9; im = im.crop(((w - n) // 2, 0, (w - n) // 2 + n, h))
    else: n = w * 9 // 16; im = im.crop((0, (h - n) // 2, w, (h - n) // 2 + n))
    b = io.BytesIO(); im.resize((1600, 900), Image.LANCZOS).save(b, 'WEBP', quality=82, method=6)
    out[i] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
    print(i, len(b.getvalue()) // 1024, 'KB')
open('src/31-cenas.js', 'w').write('const CENAS_IMG=' + json.dumps(out) + ';')
```

3. Em `tools/build.py`, na lista `N`, coloque `'31-cenas'` logo antes de `'25-quadros'`.

4. Em `src/25-quadros.js`, troque a última linha (a que começa com ` const C={};return{get:`) por:

```js
 const C={},VZ='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';Q.devolucao=Q.partida;
 return{get:id=>C[id]||(C[id]=CENAS_IMG[id]?[CENAS_IMG[id],VZ,VZ]:Q[id]().map(im)),ids:Object.keys(Q)}})();
```

O jogo espera três camadas por cena. As duas vazias (`VZ`) mantêm isso funcionando com uma imagem só.

5. Em `src/26-historia.js`, no final `devolve` de `FINAIS`, troque `q:'partida'` por `q:'devolucao'`. **Só ali:** a abertura continua com `partida`.

6. Rode `python3 tools/pack_cenas.py` e depois `./build.sh`. Abra `dist/VeuDasCinzas.html` e confira a abertura em "Rever a abertura", no menu.

7. Acrescente em `CREDITOS.md` e em `CRED` (`src/26-historia.js`) que as ilustrações da história foram feitas com o ChatGPT. Hoje os créditos dizem que são do Claude.
