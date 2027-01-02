/* words.mjs: the page in Portuguese. The page is written in English, and T(text) gives the same text in the language that one reads.
 * EXACT: whole texts. PARTS: texts with something in them, such as a price. What is not found is looked up sentence by sentence; what is missing even then stays English and stands in `missing`, which a test reads.
 * What a person wrote stands only inside other texts, and PARTS hands it on as it is. */
const asked = new URL(location).searchParams.get('lang')
export const lang = ['en', 'pt'].includes(asked) ? asked : /^pt\b/i.test(navigator.language) ? 'pt' : 'en', missing = new Set()
const EXACT = Object.fromEntries(`A trial with a made-up service.|Experiência, serviço inventado.
No account, no money, and nothing leaves this browser.|Sem conta, sem dinheiro, e nada sai deste navegador.
What you make here is drawn by this page and by no model.|O que fazes aqui é desenhado por esta página, e por nenhum modelo.
Make something, and send it: a trial|Faz uma coisa, e envia-a: uma experiência
What do you want to make?|O que queres fazer?
Start without an account.|Começa sem conta.
You see each price before you press.|Vês cada preço antes de carregar.
Bring your own:|Traz o que é teu:
A photo|Uma foto
A text|Um texto
A voice note|Uma mensagem de voz
A table|Uma tabela
With this photo|Com esta foto
With no account, free|Sem conta, grátis
With your own account at OpenRouter|Com a tua conta na OpenRouter
Free|Grátis
Drawn by this page|Desenhado por esta página
CC BY 4.0|CC BY 4.0
Where it is from|De onde vem
A page of its own|Uma página própria
your words, which model it was, and what it cost.|as tuas palavras, que modelo foi, e quanto custou.
The other version goes too|A outra versão também vai
Comes next|O que vem a seguir
Nothing for that yet.|Ainda não há nada para isso.
This comes next:|Isto vem a seguir:
Compare styles and models|Comparar estilos e modelos
Where the pictures are from|De onde vêm as imagens
The pictures that a model made are from the SGit newsroom,|As imagens feitas por um modelo são da redação da SGit,
One plan, three styles|Um plano, três estilos
A flat drawing|Um desenho simples
Watercolour|Aguarela
Blue and white tiles|Azulejos
a flat drawing|um desenho simples
watercolour|aguarela
blue and white tiles|azulejos
The people are made up.|As pessoas são inventadas.
From the SGit newsroom|Da redação da SGit
. We only made them smaller.|. Só as tornámos mais pequenas.
Who draws better? The same request, twice|Quem desenha melhor? O mesmo pedido, duas vezes
And when something has to change?|E quando é preciso mudar alguma coisa?
A title, five boxes with exact words, and arrows between them.|Um título, cinco caixas com palavras exatas, e setas entre elas.
Another title, a sixth box, and orange instead of green. Nothing else.|Outro título, uma sexta caixa, e laranja em vez de verde. Mais nada.
This model did all three and left the rest alone.|Este modelo fez as três coisas e deixou o resto em paz.
Each of Google's models changed something else as well, for example a box that was gone.|Cada um dos modelos da Google mudou mais alguma coisa, por exemplo uma caixa que desapareceu.
The diagram before the change|O diagrama antes da mudança
The diagram after the change|O diagrama depois da mudança
, after|, depois
the comparison of the SGit newsroom|a comparação da redação da SGit
. We only made them smaller. An AI agent gave the points without knowing the model. About half of all pictures there were not good enough, so look at each one.|. Só as tornámos mais pequenas. Um agente de IA deu os pontos sem saber qual era o modelo. Cerca de metade das imagens não era suficientemente boa, por isso olha bem para cada uma.
A birthday picture|Uma imagem de anos
A photo: another season|Uma foto: outra estação
A weekend as an infographic|Um fim de semana numa infografia
Three steps, drawn|Três passos, desenhados
A scene, drawn by hand|Uma cena, desenhada à mão
Notes as a deck|Notas em diapositivos
Numbers as a chart|Números num gráfico
Many photos: new names, another size|Muitas fotos: novos nomes, outro tamanho
Six small photos, each with its number.|Seis fotos pequenas, cada uma com o seu número.
Several texts as one report|Vários textos num só relatório
Three sheets, and beside them one report with a table of contents.|Três folhas, e ao lado um só relatório com índice.
Your photo: crop it, hide a face|A tua foto: cortar, tapar uma cara
Your text as a PDF|O teu texto em PDF
A letter in another language, beside the original|Uma carta noutra língua, ao lado do original
A voice note as text, points or a letter|Uma mensagem de voz em texto, pontos ou carta
A recording, and beside it three points.|Uma gravação, e ao lado três pontos.
Up to 2 cents for five minutes|Até 2 cêntimos por cinco minutos
Your table as a chart, each bar exact|A tua tabela num gráfico, com cada barra exata
A table, and beside it a chart with four bars.|Uma tabela, e ao lado um gráfico com quatro barras.
Paste it here|Cola aqui
Or open a file|Ou abrir um ficheiro
It stays in this page for now.|Por agora fica nesta página.
Press below what you want to make of it.|Carrega em baixo no que queres fazer.
Could not open this file. Try again or paste the text.|Não foi possível abrir este ficheiro. Tenta de novo ou cola o texto.
This is no plain text.|Isto não é texto simples.
Copy the words out of it, and paste them here.|Copia as palavras, e cola-as aqui.
A page of its own.|Uma página própria.
You choose it there once more.|Lá tens de escolher outra vez.
Whoever opens it can read the name.|Quem a abrir pode ler o nome.
A cake with candles between flowers, and above it: Happy birthday, Tilda.|Um bolo com velas entre flores, e por cima: Parabéns, Tilda.
A garden with a bench and a red bag in summer, and the same garden in autumn without the bag.|Um jardim com um banco e uma mala vermelha no verão, e o mesmo jardim no outono sem a mala.
A river with four steps along it, and the title Our weekend in Porto: a train, an iron bridge, a guitar and a custard tart.|Um rio com quatro passos, e o título em inglês Our weekend in Porto: um comboio, uma ponte de ferro, uma guitarra e um pastel de nata.
A drawing with the title Take it to your clinician: a room at home, a way through a garden and a doctor's room, numbered from 1 to 3.|Um desenho com o título em inglês Take it to your clinician: um quarto em casa, um caminho por um jardim e um consultório, numerados de 1 a 3.
A market square drawn in ink and watercolour, with four stalls: one plain, one with flowers, one with jars, one with bread.|Uma praça de mercado a tinta e aguarela, com quatro bancas: uma simples, uma com flores, uma com frascos, uma com pão.
Three pages of one deck with the same letters and the same drawings: a boat with an anchor, four steps with arrows, and a last page on dark blue.|Três páginas com as mesmas letras e os mesmos desenhos: um barco com uma âncora, quatro passos com setas, e uma última página em azul escuro.
Three pages of one deck about a garden club: the title, three numbers, and an invitation.|Três páginas sobre um clube de jardinagem: o título, três números, e um convite.
A bar chart with the title 662 items in five articles, by kind, and fourteen bars from claim, 161, to hypothesis, 8.|Um gráfico de barras com o título em inglês 662 items in five articles, by kind, e catorze barras, de claim, 161, a hypothesis, 8.
A garden, with a frame round a part of it.|Um jardim, com uma moldura à volta de uma parte.
A page with a title, lines and a picture, marked PDF.|Uma página com um título, linhas e uma imagem, com a marca PDF.
All examples|Todos os exemplos
What you give|O que dás
What was made|O que foi feito
Whose birthday? Write the name|De quem são os anos? Escreve o nome
This page writes it into the picture, free and at once.|É esta página que o escreve na imagem, grátis e na hora.
No model gets it.|Nenhum modelo o recebe.
What do they love?|Do que gosta?
Gardens|Jardins
The sea|O mar
The stars|As estrelas
Which colour?|Que cor?
Rose|Rosa
Green|Verde
Violet|Violeta
How many candles?|Quantas velas?
Or a picture that nobody has|Ou uma imagem que ninguém tem
Your photo|A tua foto
A made-up photo|Uma foto inventada
Take your own photo|Usar uma foto tua
Choose another photo|Escolher outra foto
Choose a photo|Escolher uma foto
PNG, JPEG or WebP. It stays in this page until you press the button.|PNG, JPEG ou WebP. Fica nesta página até carregares no botão.
What should change?|O que deve mudar?
Autumn|Outono
Winter|Inverno
Evening light|Luz do fim do dia
A plain background|Um fundo simples
The bag is gone|Sem a mala
Say it in your own words|Dizer por palavras tuas
What do you want to see?|O que queres ver?
The choices above write these words.|As escolhas acima escrevem estas palavras.
The name is not among them: this page writes it.|O nome não está entre elas: é esta página que o escreve.
A picture|Uma imagem
Who or what, where, the light, the mood.|Quem ou o quê, onde, a luz, o ambiente.
Words that should stand on it go between "quotation marks".|As palavras que devem aparecer na imagem vão entre "aspas".
An infographic from a text|Uma infografia a partir de um texto
A deck from notes|Diapositivos a partir de notas
Your text|O teu texto
Your notes|As tuas notas
Begin each page with a line like "# How to join".|Começa cada página com uma linha como "# Como participar".
A photo, changed|Uma foto, mudada
What should be different?|O que deve ser diferente?
Say only what changes.|Diz só o que muda.
The rest should stay as it is.|O resto deve ficar como está.
How it looks|O aspeto
Plain and light|Simples e claro
Dark|Escuro
Drawn by hand|Desenhado à mão
Big and bold|Grande e forte
How well? Take both to compare.|Com que qualidade? Escolhe os dois para comparar.
Quick|Rápido
Careful|Cuidadoso
Quick can change more of your photo than you asked for.|O Rápido pode mudar mais na tua foto do que pediste.
Careful leaves the rest alone.|O Cuidadoso deixa o resto em paz.
Newest|O mais novo
good for ideas, charts and slides|bom para ideias, gráficos e diapositivos
from December 2026. Nobody has compared it yet|de dezembro de 2026. Ainda ninguém o comparou
the best for a whole text and for exact words. With a photo it leaves the rest alone|o melhor para um texto inteiro e para palavras exatas. Numa foto, deixa o resto em paz
time not known|tempo não conhecido
One more to compare|Mais um para comparar
How many?|Quantas?
One|Uma
Your logo|O teu logótipo
Choose a logo|Escolher um logótipo
Choose another|Escolher outro
Try a made-up one|Experimentar um inventado
Take it off|Tirar
The page puts it on, exactly as it is.|É a página que o põe, exatamente como é.
No model and no company gets it.|Nenhum modelo e nenhuma empresa o recebe.
Where on the page?|Em que canto?
Top right|Em cima, à direita
Top left|Em cima, à esquerda
Bottom right|Em baixo, à direita
Bottom left|Em baixo, à esquerda
What is it?|O que é?
What are the pages?|O que são as páginas?
Key points|Pontos principais
Steps|Passos
Timeline|Linha do tempo
Comparison|Comparação
Numbers|Números
How it fits together|Como tudo se liga
Mind map|Mapa de ideias
Paste a text. The most important points become a picture.|Cola um texto. Os pontos mais importantes tornam-se uma imagem.
Paste a text.|Cola um texto.
The most important points become a picture.|Os pontos mais importantes tornam-se uma imagem.
Write the steps in their order.|Escreve os passos pela sua ordem.
Write each date and what happened.|Escreve cada data e o que aconteceu.
Name two or three things, and what tells them apart.|Diz duas ou três coisas, e o que as distingue.
Give the numbers and what each one means.|Dá os números e o que cada um quer dizer.
Name the parts, and what goes from one to the other.|Diz as partes, e o que vai de uma para a outra.
Name the middle, and what belongs to it.|Diz o centro, e o que lhe pertence.
Shape|Forma
Wide|Larga
Square|Quadrada
Tall|Ao alto
wide|larga
square|quadrada
tall|ao alto
Write "Made with AI" small below it|Escrever "Feito com IA" em pequeno, por baixo
Made with AI|Feito com IA
Add your logo.|Junta o teu logótipo.
With your logo.|Com o teu logótipo.
Make it, keep it, send it|Fazer, guardar, enviar
Everything you made|Tudo o que fizeste
This page needs JavaScript.|Esta página precisa de JavaScript.
Large|Em grande
Close|Fechar
The first time: sign in|Na primeira vez: entrar
Send it to somebody|Enviar a alguém
 to somebody| a alguém
Send it|Enviar
Save|Guardar
Stop|Parar
Choose who makes it|Escolhe quem faz
Choose who makes it: at least one.|Escolhe quem faz: pelo menos um.
Choose a photo first.|Escolhe primeiro uma foto.
Say first what should be different.|Diz primeiro o que deve ser diferente.
Write first what should be different.|Escreve primeiro o que deve ser diferente.
Write something first, or go back and choose an example.|Escreve primeiro alguma coisa, ou volta e escolhe um exemplo.
This text is too long: at most 20,000 letters.|Este texto é comprido demais: no máximo 20 000 letras.
Your own words go away. Go on?|As tuas palavras vão desaparecer. Continuar?
This file is larger than 40 MB.|Este ficheiro tem mais de 40 MB.
This logo is larger than 10 MB.|Este logótipo tem mais de 10 MB.
This is no PNG, JPEG or WebP.|Isto não é PNG, JPEG nem WebP.
If your logo is an SVG, save it as a PNG first.|Se o teu logótipo é um SVG, guarda-o primeiro como PNG.
This browser cannot open that photo.|Este navegador não consegue abrir essa foto.
Save it as JPEG first.|Guarda-a primeiro como JPEG.
This browser cannot open that logo.|Este navegador não consegue abrir esse logótipo.
You pay from your own credit at OpenRouter, never to us.|Pagas do teu crédito na OpenRouter, nunca a nós.
We ask for at most 2 dollars, for one day.|Pedimos no máximo 2 dólares, por um dia.
OpenRouter is for people of 18 or older.|A OpenRouter é para quem tem 18 anos ou mais.
In this trial nobody asks you, and nothing is paid.|Nesta experiência ninguém te pergunta nada, e nada se paga.
Not now|Agora não
Back to the card|Voltar ao cartão
Good|Está bem
This was refused. Often it is about what the words ask for.|Isto foi recusado. Muitas vezes é por causa do que as palavras pedem.
There is not enough credit in the account.|Não há crédito suficiente na conta.
Too many pictures just now. Wait a little.|Há imagens a mais neste momento. Espera um pouco.
It did not come in time.|Não chegou a tempo.
It may still cost something.|Mesmo assim pode custar alguma coisa.
The model did not work just now.|O modelo não funcionou agora.
The service could not be reached.|Não foi possível chegar ao serviço.
The connection broke.|A ligação caiu.
What came back is no picture that we can show.|O que veio não é uma imagem que possamos mostrar.
The key was not accepted.|A chave não foi aceite.
The service could not take this.|O serviço não conseguiu aceitar isto.
Something went wrong in this page.|Alguma coisa correu mal nesta página.
You stopped it.|Paraste.
Nothing was sent.|Nada foi enviado.
Take it out, and press again.|Tira isso, e carrega outra vez.
a key|uma chave
a link with a secret in it|um link com um segredo
the words of a backup|as palavras de uma cópia de segurança
a password|uma palavra-passe
a secret|um segredo
Nothing came. Look at the reason below.|Não veio nada. Vê a razão em baixo.
Look at each one, and choose the one that you like.|Olha para cada uma, e escolhe a de que gostas.
Page 1 is here. Do you like it?|A página 1 está aqui. Gostas?
It is changed. The one before is still there.|Já está mudada. A anterior continua lá.
Here it is.|Aqui está.
Your deck is ready. Look at each page.|Os teus diapositivos estão prontos. Olha para cada página.
Ready, and free|Pronta, e grátis
Show large: the ready picture|Mostrar em grande: a imagem pronta
Drawn by this page, by no model.|Desenhada por esta página, por nenhum modelo.
An example, already made|Um exemplo, já feito
No model has made this one yet.|Nenhum modelo fez este ainda.
Drawn by this page.|Desenhado por esta página.
Before|Antes
Show large: before|Mostrar em grande: antes
This one|Esta
Cost not known, made up.|Custo não conhecido, inventado.
Nobody has measured how long a real one takes.|Ninguém mediu quanto demora uma verdadeira.
The corner was not free, so your logo stands on a card. Look if it hides something.|O canto não estava livre, por isso o teu logótipo está num cartão. Vê se tapa alguma coisa.
Your logo stands on a card here.|Aqui o teu logótipo está num cartão.
The same change, by:|A mesma mudança, por:
The same words, by:|As mesmas palavras, por:
Not made yet|Ainda não feita
Do you like this page 1?|Gostas desta página 1?
 The others will look like it.| As outras vão ser parecidas.
What now?|E agora?
 Send it with the button at the bottom, or go on:| Envia com o botão em baixo, ou continua:
Make a deck from these words|Fazer diapositivos com estas palavras
Make one page from these words|Fazer uma só página com estas palavras
The same words are filled in. Look at the price, and press.|As mesmas palavras já lá estão. Vê o preço, e carrega.
Nothing made yet|Ainda nada feito
What you see is still the example. Make yours first, and then send it from this same place.|O que vês ainda é o exemplo. Faz primeiro o teu, e depois envia-o daqui mesmo.
The picture still says Tilda. Whose birthday is it?|A imagem ainda diz Tilda. De quem são os anos?
Write the name|Escrever o nome
Tilda is right|É mesmo Tilda
What goes along: |O que vai junto: 
What stays here: |O que fica aqui: 
Who can open it: |Quem pode abrir: 
everything else. No model was asked, and it cost nothing.|tudo o resto. Nenhum modelo foi usado, e não custou nada.
your words, the other versions, which model it was, and what it cost.|as tuas palavras, as outras versões, qual foi o modelo, e quanto custou.
nobody yet. In SGit Send you choose a person, or make a link.|ainda ninguém. No SGit Send escolhes uma pessoa, ou fazes um link.
Take it to Send|Levar para o Send
On the real page a window of SGit Send opens now, with this in its box. It is encrypted there, and nothing is sent before you press there.|Na página real abre-se agora uma janela do SGit Send, já com isto na caixa. É encriptado lá, e nada é enviado antes de carregares lá.
This is a trial, so nothing was opened and nothing went anywhere.|Isto é uma experiência, por isso nada se abriu e nada foi a lado nenhum.
This page works only in a tab of its own.|Esta página só funciona num separador próprio.
This picture stays in your browser.|Esta imagem fica no teu navegador.
So give nothing private.|Por isso não dês nada privado.
Google may keep what you send, to look for abuse.|A Google pode guardar o que envias, para procurar abusos.
OpenAI is not on the list of those that keep nothing.|A OpenAI não está na lista dos que não guardam nada.
More candles|Mais velas
At night|À noite
Without people|Sem pessoas
Brighter colours|Cores mais vivas
Larger letters|Letras maiores
Birthday|Anos
Picture|Imagem
Infographic|Infografia
Deck|Diapositivos
Photo|Foto
changed|mudada
birthday|parabens
picture|imagem
infographic|infografia
deck|diapositivos
photo|foto
A picture for a birthday|Uma imagem de anos
A cake with candles, and above it: Happy birthday|Um bolo com velas, e por cima: Parabéns
Happy birthday|Parabéns
it|a imagem
both|as duas
all three|as três
all four|as quatro
page 1|a página 1
page 1 by both|a página 1 pelos dois
page 1 by all three|a página 1 pelos três
the last one|a última
gardens|de jardins
the sea|do mar
the stars at night|das estrelas à noite
a good cake|de um bom bolo
Make it autumn.|Põe a foto no outono.
Make it winter, with snow.|Põe a foto no inverno, com neve.
Evening light.|Luz do fim do dia.
A plain, light background.|Um fundo simples e claro.
Take the red bag away.|Tira a mala vermelha.`.split('\n').map(l => { const i = l.indexOf('|'); return [l.slice(0, i), l.slice(i + 1)] }))
const M = '((?:Nano Banana|GPT)[- ][\\d.]+(?: Image 2)?)', W = '([A-Z][A-Za-z]+(?:,? (?:and )?[A-Z][A-Za-z]+)*)', P = '(under 1 cent|\\d+ cents?|\\$[\\d.]+)', to = s => { const l = s.split(/, | and /).map(x => `para a ${x}`); return l.length < 2 ? l[0] : `${l.slice(0, -1).join(', ')} e ${l.at(-1)}` }, dollars = a => `${a.replace('$', '').replace('.', ',')} dólares`, PARTS = [
    [`^${P}$`, a => a.startsWith('$') ? dollars(a) : a.replace('cents', 'cêntimos').replace(/cent$/, 'cêntimo')],
    [`^[Aa]bout ${P}( a page)?$`, (a, b) => `Cerca de ${T(a)}${b ? ' por página' : ''}`], [`^about ${P}, (.+)$`, (a, b) => `cerca de ${T(a)}, ${T(b)}`],
    ['^(\\d+) seconds$', a => `${a} segundos`], ['^(\\d+) pages?$', a => `${a} ${a === '1' ? 'página' : 'páginas'}`], ['^Now: (\\d+) pages?\\.$', a => `Agora: ${T(`${a} pages`)}.`],
    [`^${M}$`, a => a], [`^By ${M}\\.$`, a => `Por ${a}.`], [`^: by ${M}\\.$`, a => `: por ${a}.`], ['^(\\d+) more examples$', a => `Mais ${a} exemplos`], ['^The other (\\d+) versions go too$', a => `As outras ${a} versões também vão`], ['^(\\d+) files, (\\d+) KB\\. Nothing else\\.$', (a, b) => `${a} ficheiros, ${b} KB. Mais nada.`], [`^Real pictures by ${M}\\.$`, a => `Imagens verdadeiras, por ${a}.`], ['^Real pictures of (\\d+) October (\\d+), from$', (a, b) => `Imagens verdadeiras de ${a} de outubro de ${b}, de:`],
    ['^Asked: "(.+)"$', a => `Pedido: "${T(a)}"`], ['^Show large: (.+)$', a => `Mostrar em grande: ${T(a)}`], ['^The diagram by (.+)$', a => `O diagrama por ${a}`], ['^Our weekend in Porto: (.+)$', a => `O nosso fim de semana no Porto: ${T(a)}`], [`^ · (.+) · about ${P}, (\\d+) seconds · (\\d+) of 10$`, (a, b, c, d) => ` · ${a} · cerca de ${T(b)}, ${c} segundos · ${d} em 10`],
    [`^(.+) · about ${P}( a page)?(?:, (\\d+) seconds)?$`, (a, b, c, d) => `${a} · cerca de ${T(b)}${c ? ' por página' : ''}${d ? `, ${d} segundos` : ''}`],
    [`^Four different ones, about ${P}$`, a => `Quatro diferentes, cerca de ${T(a)}`], [`^Make (it|both|all three|all four|page 1|page 1 by both|page 1 by all three), about ${P}$`, (a, b) => `Fazer ${T(a)}, cerca de ${T(b)}`],
    [`^Make (a new one|another), about ${P}$`, (a, b) => `${a === 'another' ? 'Mais uma' : 'Uma nova'}, cerca de ${T(b)}`], [`^Make (the last one|the (?:missing|other) (\\d+)), about ${P}$`, (a, n, b) => `Fazer ${n ? a.startsWith('the missing') ? `as ${n} páginas em falta` : `as outras ${n}` : T(a)}, cerca de ${T(b)}`], [`^Make page (\\d+), about ${P}$`, (a, b) => `Fazer a página ${a}, cerca de ${T(b)}`], [`^Make page (\\d+) again, about ${P}$`, (a, b) => `Fazer a página ${a} outra vez, cerca de ${T(b)}`], [`^Sign in and make it, about ${P}$`, a => `Entrar e fazer, cerca de ${T(a)}`], [`^Change it, about ${P}$`, a => `Mudar, cerca de ${T(a)}`], [`^Try again, about ${P}$`, a => `Tentar outra vez, cerca de ${T(a)}`], [`^Again, about ${P}$`, a => `Outra vez, cerca de ${T(a)}`],
    ['^Make each point a page: (\\d+) pages$', n => `Fazer de cada ponto uma página: ${n} páginas`],
    ['^Shape: (.+)$', a => `Forma: ${T(a)}`], ['^(Quick|Careful|Newest): (.+)\\.$', (a, b) => `${T(a)}: ${T(b)}.`], ['^(Quick|Careful|Newest) · (.+)$', (a, b) => `${T(a)} · ${b}`], ['^(Quick|Careful|Newest) (\\d) of (\\d)$', (a, b, c) => `${T(a)} ${b} de ${c}`], [`^(Quick|Careful|Newest), about ${P}$`, (a, b) => `${T(a)}, cerca de ${T(b)}`],
    ['^(.+) (is|are) at work\\.$', (a, b) => `${names(a)} ${b === 'is' ? 'está' : 'estão'} a trabalhar.`], ['^(Quick|Careful|Newest) gets this picture(, without the name,|, without your logo,)? and your one line\\.$', (a, b) => `${T(a)} recebe esta imagem${b ? b.includes('name') ? ', sem o nome,' : ', sem o teu logótipo,' : ''} e a tua linha.`],
    [`^Your notes make (\\d+) pages?(?:: about ${P} in all)?\\.$`, (a, b) => `As tuas notas dão ${T(`${a} pages`)}${b ? `: cerca de ${T(b)} ao todo` : ''}.`], ['^You see page 1 before you pay for the other (\\d+)\\.$', a => `Vês a página 1 antes de pagares as outras ${a}.`], [`^So far (at least )?${P}, made up\\.$`, (a, b) => `Até agora ${a ? 'pelo menos ' : ''}${T(b)}, inventado.`], ['^So far (at least )?0 cents?, made up\\.$', () => 'Até agora nada.'], ['^You may still spend about (\\$[\\d.]+) of (\\$[\\d.]+)\\.$', (a, b) => `Ainda podes gastar cerca de ${dollars(a)} de ${dollars(b)}.`],
    [`^That costs about ${P}, and only about ${P} is left of your \\$(\\d+)\\.$`, (a, b, c) => `Isso custa cerca de ${T(a)}, e só restam cerca de ${T(b)} dos teus ${c} dólares.`], [`^${P}, made up\\.$`, a => `${T(a)}, inventado.`], ['^A real one takes about (\\d+) seconds\\.$', a => `Uma verdadeira demora cerca de ${a} segundos.`],
    ['^That is (\\d+) pages\\.$', a => `São ${a} páginas.`], ['^A deck here has at most (\\d+)\\.$', a => `Aqui são no máximo ${a}.`], ['^This looks like ([^.]+)\\.$', a => `Isto parece ${T(a)}.`],
    [`^On the real page your (photo and your words|words) go to OpenRouter and to ${W}\\.$`, (a, b) => `Na página real, ${a === 'words' ? 'as tuas palavras vão' : 'a tua foto e as tuas palavras vão'} ${to(`OpenRouter and ${b}`.replace(/ and (?=.* and |.*, )/, ', '))}.`], [`^(A new one: words|Words|Photo and words) go to ${W}\\.$`, (a, b) => `${{ Words: 'As palavras vão', 'Photo and words': 'A foto e as palavras vão' }[a] ?? 'Para uma nova, as palavras vão'} ${to(b)}.`],
    ['^Page (\\d+) of (\\d+) is being made\\.$', (a, b) => `A página ${a} de ${b} está a ser feita.`], ['^Page (\\d+) is being made again\\.$', a => `A página ${a} está a ser feita outra vez.`], ['^Page (\\d+) is new\\.$', a => `A página ${a} é nova.`], ['^(\\d+) pages? (?:is|are) missing\\.$', a => a === '1' ? 'Falta 1 página.' : `Faltam ${a} páginas.`], ['^(\\d+) pages? of this deck (?:is|are) not made yet, and would be missing\\.$', a => a === '1' ? 'Falta fazer 1 página, e não iria junto.' : `Falta fazer ${a} páginas, e não iriam juntas.`], ['^Show page (\\d+) large$', a => `Mostrar a página ${a} em grande`], ['^Page 1 goes along with each, without your logo\\.$', () => 'A página 1 vai junto com cada uma, sem o teu logótipo.'], ['^Page (\\d+): ([^]*)$', (a, b) => `Página ${a}: ${b}`],
    ['^(this picture|\\d+ pages? as one PDF), as (\\S+), (\\d+) KB\\. Nothing else\\.$', (a, b, c) => `${a === 'this picture' ? 'esta imagem' : `${T(a.replace(' as one PDF', ''))} num só PDF`}, com o nome ${b}, ${c} KB. Mais nada.`],
    ['^(Birthday|Picture|Infographic|Deck|Photo) V(\\d+), (changed|Quick|Careful|Newest)(?:: ([^]+))?$', (a, b, c, d) => `${T(a)} V${b}, ${T(c)}${d ? `: ${T(d)}` : ''}`], ['^A cake with candles, and above it: Happy birthday, ([^]+)$', a => `Um bolo com velas, e por cima: Parabéns, ${a}`],
    ['^(A picture for a birthday|A picture: [^]*|An infographic: [^]*|A photo: [^]*|A deck of \\d+ pages?: [^]*), by (Nano Banana [\\d.]+|GPT-5\\.4 Image 2)$', (a, b) => `${T(a)}, por ${b}`], ['^(A picture for a birthday|A picture: [^]*|An infographic: [^]*|A photo: [^]*|A deck of \\d+ pages?: [^]*), changed: ([^]+)$', (a, b) => `${T(a)}, mudada: ${b}`], ['^A picture: ([^]*)$', a => `Uma imagem: ${a}`], ['^An infographic: ([^]*)$', a => `Uma infografia: ${a}`], ['^A photo: ([^]*)$', a => `Uma foto: ${a}`], ['^A deck of (\\d+) pages?: ([^]*)$', (a, b) => `${T(`${a} pages`)} em diapositivos: ${b}`],
    ['^A cheerful birthday picture with a tall cake and candles, for somebody who loves (.+)\\. Warm light, painted in watercolour\\. No people\\.$', a => `Uma imagem de anos alegre, com um bolo alto e velas, para alguém que gosta ${T(a)}. Luz quente, pintada em aguarela. Sem pessoas.`],
].map(([a, b]) => [new RegExp(a), b])
const names = s => s.replace(/Quick|Careful|Newest/g, w => EXACT[w]).replace(' and ', ' e ')
/** The words that an example fills in. */
const FILLS = {
    weekend: 'O nosso fim de semana no Porto\nSexta: o comboio das 17:30\nSábado: a ponte, e almoço junto ao rio\nSábado à noite: música\nDomingo: azulejos, pastéis de nata e casa', steps: 'Leva-o ao teu médico\nEm casa, escreve como te sentes em cada dia\nImprime tudo numa página\nLeva a página contigo, e fala sobre ela',
    market: 'Uma pequena praça de mercado de manhã, desenhada a tinta com aguarela leve em papel creme. Quatro bancas numa fila: uma simples, uma com flores, uma com frascos, uma com pão. Um padeiro está ao lado de uma oficina.', deck: '# O clube de jardinagem\nO nosso ano em Ferncombe\n\n# O que fizemos\nPlantámos 120 árvores\nAbrimos o portão em 9 dias\nDemos 310 quilos de legumes\n\n# Vem ajudar\nTodos os sábados às 10\nHá luvas para todos',
    chart: '662 elementos em cinco artigos, por tipo\nafirmação: 161\nmétodo: 69\nfacto: 65\nfonte: 53\ndado: 48\ndefinição: 47\nprova: 40\nexemplo: 39\nartefacto: 36\nentidade: 33\nlimite: 32\ndecisão: 21\npergunta: 10\nhipótese: 8' }
export const filling = e => lang === 'pt' ? FILLS[e.id] : e.words
const once = s => { if (Object.hasOwn(EXACT, s)) return EXACT[s]; for (const [r, f] of PARTS) { const m = s.match(r); if (m) return f(...m.slice(1)) } }
export function T(s) {
    if (lang === 'en' || !/\p{L}/u.test(s)) return s; const all = once(s); if (all !== undefined) return all; const bare = s.trim(); if (bare !== s) return s.replace(bare, () => T(bare)); const list = s.split(/(?<=[.?!])(\s+)(?=\S)/), found = list.map(x => /^\s*$/.test(x) ? x : once(x)); if (found.every(x => x !== undefined)) return found.join('')
    missing.add(s); return s
}
/** The texts that stand in index.html. */
export function page() {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en-GB'; document.title = T(document.title); const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), list = []; while (walk.nextNode()) list.push(walk.currentNode); for (const n of list) if (n.data.trim() && !['SCRIPT', 'NOSCRIPT'].includes(n.parentElement.tagName)) n.data = n.data.replace(/\S[^]*\S|\S/, t => T(t)); for (const e of document.querySelectorAll('[aria-label]')) e.ariaLabel = T(e.ariaLabel)
}
