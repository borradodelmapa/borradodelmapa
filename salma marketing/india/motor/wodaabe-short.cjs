// SHORT 9:16 «Wodaabe: el CONCURSO de belleza para hombres 🇳🇪» (título y carátula de Paco, 29 nov) · Pueblos borrados del mapa (29 nov 2026, 🎬 Vídeo; guion v2 aprobado: «ok, genera la voz»).
// Guion de dirección: docs/pueblos-wodaabe-short-guion-direccion.md (revisor de guion nuevo, 29 nov). Narra solo Salma (F2). Sin IA.
// Vídeo: «Niger Foudouk Geerewol der Wodaabe Sept. 05» (Syydehaas Basel, Commons, CC BY 3.0). Fotos: Commons (fotos/ATRIBUCIONES.txt).
const fs = require('fs');
const { build } = require('./motor.cjs');
const { SALMA_DOC } = require('./voces.cjs');
const SALMA_EXPRESIVA = { ...SALMA_DOC, vs: { ...SALMA_DOC.vs, stability: 0.0 } }; // la de los episodios de Pueblos
const B = 'C:/Users/User/Desktop/salma/salma marketing/pueblos/wodaabe';
const F = n => 'FILE:' + B + '/' + n;
const TT = !!process.env.TIKTOK;
const MUSICA = process.env.MUSICA || 'SFX_fading-shoreline'; // S5: la elige Paco de oído
const GER = (ss, db = -25) => ({ src: 'SFX_gerewol-real', ss, db, real: true }); // S1: canto real del Gerewol (vídeo de Foudouk, 2005)
const S = ({ sub, ...o }) => ({ who: 'salma', scene: true, sceneEnd: true, pause: o.pause ?? 0.15, ...o, ...(sub ? { subPartes: sub } : {}) });
const MUS = (de, a, ss, db = -12) => ({ de: { b: de }, a: { b: a, fin: 1, off: 0.6 }, ss, db, fi: 1.2, fo: 1.5, voz: 1 });
const GV = F('clips/gerewol.mp4');

const blocks = [
  S({ id: 'g0', emocion: 'calida', amb: GER(0),
    text: 'Los wodaabe celebran un concurso de belleza… para hombres.',
    en: ['The Wodaabe hold a beauty contest… for men.'],
    sub: [['Los wodaabe celebran', 'un concurso de belleza…'], ['para hombres.']],
    shots: [{ a: GV, sc: 'PP', ss: 0.5, cara: [0.5, 0.45] }] }),
  S({ id: 'g1', emocion: 'calida', amb: GER(46),
    text: 'Ellos se maquillan. Ellas eligen.', // N23 (revisor): sin «Y», igual que la carátula
    en: ['The men wear make-up.', 'The women choose.'],
    sub: [['Ellos se maquillan.'], ['Ellas eligen.']],
    shots: [{ a: GV, sc: 'PP', ss: 46.0, cara: [0.5, 0.4] }, { a: F('fotos/W04.jpg'), sc: 'PM', from: 'Ellas', pan: [0.42, 0.45, 0.48, 0.45], z: 0.5 }] }), // N7: la jueza (Lundberg 1997)
  S({ id: 'promesa', emocion: 'calida', // N10: sin datoFuerte (el borrador 1 duraba 64,9 s)
    amb: GER(32),
    text: 'Cada septiembre, al acabar las lluvias, bailan siete días y siete noches para que los elijan.',
    en: ['Every September, when the rains end, they dance for seven days and seven nights to be chosen.'],
    sub: [['Cada septiembre,', 'al acabar las lluvias,'], ['bailan siete días', 'y siete noches'], ['para que los elijan.']],
    cifra: [{ word: 'siete', text: '7 DÍAS Y 7 NOCHES', sub: 'EL GEREWOL', dur: 1.8, size: 130 }],
    shots: [{ a: GV, sc: 'GP', ss: 32.0, cara: [0.5, 0.5], rotulo: 'FOUDOUK · NÍGER · 2005' }, { a: GV, sc: 'PM', from: 'para que', ss: 40.0, cara: [0.55, 0.5] }] }),
  { id: 'mapa', video: B + '/mapa-wodaabe.mp4', fixed: 2.5, amb: GER(10, -28) },
  S({ id: 'ojos', emocion: 'calida', amb: GER(49),
    text: '¿Por qué ponen esos ojos? Ellas buscan ojos y dientes muy blancos, y un hombre alto.', // N19 (revisor): lo fuerte primero
    en: ['Why do they make those eyes?', 'The women look for very white eyes and teeth, and a tall man.'],
    sub: [['¿Por qué ponen esos ojos?'], ['Ellas buscan ojos y dientes', 'muy blancos,'], ['y un hombre alto.']],
    shots: [{ a: GV, sc: 'PP', ss: 49.5, cara: [0.45, 0.55] }, { a: GV, sc: 'PP', from: 'Ellas', ss: 53.0, cara: [0.45, 0.55] }] }),
  S({ id: 'dientes', emocion: 'calida', amb: GER(20),
    text: 'Por eso los abren al máximo y enseñan los dientes.', // N10: fuera «Horas, bajo el sol»
    en: ['So they open them wide and show their teeth.'],
    sub: [['Por eso los abren al máximo'], ['y enseñan los dientes.']],
    shots: [{ a: F('fotos/W05.jpg'), sc: 'PM', pan: [0.36, 0.45, 0.42, 0.45], z: 0.7, rotulo: 'NÍGER · 1997' }, { a: F('fotos/W03.jpg'), sc: 'GP', from: 'enseñan', pan: [0.45, 0.4, 0.55, 0.4], z: 0.4 }] }),
  S({ id: 'juezas', emocion: 'calida', pico: true, pause: 0.3, amb: GER(36),
    text: 'Las juezas son mujeres jóvenes. A veces, el elegido acaba casado.',
    en: ['The judges are young women.', 'Sometimes the chosen one ends up married.'],
    sub: [['Las juezas son', 'mujeres jóvenes.'], ['A veces, el elegido', 'acaba casado.']],
    shots: [{ a: F('fotos/W04.jpg'), sc: 'GP', pan: [0.5, 0.45, 0.42, 0.45], z: 0.3 }, { a: F('fotos/W06.jpg'), sc: 'PM', from: 'A veces', pan: [0.55, 0.30, 0.55, 0.26], z: 0.45 }] }), // N7: jueza ante la fila (Lundberg 1997)
  S({ id: 'sequias', emocion: 'fria', cambioTono: true, amb: GER(25, -30),
    text: 'Las sequías de los setenta y los ochenta mataron sus rebaños. Muchos se fueron a Niamey, a vender té.',
    en: ['The droughts of the seventies and eighties killed their herds.', 'Many left for Niamey, to sell tea.'],
    sub: [['Las sequías de los setenta', 'y los ochenta'], ['mataron sus rebaños.'], ['Muchos se fueron a Niamey,', 'a vender té.']],
    shots: [{ a: F('fotos/S01-skylab-1973.jpg'), sc: 'GP', pan: [0.62, 0.35, 0.68, 0.35], z: 0.3, rotulo: 'NÍGER · 1973 · AÑOS DEL VIAJE A LA LUNA' }, { a: F('fotos/S03-cebues-flacos-agua.jpg'), sc: 'PM', from: 'mataron', pan: [0.62, 0.30, 0.68, 0.30], z: 0.1, rotulo: 'GANADO SIN LLUVIAS · SENEGAL · 2024' }, { a: F('fotos/W46.jpg'), sc: 'GP', from: 'Muchos', pan: [0.42, 0.5, 0.52, 0.5], z: 0.3 }, { a: F('fotos/W25.jpg'), sc: 'PM', from: 'Niamey', pan: [0.4, 0.5, 0.45, 0.5], z: 0.5, rotulo: 'NIAMEY · 1997' }] }),
  S({ id: 'cifra', emocion: 'fria', datoFuerte: true, amb: GER(28, -26),
    text: 'Según la antropóloga Elisabeth Boesen, son unos cien mil. Cabrían todos en el Camp Nou.', // F4 (una fuente: «según») · N30
    en: ['According to anthropologist Elisabeth Boesen, there are about a hundred thousand of them.', 'They would all fit in Camp Nou.'],
    sub: [['Según la antropóloga', 'Elisabeth Boesen,'], ['son unos cien mil.'], ['Cabrían todos', 'en el Camp Nou.']],
    cifra: [{ word: 'cien', text: '100.000', sub: 'DATO DE 2001', dur: 1.8, size: 190 }],
    shots: [{ a: F('fotos/W03.jpg'), sc: 'GP', pan: [0.45, 0.4, 0.52, 0.4], z: 0.4 }, { a: F('fotos/W44.jpg'), sc: 'GP', from: 'Boesen', pan: [0.45, 0.5, 0.55, 0.5], z: 0.5 }, { a: GV, sc: 'GP', from: 'Cabrían', ss: 33.0, cara: [0.5, 0.5] }] }), // N7: la gente (In-Gall 2014, Weidinger)
  S({ id: 'cierre', emocion: 'calida', amb: GER(16),
    text: 'En 2021, en In-Gall, volvieron a maquillarse para la fiesta.', // F4/N31 (revisor): la última noticia con fuente es de 2021 (Al Jazeera/AFP: jóvenes wodaabe maquillados para una ceremonia en la Cure Salée de Ingall)
    en: ['In 2021, in In-Gall, they put on their make-up again for the festival.'],
    sub: [['En 2021, en In-Gall,'], ['volvieron a maquillarse', 'para la fiesta.']],
    shots: [{ a: GV, sc: 'PP', ss: 4.0, cara: [0.6, 0.45] }, { a: GV, sc: 'PP', from: 'maquillarse', ss: 8.0, cara: [0.5, 0.45] }], pause: 0.3 }), // N7: el maquillaje, de cerca (vídeo de 2005). M24 sin plano de asombro: ❌ explicado en el acta (no hay panorámica de escala que no choque con la voz)
  S({ id: 'pregunta', emocion: 'calida', amb: GER(2), // P19 (2): pregunta final antes de la tarjeta
    text: '¿Tú cuántas noches aguantarías bailando?',
    en: ['How many nights could you keep dancing?'],
    sub: [['¿Tú cuántas noches', 'aguantarías bailando?']],
    shots: [{ a: GV, sc: 'PP', ss: 3.0, cara: [0.5, 0.45] }] }),
  { id: 'silencio', video: B + '/clips/gerewol-silencio.mp4', fixed: 0.75, amb: GER(20) }, // M43
];
fs.writeFileSync(B + '/guion-short.txt', blocks.filter(b => b.who).map(b => b.text).join('\n') + '\n');
console.log('VOZ: ' + blocks.filter(b => b.who).reduce((a, b) => a + (b.voz || b.text).length, 0) + ' caracteres');
if (process.env.SOLO_TEXTO) process.exit(0);
build({
  titulo: 'EL GEREWOL · PUEBLOS BORRADOS DEL MAPA', id: 'pueblos-wodaabe-short-v1' + (TT ? '-tiktok' : ''),
  nombre: ['wodaabe'],
  out: B + '/salida-short', fotosSerie: B + '/fotos', ultima: B + (TT ? '/ULTIMA-short-tiktok' : '/ULTIMA-short'), ultimaNombre: 'wodaabe-concurso-de-belleza-para-hombres-gerewol-niger',
  look: 'portra', counter: 'PUEBLOS BORRADOS', portada: { png: B + '/caratula/w-D.png' } /* Paco, 29 nov: «Vale, el concurso» */,
  voices: { salma: SALMA_EXPRESIVA }, sintonia: { src: 'SFX_sintonia-pueblos', db: -8 },
  musica: { src: MUSICA, ratio: 3, trozos: [MUS('promesa', 'dientes', 2, -3), MUS('sequias', 'pregunta', 40, -1)] }, // F8 Paco 29 nov: «la música no la escucho» → más tramo y más alta; nada en el pico
  cardSecs: 3.6, cardP1: 2.2, kb: 1.0, humanoExtra: 0, gap: { same: 0.2, change: 0.3 }, voiceDb: { salma: -25 }, duckRatio: 5,
  seguir: { activo: true, texto: 'Guárdalo y compártelo', seg: 20 }, // P19: versión corta (Paco, 28 nov: «Sí, así»)
  card: TT ? { l1: 'MÁS PUEBLOS BORRADOS', l2: 'SÍGUEME PARA MÁS', l3: '', l4: '', l5: '' } : { l1: 'MÁS PUEBLOS BORRADOS', l2: 'SUSCRÍBETE AL CANAL', l3: '▼  Mira el vídeo relacionado', l4: '', l5: '' }, // M14
  descartes: { M16: 'M16 (18 nov): shorts sin clip de la app', M10: 'subtítulos EN aparte (Y10)' },
  blocks,
}).catch(e => { console.error('FALLO:', e.message); process.exit(1); });
