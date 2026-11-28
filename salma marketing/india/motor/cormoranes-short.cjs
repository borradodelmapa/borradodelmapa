// SHORT 9:16 «El PÁJARO que pesca para el hombre hace 1.300 años» (título de Paco, 28 nov) · Pueblos borrados del mapa (28 nov 2026, 🎬 Vídeo; guion v2 aprobado por Paco: «Sí, adelante»).
// Guion de dirección: docs/pueblos-cormoranes-short-guion-direccion.md (revisor de guion nuevo, 28 nov). Narra solo Salma (F2). Sin IA.
// Vídeo: «Ujigawa Ukai, -2010? a» (Lens on Japan, Commons, CC BY 3.0) y C08 Kushiro (Junichi Kubota, CC BY 3.0). Fotos: Commons (fotos/ATRIBUCIONES.txt).
const fs = require('fs');
const { build } = require('./motor.cjs');
const { SALMA_DOC } = require('./voces.cjs');
const SALMA_EXPRESIVA = { ...SALMA_DOC, vs: { ...SALMA_DOC.vs, stability: 0.0 } }; // la de los episodios de Pueblos
const B = 'C:/Users/User/Desktop/salma/salma marketing/pueblos/cormoranes';
const F = n => 'FILE:' + B + '/' + n;
const TT = !!process.env.TIKTOK;
const MUSICA = process.env.MUSICA || 'SFX_fading-shoreline'; // S5: la elige Paco de oído
const UJI = (ss, db = -22) => ({ src: 'SFX_uji-ukai-real', ss, db, real: true }); // S1: sonido real del vídeo de Uji (fuego y agua)
const KUS = (ss, db = -24) => ({ src: 'SFX_kushiro-cormoran-real', ss, db, real: true });
const S = ({ sub, ...o }) => ({ who: 'salma', scene: true, sceneEnd: true, pause: o.pause ?? 0.15, ...o, ...(sub ? { subPartes: sub } : {}) });
const MUS = (de, a, ss, db = -12) => ({ de: { b: de }, a: { b: a, fin: 1, off: 0.6 }, ss, db, fi: 1.2, fo: 1.5, voz: 1 });
const UJIV = F('clips/uji.mp4'), KV = F('clips/kushiro.mp4');

const blocks = [
  S({ id: 'g0', emocion: 'calida', amb: UJI(20),
    text: 'Este cormorán pesca para una mujer. Un nudo en el cuello le impide tragarse los peces grandes. Los pequeños, sí.',
    en: ['This cormorant fishes for a woman.', 'A knot around its neck stops it from swallowing the big fish.', 'The small ones, it can.'],
    sub: [['Este cormorán pesca', 'para una mujer.'], ['Un nudo en el cuello'], ['le impide tragarse', 'los peces grandes.'], ['Los pequeños, sí.']],
    shots: [{ a: UJIV, sc: 'GP', ss: 23.4, cara: [0.58, 0.55] }, { a: UJIV, sc: 'PP', from: 'Un nudo', ss: 25.6, cara: [0.42, 0.5] }] }),
  S({ id: 'promesa', emocion: 'calida', amb: UJI(2),
    text: 'El oficio tiene más de mil trescientos años en Japón. Sus maestros creían que en cautividad no ponían huevos.',
    en: ['The craft is more than 1,300 years old in Japan.', 'Its masters believed the birds never laid eggs in captivity.'],
    sub: [['El oficio tiene más de', 'mil trescientos años en Japón.'], ['Sus maestros creían'], ['que en cautividad', 'no ponían huevos.']],
    cifra: [{ word: 'trescientos', text: '1.300 AÑOS', sub: '600 AÑOS ANTES QUE LA ALHAMBRA', dur: 1.6, size: 170 }],
    shots: [{ a: F('fotos/C17.jpg'), sc: 'GP', pan: [0.3, 0.5, 0.38, 0.5], z: 0.6 }, { a: F('fotos/C21.jpg'), sc: 'PM', from: 'años', pan: [0.62, 0.5, 0.56, 0.5], z: 0.9 }, { a: UJIV, sc: 'GP', from: 'Sus maestros', ss: 3.0, rotulo: 'UJI · KIOTO · 2010' }] }),
  { id: 'mapa', video: B + '/mapa-cormoranes.mp4', fixed: 2.5, amb: UJI(10, -30) },
  S({ id: 'origen', emocion: 'fria', amb: KUS(2),
    text: 'Casi todos salen de un acantilado de Hitachi, el único sitio de Japón donde está permitido capturarlos.',
    en: ['Almost all of them come from a cliff in Hitachi, the only place in Japan where catching them is allowed.'],
    sub: [['Casi todos salen', 'de un acantilado de Hitachi,'], ['el único sitio de Japón', 'donde está permitido capturarlos.']],
    shots: [{ a: F('fotos/C27.jpg'), sc: 'GP', pan: [0.45, 0.0, 0.45, 0.05], z: 0.5 }, { a: KV, sc: 'PM', from: 'el único', ss: 4.0, cara: [0.64, 0.5], rotulo: 'CORMORÁN JAPONÉS · KUSHIRO · 2012' }] }),
  S({ id: 'antes', emocion: 'fria', amb: UJI(36, -26),
    text: 'Antes se pescaba así en más de cien lugares. Hoy, en once.',
    en: ['It used to be done in more than a hundred places.', 'Today, in eleven.'],
    sub: [['Antes se pescaba así', 'en más de cien lugares.'], ['Hoy, en once.']],
    cifra: [{ word: 'cien', text: '+100 → 11', sub: 'LUGARES CON PESCA CON CORMORÁN', dur: 1.6, size: 170 }],
    shots: [{ a: F('fotos/C23.jpg'), sc: 'GP', pan: [0.45, 0.5, 0.55, 0.5], z: 0.55, rotulo: 'RÍO NAGARA · POSTAL ANTIGUA' }, { a: F('fotos/C22.jpg'), sc: 'PM', from: 'cien', pan: [0.5, 0.48, 0.5, 0.52], z: 0.8 }, { a: F('fotos/C30.jpg'), sc: 'GP', from: 'Hoy', pan: [0.5, 0.62, 0.44, 0.62], z: 0.3 }] }),
  S({ id: 'pico', emocion: 'fria', pico: true, datoFuerte: true, pause: 0.3, amb: UJI(9),
    text: 'En 2014, en Uji, una pareja puso cinco.',
    en: ['In 2014, in Uji, a pair laid five.'],
    sub: [['En 2014, en Uji,'], ['una pareja puso cinco.']],
    cifra: [{ word: 'pareja', text: '5 HUEVOS', sub: '2014 · UJI', dur: 1.8, size: 170 }],
    shots: [{ a: UJIV, sc: 'GP', ss: 37.8, cara: [0.58, 0.62] }] }),
  S({ id: 'utty', emocion: 'calida', humano: true, amb: UJI(32),
    text: 'Los incubaron y solo nació uno. Utty creció creyendo que los maestros eran sus padres.',
    en: ['They incubated them and only one hatched.', 'Utty grew up believing the masters were its parents.'],
    sub: [['Los incubaron', 'y solo nació uno.'], ['Utty creció creyendo'], ['que los maestros', 'eran sus padres.']],
    cifra: [{ word: 'Utty', text: 'UTTY', sub: '29 JUNIO 2014 · UJI', dur: 0.9, size: 170 }],
    shots: [{ a: UJIV, sc: 'PM', ss: 12.0, cara: [0.5, 0.5] }, { a: UJIV, sc: 'PP', from: 'que los', ss: 29.4, cara: [0.62, 0.3], rotulo: 'MARIKO SAWAKI · MAESTRA DE UJI · 2010' }] }),
  S({ id: 'cierre', emocion: 'calida', pause: 0.15, amb: KUS(30),
    text: 'Hoy hay doce, todos nacidos en Uji. Como no temen a las personas, en Uji los sueltan sin cuerda: es el único sitio de Japón donde se hace.',
    en: ['Today there are twelve, all born in Uji.', 'Since they are not afraid of people, in Uji they release them without a rope: the only place in Japan where it is done.'],
    sub: [['Hoy hay doce,', 'todos nacidos en Uji.'], ['Como no temen a las personas,'], ['en Uji los sueltan sin cuerda:'], ['es el único sitio de Japón', 'donde se hace.']],
    cifra: [{ word: 'doce', text: '12', sub: 'TODOS NACIDOS EN UJI', dur: 1.3, size: 200 }],
    shots: [{ a: UJIV, sc: 'GP', ss: 8.0, cara: [0.3, 0.5] }, { a: KV, sc: 'PM', from: 'sueltan', ss: 30.6, cara: [0.76, 0.5], rotulo: 'CORMORÁN SALVAJE · KUSHIRO · 2012' }] }),
  S({ id: 'pregunta', emocion: 'calida', pause: 0.15, amb: UJI(43.6, -26), // P19 (2): pregunta final antes de la tarjeta (Paco: «Sí, así», 28 nov)
    text: '¿Irías a Uji a verlo?', // N10: la larga llevaba el short a 63,5 s
    en: ['Would you go to Uji to see it?'],
    sub: [['¿Irías a Uji a verlo?']],
    shots: [{ a: UJIV, sc: 'GP', ss: 16.0, cara: [0.5, 0.5] }] }), // Uji, con su barca y su fuego
  { id: 'silencio', video: B + '/clips/uji-silencio.mp4', fixed: 0.75, amb: UJI(43.6) }, // M43
];
fs.writeFileSync(B + '/guion-short.txt', blocks.filter(b => b.who).map(b => b.text).join('\n') + '\n');
console.log('VOZ: ' + blocks.filter(b => b.who).reduce((a, b) => a + (b.voz || b.text).length, 0) + ' caracteres');
if (process.env.SOLO_TEXTO) process.exit(0);
build({
  titulo: 'LOS MAESTROS DEL CORMORÁN · PUEBLOS BORRADOS DEL MAPA', id: 'pueblos-cormoranes-short-v1' + (TT ? '-tiktok' : ''),
  nombre: ['cormorán'], fecha: '2026-12-02', fechaTikTok: '2026-12-02', // Paco, 28 nov: «PUBLICA EL MIERCOLES» (YouTube 16:00, TikTok 18:00)
  out: B + '/salida-short', fotosSerie: B + '/fotos', ultima: B + (TT ? '/ULTIMA-short-tiktok' : '/ULTIMA-short'), ultimaNombre: 'el-pajaro-que-pesca-para-el-hombre-cormoranes-japon',
  look: 'portra', counter: 'PUEBLOS BORRADOS', portada: { png: B + '/caratula/corm-L.png' } /* Paco, 28 nov: «OK A LA CARATULA» */,
  voices: { salma: SALMA_EXPRESIVA }, sintonia: { src: 'SFX_sintonia-pueblos', db: -8 },
  musica: { src: MUSICA, ratio: 3, trozos: [MUS('origen', 'antes', 2), MUS('cierre', 'cierre', 30)] }, // N14-4: sin música en lo humano (utty); nada en el pico
  cardSecs: 4.0, cardP1: 2.2, kb: 1.0, humanoExtra: 0, gap: { same: 0.2, change: 0.4 }, voiceDb: { salma: -25 }, duckRatio: 5,
  seguir: { activo: true, texto: 'Guárdalo y compártelo', seg: 20 }, // P19 (28 nov): versión corta, la frase entera no cabe en la franja (Paco: «Sí, así»)
  card: TT ? { l1: 'MÁS PUEBLOS BORRADOS', l2: 'SÍGUEME PARA MÁS', l3: '', l4: '', l5: '' } : { l1: 'MÁS PUEBLOS BORRADOS', l2: 'SUSCRÍBETE AL CANAL', l3: '▼  Mira el vídeo relacionado', l4: '', l5: '' }, // M14
  descartes: { M16: 'M16 (18 nov): shorts sin clip de la app', M10: 'subtítulos EN aparte (Y10)' },
  blocks,
}).catch(e => { console.error('FALLO:', e.message); process.exit(1); });
