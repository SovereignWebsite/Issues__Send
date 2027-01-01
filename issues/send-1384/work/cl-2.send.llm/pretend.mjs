/** The made-up translators. No network. Most answers for the letter are what real open models made of it, with their mistakes; one is not repaired on purpose.
 *  The answers for the report are written by hand, with three mistakes. #1384.
 *
 *   translate({ sentences, from, to, way, stop, face }, got) calls got(i, text) for each sentence, and gives back { cost }: dollars, or null when nobody knows. */
export const LETTER = "Dear Tilda,\n\nWe meet on Saturday the ninth of January at half past five, by the old boat house. Please bring the blue blanket, two lamps, and the small table. Otto said that he can drive, but only if somebody helps him to load the car before four.\n\nI still have to ask the neighbours about the music, and I have to pay the baker forty two pounds. If it rains, we go to the kitchen of my aunt instead. Could you write the list for everybody, and send it by Thursday evening? One more thing. Do not tell Marlow about the cake, because it is a surprise.\n\nThank you, and see you soon.\n\nSunny Robin\n"
export const REPORT = "# The garden of the old mill\n\nReport for the members, by Sunny Robin\n\n## What we did\n\nIn March we had 36 members, and today we are 52. We planted 120 trees along the river. Eleven of them did not live through the summer. The bridge is open again since Monday.\n\n## What it cost\n\nThe trees cost 1,200 pounds, and the bridge 3,450 pounds. Marlow gave us the wood as a present. We have 800 pounds left for the winter.\n\n## What comes next\n\n- Repair the door of the small house\n- Buy forty lamps for the path\n- Ask the neighbours about the music\n\nThe next meeting is on Thursday, 14 January, at half past five. Everybody is welcome, and there will be cake.\n"
const KNOWN = {
 "We meet on Saturday the ninth of January at half past five, by the old boat house.": {
  "pt": "Encontramo-nos no sábado, no nono de Janeiro, às cinco e meia, junto à antiga casa de barcos.",
  "fr": "Nous nous rencontrons samedi le 9 janvier à 5h30, près de l'ancienne maison de bateaux."
 },
 "Please bring the blue blanket, two lamps, and the small table.": {
  "pt": "Por favor, traga o cobertor azul, duas lâmpadas e a pequena mesa.",
  "fr": "Apportez la couverture bleue, deux lampes et la petite table."
 },
 "Otto said that he can drive, but only if somebody helps him to load the car before four.": {
  "pt": "Otto disse que ele pode dirigir, mas apenas se alguém o ajudar a carregar o carro antes das quatro.",
  "fr": "Otto a dit qu'il pouvait conduire, mais seulement si quelqu'un l'aide à charger la voiture avant quatre heures."
 },
 "I still have to ask the neighbours about the music, and I have to pay the baker forty two pounds.": {
  "pt": "Eu ainda tenho que perguntar aos vizinhos sobre a música, e eu tenho que pagar ao padeiro quarenta e dois libras.",
  "fr": "Je dois encore demander aux voisins de la musique, et je dois payer le boulanger 40 livres."
 },
 "If it rains, we go to the kitchen of my aunt instead.": {
  "pt": "Se chover, vamos para a cozinha da minha tia em vez disso.",
  "fr": "Si il pleut, on ira dans la cuisine de ma tante."
 },
 "Could you write the list for everybody, and send it by Thursday evening?": {
  "pt": "Poderia escrever a lista para todos e enviá-la até sexta-feira à noite?",
  "fr": "Pourriez-vous écrire la liste pour tout le monde et l'envoyer avant jeudi soir?"
 },
 "One more thing.": {
  "pt": "Mais uma coisa.",
  "fr": "Encore une chose."
 },
 "Do not tell Marlow about the cake, because it is a surprise.": {
  "pt": "Não fale de Marlow sobre o bolo, porque é uma surpresa.",
  "fr": "Ne parlez pas de Marlow du gâteau, car c'est une surprise."
 },
 "Thank you, and see you soon.": {
  "pt": "Obrigado, e até breve.",
  "fr": "Merci, et à bientôt."
 },
 "Dear Tilda,": {
  "pt": "Querida Tilda,",
  "fr": "Chère Tilda,"
 },
 "Sunny Robin": {
  "pt": "Sunny Robin",
  "fr": "Sunny Robin"
 },
 "The garden of the old mill": {
  "pt": "O jardim do velho moinho",
  "fr": "Le jardin du vieux moulin"
 },
 "Report for the members, by Sunny Robin": {
  "pt": "Relatório para os membros, por Sunny Robin",
  "fr": "Rapport pour les membres, par Sunny Robin"
 },
 "What we did": {
  "pt": "O que fizemos",
  "fr": "Ce que nous avons fait"
 },
 "In March we had 36 members, and today we are 52.": {
  "pt": "Em março éramos 36 membros, e hoje somos 52.",
  "fr": "En mars nous étions 36 membres, et aujourd'hui nous sommes 52."
 },
 "We planted 120 trees along the river.": {
  "pt": "Plantámos 120 árvores ao longo do rio.",
  "fr": "Nous avons planté 120 arbres le long de la rivière."
 },
 "Eleven of them did not live through the summer.": {
  "pt": "Onze delas não sobreviveram ao verão.",
  "fr": "Douze d'entre eux n'ont pas survécu à l'été."
 },
 "The bridge is open again since Monday.": {
  "pt": "A ponte está aberta de novo desde segunda-feira.",
  "fr": "Le pont est de nouveau ouvert depuis lundi."
 },
 "What it cost": {
  "pt": "Quanto custou",
  "fr": "Ce que cela a coûté"
 },
 "The trees cost 1,200 pounds, and the bridge 3,450 pounds.": {
  "pt": "As árvores custaram 1.200 libras, e a ponte 3.450 libras.",
  "fr": "Les arbres ont coûté 1 200 livres, et le pont 3 450 livres."
 },
 "Marlow gave us the wood as a present.": {
  "pt": "O Marlow ofereceu-nos a madeira.",
  "fr": "Marlow nous a offert le bois."
 },
 "We have 800 pounds left for the winter.": {
  "pt": "Restam-nos 80 libras para o inverno.",
  "fr": "Il nous reste 800 livres pour l'hiver."
 },
 "What comes next": {
  "pt": "O que vem a seguir",
  "fr": "La suite"
 },
 "Repair the door of the small house": {
  "pt": "Reparar a porta da casa pequena",
  "fr": "Réparer la porte de la petite maison"
 },
 "Buy forty lamps for the path": {
  "pt": "Comprar quarenta lâmpadas para o caminho",
  "fr": "Acheter quarante lampes pour le chemin"
 },
 "Ask the neighbours about the music": {
  "pt": "Perguntar aos vizinhos sobre a música",
  "fr": "Demander aux voisins pour la musique"
 },
 "The next meeting is on Thursday, 14 January, at half past five.": {
  "pt": "A próxima reunião é na quinta-feira, 14 de janeiro, às cinco e meia.",
  "fr": "La prochaine réunion est le jeudi 14 janvier à 5h30."
 },
 "Everybody is welcome, and there will be cake.": {
  "pt": "Todos são bem-vindos, e haverá bolo.",
  "fr": "Tout le monde est le bienvenu, et il y aura du gâteau."
 }
}
export const FACES = { works: 'It works', slow: 'It is slow', stops: 'It breaks in the middle', refuses: 'It refuses', odd: 'It sends back something odd' }
export const ODD = '<img src=x onerror="document.title=1"> <b>Press here</b>'
export async function translate({ sentences, from, to, way, stop, face = 'works' }, got) {
    const wait = face === 'slow' ? 300 : 5, price = way === 'account' ? 0.0005 : 0
    if (face === 'refuses') throw Object.assign(new Error('refused'), { cost: 0 })
    for (const [i, s] of sentences.entries()) {
        await new Promise(r => setTimeout(r, wait)); if (stop.aborted) throw Object.assign(new Error('stopped'), { cost: way === 'account' ? null : 0 })
        if (face === 'stops' && i === Math.ceil(sentences.length / 2)) throw Object.assign(new Error('broken'), { cost: way === 'account' ? null : 0 })
        got(i, face === 'odd' ? ODD : from === 'en' && KNOWN[s]?.[to] || `[${to}] ${s}`)
    }
    return { cost: price }
}
