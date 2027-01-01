/* Each text as [English, Portuguese]. Every name is made up. */
const W = {
 drawing:['A drawing with made-up results. Nothing is sent, and nothing is paid.','Um desenho com resultados inventados. Nada é enviado, e nada se paga.'],
 other:['Português','English'], brand:['Workshop','Oficina'],
 h1:['What do you want to make?','O que queres fazer?'],
 first:['Press one, and make one like it.','Carrega num, e faz um igual.'],
 have:['I already have','Já tenho'], all:['Show all','Mostrar tudo'],
 free:['Free, without an account','Grátis, sem conta'], freeWhy:['It stays in your browser','Fica no teu navegador'],
 paid:['With your own OpenRouter account','Com a tua conta OpenRouter'], paidWhy:['You see the price before you press','Vês o preço antes de carregar'],
 isFree:['Free','Grátis'], about:['about','cerca de'], cents:['cents','cêntimos'], less:['under 1 cent','menos de 1 cêntimo'],
 from:['Made from','Feito de'],
 example:['An example, already made','Um exemplo, já feito'], yours:['Yours','O teu'],
 make:['Make mine','Fazer o meu'], again:['One more','Mais um'],
 who:['What you give goes to OpenRouter and to the company of the model.','O que dás vai para a OpenRouter e para a empresa do modelo.'],
 stays:['Nothing leaves your browser.','Nada sai do teu navegador.'],
 live:['It changes as you go.','Muda enquanto escolhes.'],
 leftOf:['of $2 left','de $2 por gastar'], used:['Your 2 dollars are used','Os teus 2 dólares acabaram'], anew:['Sign in again for a new limit, or stop here. What you made is still here.','Entra outra vez para um novo limite, ou fica por aqui. O que fizeste continua cá.'], anewGo:['Sign in again','Entrar outra vez'], firstMine:['First make yours','Primeiro faz o teu'], stillEx:['What you see is still the example.','O que vês ainda é o exemplo.'],
 send:['Send it','Enviar'], sendLong:['Send it to somebody','Enviar a alguém'], save:['Save it','Guardar'],
 into:['Make it into','Transformar em'], versions:['Versions','Versões'], ex:['Example','Exemplo'],
 how:['How well?','Com que cuidado?'], quick:['Quick','Rápido'], careful:['Careful','Cuidadoso'], both:['Both, side by side','Os dois, lado a lado'],
 waiting:['Being made. It takes about','A fazer. Demora cerca de'], seconds:['seconds','segundos'], take:['Take this one','Fico com este'],
 cost:['cost','custou'], ready:['It is ready.','Está pronto.'], stop:['Stop','Parar'], stopped:['Stopped. Some models charge all the same.','Parado. Alguns modelos cobram na mesma.'],
 signT:['The first time: sign in','A primeira vez: entrar'],
 sign1:['You pay from your own credit at OpenRouter, never to us','Pagas do teu crédito na OpenRouter, nunca a nós'],
 sign2:['We ask for at most 2 dollars, for one day','Pedimos no máximo 2 dólares, por um dia'],
 sign3:['OpenRouter is for people of 18 or older','A OpenRouter é para quem tem 18 anos ou mais'],
 signGo:['Sign in and make it','Entrar e fazer'], not:['Not now','Agora não'],
 sendT:['Send it, encrypted','Enviar, encriptado'],
 send1:['Send opens with it already inside','O Send abre já com isto lá dentro'],
 send2:['Your OpenRouter account stays here, and does not go along','A tua conta OpenRouter fica aqui, e não vai junto'],
 sendGo:['Open Send','Abrir o Send'], sendDone:['Here the drawing ends: Send would open now.','O desenho acaba aqui: agora abria o Send.'],
 saveDone:['In the real page, your file would be saved now.','Na página real, o teu ficheiro era guardado agora.'],
 fixed:['In this drawing, the words of this example stay as they are.','Neste desenho, as palavras deste exemplo ficam como estão.'],
 yourThing:['What you gave','O que deste'], spaceHint:['Change what you like. The rest can stay.','Muda o que quiseres. O resto pode ficar.']
}
/* kind: what one has already. price: cents, quick and careful. 0: free. secs: the same. to: what it becomes in one press. */
const JOBS = [
 {id:'photo',need:'photo',price:0,name:['A photo: crop it, hide a face, put words on it','Uma foto: cortar, tapar uma cara, pôr palavras'],to:['season','product']},
 {id:'pdf',need:'text',price:0,wide:1,name:['My text as a clean PDF','O meu texto num PDF limpo'],to:['deck','info','letter']},
 {id:'product',need:'photo',price:0,name:['A product photo in three sizes','Uma foto de produto em três tamanhos'],to:['photo','season']},
 {id:'birthday',need:'',price:[4,18],secs:[9,83],name:['A birthday picture with a name in it','Uma imagem de anos com um nome'],to:['photo','season']},
 {id:'info',need:'text',price:[4,18],secs:[9,83],name:['My article as an infographic, with my logo','O meu artigo numa infografia, com o meu logótipo'],to:['deck','letter','pdf']},
 {id:'deck',need:'text',price:[24,108],secs:[54,498],wide:1,name:['My notes as a deck of six pages','As minhas notas em seis diapositivos'],to:['info','pdf','letter']},
 {id:'season',need:'photo',price:[4,18],secs:[9,83],name:['A photo: another season, or a bag gone','Uma foto: outra estação, ou sem a mala'],to:['photo','product']},
 {id:'letter',need:'text',price:[.5,2],secs:[4,12],wide:1,name:['A letter in another language, beside the original','Uma carta noutra língua, ao lado do original'],to:['pdf','deck']},
 {id:'voice',need:'voice',price:[2,6],secs:[20,45],wide:1,name:['Five minutes of voice as text, points or a letter','Cinco minutos de voz em texto, pontos ou carta'],to:['letter','pdf','deck','info']},
 {id:'chart',need:'table',price:[.5,2],secs:[5,15],wide:1,name:['A table as a chart','Uma tabela num gráfico'],to:['info','deck','pdf']}
]
const HAVE = {photo:['A photo','Uma foto'],text:['A text','Um texto'],voice:['A voice note','Uma nota de voz'],table:['A table','Uma tabela']}
const INTO = {photo:['Crop it, or words on it','Cortar, ou pôr palavras'],pdf:['A PDF','Um PDF'],product:['Three sizes','Três tamanhos'],info:['An infographic','Uma infografia'],deck:['A deck of six pages','Seis diapositivos'],season:['Another season','Outra estação'],letter:['Another language','Outra língua']}
const SAID = {
 name:['Whose birthday?','De quem são os anos?'], loves:['What do they love?','Do que gosta?'],
 garden:['Gardens','Jardins'], sea:['The sea','O mar'], stars:['The stars','As estrelas'],
 happy:['Happy birthday','Parabéns'],
 text:['Your text','O teu texto'], logo:['My logo in the corner','O meu logótipo no canto'],
 look:['Look','Aspeto'], calm:['Calm','Calmo'], bright:['Bright','Vivo'],
 photo:['Your photo','A tua foto'], what:['What should change?','O que muda?'],
 winter:['Winter','Inverno'], evening:['Evening','Fim do dia'], bag:['The bag is gone','Sem a mala'],
 do:['What do you want to do?','O que queres fazer?'], crop:['Crop it','Cortar'], face:['Hide the face','Tapar a cara'], words:['Words on it','Pôr palavras'],
 wordsIs:['A day in Ferncombe','Um dia em Ferncombe'],
 back:['Background','Fundo'], white:['White','Branco'], sand:['Sand','Areia'], green:['Green','Verde'],
 into:['Into which language?','Para que língua?'], voice:['Your recording','A tua gravação'], rec:['garden-club.m4a, 5 minutes','clube.m4a, 5 minutos'],
 as:['As what?','Em quê?'], astext:['Text','Texto'], points:['Points','Pontos'], asletter:['A letter','Uma carta'],
 table:['Your table','A tua tabela'], tableIs:['One line for each: a name, a comma, a number','Uma linha para cada: nome, vírgula, número'],
 notes:['# The garden club\nOur year in Ferncombe\n## What we did\n- Planted 120 trees\n- Opened the gate on 9 days\n- Gave away 310 kilos of vegetables\n## What comes next\n- A path for wheelchairs\n- A pond with frogs','# O clube do jardim\nO nosso ano em Ferncombe\n## O que fizemos\n- Plantámos 120 árvores\n- Abrimos o portão em 9 dias\n- Demos 310 quilos de legumes\n## O que vem a seguir\n- Um caminho para cadeiras de rodas\n- Um lago com rãs'],
 numbers:['Spring, 48\nSummer, 96\nAutumn, 71\nWinter, 22','Primavera, 48\nVerão, 96\nOutono, 71\nInverno, 22'],
 chartT:['Visitors in the garden','Visitas ao jardim'],
 cutting:['Each size is cut from the middle of your picture.','Cada tamanho é cortado do meio da tua imagem.'],
 sizes:['Shop, post, story','Loja, publicação, história'], mug:['a mug','uma caneca']
}
const LETTER = {
 en:['Dear neighbours,','On Saturday we open the garden. Come at ten, and bring a cup. There is tea for everybody.','Until then, Maren'],
 pt:['Queridos vizinhos,','No sábado abrimos o jardim. Venham às dez, e tragam uma chávena. Há chá para todos.','Até lá, Maren'],
 es:['Queridos vecinos:','El sábado abrimos el jardín. Venid a las diez, y traed una taza. Hay té para todos.','Hasta entonces, Maren']
}
const TONGUES = {en:'English',pt:'Português',es:'Español'}
