import type { Lang } from './i18n';
type Text = Record<Lang, string>;
const t = (en: string, es: string, ca: string): Text => ({ en, es, ca });

/** The two mascots. Every expression is a frame of the .blend, a WebP of the same name and a PNG in the zip. */
export type Expression = { id: string; name: Text; use: Text };
const e = (id: string, name: Text, use: Text): Expression => ({ id, name, use });

export const cubit: Expression[] = [
  e('welcome', t('Welcome', 'Bienvenida', 'Benvinguda'), t('First screen, covers, the default pose', 'Primera pantalla, portadas, la pose por defecto', 'Primera pantalla, portades, la posa per defecte')),
  e('wave', t('Wave', 'Saludo', 'Salutació'), t('Hello, goodbye, a new user', 'Hola, adiós, una persona nueva', 'Hola, adeu, una persona nova')),
  e('laugh', t('Laugh', 'Risa', 'Riallada'), t('Internal messages, a light moment', 'Mensajes internos, un momento distendido', 'Missatges interns, un moment distès')),
  e('celebrate', t('Celebrate', 'Celebración', 'Celebració'), t('A project delivered, an anniversary', 'Un proyecto entregado, un aniversario', 'Un projecte lliurat, un aniversari')),
  e('love', t('Love', 'Cariño', 'Afecte'), t('Thanks to a person or a team', 'Gracias a una persona o a un equipo', 'Gràcies a una persona o a un equip')),
  e('success', t('Success', 'Acierto', 'Encert'), t('A task finished, a file sent', 'Una tarea terminada, un archivo enviado', 'Una tasca acabada, un fitxer enviat')),
  e('fail', t('Failure', 'Fallo', 'Error'), t('Something small did not work; try again', 'Algo pequeño no ha salido; se puede repetir', 'Una cosa petita no ha sortit; es pot repetir')),
  e('think', t('Thinking', 'Pensando', 'Pensant'), t('Waiting for an answer', 'A la espera de una respuesta', 'A l’espera d’una resposta')),
  e('surprise', t('Surprise', 'Sorpresa', 'Sorpresa'), t('News, an unexpected finding', 'Una novedad, un hallazgo inesperado', 'Una novetat, una troballa inesperada')),
  e('worried', t('Worried', 'Preocupación', 'Preocupació'), t('Lost connection, page not found', 'Conexión perdida, página no encontrada', 'Connexió perduda, pàgina no trobada')),
  e('cry', t('Crying', 'Llanto', 'Plor'), t('A farewell, always between colleagues', 'Una despedida, siempre entre compañeros', 'Un comiat, sempre entre companys')),
  e('angry', t('Angry', 'Enfado', 'Enuig'), t('Jokes between colleagues; never at the reader', 'Bromas entre compañeros; nunca con quien lee', 'Bromes entre companys; mai amb qui llegeix')),
  e('shy', t('Shy', 'Vergüenza', 'Vergonya'), t('Owning up to a small slip', 'Reconocer un despiste', 'Reconèixer un descuit')),
  e('dizzy', t('Dizzy', 'Mareo', 'Mareig'), t('Too many requests at once', 'Demasiadas peticiones a la vez', 'Massa peticions alhora')),
  e('sleep', t('Asleep', 'Dormido', 'Adormit'), t('No activity, planned maintenance', 'Sin actividad, mantenimiento programado', 'Sense activitat, manteniment programat')),
  e('idea', t('Idea', 'Idea', 'Idea'), t('Tips and suggestions', 'Consejos y sugerencias', 'Consells i suggeriments')),
  e('search', t('Searching', 'Buscando', 'Cercant'), t('Search, no results yet', 'Búsqueda, todavía sin resultados', 'Cerca, encara sense resultats')),
  e('type', t('Typing', 'Tecleando', 'Teclejant'), t('Writing, preparing a document', 'Redactando, preparando un documento', 'Redactant, preparant un document')),
  e('report', t('Report', 'Informe', 'Informe'), t('A report or a list is ready', 'Un informe o una lista ya está', 'Un informe o una llista ja està')),
  e('coffee', t('Coffee', 'Café', 'Cafè'), t('Breaks, informal events', 'Pausas, actos informales', 'Pauses, actes informals')),
];

export const rosepetal: Expression[] = [
  e('cheer', t('Cheer', 'Ánimo', 'Ànim'), t('Covers and headers, the default pose', 'Portadas y cabeceras, la pose por defecto', 'Portades i capçaleres, la posa per defecte')),
  e('relaxed', t('Relaxed', 'Relajado', 'Relaxat'), t('Beside a text, without calling for attention', 'Junto a un texto, sin reclamar atención', 'Al costat d’un text, sense reclamar atenció')),
  e('happy', t('Happy', 'Contento', 'Content'), t('Good news, a release', 'Una buena noticia, una versión nueva', 'Una bona notícia, una versió nova')),
  e('wave', t('Wave', 'Saludo', 'Salutació'), t('Hello, goodbye, a first email', 'Hola, adiós, un primer correo', 'Hola, adeu, un primer correu')),
  e('curious', t('Curious', 'Curioso', 'Curiós'), t('Questions, surveys, help', 'Preguntas, encuestas, ayuda', 'Preguntes, enquestes, ajuda')),
  e('shy', t('Shy', 'Tímido', 'Tímid'), t('Asking for something, a small apology', 'Pedir algo, una disculpa pequeña', 'Demanar una cosa, una disculpa petita')),
  e('thanks', t('Thanks', 'Gracias', 'Gràcies'), t('After a form, at the end of a talk', 'Tras un formulario, al final de una charla', 'Després d’un formulari, al final d’una xerrada')),
  e('sleep', t('Asleep', 'Dormido', 'Adormit'), t('Holidays, out of office', 'Vacaciones, fuera de la oficina', 'Vacances, fora de l’oficina')),
  e('sad', t('Sad', 'Triste', 'Trist'), t('An event cancelled, nothing found', 'Un acto cancelado, nada que mostrar', 'Un acte cancel·lat, res per mostrar')),
  e('look-up', t('Looking up', 'Mirando arriba', 'Mirant amunt'), t('Below a headline or a figure', 'Debajo de un titular o de una cifra', 'Sota un titular o d’una xifra')),
  e('present', t('Presenting', 'Presentando', 'Presentant'), t('Pointing to a text on its right-hand side', 'Señala un texto situado a la derecha', 'Assenyala un text situat a la dreta')),
  e('lie-down', t('Lying down', 'Tumbado', 'Ajagut'), t('Footers, banners and dividers', 'Pies, banners y separadores', 'Peus, bàners i separadors')),
];

export const mascots = {
  rosepetal: { name: 'Rosepetal', list: rosepetal, alt: t('Rosepetal, a long orange and cream plush cat', 'Rosepetal, un gato de peluche alargado, naranja y crema', 'Rosepetal, un gat de peluix allargat, taronja i crema') },
  cubit: { name: 'Cubit', list: cubit, alt: t('Cubit, a square chick with a camera lens for an eye', 'Cubit, un pollito cuadrado con un objetivo de cámara por ojo', 'Cubit, un pollet quadrat amb un objectiu de càmera per ull') },
} as const;
export type Mascot = keyof typeof mascots;

/** The files under Downloads on the page. */
export const downloads: { id: string; name: Text; file: string; label: string; image: string }[] = [
  { id: 'rosepetal-blend', name: t('Rosepetal: Blender model', 'Rosepetal: modelo de Blender', 'Rosepetal: model de Blender'), file: 'rosepetal/rosepetal.blend', label: 'BLEND', image: 'rosepetal/cheer.webp' },
  { id: 'rosepetal-expressions', name: t('Rosepetal: all expressions, PNG', 'Rosepetal: todas las expresiones, PNG', 'Rosepetal: totes les expressions, PNG'), file: 'rosepetal/rosepetal-expressions.zip', label: 'ZIP', image: 'rosepetal/happy.webp' },
  { id: 'cubit-blend', name: t('Cubit: Blender model', 'Cubit: modelo de Blender', 'Cubit: model de Blender'), file: 'cubit/cubit.blend', label: 'BLEND', image: 'cubit/welcome.webp' },
  { id: 'cubit-expressions', name: t('Cubit: all expressions, PNG', 'Cubit: todas las expresiones, PNG', 'Cubit: totes les expressions, PNG'), file: 'cubit/cubit-expressions.zip', label: 'ZIP', image: 'cubit/celebrate.webp' },
  { id: 'cubit-web', name: t('Cubit for websites', 'Cubit para webs', 'Cubit per a webs'), file: 'cubit/cubit-web.zip', label: 'ZIP', image: 'cubit/type.webp' },
];

export const views: { id: string; name: Text }[] = [
  { id: 'front', name: t('Front', 'Frente', 'Davant') },
  { id: 'three-quarter', name: t('Three-quarter', 'Tres cuartos', 'Tres quarts') },
  { id: 'side', name: t('Side', 'Lateral', 'Lateral') },
  { id: 'back', name: t('Back', 'Espalda', 'Esquena') },
];
export const colours: Record<Mascot, { hex: string; name: Text }[]> = {
  rosepetal: [
    { hex: '#F7A551', name: t('Orange fur', 'Pelo naranja', 'Pèl taronja') }, { hex: '#F8EADD', name: t('Cream belly and face', 'Barriga y cara crema', 'Panxa i cara crema') },
    { hex: '#F58FAE', name: t('Pink ears, nose and pads', 'Orejas, nariz y almohadillas rosas', 'Orelles, nas i coixinets roses') }, { hex: '#7C300A', name: t('Brown stripes and tail', 'Rayas y cola marrones', 'Ratlles i cua marrons') },
  ],
  cubit: [
    { hex: '#F5DDC5', name: t('Cream body', 'Cuerpo crema', 'Cos crema') }, { hex: '#27396F', name: t('Navy case and lens ring', 'Carcasa y aro azul marino', 'Carcassa i anella blau marí') },
    { hex: '#E4322D', name: t('Red comb', 'Cresta roja', 'Cresta vermella') }, { hex: '#FF8A12', name: t('Orange beak and feet', 'Pico y patas naranjas', 'Bec i potes taronges') },
  ],
};

/** Every animation of the web Cubit, by group: the name to pass to `haz()` or `estado()` and how the guide calls it. */
export const gestures: { group: Text; list: [string, Text][] }[] = [
  { group: t('Joy and affection', 'Alegría y cariño', 'Alegria i afecte'), list: [
    ['enamora', t('Fall in love', 'Enamorarse', 'Enamorar-se')], ['rie', t('Laugh', 'Reírse', 'Riure')], ['celebra', t('Celebrate', 'Celebrar', 'Celebrar')], ['presume', t('Show off', 'Presumir', 'Presumir')], ['guina', t('Wink', 'Guiñar', 'Picar l’ull')], ['aplaude', t('Clap', 'Aplaudir', 'Aplaudir')], ['cosquillas', t('Be tickled', 'Tener cosquillas', 'Tenir pessigolles')], ['asiente', t('Nod', 'Decir que sí', 'Dir que sí')], ['regala', t('Give a flower', 'Regalar una flor', 'Regalar una flor')], ['beso', t('Blow a kiss', 'Lanzar un beso', 'Llançar un petó')], ['abrazo', t('Hug', 'Dar un abrazo', 'Fer una abraçada')], ['emociona', t('Be moved', 'Emocionarse', 'Emocionar-se')], ['chocala', t('High five', 'Chocar el ala', 'Xocar l’ala')],
  ] },
  { group: t('Emotions', 'Emociones', 'Emocions'), list: [
    ['preocupa', t('Worry', 'Preocuparse', 'Preocupar-se')], ['llora', t('Cry', 'Llorar', 'Plorar')], ['asusta', t('Take fright', 'Asustarse', 'Espantar-se')], ['verguenza', t('Be shy', 'Avergonzarse', 'Avergonyir-se')], ['niega', t('Shake its head', 'Decir que no', 'Dir que no')], ['enfada', t('Get angry', 'Enfadarse', 'Enfadar-se')], ['sorprende', t('Be surprised', 'Sorprenderse', 'Sorprendre’s')], ['marea', t('Get dizzy', 'Marearse', 'Marejar-se')], ['piensa', t('Think', 'Pensar', 'Pensar')], ['curiosea', t('Peer', 'Curiosear', 'Tafanejar')], ['sospecha', t('Suspect', 'Sospechar', 'Sospitar')], ['ruega', t('Beg', 'Rogar', 'Pregar')], ['suspira', t('Sigh', 'Suspirar', 'Sospirar')], ['idea', t('Have an idea', 'Tener una idea', 'Tenir una idea')], ['aburre', t('Get bored', 'Aburrirse', 'Avorrir-se')],
  ] },
  { group: t('Body and clowning', 'Cuerpo y payasadas', 'Cos i pallassades'), list: [
    ['saluda', t('Wave', 'Saludar', 'Saludar')], ['baila', t('Dance', 'Bailar', 'Ballar')], ['canta', t('Sing', 'Cantar', 'Cantar')], ['salta', t('Jump', 'Saltar', 'Saltar')], ['picotea', t('Peck', 'Picotear', 'Picotejar')], ['tropieza', t('Trip', 'Tropezar', 'Entrebancar-se')], ['estornuda', t('Sneeze', 'Estornudar', 'Esternudar')], ['bosteza', t('Yawn', 'Bostezar', 'Badallar')], ['asoma', t('Hide', 'Esconderse', 'Amagar-se')], ['vuela', t('Try to fly', 'Intentar volar', 'Intentar volar')], ['estira', t('Stretch', 'Estirarse', 'Estirar-se')], ['pirueta', t('Pirouette', 'Hacer una pirueta', 'Fer una pirueta')], ['resbala', t('Slip', 'Resbalar', 'Relliscar')], ['acicala', t('Preen', 'Acicalarse', 'Empolainar-se')],
  ] },
  { group: t('Work in the app', 'Trabajo en la app', 'Feina a l’app'), list: [
    ['foto', t('Take a photo', 'Hacer una foto', 'Fer una foto')], ['escanea', t('Scan', 'Escanear', 'Escanejar')], ['busca', t('Search with a magnifier', 'Buscar con la lupa', 'Cercar amb la lupa')], ['teclea', t('Type', 'Teclear', 'Teclejar')], ['espera', t('Wait', 'Esperar', 'Esperar')], ['repara', t('Repair', 'Reparar', 'Reparar')], ['acierto', t('Success', 'Acierto', 'Encert')], ['fallo', t('Failure', 'Fallo', 'Error')], ['informa', t('Present a report', 'Presentar un informe', 'Presentar un informe')], ['cafe', t('Drink coffee', 'Tomar café', 'Prendre cafè')],
  ] },
];
export const walks: [string, Text][] = [
  ['normal', t('Stroll', 'Paseo', 'Passeig')], ['prisa', t('In a hurry', 'Con prisa', 'Amb pressa')], ['saltitos', t('Hopping', 'A saltitos', 'A saltirons')], ['puntillas', t('On tiptoe', 'De puntillas', 'De puntetes')], ['marcha', t('Marching', 'Desfilando', 'Desfilant')], ['contoneo', t('Swaying', 'Contoneo', 'Contoneig')], ['cansado', t('Tired', 'Cansado', 'Cansat')],
];
