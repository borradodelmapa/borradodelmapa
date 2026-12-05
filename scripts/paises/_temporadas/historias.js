// Entradas del blog que juntan varios países (largos de temporada): no son de ningún país, así que no salen en «Historias por país» (variosPaises).
// Las junta scripts/blog-viajes-data.js; «orden» = orden en el blog.
const EPS = [
  ['filipinas', 'filipinas-whang-od-tatuadora-kalinga'], ['filipinas', 'filipinas-sagada-ataudes-colgantes'], ['corea-del-sur', 'corea-haenyeo-mujeres-del-mar-jeju'],
  ['india', 'india-konyak-ultimos-tatuados-nagaland'], ['tailandia', 'tailandia-moken-nomadas-del-mar-surin'], ['india', 'india-sentineleses-isla-que-no-se-visita'],
  ['japon', 'japon-ainu-hokkaido-tatuaje-prohibido'], ['china', 'china-mosuo-lago-lugu-matrimonio-andante'], ['mongolia', 'mongolia-dukha-pastores-de-renos'], ['mongolia', 'mongolia-cazadores-con-aguila-bayan-olgii'],
];
// Las fuentes son las de cada episodio: se juntan de ahí, no se copian.
const fuentes = () => {
  const vistas = new Set();
  return EPS.flatMap(([pais, slug]) => require(`../${pais}/historias.js`).find((e) => e.slug === slug).fuentes).filter((f) => !vistas.has(f.u) && vistas.add(f.u));
};
const W = (t, u) => ({ t, u });
const H = (slug) => '/blog/viajes/' + slug;
const LUZON = '/luzon-norte-en-4-dias-banaue-batad-sagada-y-buscalan-brjk';

module.exports = [
  // Largo 16:9 de la temporada 1 · montaje y capítulos: salma marketing/pueblos/temporada-1 · YouTube, jue 19 nov 2026 a las 15:30
  {
    orden: 215,
    slug: 'pueblos-borrados-del-mapa-temporada-1',
    variosPaises: true,
    fecha: '2026-11-19',
    serie: 'Pueblos borrados del mapa',
    cap: 'Temporada 1',
    pais: 'Asia',
    formato: '16:9',
    caratula: 'pueblos', // carátula de YouTube (Y18, aprobada por Paco el 13 nov 2026) = portada del blog y de la story (Y15)
    youtube: '_SnSzkDIkmw', // público desde el 18 nov 2026 (comprobado con oEmbed)
    titulo: 'TRIBUS que desaparecen: las 10 últimas culturas de Asia',
    resumen: 'Diez pueblos de Asia cuyas culturas se están borrando del mapa: la última gran tatuadora de Filipinas, las buceadoras de Jeju, los últimos konyak con la cara tatuada y los nómadas del mar. Quiénes son, qué están perdiendo y cómo llegar con respeto.',
    video: 'pueblos-t1-largo.mp4',
    realidad: 'Documental narrado por Salma con fotos y vídeos de archivo con licencia libre. Algunas escenas son recreaciones y llevan rótulo. Autores y fuentes, al final de la página.',
    creditosDe: 'salma marketing/pueblos/temporada-1',
    fotosEpisodios: 'salma marketing/pueblos',
    fotos: { portada: 'whang-od/W39', posicion: '72% 30%', galeria: [
      ['haenyeo/W27', 'Una haenyeo entra al agua con el flotador y la red, en Jeju.'],
      ['konyak/W52', 'El tatuaje del pecho de un konyak, en Longwa.'],
      ['mosuo/W9', 'Remando en el lago Lugu, la tierra de los mosuo.'],
      ['aguila/W49', 'Cazadores con águila a caballo, en Mongolia.'],
      ['dukha/W7', 'Una tienda dukha en el bosque.'],
      ['konyak/W62', 'La fiesta de Aoleang de los konyak.'],
    ] },
    cifras: [['10', 'Pueblos'], ['7', 'Países de Asia'], ['13 min', 'De documental']],
    // Web Story (stories/<slug>/, scripts/build-stories.js, 8 nov 2026): 5-7 slides, una idea por slide, frases cortas. La última lleva al artículo.
    story: {
      portada: 'whang-od/W27',
      slides: [
        { foto: 'whang-od/W27', h: 'Pueblos que se borran del mapa', t: 'Diez pueblos de Asia cuyas culturas se están borrando del mapa. Quiénes son, qué están perdiendo y cómo llegar con respeto.', credito: ['Lee', 'CC BY 2.0'] },
        { foto: 'haenyeo/W27', h: 'Las buceadoras de Jeju', t: 'Bajan al fondo del mar sin botella con más de setenta años. A finales de 2025 quedaban 2.371, casi la mitad que diez años antes.', credito: ['idobi', 'CC BY-SA 3.0'] },
        { foto: 'konyak/W90', h: 'Las últimas caras tatuadas', t: 'En Nagaland, los últimos guerreros konyak con la cara tatuada tienen entre ochenta y noventa y cinco años.', credito: ['JyotiPN', 'CC BY-SA 4.0'] },
        { foto: 'sentineleses/W1', h: 'La isla que no se visita', t: 'Nadie sabe cuántos sentineleses hay: de 15 a 500. Nuestras enfermedades podrían acabar con ellos. Acercarse es ilegal.', credito: ['PJeganathan', 'CC BY-SA 4.0'] },
        { foto: 'mosuo/W24', h: 'El matrimonio andante', t: 'Junto al lago Lugu, los mosuo viven en la casa de la familia de la madre y, por tradición, no se casan.', credito: ['Rod Waddington', 'CC BY-SA 2.0'] },
        { foto: 'dukha/W1', h: 'Los pastores de renos', t: 'En la taiga del norte de Mongolia quedan unos doscientos dukha. Cada vez más familias bajan cuando los hijos van al colegio.', credito: ['MN5', 'CC0'] },
        { foto: 'aguila/W48', h: 'Con respeto', t: 'Y los cazadores con águila del Altái. En cada pueblo, pide permiso antes de fotografiar: son personas, no una atracción.', credito: ['Ceyhun Kavakci', 'CC BY-SA 2.0'], salida: 'Ver el documental' },
      ],
    },
    secciones: [
      { h: 'Whang-Od, la última mambabatok · Filipinas', min: '0:00', foto: ['whang-od/W27', 'Whang-Od, con la varilla del *batok* en la mano.'], p: [
        'En **Buscalan**, en las montañas de Kalinga, la tatuadora más anciana de Filipinas sigue golpeando la piel con una espina. Tiene entre 107 y 109 años: nadie conoce la fecha exacta. Su arte tiene relevo en las aprendices del pueblo; sus cantos, no.',
        '**Para ir:** guía local obligatorio y hora y media a pie desde la carretera. Whang-Od tatúa pocas horas al día y las aprendices atienden a la mayoría de los visitantes. Pide permiso antes de hacer fotos.' ],
        enlaces: [['La historia completa', H('filipinas-whang-od-tatuadora-kalinga')], ['Buscalan', '/destinos/buscalan-filipinas.html'], ['Guía de Luzón Norte en 4 días', LUZON]] },
      { h: 'Los ataúdes colgantes de Sagada · Filipinas', min: '1:42', foto: ['sagada/W02', 'Ataúdes colgados de la roca en el Valle del Eco.'], p: [
        'En las montañas de Luzón, a unos 1.500 metros, los ataúdes no se entierran: cuelgan de la roca. Por qué tan alto, quién tiene derecho a ese entierro y por qué cada vez se ven menos.',
        '**Para ir:** registro obligatorio en la oficina de turismo y guía local para bajar al Valle del Eco. No toques los ataúdes ni te subas a ellos, y haz fotos solo donde lo permita el guía.' ],
        enlaces: [['La historia completa', H('filipinas-sagada-ataudes-colgantes')], ['Sagada', '/destinos/sagada-filipinas.html'], ['Guía de Luzón Norte en 4 días', LUZON]] },
      { h: 'Las haenyeo de Jeju · Corea del Sur', min: '3:00', foto: ['haenyeo/W42', 'En el mar, junto al flotador naranja (*taewak*) que marca dónde bucea cada una.'], p: [
        'En la isla de Jeju, mujeres de más de setenta años siguen bajando al fondo del mar sin botella, a diez metros y las más expertas a veinte. A finales de 2025 quedaban **2.371**, casi la mitad que diez años antes, y dos de cada tres tienen setenta años o más.',
        '**Para ir:** el Museo de las Haenyeo está en Hado-ri, en el este de la isla. No entres en sus zonas de pesca ni cojas nada del mar, y pide permiso antes de hacerles fotos.' ],
        enlaces: [['La historia completa', H('corea-haenyeo-mujeres-del-mar-jeju')], ['Jeju', '/destinos/jeju-corea-del-sur.html']] },
      { h: 'Los konyak, los últimos tatuados · India', min: '4:26', foto: ['konyak/W90', 'Nyemwang Wanghu, uno de los últimos cazadores de cabezas tatuados.'], p: [
        'En Nagaland, en la frontera de la India con Birmania, los últimos guerreros konyak con la cara tatuada tienen entre ochenta y noventa y cinco años. Cuando se vayan, se irán las últimas caras que cuentan esa historia.',
        '**Para ir:** Nagaland volvió a exigir un permiso a los extranjeros en diciembre de 2024: confírmalo justo antes de viajar. La fiesta de Aoleang es del 1 al 6 de abril, en el distrito de Mon. Los tatuados son personas, no una atracción: pide permiso antes de fotografiar a nadie.' ],
        enlaces: [['La historia completa', H('india-konyak-ultimos-tatuados-nagaland')]] },
      { h: 'Los moken, nómadas del mar · Tailandia', min: '5:48', foto: ['moken/W25', 'Una anciana moken de Surin.'], p: [
        'Durante siglos vivieron en barcas entre Tailandia y Birmania. En 2004 se salvaron del tsunami porque reconocieron la ola de sus leyendas. Hoy viven en un poblado fijo, y el último *kabang* de Surin se construyó en 2006.',
        '**Para ir:** el parque nacional de Mu Ko Surin abre del 15 de octubre al 15 de mayo y la entrada se compra antes, por internet. Sigue al guía del poblado y pide permiso antes de fotografiar a nadie.' ],
        enlaces: [['La historia completa', H('tailandia-moken-nomadas-del-mar-surin')], ['Tailandia', '/destinos/tailandia.html']] },
      { h: 'Los sentineleses, la isla que no se visita · India', min: '7:05', foto: ['sentineleses/W1', 'La isla por la ventanilla de un avión comercial.'], p: [
        'En la isla Sentinel del Norte, en las Andamán, vive un pueblo que no deja entrar a nadie. Nadie sabe cuántos son (las estimaciones van de 15 a 500) ni entiende su idioma, y tienen buenas razones para no querer visitas: nuestras enfermedades podrían acabar con ellos.',
        '**No se visita:** acercarse a la isla es ilegal en la India. Si vas a las Andamán, tampoco hagas tours para ver a los jarawa por la carretera de su reserva.' ],
        enlaces: [['La historia completa', H('india-sentineleses-isla-que-no-se-visita')]] },
      { h: 'Los ainu, el tatuaje prohibido · Japón', min: '8:30', foto: ['ainu/W5', 'Mujer ainu con el tatuaje de la boca (colección Bälz).'], p: [
        'Las niñas ainu se tatuaban la boca desde pequeñas hasta que Japón lo prohibió en 1871. Después les quitaron la caza, la pesca y el idioma, que hoy tiene como mucho dos hablantes nativos. Japón no los reconoció como pueblo indígena hasta 2019.',
        '**Para ir:** Upopoy, el Museo Nacional Ainu, está en Shiraoi, a una hora de Sapporo en tren, y cierra los lunes. Pregunta antes de fotografiar a nadie en las danzas o talleres.' ],
        enlaces: [['La historia completa', H('japon-ainu-hokkaido-tatuaje-prohibido')]] },
      { h: 'Los mosuo y el matrimonio andante · China', min: '9:37', foto: ['mosuo/W24', 'Una abuela mosuo en la puerta de su casa.'], p: [
        'Junto al lago Lugu, entre Yunnan y Sichuan, los mosuo viven en la casa de la familia de la madre y, por tradición, no se casan: practican el matrimonio andante. El turismo está cambiando su forma de vida: en 2025 había 378 hostales en el lago.',
        '**Para ir:** se llega por carretera desde Lijiang. Su forma de familia no es un espectáculo: pregunta antes de fotografiar y no preguntes por el matrimonio andante como si fuera una curiosidad.' ],
        enlaces: [['La historia completa', H('china-mosuo-lago-lugu-matrimonio-andante')], ['Lijiang', '/destinos/lijiang-yunan-china.html']] },
      { h: 'Los dukha, pastores de renos · Mongolia', min: '10:39', foto: ['dukha/W1', 'Montando en reno por la taiga nevada.'], p: [
        'En la taiga del norte de Mongolia, junto a Siberia, los dukha viven de sus renos: les dan leche, queso y transporte. Quedan unos doscientos, y cada vez más familias bajan de la taiga cuando sus hijos tienen que ir al colegio.',
        '**Para ir:** de Mörön a Tsagaannuur, 9-12 horas en coche por pistas, y después 4-8 horas a caballo. Hace falta un permiso de zona fronteriza. Pregunta antes de fotografiar, sobre todo a niños y ceremonias.' ],
        enlaces: [['La historia completa', H('mongolia-dukha-pastores-de-renos')]] },
      { h: 'Los cazadores con águila · Mongolia', min: '11:43', foto: ['aguila/W48', 'Un cazador kazajo en el festival.'], p: [
        'En los montes Altái, en el oeste de Mongolia, los kazajos de Bayan-Ölgii cazan zorros a caballo con águilas reales. Nadie sabe cuántos quedan: las cifras van de 60 a 250. Una niña, Aisholpan, abrió la tradición a las chicas.',
        '**Para ir:** el Festival del Águila Dorada es el primer fin de semana de octubre en Shar Nuur, a 15 km de Ölgii. Pide permiso antes de fotografiar a los cazadores y no pagues por posar con un águila.' ],
        enlaces: [['La historia completa', H('mongolia-cazadores-con-aguila-bayan-olgii')]] },
    ],
    cierre: 'Cada pueblo tiene su historia completa, con más datos, su ficha útil y sus fuentes.',
    nota: 'Datos de octubre y noviembre de 2026. Permisos, accesos y precios cambian: confírmalos en fuentes oficiales antes de ir. Estas son las fuentes de los diez episodios.',
    get fuentes() { return fuentes(); },
  },
  // Largo 16:9 · montaje: india/motor/tatuajes-doc.cjs · minutos: tatuajes/capitulos.txt · fuentes: docs/tatuajes-documental-fuentes.md · YouTube 0nNCUhMiSdI, lun 23 nov 2026 a las 10:00 (poner youtube: '0nNCUhMiSdI' cuando sea público)
  {
    orden: 216,
    slug: 'historia-de-los-tatuajes',
    variosPaises: true,
    fecha: '2026-11-09',
    serie: 'Documentales',
    cap: 'Documental',
    salmaPais: 'viajar',
    formato: '16:9',
    caratula: 'tatuajes', // carátula de YouTube (Y18, aprobada por Paco el 13 nov 2026) = portada del blog y de la story (Y15)
    youtube: '0nNCUhMiSdI', // público desde el 23 nov 2026 (comprobado con oEmbed el 27 nov)
    titulo: 'La HISTORIA de los tatuajes: de Ötzi a la Yakuza',
    resumen: 'La historia de los tatuajes en 5.300 años: del hombre de hielo de los Alpes a los maoríes, las cárceles rusas, las maras y la Yakuza. Por qué nos tatuamos y por qué las mafias empiezan a esconderlo.',
    video: 'historia-de-los-tatuajes.mp4',
    realidad: 'Documental narrado por Salma con fotos de archivo con licencia libre. Algunas escenas están animadas a partir de fotos antiguas: Ötzi, el retrato maorí, la mujer ainu, los tatuadores samoanos y el tatuado japonés. El resto son fotos reales. Autores y fuentes, al final de la página.',
    creditosDe: 'salma marketing/tatuajes',
    otraSerie: 'salma marketing/pueblos',
    creditosIds: ['W1', 'W43', 'W85', 'W88', 'ainu/W4'],
    creditosIntro: 'Fotos de Wikimedia Commons, Flickr y Openverse, y sonidos de ambiente, con licencia libre. Gracias a sus autores:',
    creditosExtra: [
      ['Sonido: ultradust', 'CC BY 4.0', 'https://freesound.org/people/ultradust/sounds/165126/'],
      ['Sonido: W.carter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Wind_in_Swedish_pine_forest_at_25_mps.ogg'],
      ['Sonido: Amada44', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Jungle_Sound_Thailand_Phuket.flac'],
      ['Sonido: kyles', 'CC0', 'https://freesound.org/people/kyles/sounds/637566/'],
      ['Sonido: Robert EA Harvey', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Birdsong_Bourne_Woods_2020-04-27_0722.mp3'],
      ['Sonido: Sallyamane', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Caminando_en_madrugada.ogg'],
    ],
    fotos: { portada: 'W54', posicion: '50% 30%', galeria: [
      ['W87', 'Tatuaje japonés fotografiado por Kusakabe Kimbei.'],
      ['W101', 'Casa comunal iban en el parque nacional de Batang Ai, en Borneo.'],
      ['W90', 'Tatuaje tradicional en Samoa.'],
      ['W84', 'Un irezumi de cuerpo entero.'],
      ['W147', 'Aviso de «sin tatuajes» en un balneario japonés.'],
      ['W133', 'La espalda tatuada de un preso, en una cárcel de Lituania en 2010.'],
    ] },
    cifras: [['5.300', 'Años de historia'], ['17', 'Capítulos'], ['8 min', 'De documental']],
    story: {
      portada: 'W20',
      slides: [
        { foto: 'W54', h: 'Historia de los tatuajes', t: 'Para curarse, para decir de qué pueblo eres, como castigo o para entrar en una mafia.', credito: ['Bhrigu bayan', 'CC BY-SA 4.0'] },
        { foto: 'W6', h: 'Ötzi: 61 tatuajes', t: 'Murió en los Alpes hace unos 5.300 años. La mayoría de sus tatuajes coinciden con puntos de acupuntura.' },
        { foto: 'W14', h: 'Japón: del castigo al estigma', t: 'El tatuaje marcó a condenados durante siglos. En 1868 se prohibió, y esa prohibición lo unió a la delincuencia.' },
        { foto: 'W46', h: 'El tā moko maorí', t: 'No se hacía con aguja, sino con cincel. Su origen está ligado al luto.' },
        { foto: 'W131', h: 'El código de las cárceles rusas', t: 'Cada cúpula, una condena. Un tatuaje que no te habías ganado podía costarte la vida.' },
        { foto: 'W113', h: 'Las maras', t: 'Un informe de 2014 decía que muchos miembros de la MS-13 en Honduras habían dejado de tatuarse: los delataba.' },
        { foto: 'W208', h: '¿Y tú, por qué te tatúas?', t: 'De Ötzi a la Yakuza, la historia completa y con fuentes.', salida: 'Ver el documental' },
      ],
    },
    secciones: [
      { h: '¿Por qué te tatúas?', min: '0:00', foto: ['W20', 'Shi Jin, el de los nueve dragones tatuados, en un grabado de Utagawa Kuniyoshi.'], p: [
        'A lo largo de la historia, la gente se ha tatuado para curarse, para decir de qué pueblo es, como castigo, para marcar su rango en la cárcel o para entrar en una mafia. Este documental sigue esa marca durante 5.300 años, de los Alpes a Nueva Zelanda, Samoa, Borneo, Japón, India, Rusia, Centroamérica, Italia, Hong Kong y México.',
      ] },
      { h: 'Ötzi: el tatuaje como medicina', min: '0:21', foto: ['W6', 'Reconstrucción de Ötzi en un museo.'], p: [
        '**Ötzi**, la momia de los Alpes, murió hace unos 5.300 años con **61 tatuajes** mapeados con imagen multiespectral. La mayoría coinciden con puntos de acupuntura.',
        'Uno, en las costillas, no está cerca de ninguna articulación: los investigadores creen que podía servir para tratar un dolor en el pecho. Es una teoría, pero apunta a una función médica y no decorativa.',
      ] },
      { h: 'De dónde viene la palabra «tattoo»', min: '0:49', foto: ['W9', '«Cabeza de un nativo de Otaheite», dibujo de Sydney Parkinson.'], p: [
        'Viene del tahitiano y samoano *tatau* (en marquesano, *tatu*). Se registró por primera vez en inglés en 1769, en los escritos del capitán Cook.',
      ] },
      { h: 'Japón: del castigo al estigma', min: '1:06', foto: ['W14', 'Marcas penales japonesas, en la enciclopedia Kojiruien.'], p: [
        'En Japón, el tatuaje se usó como castigo penal desde el periodo Kofun (300-600) y siguió marcando a condenados durante el periodo Edo. El gobierno Meiji lo prohibió al empezar su etapa, en 1868.',
        'Fue esa prohibición la que lo empujó a la clandestinidad y lo unió a la criminalidad. Se legalizó en 1948, con las fuerzas de ocupación.',
      ] },
      { h: 'Maoríes: el tā moko', min: '1:45', foto: ['W46', 'Tuterei Karewa, de los Ngāti Maru, retratado por Arthur James Iles.'], p: [
        'En Nueva Zelanda, el **tā moko** se talla con cincel: son cortes en la piel y no una simple punción, y por eso deja una cicatriz distinta a la de otros tatuajes polinesios.',
        'Te Ara, la enciclopedia de Nueva Zelanda, lo liga al luto (las mujeres se cortaban la piel y añadían hollín en memoria de alguien querido) y a la mitología: el dios Rūaumoko y el mito de Mataora y Niwareka.',
      ] },
      { h: "Samoa: el pe'a", min: '2:17', foto: ['W89', 'Instrumentos tradicionales del tatuaje en el Pacífico.'], p: [
        "El **pe'a** cubre de la cintura a las rodillas. En teoría se hace en cinco sesiones a lo largo de unos diez días; en la práctica, por el dolor y la curación, pueden ser semanas. Se golpea un peine de hueso, el *ausogi'aso*, con una maceta, el *sausau*.",
        "Un pe'a a medias se consideraba vergonzoso. Antes era requisito para el título de *matai*, jefe de familia. Ya no lo es, pero muchos lo siguen haciendo a la manera tradicional.",
      ], enlaces: [['Samoa', '/destinos/samoa.html']] },
      { h: 'Borneo: los iban', min: '2:43', foto: ['W100', 'Dos hombres iban, en una foto de la colección del Tropenmuseum.'], p: [
        'Entre los iban, un tatuaje de rana en la garganta se cree que protege de morir decapitado en combate. El primero de un hombre suele ser el *bunga terung*, una espiral en el hombro, antes de su *bejalai*, un viaje iniciático.',
        'Creen que los espíritus conceden los tatuajes en sueños, y que un hombre sin tatuajes es casi invisible para los dioses.',
      ], enlaces: [['Kuching', '/destinos/kuching-malasia.html']] },
      { h: 'Los ainu de Hokkaido', min: '3:10', foto: ['ainu/W5', 'Mujer ainu con el tatuaje de la boca (colección Bälz).'], p: [
        'Las mujeres ainu se tatuaban la boca y los antebrazos. Empezaban entre los 10 y los 13 años, a veces antes, y terminaban hacia los 15 o 16: era la señal de que estaban listas para casarse. La colonización japonesa de Hokkaido, entre 1869 y 1904, acabó prohibiéndolo.',
      ], enlaces: [['Los ainu: el tatuaje prohibido', '/blog/viajes/japon-ainu-hokkaido-tatuaje-prohibido']] },
      { h: 'Las apatani de India', min: '3:33', foto: ['W55', 'Una mujer apatani trabajando en el campo.'], p: [
        'En el valle de Ziro, las mujeres apatani llevaban tatuaje facial, el *tippei*, y tapones de nariz de madera. Empezaron como protección contra el rapto, no por estética. Se hacían a los 10 años, a manos de mujeres mayores. Se prohibieron en los años setenta y hoy solo los llevan las mayores.',
      ] },
      { h: 'Tatuajes de cárcel en Rusia', min: '3:53', foto: ['W131', 'Preso tatuado en una cárcel de Lituania, en 2010.'], p: [
        'En las cárceles rusas, cada tatuaje de los *vory v zakone* decía algo concreto. Estrellas en hombros o rodillas: «no me arrodillo ante nadie»; la de ocho puntas marca rango. Cúpulas ortodoxas en el pecho: cada una, una condena; tres, preso para siempre. Un ojo en el pecho: «te vigilo». Un gato: el ladrón profesional.',
        'Llevar uno sin haberlo ganado era peligroso. En los años cincuenta, bajo la represión de Jrushchov, podía castigarse con violación o muerte. Hacia los setenta, al extenderse entre los presos jóvenes, los líderes dejaron de castigarlo así.',
      ] },
      { h: 'Maras: la MS-13', min: '4:44', foto: ['W113', 'Tatuaje de la MS-13, en una foto del servicio de inmigración de EE. UU.'], p: [
        'Un informe de inteligencia hondureño, publicado por El Heraldo y resumido por InSight Crime en 2014, decía que muchos miembros de la MS-13 en Honduras habían dejado de tatuarse símbolos de la pandilla. El motivo lo dio una fuente policial anónima: les identificaban tanto la policía como las bandas rivales.',
      ] },
      { h: 'Yakuza', min: '5:08', foto: ['W150', 'Tebori, el tatuaje japonés hecho a mano.'], p: [
        'La Yakuza heredó el *irezumi* integral, el *tebori*, hecho a mano. Pero el estigma que nació con la prohibición Meiji sigue vivo: balnearios, gimnasios y negocios prohíben la entrada a quien lleva tatuajes visibles, y muchos miembros evitan tatuarse por eso.',
      ] },
      { h: 'Cosa Nostra y Camorra', min: '5:31', foto: ['W153', 'Dibujo de un camorrista tatuado.'], p: [
        'La mayoría de los miembros de la Cosa Nostra no llevan tatuajes específicos de pertenencia, aunque hay excepciones documentadas, como un caso de «mano negra».',
        'La Camorra es lo contrario: tiene tradición de tatuaje carcelario desde el siglo XIX, para marcar lealtad. Un grupo joven de Ponticelli se ganó el apodo de «los tatuados» por tatuarse el nombre de su jefe.',
      ] },
      { h: 'Tríadas chinas', min: '5:59', foto: ['W226', 'Un dragón tatuado en la espalda, en Hong Kong.'], p: [
        'Los tatuajes de dragón y tigre marcaban antiguamente el rango en las tríadas. El criminólogo P. Sundramoorthy, de la Universiti Sains Malaysia, explicaba en 2020 que hoy, en las bandas de Malasia, el tatuaje ya no forma parte de la iniciación: lo evitan para no ser detectados. Un tatuaje así, por sí solo, ya no prueba pertenencia.',
      ] },
      { h: 'México: la Santa Muerte', min: '6:23', foto: ['W161', 'Interior del Templo de la Santa Muerte, en Querétaro.'], p: [
        'La Santa Muerte se tatúa pidiendo protección y la llaman «la santa narco». Los investigadores Kate Kingsbury y Andrew Chesnut rechazan esa etiqueta por reduccionista: la presentan como la patrona de los dos bandos de la guerra contra el narco. También la veneran policías, militares y guardias de prisión.',
        'En marzo de 2009, en Nuevo Laredo, con soldados vigilando, las excavadoras arrasaron más de treinta altares. La versión oficial fue que estaban en terreno público sin permiso; los militares los llamaban narcoaltares.',
      ] },
      { h: 'La mafia rusa hoy', min: '7:04', foto: ['W127', 'El campo de Vorkutá, en la Unión Soviética.'], p: [
        'El código de los *vory v zakone* sobrevivió a la caída de la URSS: la Bratva es la red más amplia, con los *vory* como élite. Pero ya se había empezado a resquebrajar en los años cuarenta, con los presos que volvían del Ejército Rojo y sí colaboraban con el Estado. Las fuentes no aclaran si el sistema de tatuajes sobrevivió igual.',
      ] },
      { h: 'Por qué nos tatuamos hoy', min: '7:30', foto: ['W208', 'Un tatuador trabajando.'], p: [
        'Yakuza, tríadas y maras aparecen en estas fuentes con el mismo patrón: el tatuaje que antes probaba pertenencia puede delatar. Fuera de las cárceles, casi todos nos tatuamos por gusto: por un viaje, por un recuerdo o por alguien a quien no queremos olvidar.',
      ] },
    ],
    cierre: 'Si vas a viajar a alguno de estos lugares, pregunta antes de fotografiar a nadie: un tatuaje puede contar una historia que no te corresponde a ti enseñar.',
    nota: 'Datos revisados en noviembre de 2026. Donde las fuentes son parciales o discuten, lo decimos: las maras con un informe de 2014, las tríadas solo con el caso de Malasia. Sobre la mafia rusa, no hay confirmación de que el sistema de tatuajes siga igual.',
    fuentes: [
      W('Smithsonian Magazine: los 61 tatuajes de Ötzi', 'https://www.smithsonianmag.com/smart-news/61-tattoos-otzi-5300-year-old-iceman-180954035/'),
      W('Etymonline: tattoo', 'https://www.etymonline.com/word/tattoo'),
      W('Wikipedia: Irezumi', 'https://en.wikipedia.org/wiki/Irezumi'),
      W('Te Ara: tā moko', 'https://teara.govt.nz/en/ta-moko-maori-tattooing/page-1'),
      W('Pitt Rivers Museum: tatuaje samoano', 'https://web.prm.ox.ac.uk/bodyarts/index.php/permanent-body-arts/tattooing/175-samoan-tattooing.html'),
      W('SAYS: tatuajes tribales de Sarawak', 'https://says.com/my/lifestyle/the-history-behind-sarawak-s-ancient-tribal-tattoos'),
      W('Wikipedia: pueblo ainu', 'https://en.wikipedia.org/wiki/Ainu_people'),
      W('Vajiram & Ravi: las apatani', 'https://vajiramandravi.com/current-affairs/who-are-apatani-tribes/'),
      W('Wikipedia: tatuajes criminales rusos', 'https://en.wikipedia.org/wiki/Russian_criminal_tattoos'),
      W('InSight Crime: informe sobre las pandillas de Honduras', 'https://insightcrime.org/news/brief/investigation-reveals-social-control-of-honduras-gangs/'),
      W('JHU Stripe: tatuajes de la mafia siciliana', 'https://stripe.jhu.edu/news/sicilian-mafia-tattoos'),
      W('Worldcrunch: tatuajes de la mafia italiana', 'https://worldcrunch.com/culture-society/italian-mafia-tattoos-camorra'),
      W('MCPF / Free Malaysia Today: tríadas en Malasia', 'https://www.mcpfpg.org/triads-no-longer-tattoo-their-initiates-says-expert'),
      W('Wikipedia: mafia rusa', 'https://en.wikipedia.org/wiki/Russian_mafia'),
      W('Kingsbury y Chesnut (2020): Not Just a Narcosaint', 'https://link.springer.com/article/10.1007/s41603-020-00095-2'),
      W('Baylor: resumen sobre la Santa Muerte', 'https://religionwatch.web.baylor.edu/news/story/2020/santa-muerte-folk-saint-both-sides-drug-wars'),
      W('NPR: los altares de Nuevo Laredo, 2009', 'https://www.npr.org/transcripts/102928118'),
      W('AP en Sun Journal: Nuevo Laredo, 2009', 'https://www.sunjournal.com/?p=85763'),
    ],
  },
  // Largo 16:9 · montaje: india/motor/tuvalu-preguntas.cjs (v5) · minutos: pueblos/tuvalu/capitulos.txt · guion y fuentes: docs/tuvalu-guion-direccion.md · YouTube, vie 27 nov 2026 a las 10:00 (poner youtube: 'QMWkfY186lk' SOLO cuando sea público)
  {
    orden: 217,
    slug: 'tuvalu-se-hunde-asi-se-vive',
    variosPaises: true,
    fecha: '2026-11-26',
    serie: 'Documentales',
    cap: 'Documental',
    pais: 'Tuvalu',
    formato: '16:9',
    caratula: 'tuvalu', // carátula de YouTube (Y18, aprobada por Paco el 13 nov 2026) = portada del blog y de la story (Y15)
    youtube: 'QMWkfY186lk', // público desde el 27 nov 2026 (comprobado con oEmbed)
    titulo: 'Tuvalu se hunde: así se vive en el país que desaparece',
    resumen: 'El punto más alto de Tuvalu está a 4,6 metros sobre el mar. Así se vive en el país que puede desaparecer: cuánta gente vive allí, de qué vive, qué ha pactado con Australia y cómo se viaja hasta él.',
    video: 'tuvalu-se-hunde-asi-se-vive.mp4',
    realidad: 'Documental narrado por Salma con fotos de Wikimedia Commons con licencia libre y planos de vídeo del Banco Asiático de Desarrollo y de la Fondation Tara Océan. No hemos estado en Tuvalu: cada dato sale de las fuentes que citamos al final. La imagen de portada es una ilustración.',
    creditosDe: 'salma marketing/pueblos/tuvalu',
    creditosIntro: 'Fotos de Wikimedia Commons y vídeo con licencia libre. Gracias a sus autores:',
    creditosExtra: [
      ['Vídeo: Asian Development Bank', 'CC BY', 'https://www.youtube.com/watch?v=33oyhytL0yk'],
      ['Vídeo: Asian Development Bank', 'CC BY', 'https://www.youtube.com/watch?v=AzqUe4HXayA'],
      ['Vídeo: Fondation Tara Océan', 'CC BY', 'https://www.youtube.com/watch?v=NQBKHMKXzAc'],
    ],
    fotos: { portada: 'W15', posicion: '50% 45%', galeria: [
      ['W13', 'Mujeres en una maneapa, la casa comunal, en Funafuti.'],
      ['W122', 'Voleibol al atardecer sobre la pista del aeropuerto.'],
      ['W63', 'Agua potable de un punto de reparto, en la sequía de 2011.'],
      ['W39', '«Stand with Tuvalu» en la cumbre del clima de Copenhague, 2009.'],
      ['W11', 'La oficina de Tuvalu Telecom, en Funafuti.'],
      ['W136', 'Un supermercado de Funafuti: casi todo llega en barco.'],
    ] },
    cifras: [['4,6 m', 'Punto más alto'], ['10.643', 'Habitantes (2022)'], ['5 min', 'De documental']],
    story: {
      portada: 'W15',
      slides: [
        { foto: 'W15', h: 'Tuvalu se hunde', t: 'El punto más alto de este país del Pacífico está a 4,6 metros sobre el mar.', credito: ['FabGUTIE', 'CC BY-SA 4.0'] },
        { foto: 'W125', h: 'Nueve islas, 26 km²', t: 'Seis atolones y tres islas de arrecife entre Australia y Hawái. Viven 10.643 personas.' },
        { foto: 'W7', h: 'El problema es la marea', t: 'Según Naciones Unidas, hacia 2050 la marea alta puede cubrir hasta la mitad de la capital.' },
        { foto: 'W105', h: 'Y sin embargo, crecen', t: 'Un estudio midió sus 101 islas durante 40 años: la superficie total creció casi un 3 %.' },
        { foto: 'W56', h: 'Fabricar tierra', t: 'Con arena de la laguna ya han levantado más de 15 hectáreas nuevas, más altas que el resto de la isla.' },
        { foto: 'W11', h: 'Un país que vive de «.tv»', t: 'Su dominio de internet llegó a ser cerca del 8 % de los ingresos del Gobierno.' },
        { foto: 'W126', h: '¿Se puede viajar?', t: 'Solo en avión desde Fiyi, sin visado hasta 30 días y todo en efectivo: no hay cajeros.', salida: 'Ver el documental' },
      ],
    },
    secciones: [
      { h: 'El país que se hunde', min: '0:00', foto: ['W62', 'Una mujer de Tuvalu.'], p: [
        'El punto más alto de Tuvalu está a **4,6 metros** sobre el nivel del mar, en la isla de Niulakita. Por eso se le llama «el país que se hunde». Este documental responde a lo que más se pregunta de él, con la fuente de cada dato.',
      ] },
      { h: '¿Dónde está Tuvalu?', min: '0:09', foto: ['W105', 'Un islote de Tuvalu fotografiado desde la Estación Espacial Internacional.'], p: [
        'En mitad del Pacífico, más o menos a medio camino entre Australia y Hawái. Son **nueve islas**: seis atolones y tres islas de arrecife. Juntas suman unos **26 km²** de tierra.',
        'Un atolón es un anillo de coral alrededor de una laguna: la tierra firme es solo el borde.',
      ], enlaces: [['Tuvalu', '/destinos/tuvalu.html'], ['Vaitupu', '/destinos/vaitupu-tuvalu.html']] },
      { h: '¿Cuánta gente vive en Tuvalu?', min: '0:31', foto: ['W125', 'Funafuti desde el aire: la pista del aeropuerto ocupa buena parte de la isla.'], p: [
        '**10.643 personas**, según el censo de 2022. Más de la mitad vive en un solo atolón: Funafuti, la capital. La isla principal es una franja entre la laguna y el océano abierto; en algunos tramos se ven las dos orillas desde la misma carretera.',
        'En el centro de cada comunidad está la **maneapa**, la casa comunal: ahí se decide, se celebra y se baila. Y la plaza es la pista del aeropuerto, que construyeron los marines de Estados Unidos en la Segunda Guerra Mundial. Cuando no hay avión, es campo de rugby y de voleibol.',
      ], enlaces: [['Funafuti', '/destinos/funafuti-tuvalu.html']] },
      { h: '¿De verdad se hunde?', min: '1:09', foto: ['W7', 'Olas contra la orilla del océano en Funafuti.'], p: [
        'No como una ola que lo tapa todo: el problema es la marea. Según el Programa de Naciones Unidas para el Desarrollo, si no se hace nada, **hacia 2050 la marea alta puede cubrir hasta la mitad de la capital**.',
        'Pero hay un dato que casi nunca se cuenta. Un estudio de Kench, Ford y Owen publicado en *Nature Communications* (2018) midió las **101 islas** del país con fotos aéreas y de satélite de cuarenta años, y la superficie total había crecido **casi un 3 %**: las olas y las tormentas mueven arena y coral, y las islas cambian de forma.',
        'Eso no significa que se pueda vivir igual. No hay ríos: el agua dulce es la que cae del cielo. En la sequía de 2011 el país declaró el estado de emergencia, y el agua y las desaladoras tuvieron que llegar de fuera.',
      ] },
      { h: '¿Va a desaparecer Tuvalu?', min: '1:58', foto: ['W56', 'Obras de tierra nueva en Funafuti, en 2025.'], p: [
        'Tuvalu ha decidido que no. Primero, por ley: su ministro de Exteriores, Simon Kofe, habló a la cumbre del clima de Glasgow con el agua por las rodillas, y en 2023 el país cambió su **Constitución** para seguir siendo un Estado aunque pierda su territorio, con sus fronteras en el mar fijas. Según su Gobierno, es el primer país del mundo que lo hace.',
        'Y segundo, fabricando tierra: con arena de la laguna se levanta suelo nuevo en la capital, más alto que el resto de la isla. En septiembre de 2026, el primer ministro Feleti Teo habló de **más de 15 hectáreas** ya hechas.',
      ] },
      { h: '¿Se van a Australia?', min: '2:37', foto: ['W79', 'Baile tuvaluano en el festival Pasifika de Auckland, Nueva Zelanda, en 2025.'], p: [
        'El tratado **Falepili**, firmado con Australia, permite que **280 personas al año** se instalen allí con residencia permanente. Las primeras llegaron a finales de 2025.',
        'No todo el mundo lo ve bien: el tratado obliga a Tuvalu a consultar a Australia antes de firmar pactos de seguridad con otros países. Varios políticos lo han criticado, y el propio primer ministro ha dicho que quiere revisar ese punto.',
        'Muchos tuvaluanos viven ya fuera. En Auckland, Nueva Zelanda, siguen ensayando el **fatele**, su baile, lejos de casa.',
      ] },
      { h: '¿De qué vive Tuvalu?', min: '3:14', foto: ['W25', 'Pescado recién traído del mar, en Funafuti.'], p: [
        'De dos cosas que no ocupan tierra. La primera, los permisos para pescar atún en sus aguas, enormes comparadas con sus islas.',
        'La segunda, internet: a Tuvalu le tocó el dominio **.tv**, las mismas letras que en inglés quieren decir televisión. Según el Presupuesto Nacional de 2019, era **cerca del 8 %** de los ingresos del Gobierno.',
        'Casi todo lo demás llega en barco. Y hay islas sin puerto: la carga se pasa a barcas y se lleva hasta el arrecife.',
      ], enlaces: [['Niutao', '/destinos/niutao-tuvalu.html']] },
      { h: 'La historia de Tuvalu', min: '3:47', foto: ['W130', 'Grabado holandés de las islas, de 1829.'], p: [
        'El primer europeo que vio estas islas fue un español: la expedición de **Álvaro de Mendaña** pasó junto a una de ellas en enero de 1568, probablemente Nui, sin desembarcar.',
        'Después fueron colonia británica con el nombre de **islas Ellice**, unidas a las Gilbert, que hoy son Kiribati. Votaron separarse y en **1978** Tuvalu se hizo independiente.',
      ], enlaces: [['Nui', '/destinos/nui-tuvalu.html']] },
      { h: '¿Se puede viajar a Tuvalu?', min: '4:12', foto: ['W126', 'Un avión en la pista de Funafuti.'], p: [
        'Sí, y casi nadie lo hace. Solo se llega **en avión desde Fiyi**, con una sola aerolínea (Fiji Airways), y los horarios cambian a menudo: compra con margen.',
        'Con pasaporte español **no hace falta visado** para estancias de turismo de hasta 30 días. Piden billete de salida y el pasaporte con seis meses de validez. La moneda es el dólar australiano y **no hay cajeros ni se aceptan tarjetas**: todo en efectivo (Ministerio de Asuntos Exteriores de España).',
      ], enlaces: [['Reserva marina de Funafuti', '/destinos/reserva-marina-funafuti-tuvalu.html']] },
    ],
    cierre: 'Datos de viaje a noviembre de 2026: confírmalos siempre en fuentes oficiales antes de ir.',
    nota: 'Datos revisados en noviembre de 2026. Lo que no tiene fuente suficiente se queda fuera. Que Mendaña viera Nui es la identificación más probable, no segura. El 8 % del .tv se calcula sobre todos los ingresos del Gobierno, ayuda exterior incluida; sobre los ingresos propios sería cerca de un 13 %.',
    fuentes: [
      W('PNUD / Green Climate Fund: proyecto de adaptación costera de Tuvalu (4,6 m)', 'https://www.adaptation-undp.org/sites/default/files/resources/gcf_tuvalu_funding_proposal_-undp-300616-5699.pdf'),
      W('Kench, Ford y Owen, Nature Communications (2018)', 'https://www.nature.com/articles/s41467-018-02954-1'),
      W('Presupuesto Nacional de Tuvalu 2019 (.tv)', 'https://finance.gov.tv/wp-content/uploads/2022/05/Tuvalu-National-Budget-2019.pdf'),
      W('Ministerio de Asuntos Exteriores de España: recomendaciones de viaje', 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Tuvalu'),
      W('Wikipedia: Tuvalu (censo, historia, aeródromo)', 'https://en.wikipedia.org/wiki/Tuvalu'),
      W('Wikipedia: tratado Falepili', 'https://en.wikipedia.org/wiki/Australia%E2%80%93Tuvalu_Falepili_Union'),
      W('Wikipedia: Simon Kofe', 'https://en.wikipedia.org/wiki/Simon_Kofe'),
      W('Wikipedia: .tv', 'https://en.wikipedia.org/wiki/.tv'),
    ],
  },
  // Largo 16:9 · T25 · montaje: salma marketing/el-salvador (v2, ULTIMA) · minutos: el-salvador/capitulos.txt · expediente: docs/el-salvador-expediente.md · guion: docs/el-salvador-guion-direccion.md
  // YouTube, dom 22 nov 2026 a las 10:00 (puede cambiar; poner youtube: '<id>' SOLO cuando sea público). Límites (F4, Estrategia 19 nov): nada atribuido a la primera dama;
  // Pamplona sin partidos; «al menos diez mil» muertos; el náhuat se dejó «por miedo», sin decreto.
  {
    orden: 219,
    slug: 'indigenas-de-el-salvador-del-exterminio-a-cantar-el-himno',
    variosPaises: true,
    fecha: '2026-11-22',
    serie: 'Documentales',
    cap: 'Documental',
    pais: 'El Salvador',
    formato: '16:9',
    caratula: 'salma marketing/el-salvador/caratula/ENTREGA/caratula-el-salvador.jpg', // carátula de YouTube aprobada por Paco (19 nov 2026, «La 2, en fila») = portada del blog y de la story (Y15)
    youtube: 'kSyVLU5tdvw', // público desde el 22 nov 2026 (comprobado con oEmbed el 28 nov)
    titulo: 'Indígenas de El Salvador: del exterminio a cantar el himno',
    resumen: 'En 1932, el ejército de El Salvador mató a miles de indígenas y los eligió por su ropa y por su lengua. Noventa y tres años después, unos niños de Izalco cantaron el himno nacional en náhuat en la Asamblea Legislativa. Qué pasó en medio, qué ha hecho el país y qué ha cambiado con Bukele.',
    video: 'indigenas-de-el-salvador.mp4',
    realidad: 'Documental narrado por Salma con fotos de Wikimedia Commons con licencia libre y vídeos con licencia libre o de la Asamblea Legislativa. No hemos estado en El Salvador: cada dato sale de las fuentes que citamos al final.',
    creditosDe: 'salma marketing/el-salvador',
    creditosIntro: 'Fotos de Wikimedia Commons y vídeos. Gracias a sus autores:',
    creditosExtra: [
      ['René Figueroa · Centro Cultural de España en El Salvador (Guadalupe Estrada)', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Shicuase_nanzin_uan_sepilzin_(Guadalupe_Estrada).jpg'],
      ['René Figueroa · Centro Cultural de España en El Salvador (Anastacia López)', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Anastacia_L%C3%B3pez_de_Santo_Domingo_de_Guzm%C3%A1n.jpg'],
      ['René Figueroa · Centro Cultural de España en El Salvador (Elva Pérez)', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Elva_P%C3%A9rez_-_53737349219.jpg'],
      ['René Figueroa (Manuel Coreto)', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Manuel_Coreto,_m%C3%BAsico.jpg'],
      ['Mauricio Kabistán (Paula López)', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Paula_L%C3%B3pez.jpg'],
      ['Marcelo Galicia (mujer de Tacuba)', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:VESTIMENTA_MUJER_INDIGENA_DEL_DISTRITO_DE_TACUBA,_EL_SALVADOR.jpg'],
      ['Enriquehg1989 (Nantzin Sixta)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Nantzin_Sixta.jpg'],
      ['Enriquehg1989 (Nantzin Sixta)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Nantzin_Sixta_3.jpg'],
      ['Enriquehg1989 (Nantzin Elsa López)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Nantzin_Elsa_L%C3%B3pez.jpg'],
      ['Feralmej (Panchimalco)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Procesion_de_las_flores_en_Panchimalco.jpg'],
      ['Feralmej (Panchimalco)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Elderly_man_holding_a_pole_during_a_traditional_dance_in_Panchimalco_during_%22procesi%C3%B3n_de_las_palmas%22.jpg'],
      ['Efegé (Nahuizalco)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Musical_group_Nahuizalco.JPG'],
      ['Efegé (iglesia de Nahuizalco)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Iglesia_San_Juan_Bautista_Nahuizalco.JPG'],
      ['Metztli (Nahuizalco)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Nahuizalco_3836.JPG'],
      ['CapitanCan (Izalco)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Iglesia_Nuestra_Se%C3%B1ora_de_La_Asunci%C3%B3n,_Izalco,_Sonsonate.jpg'],
      ['Beatriz Fortinez (Izalco)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Iglesia_La_Asunci%C3%B3n_Izalco.JPG'],
      ['Mario Galan (Cristos de Izalco)', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Los_Cristos_de_Izalco.jpg'],
      ['Feliciano Ama, hacia 1932 (autor desconocido)', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Feliciano_Ama_chief_leader_of_the_peasant_uprising_in_Izalco_circa_1932.jpg'],
      ['Feliciano Ama (autor desconocido)', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Feliciano_Ama_agricultor_salvadore%C3%B1o_L%C3%ADder_pol%C3%ADtico_cacique_ind%C3%ADgena.jpg'],
      ['Farabundo Martí en 1929 (autor desconocido)', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Farabundo_marti_en_1929.png'],
      ['Maximiliano Hernández Martínez (autor desconocido)', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:General_Maximiliano_Hern%C3%A1ndez_Mart%C3%ADnez,_President_of_El_Salvador.jpg'],
      ['Netito777 y Jarke (mapa de 1932)', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Mapa_levantamiento_campesino_1932.svg'],
      ['Eduard Paulig (cafetal, 1927)', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Arbetare_p%C3%A5_en_kaffeplantage_i_El_Salvador_1927_SLSA_1232-3_foto_14.jpg'],
      ['State Government Photographer (café)', 'CC0', 'https://commons.wikimedia.org/wiki/File:Drying_coffee_on_a_plantation_in_El_Salvador(GN03500).jpg'],
      ['Korea.net (Mauricio Funes)', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Mauricio_Funes.jpg'],
      ['Tribunal Supremo Electoral (Nayib Bukele)', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Nayib_Bukele_with_the_TSE_(cropped).jpg'],
      ['Casa Presidencial El Salvador (Nayib Bukele)', 'CC0', 'https://commons.wikimedia.org/wiki/File:Nayib_Bukele_(53255984989_1a255e1dff_o).jpg'],
      ['AndreX (Nayib Bukele)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Presidente_Nayib_Bukele_(cropped).jpg'],
      ['Scarabocchio1999 (Salón Azul)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Salon_Azul_Asamblea_Legislativa.jpg'],
      ['TimumachtikanNawat (grabaciones en Santo Domingo de Guzmán)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Viaje_de_campo_a_Santo_Domingo_de_Guzm%C3%A1n_para_la_grabaci%C3%B3n_de_audios_en_Lingua_Libre_para_el_Wikcionario_en_n%C3%A1huat_07.jpg'],
      ['Centro Cultural de España en El Salvador (taller de Wikipedia en náhuat)', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Taller_para_la_edici%C3%B3n_en_Wikipedia_de_contenido_n%C3%A1huat.jpg'],
      ['Krzysztof Golik (Pamplona)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Plaza_del_Castillo_in_Pamplona_(1).jpg'],
      ['feinteriano (Ruta de las Flores)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:RUTA_DE_LAS_FLORES_EN_ATACO._-_panoramio.jpg'],
      ['La Radio Tomada (audio «yek peyna»)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Yek_peyna_-_buenos_dias.ogg'],
      ['Vídeo: Ernesto Castro, «Takwikalis Tutalyu» (10 sept 2025)', 'YouTube', 'https://www.youtube.com/watch?v=vx8crmplcos'],
      ['Vídeo: Noticiero Legislativo, Asamblea Legislativa (10 sept 2025)', 'YouTube', 'https://www.youtube.com/watch?v=z-g9c9PhJ90'],
      ['Vídeo: Noticiero Legislativo, Asamblea Legislativa (3 sept 2026)', 'YouTube', 'https://www.youtube.com/watch?v=Jp3vUDO32M8'],
      ['Vídeo: Leslie Ortiz, «Ne Nawat mulini / El Náhuat se mueve»', 'CC BY', 'https://www.youtube.com/watch?v=-zk99vCKLl4'],
      ['Vídeo: Paula López, «Achtu At» (JM Castillo / Wild Films)', 'CC BY', 'https://www.youtube.com/watch?v=QlVaxfZ2HJ4'],
      ['Vídeo: The World of Suiri, conmemoración de 1932 en Nahuizalco (2017)', 'CC BY', 'https://www.youtube.com/watch?v=F08PTTLu6Q4'],
    ],
    fotos: { portada: 'NAHUIZALCO', posicion: '50% 50%', galeria: [
      ['CRISTOS', 'La procesión de los Cristos de Izalco.'],
      ['NAHUI2', 'La iglesia de San Juan Bautista, en Nahuizalco.'],
      ['CAFE2', 'Café secándose en una finca de El Salvador.'],
      ['GRABA14', 'Grabando a los mayores en náhuat, en Santo Domingo de Guzmán.'],
      ['CORETO', 'Manuel Coreto, músico, que enseña náhuat en Cuisnahuat.'],
      ['MAPA1932', 'Las zonas del levantamiento de 1932, en el occidente del país.'],
    ] },
    cifras: [['68.148', 'Indígenas en el censo de 2024'], ['1.135', 'Dicen hablar náhuat'], ['6 min', 'De documental']],
    story: {
      portada: 'NAHUIZALCO',
      slides: [
        { foto: 'MAPA1932', h: 'El Salvador, 1932', t: 'El ejército mató a miles de indígenas del occidente del país y los eligió por su ropa y por su lengua.', credito: ['Netito777 y Jarke', 'Dominio público'] },
        { foto: 'AMA', h: 'Feliciano Ama', t: 'Líder indígena de Izalco. Lo ahorcaron en la plaza de su pueblo el 28 de enero de 1932.', credito: ['Autor desconocido', 'Dominio público'] },
        { foto: 'SIXTA1', h: 'Esconderse para vivir', t: 'Muchas familias guardaron el refajo y el huipil y dejaron de hablar náhuat a sus hijos. Por miedo.', credito: ['Enriquehg1989', 'CC BY-SA 4.0'] },
        { foto: 'FUNES', h: 'El perdón de 2010', t: 'El presidente Mauricio Funes pidió perdón a los pueblos indígenas. Ningún presidente ha vuelto a hacerlo.', credito: ['Korea.net', 'CC BY-SA 2.0'] },
        { foto: 'SALON2016', h: 'El himno, en náhuat', t: 'En septiembre de 2025, niños de Izalco cantaron el himno nacional en náhuat en la Asamblea Legislativa.', credito: ['Scarabocchio1999', 'CC BY-SA 4.0'] },
        { foto: 'GRABA14', h: '68.148', t: 'Personas que se declararon indígenas en el censo de 2024. En 2007 eran 13.310: cinco veces más.', credito: ['TimumachtikanNawat', 'CC BY-SA 4.0'] },
        { foto: 'NAHUI2', h: 'La ayuda de Pamplona', t: 'El edificio nuevo de la cuna de náhuat de Nahuizalco lo pagó el Ayuntamiento de Pamplona.', credito: ['Efegé', 'CC BY-SA 3.0'] },
        { foto: 'RUTA', h: '¿Se puede visitar?', t: 'Sí: Izalco y Nahuizalco están en la Ruta de las Flores, a una o dos horas de San Salvador.', credito: ['feinteriano', 'CC BY-SA 3.0'], salida: 'Ver el documental' },
      ],
    },
    secciones: [
      { h: 'Del exterminio a cantar el himno', min: '0:00', foto: ['SALON2016', 'El Salón Azul de la Asamblea Legislativa, donde sonó el himno en náhuat.'], p: [
        'En **1932**, el ejército de El Salvador mató a miles de indígenas y los eligió por su ropa y por su lengua. Noventa y tres años después, en septiembre de 2025, unos niños de Izalco cantaron el himno nacional en náhuat en el Salón Azul de la Asamblea Legislativa. Según la prensa, era la primera vez que sonaba en una lengua indígena dentro del Parlamento.',
        'Este documental cuenta qué pasó en medio, qué ha hecho el país y qué falta. Cada dato lleva su fuente al final.',
      ], enlaces: [['El Salvador', '/destinos/el-salvador.html']] },
      { h: '¿Qué pasó en 1932?', min: '0:38', foto: ['AMA', 'Feliciano Ama, líder indígena de Izalco, hacia 1932.'], p: [
        'Primero, el café. Con él, los pueblos indígenas del occidente fueron perdiendo sus **tierras comunales**. La noche del **22 de enero de 1932**, campesinos, en su mayoría indígenas nahua-pipiles de Sonsonate y Ahuachapán, se alzaron y tomaron Izalco, Nahuizalco, Juayúa, Tacuba y otros pueblos. Con ellos estaban el Partido Comunista de Farabundo Martí y líderes indígenas como **Feliciano Ama**, de Izalco.',
        'Tres días después, el ejército ya había recuperado todos los pueblos. Gobernaba el general **Maximiliano Hernández Martínez**. Durante unas dos semanas, sus soldados fusilaron a quien pareciera indígena: por cómo vestía y por cómo hablaba. A Feliciano Ama lo ahorcaron en la plaza de Izalco el 28 de enero.',
        'En El Salvador lo llaman, simplemente, «la Matanza». Nadie sabe con exactitud cuántos murieron: **al menos diez mil**, según los historiadores Gould y Lauria-Santiago (2008); otros autores hablan de hasta treinta mil.',
      ] },
      { h: '¿Por qué se escondieron?', min: '1:45', foto: ['SIXTA1', 'Nantzin Sixta, con huipil y refajo.'], p: [
        'Guadalupe Estrada nació en Sonsonate en 1948, dieciséis años después de la Matanza. Según la ficha de su retrato (Centro Cultural de España en El Salvador), las heridas que 1932 dejó en su familia la llevaron a decir en voz alta que es indígena.',
        'Muchas familias hicieron lo contrario. Las mujeres guardaron el **refajo y el huipil**, y los padres dejaron de hablar náhuat a sus hijos. Bastó el **miedo**: hablarlo fuera de casa daba vergüenza y miedo.',
        'Anastacia López, de Santo Domingo de Guzmán, sí lo aprendió en casa; el castellano, dice, lo aprendió a los nueve años. Hoy quienes aprendieron el náhuat de niños son ya muy pocos, casi todos mayores.',
      ] },
      { h: '¿Qué ha hecho el país?', min: '2:42', foto: ['FUNES', 'Mauricio Funes, presidente de El Salvador de 2009 a 2014.'], p: [
        'El **12 de octubre de 2010**, el presidente **Mauricio Funes** pidió perdón a los pueblos indígenas por la «persecución y exterminio» que sufrieron. Fue la primera vez. Cuatro años después, la reforma del **artículo 63** de la Constitución dejó escrito: «El Salvador reconoce a los pueblos indígenas».',
        'Con Nayib Bukele en la presidencia, la Asamblea declaró en 2023, por unanimidad, el **9 de agosto** Día Nacional de los Pueblos Indígenas. En esa Asamblea sonó el himno en náhuat, cantado por los alumnos del Centro Escolar Dr. Mario Calvo Marroquín, de Izalco (10 de septiembre de 2025); al año siguiente, otra escuela, de San Juan Talpa, lo volvió a cantar allí.',
        'Y el censo de 2024 volvió a preguntar por pueblo y lengua. En 2007 se declararon indígenas **13.310** personas; en 2024, **68.148**: cinco veces más. Y **1.135** personas dicen hablar náhuat.',
        'Lo que no ha llegado: ningún presidente ha vuelto a pedir perdón desde 2010; los consejos indígenas siguen pidiendo que se esclarezca el genocidio de 1932 (Diario El Mundo); sigue sin aprobarse una ley de pueblos indígenas; y El Salvador no ha ratificado el **Convenio 169** de la OIT, que protege a estos pueblos. En julio de 2024, además, el Decreto Legislativo 33 hizo desaparecer la red de Casas de la Cultura, también las de los pueblos indígenas.',
      ] },
      { h: '¿Qué pasó con las Cunas Náhuat?', min: '4:00', foto: ['ELSA', 'Nantzin Elsa López.'], p: [
        'Las **Cunas Náhuat** son nidos de lengua: niños de **3 a 5 años** pasan el día entero en náhuat, sin una palabra de castellano. Las maestras son abuelas que lo aprendieron de niñas, las *nantzin*. La primera abrió en **2010** en Santo Domingo de Guzmán, con la Universidad Don Bosco; por ellas han pasado más de seiscientos niños.',
        'En **2023**, el Ministerio de Educación trasladó las cunas a su nuevo programa de primera infancia, Crecer Juntos, **sin consultar** a las comunidades. Ese febrero, las de Santo Domingo y Santa Catarina Masahuat no pudieron empezar las clases, y de trece maestras quedaron cinco.',
        'Las abuelas y los pueblos las volvieron a abrir, con ayuda de fuera.',
      ] },
      { h: '¿Quién les ayuda a volver?', min: '4:41', foto: ['WIKI_TALLER', 'Un taller para escribir la Wikipedia en náhuat.'], p: [
        'Los jóvenes, primero. En 2017 y 2018, el Ministerio de Cultura, con fondos de la UNESCO, formó a **25 chicos de 15 a 17 años** de Santo Domingo de Guzmán para grabar a sus mayores. Y el **21 de febrero de 2026** el náhuat estrenó su propia **Wikipedia**.',
        'En **Nahuizalco**, el pueblo que se alzó en 1932, la cuna tiene edificio nuevo desde el 28 de noviembre de 2025: diecisiete niños de lunes a viernes y clases los sábados para todas las edades. Lo pagó el **Ayuntamiento de Pamplona**, con el colectivo navarro El Salvador Elkartasuna y la Universidad Pública de Navarra.',
        '¿Por qué Pamplona? Lo explican ellos: en Navarra saben lo que es ver retroceder una lengua y recuperarla con escuelas de inmersión como esta, las ikastolas. Desde 2012, estudiantes de Magisterio de Navarra han ido a las cunas a hacer sus prácticas.',
      ] },
      { h: '¿Se puede visitar?', min: '5:28', foto: ['RUTA', 'La Ruta de las Flores, en Ataco.'], p: [
        'Sí. Izalco y Nahuizalco están en Sonsonate, en la **Ruta de las Flores**, a una o dos horas de San Salvador. En Nahuizalco hay mercado de noche y artesanía de tule; en Izalco, cada **22 de enero**, se recuerda el levantamiento.',
        'Con pasaporte español no hace falta visado para estancias turísticas de hasta 180 días; el pasaporte debe tener al menos seis meses de validez. La moneda es el dólar estadounidense y, según la ficha de Exteriores, en muchos comercios no aceptan billetes de 50 y 100 dólares.',
        'Si te cruzas con alguien que habla náhuat, ya sabes cómo saludar: *yek peyna*, buenos días.',
      ], enlaces: [['El Salvador', '/destinos/el-salvador.html']] },
      { h: '¿Y con Bukele?', min: '5:50', foto: ['BUKELE4', 'Nayib Bukele con el Tribunal Supremo Electoral.'], p: [
        'Con Bukele, el país ha contado a sus indígenas y les ha dado un día. Lo que sigue esperando tiene nombre: una palabra sobre 1932, una ley y náhuat en las escuelas de Sonsonate.',
        'El presidente que cambió El Salvador… ¿cambiará también esto? Mientras, la lengua que sonó en la Asamblea la sostienen unas abuelas. Y niños de cinco años.',
      ] },
    ],
    cierre: 'Datos de viaje a noviembre de 2026: confírmalos siempre en fuentes oficiales antes de ir.',
    nota: 'Datos revisados en noviembre de 2026. Las cifras de muertos de 1932 no coinciden entre historiadores: damos la más prudente con su fuente y el máximo que se cita. No hemos encontrado ninguna ley que prohibiera hablar náhuat: lo que está documentado es el miedo. No hay datos públicos de cuántos niños tienen hoy los nidos de Crecer Juntos ni de si enseñan náhuat.',
    fuentes: [
      W('Wikipedia: matanza de 1932 en El Salvador', 'https://en.wikipedia.org/wiki/1932_Salvadoran_peasant_massacre'),
      W('Cifras de Anderson (1982) y de Gould y Lauria-Santiago (2008), en eScholarship', 'https://escholarship.org/content/qt6910z7qv/qt6910z7qv.pdf'),
      W('Revista de Historia (Universidad Nacional de Costa Rica): «Políticas de la memoria»', 'https://www.revistas.una.ac.cr/index.php/historia/article/download/1789/1695/0'),
      W('Tico Times: el perdón de Mauricio Funes (13 oct 2010)', 'https://ticotimes.net/2010/10/13/el-salvador-s-president-apologizes-to-indigenous-peoples'),
      W('Diario El Mundo: censo 2024, la población indígena crece cinco veces', 'https://diario.elmundo.sv/nacionales/censo-2024-poblacion-indigena-crece-cinco-veces-y-destaca-el-resurgir-del-pueblo-nahua-pipil'),
      W('Diario El Mundo: idiomas que se hablan en El Salvador según el censo 2024', 'https://diario.elmundo.sv/economia/ademas-del-espanol-estos-idiomas-se-hablan-en-el-salvador-segun-censo-2024'),
      W('elsalvador.com: el himno en náhuat en la Asamblea (12 sept 2025)', 'https://www.elsalvador.com/noticias/nacional/himno-el-salvador-nahuat/1242187/2025/'),
      W('elsalvador.com: 9 de agosto, Día Nacional de los Pueblos Indígenas (2023)', 'https://www.elsalvador.com/noticias/nacional/diputados-declaran-el-9-de-agosto-como-dia-nacional-pueblos-indigenas/1081858/2023/'),
      W('Agencia Presentes: Juliana Ama y la memoria de Izalco (2022)', 'https://agenciapresentes.org/2022/01/21/juliana-ama-la-mujer-indigena-que-preserva-la-memoria-de-todo-un-pueblo-en-el-salvador'),
      W('UNESCO: jóvenes nahuas de El Salvador (2018)', 'https://ich.unesco.org/en/news/young-nahuats-from-el-salvador-contribute-to-the-safeguarding-of-their-living-heritage-00314'),
      W('Diario El Mundo: las cunas náhuat buscan renacer (26 feb 2023)', 'https://diario.elmundo.sv/nacionales/las-cunas-nahuat-buscan-renacer-en-occidente-de-el-salvador'),
      W('El Independiente: Cunas Náhuat sin apoyo del MINED (20 feb 2023)', 'https://www.elindependiente.sv/2023/02/20/programa-cunas-nahuat-sin-apoyo-del-mined/'),
      W('Jorge Lemus: «La Cuna Náhuat» (resumen, 2017)', 'https://escuelaeducadores.educacion.navarra.es/wp-content/uploads/2019/11/La-Cuna-N%C3%A1huat-Resumen.pdf'),
      W('Diario Co Latino: el edificio de la Kuna Nawat de Nahuizalco (28 nov 2025)', 'https://www.diariocolatino.com/inauguran-edificio-de-kuna-nawat-para-revitalizar-el-nahuat-pipil-en-nahuizalco/'),
      W('Ayuntamiento de Pamplona: memoria de cooperación 2022', 'https://www.pamplona.es/aytomemoria2022/areas-municipales/serviciossociales/274.html'),
      W('El Salvador Elkartasuna: Cuna Náhuat', 'https://www.elsalvadorelkartasuna.eus/zertan-ari-gara-que-hacemos/cuna-nahuat/'),
      W('Ministerio de Asuntos Exteriores de España: recomendaciones de viaje a El Salvador', 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=El%20Salvador'),
    ],
  },
  // Short 9:16 · T27 · montaje: salma marketing/pueblos/ache (v7, ULTIMA) · expediente: docs/ache-expediente.md · guion: docs/pueblos-ache-guion-direccion.md
  // YouTube 6-zcyfO2dgg, mar 22 dic 2026 a las 10:00 (la v7 _lnY6gA-40o está borrada; poner youtube: «6-zcyfO2dgg» SOLO cuando sea público; carátula nueva ache-C) (los shorts llevan su vídeo propio en la entrada). Límites (F4, Estrategia 19 nov): «genocidio» solo como denuncia de Münzel;
  // los ypeti NO eran el grupo más pequeño; sin cifra de población actual.
  {
    orden: 221,
    slug: 'tribus-de-paraguay-los-ache-casi-se-borran-del-mapa',
    variosPaises: true,
    fecha: '2026-12-22',
    serie: 'Pueblos borrados del mapa',
    cap: 'Paraguay',
    pais: 'Paraguay',
    caratula: 'salma marketing/pueblos/ache/caratula/ache-C.jpg', // carátula nueva de YouTube («Te matan, pero DE RISA», Estrategia 5 dic; Paco: «Sí, ponla») = portada del blog y de la story (Y15)
    titulo: 'Tribus de Paraguay: los aché casi se borran del mapa',
    resumen: 'En el bosque de Paraguay, los aché ypeti arreglaban sus conflictos con cosquillas, mientras otros grupos aché lo hacían a garrotazos. En 1959 fueron los primeros en salir del bosque. Tras el contacto, las epidemias se llevaron a más de la mitad de los aché. Hoy suben su lengua a internet.',
    video: 'pueblos-ache.mp4',
    realidad: 'Capítulo documental narrado por Salma con fotos de Wikimedia Commons y vídeos con licencia libre o de una televisión local, con su autor al final. No hemos estado allí: cada dato sale de las fuentes que citamos.',
    creditosDe: 'salma marketing/pueblos/ache',
    creditosIntro: 'Fotos de Wikimedia Commons y vídeos. Gracias a sus autores:',
    creditosExtra: [
      ['Vídeo: Carito Serafini, «Los Aché de Cerro Morotí» (IPAC, 2010)', 'CC BY', 'https://www.youtube.com/watch?v=VrKhoKqq0Hc'],
      ['Vídeo: red interior tv, Canal 16 Santa Rita, «Indígenas ACHE de Puerto Barra» (2012)', 'CC BY', 'https://www.youtube.com/watch?v=0ztV_-LzhPU'],
    ],
    fotos: { portada: 'W3', posicion: '50% 0%', galeria: [
      ['W4', 'Un túnel de árboles en la reserva de Mbaracayú.'],
      ['W1', 'El bosque Atlántico de Paraguay.'],
      ['W6', 'Un tronco en la reserva de Mbaracayú.'],
      ['W7', 'Atardecer en la reserva de Mbaracayú.'],
      ['W8', 'Nubes sobre la reserva de Mbaracayú.'],
      ['W5', 'Hongos en el bosque de Mbaracayú.'],
    ] },
    cifras: [['1959', 'Los ypeti salen del bosque'], ['40 → 30', 'Ypeti, del contacto a 1987'], ['+ de la mitad', 'De todos los aché, tras el contacto']],
    story: {
      portadaSola: true, // la carátula ya lleva su texto: va sola delante
      portada: 'W3',
      slides: [
        { foto: 'W4', h: 'Paz con cosquillas', t: 'En el bosque de Paraguay, los aché ypeti arreglaban sus conflictos con cosquillas. Los demás aché lo hacían a garrotazos.', credito: ['Víctor Azcona', 'CC BY-SA 4.0'] },
        { foto: 'W1', h: 'Cómo era', t: 'Se emparejaban hombres de bandas rivales y se hacían cosquillas. Después, cantos y un juego: coger el frijol.', credito: ['Ilosuna', 'CC BY-SA 3.0'] },
        { foto: 'W7', h: '1959', t: 'Los ypeti fueron los primeros aché en salir del bosque.', credito: ['Víctor Azcona', 'CC BY-SA 4.0'] },
        { foto: 'W8', h: 'Más de la mitad', t: 'Entre todos los grupos aché, tras el contacto, más de la mitad murió en pocos años de epidemias que nunca habían conocido (Kim Hill).', credito: ['Víctor Azcona', 'CC BY-SA 4.0'] },
        { foto: 'W6', h: 'Unos cuarenta', t: 'Los ypeti eran unos cuarenta cuando salieron del bosque. En 1987 quedaban treinta.', credito: ['Víctor Azcona', 'CC BY-SA 4.0'] },
        { foto: 'W3', h: 'Hoy', t: 'Desde Kuetuvy, junto a la reserva de Mbaracayú, suben su lengua y su cultura a internet.', credito: ['Barrioflores', 'CC BY-SA 4.0'], salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: 'Paz con cosquillas', foto: ['W4', 'Un túnel de árboles en la reserva de Mbaracayú, en el bosque Atlántico de Paraguay.'], p: [
        'Los **aché** son un pueblo cazador y recolector del bosque del este de **Paraguay**. Su nombre quiere decir «persona». Vivían en varios grupos, y la mayoría resolvía las ofensas y las muertes con el ***tõ mumbu*** («partir cabezas»): una pelea a garrotazos entre hombres de bandas distintas.',
        'Los **ypeti** no. Según el proyecto de lenguas DOBES, del Instituto Max Planck, en sus reuniones los hombres de bandas rivales **se emparejaban y se hacían cosquillas**. Se pintaban con carbón y plumón de buitre, como los demás para la pelea, y después venían los cantos y un juego, el *proaa mata*: «coger el frijol».',
      ] },
      { h: 'Salir del bosque', foto: ['W7', 'Atardecer en la reserva de Mbaracayú.'], p: [
        'En **1959**, los ypeti fueron los primeros aché en salir del bosque y quedarse en contacto con los paraguayos. Lo que vino después lo cuenta el antropólogo **Kim Hill**, que trabajó décadas con los aché: entre todos los grupos aché, tras el contacto, **más de la mitad** murió en pocos años de epidemias que nunca habían conocido.',
        'Los ypeti eran **unos cuarenta** cuando salieron; en **1987 quedaban treinta**.',
        'En los años setenta, el antropólogo alemán **Mark Münzel** denunció lo que les pasaba a los aché como un genocidio (IWGIA, 1973). Es un término discutido, y el Gobierno de Paraguay lo negó. En 2014 se presentó una querella en Argentina; no consta sentencia.',
      ] },
      { h: 'Los aché hoy', foto: ['W3', 'Aché de Kuetuvy con el móvil, en el proyecto Ache Djawu (2014).'], p: [
        'Hoy los aché viven en comunidades del este de Paraguay. Una de ellas, **Kuetuvy**, está junto a la reserva de **Mbaracayú**. Desde allí, el proyecto **Ache Djawu** sube a internet su lengua y su cultura desde 2014.',
        'No hemos encontrado una cifra fiable de cuántos aché hay hoy en los datos abiertos del censo indígena de 2022, así que no damos ninguna.',
      ], enlaces: [['Paraguay', '/destinos/paraguay.html']] },
    ],
    cierre: 'Si visitas comunidades indígenas, hazlo con permiso y con guías de la propia comunidad: son personas, no una atracción.',
    nota: 'Datos revisados en noviembre de 2026. Lo de las cosquillas sale de DOBES (Instituto Max Planck); las cifras de los ypeti y de las epidemias, de Kim Hill. «Genocidio» es la denuncia de Münzel, un término discutido; no lo afirmamos. No damos cifra de población actual porque no hemos encontrado una fuente abierta.',
    fuentes: [
      W('DOBES (Instituto Max Planck): los aché', 'https://dobes.mpi.nl/projects/ache/people'),
      W('Kim Hill: «Ache», Encyclopedia of World Cultures', 'https://www.encyclopedia.com/humanities/encyclopedias-almanacs-transcripts-and-maps/ache'),
      W('Traditions of Conflict: «Tickle-fight Diplomacy» (2021)', 'https://traditionsofconflict.com/blog/2021/10/17/tickle-fight-diplomacy-and-other-methods-of-greeting-and-conflict-management'),
      W('Wikipedia: aché', 'https://en.wikipedia.org/wiki/Ach%C3%A9'),
      W('ABC Color: la querella de 2014 en Argentina', 'https://www.abc.com.py/edicion-impresa/internacionales/garzon-apoya-querella-por-genocidio-contra-etnia-ache-1233028.html'),
    ],
  },
  // Short 9:16 · Pueblos (encargo de 🎬 Vídeo, 29 nov 2026; P12/P15) · montaje: salma marketing/pueblos/wodaabe · guion y fuentes: docs/pueblos-wodaabe-short-guion-direccion.md
  // Textos: pueblos/wodaabe/textos-youtube.txt. YouTube rnykTBFnLic, jue 3 dic 2026 a las 16:00 (poner youtube: 'rnykTBFnLic' SOLO cuando sea público), TikTok a las 18:00. Sus ATRIBUCIONES.txt van con «|»: los autores, aquí en atrFotos.
  // Fuera (sin fuente seria): «robo de esposas», edad de las juezas, premio al ganador. Sin niños ni juezas en primer plano (no consta su edad).
  {
    orden: 222,
    slug: 'wodaabe-concurso-de-belleza-para-hombres-gerewol-niger',
    variosPaises: true,
    fecha: '2026-12-03',
    serie: 'Pueblos borrados del mapa',
    cap: 'Níger',
    pais: 'Níger',
    caratula: 'salma marketing/pueblos/wodaabe/caratula/w-D.png', // carátula de YouTube (aprobada por Paco el 29 nov) = portada del blog y de la story (Y15)
    titulo: 'Wodaabe: el concurso de belleza para hombres del Gerewol, en Níger',
    resumen: 'Los wodaabe, pastores nómadas de Níger, celebran un concurso de belleza al revés: ellos se maquillan y ellas eligen. En el Gerewol bailan siete días y siete noches poniendo los ojos en blanco y enseñando los dientes.',
    video: 'pueblos-wodaabe.mp4',
    realidad: 'Capítulo documental narrado por Salma con un vídeo y fotos de Wikimedia Commons (autores al final). Las fotos son de 1997 y el vídeo de 2005; las vacas flacas del vídeo son de Senegal (2024), porque no hay fotos libres de Níger. No hemos estado en Níger: cada dato sale de las fuentes que citamos.',
    creditosDe: 'salma marketing/pueblos/wodaabe',
    creditosIds: [], // los autores van en atrFotos y creditosExtra
    creditosIntro: 'Vídeo y fotos de Wikimedia Commons con licencia libre. Gracias a sus autores:',
    atrFotos: {
      'W01': { autor: 'Dan Lundberg', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:1997_273-13A_sky_boxes.jpg' },
      'W03': { autor: 'Dan Lundberg', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:1997_274-24_Gerewol.jpg' },
      'W05': { autor: 'Dan Lundberg', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:1997_274-29_Gerewol.jpg' },
      'W06': { autor: 'Dan Lundberg', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:1997_274-5_Gerewol.jpg' },
      'W08': { autor: 'Dan Lundberg', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:1997_275-27_Wodaabe_fashion.jpg' },
      'W45': { autor: 'Dan Lundberg', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:Flickr_-_Dan_Lundberg_-_1997_%5E276-27A_Wodaabe_camp.jpg' },
      'W46': { autor: 'Dan Lundberg', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:1997_277-2A_Wodaabe_leaving_camp.jpg' },
      'W25': { autor: 'Angeline A. van Achterberg (ASC Leiden)', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File%3AASC_Leiden_-_van_Achterberg_Collection_-_02_-_92_-_Ch%C3%A2teau_1_(Chateau_d%27eau_1)%2C_le_quartier_de_nombreux_forgerons_et_vendeurs_de_bijoux_touaregs_et_wodaab%C3%A9s_-_Niamey%2C_Niger_-_27_d%C3%A9cembre_1996_-_11_janvier_1997.tif' },
      'W44': { autor: 'Alfred Weidinger', lic: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File%3AWodaabe_during_Gerewol%2C_Cure_Salee%2C_In-Gall%2C_Niger_(15380276990).jpg' },
      'S01-skylab-1973.jpg': { autor: 'NASA, Skylab 3', lic: 'Dominio público', u: 'https://commons.wikimedia.org/wiki/File:Skylab_(SL)-3_-_East_Africa_View_-_Ravaged_by_Drought_(s73-35082).jpg' },
    },
    creditosExtra: [
      ['Vídeo «Niger Foudouk Geerewol der Wodaabe Sept. 05» · Syydehaas Basel', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Niger_Foudouk_Geerewol_der_Wodaabe_Sept._05-SD_(extrait).webm'],
      ['Portada y fotos del Gerewol de 1997 · Dan Lundberg', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:1997_274-29_Gerewol.jpg'],
      ['Fotos de Agadez y Niamey (1996-1997) · Angeline A. van Achterberg (ASC Leiden)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File%3AASC_Leiden_-_van_Achterberg_Collection_-_02_-_12_-_Deux_hommes_wodaab%C3%A9s_dehors_devant_un_mur_ajour%C3%A9_-_Agadez%2C_Niger_-_27_d%C3%A9cembre_1996_-_11_janvier_1997.tif'],
      ['Gerewol en In-Gall (2014) · Alfred Weidinger', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File%3AWodaabe_during_Gerewol%2C_Cure_Salee%2C_In-Gall%2C_Niger_(15380276990).jpg'],
      ['Níger desde el Skylab 3 (1973) · NASA', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Skylab_(SL)-3_-_East_Africa_View_-_Ravaged_by_Drought_(s73-35082).jpg'],
      ['Cebúes en Djilor, Senegal (2024) · Monicacomma', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Zebu_cattle_drinking_salt_water_-_Troupeau_de_z%C3%A9bus_approvisionnant_d%E2%80%99eau_sal%C3%A9e_-_G%C3%A9ttu_zebuus_yu_nan_doxum_xorom.jpg'],
    ],
    fotos: { portada: 'W05', galeria: [
      ['W06', 'Concursantes del Gerewol en 1997. Según el fotógrafo, ganó el joven alto del centro.'],
      ['W01', 'Desde lo alto del camello se ve el concurso por encima del público (Níger, 1997).'],
      ['W08', 'Un hombre wodaabe vestido para la fiesta (Níger, 1997).'],
      ['W45', 'Varios clanes wodaabe acampados para el Gerewol (1997).'],
      ['W46', 'Wodaabe de viaje con su campamento (1997).'],
      ['W44', 'Wodaabe al amanecer en el Gerewol de In-Gall, en 2014.'],
    ] },
    cifras: [['7', 'Días y noches de baile'], ['100.000', 'Wodaabe (estimación de 2001)'], ['1968-1974', 'La gran sequía']],
    story: {
      portadaSola: true, // la carátula ya lleva su texto: va sola delante
      portada: 'W05',
      slides: [
        { foto: 'W05', h: 'Un concurso al revés', t: 'Los wodaabe celebran un concurso de belleza para hombres: ellos se maquillan y ellas eligen.', credito: ['Dan Lundberg', 'CC BY-SA 2.0'] },
        { foto: 'W06', h: 'Siete días y siete noches', t: 'Cada septiembre, al acabar las lluvias, bailan en fila durante una semana para que los elijan.', credito: ['Dan Lundberg', 'CC BY-SA 2.0'] },
        { foto: 'W03', h: 'Los ojos y los dientes', t: 'Ellas buscan ojos y dientes muy blancos y un hombre alto. Por eso abren los ojos al máximo y sonríen.', credito: ['Dan Lundberg', 'CC BY-SA 2.0'] },
        { foto: 'W01', h: 'Ellas eligen', t: 'Juzgan mujeres jóvenes. A veces, el elegido acaba casado.', credito: ['Dan Lundberg', 'CC BY-SA 2.0'] },
        { foto: 'S01-skylab-1973.jpg', h: 'Las sequías', t: 'Las de 1968-1974 y los años 80 mataron sus rebaños. Muchos se fueron a Niamey, a vender té.', credito: ['NASA, Skylab 3', 'Dominio público'] },
        { foto: 'W44', h: 'Sigue vivo', t: 'En 2021, en In-Gall, los jóvenes volvieron a maquillarse para la fiesta.', credito: ['Alfred Weidinger', 'CC BY 2.0'], salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: 'Un concurso al revés', foto: ['W05', 'Concursantes wodaabe cantan y bailan en el Gerewol (Níger, 1997).'], p: [
        'Los **wodaabe** son pastores nómadas de vacas, un grupo de los fulani (o peul), que viven sobre todo en **Níger** y Chad.',
        'Una vez al año celebran el **Gerewol**, un concurso de belleza al revés: los jóvenes se maquillan con mucho cuidado, y son las mujeres jóvenes quienes los juzgan.',
      ] },
      { h: 'Siete días y siete noches', foto: ['W06', 'La fila de concursantes del Gerewol en 1997.'], p: [
        'Se celebra en **septiembre**, al acabar la estación de lluvias. El lugar más conocido es **In-Gall**, en el norte de Níger, durante la **Cure Salée**, la reunión anual de pastores tuareg y wodaabe.',
        'La etnomusicóloga **Sandrine Loncke**, que lo estudió, lo cuenta así: dura «*sept jours et sept nuits*», siete días y siete noches. Los hombres bailan en fila, cogidos del brazo y de puntillas.',
      ] },
      { h: 'Los ojos y los dientes', foto: ['W03', 'Los concursantes presumen de lo blancos que tienen los ojos y los dientes (Níger, 1997).'], p: [
        'Para los wodaabe, un hombre es guapo si es **alto** y tiene los **ojos y los dientes muy blancos**.',
        'Por eso, al bailar, ponen los ojos en blanco, los abren al máximo y enseñan los dientes en una sonrisa enorme.',
      ] },
      { h: 'Ellas eligen', foto: ['W01', 'El público sigue el concurso, algunos desde el camello (Níger, 1997).'], p: [
        'Juzgan **mujeres jóvenes**. Las fuentes no coinciden en cuántas son ni en cómo se las escoge, así que no damos un número.',
        'Lo que sí coinciden en contar es que a veces el elegido acaba casado.',
      ] },
      { h: 'Las sequías', foto: ['S01-skylab-1973.jpg', 'Níger desde el Skylab 3 en agosto de 1973, en plena sequía (NASA).'], p: [
        'Las grandes sequías del Sahel, la de **1968-1974** y la de mediados de los **años 80**, acabaron con muchos de sus rebaños.',
        'Muchos wodaabe se fueron a trabajar a las ciudades. En **Niamey**, la capital, los hombres venden té, acarrean agua o trabajan de vigilantes, y vuelven al campo cuando terminan las lluvias.',
      ] },
      { h: 'Siguen bailando', foto: ['W44', 'Wodaabe en el Gerewol de In-Gall, en 2014.'], p: [
        'Según una estimación de 2001 que recoge la antropóloga **Elisabeth Boesen**, son unos **100.000**.',
        'En **2021**, en la Cure Salée de In-Gall, los jóvenes wodaabe volvieron a maquillarse para la fiesta.',
      ] },
    ],
    ficha: [
      '**Dónde y cuándo:** el Gerewol más conocido es el de In-Gall, en el norte de Níger, en septiembre, durante la Cure Salée.',
      '**Viajar a Níger:** hoy no es un destino recomendable por la inseguridad en el Sahel. Consulta las recomendaciones de viaje del Ministerio de Asuntos Exteriores antes de plantearlo.',
      '**Respeto:** el Gerewol es una fiesta suya, no un espectáculo; pregunta siempre antes de fotografiar a nadie.',
    ],
    nota: 'Datos de noviembre de 2026; la situación de seguridad cambia, confírmala en las recomendaciones de viaje oficiales.',
    fuentes: [
      W('Sandrine Loncke: «Mémoire et transmission musicale… les Peuls WoDaaBe du Niger», Cahiers d\'ethnomusicologie 22 (2009)', 'https://journals.openedition.org/ethnomusicologie/967'),
      W('Wikipedia: Wodaabe', 'https://en.wikipedia.org/wiki/Wodaabe'),
      W('Wikipedia: Guérewol', 'https://en.wikipedia.org/wiki/Gu%C3%A9rewol'),
      W('Africa Geographic: The Wodaabe, nomads of the north (2019)', 'https://africageographic.com/stories/the-wodaabe-nomads-north/'),
      W('Cultural Survival Quarterly: A difficult time, migrant work and the WoDaaBe in Niger', 'https://www.culturalsurvival.org/publications/cultural-survival-quarterly/difficult-time-migrant-work-and-wodaabe-nigera-difficult'),
      W('Al Jazeera / AFP: Niger\'s nomadic herders get together to celebrate cultural ties (18 sep 2021)', 'https://www.aljazeera.com/news/2021/9/18/niger-nomadic-herders-get-together-celebrate-culture'),
      W('NASA, Skylab 3: S73-35082, el Sahel en la sequía (1973)', 'https://commons.wikimedia.org/wiki/File:Skylab_(SL)-3_-_East_Africa_View_-_Ravaged_by_Drought_(s73-35082).jpg'),
      W('Ministerio de Asuntos Exteriores: recomendaciones de viaje a Níger', 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Niger'),
    ],
    cierre: 'Pueblos borrados del mapa: pueblos, oficios y costumbres que se están borrando, y cómo verlos con respeto.',
  },
  // Short 9:16 · «Viajeros del mundo · 3» (P12/P15; Paco: «Sí, hazla», 30 nov 2026) · montaje: salma marketing/pueblos/david-neel (ULTIMA, v11)
  // Textos: pueblos/david-neel/textos-youtube.txt · datos y fuentes: pueblos/david-neel/expediente.md (✅) y docs/david-neel-guion-direccion.md. YouTube dMY3P1Z7gmA, mar 8 dic 2026 a las 16:00 (movido del jue 3 por Vídeo 2; poner youtube: 'dMY3P1Z7gmA' SOLO cuando sea público).
  // Fuera (❌ en el expediente): día exacto de entrada en Lhasa, cuántos meses duró la marcha, año del primer viaje a la India, edad al casarse, «Madame Tibet».
  // Las recreaciones de Runway no se usan como fotos. Sin fotos de la casa de Digne (Paco, en el montaje: «NO ME INTERESA»).
  {
    orden: 170,
    slug: 'alexandra-david-neel-mujeres-viajeras-lhasa-sopa-de-botas',
    variosPaises: true,
    fecha: '2026-12-08',
    serie: 'Pueblos borrados del mapa',
    cap: 'Viajeros del mundo · 3',
    pais: 'Tíbet',
    caratula: 'salma marketing/pueblos/david-neel/caratula/david-neel-caratula-mendiga.png', // miniatura de YouTube (Y13, «La 3, hollín», 29 nov) = portada del blog y de la story (Y15)
    titulo: 'Alexandra David-Néel: disfrazada de mendiga hasta Lhasa, con sopa de botas',
    resumen: 'En la Nochebuena de 1923, una francesa de 55 años disfrazada de mendiga cenó una sopa hecha con el cuero de sus botas, en pleno invierno tibetano. Alexandra David-Néel iba a pie hacia Lhasa, la ciudad prohibida, y llegó.',
    video: 'viajeros-3-david-neel.mp4',
    realidad: 'Capítulo documental narrado por Salma. Lo que se cuenta sale de su libro «My Journey to Lhasa» (1927) y de las fuentes del final; las fotos son de Wikimedia Commons (autores al final). En el vídeo, las escenas rotuladas «RECREACIÓN» y la cara de la portada están recreadas. No es un viaje de Paco.',
    creditosDe: 'salma marketing/pueblos/david-neel',
    creditosIds: [], // los autores van en atrFotos y creditosExtra
    creditosIntro: 'Fotos de Wikimedia Commons con licencia libre o de dominio público. Gracias a sus autores:',
    atrFotos: {
      '02-calcuta-1924-estudio.jpg': { autor: 'estudio de Calcuta, 1924 (anónimo)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Alexandra-David-Neel-photographiee-studio-Calcutta-1924.jpg' },
      '03-adn-retrato-preus.jpg': { autor: 'Preus museum', lic: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:Alexandra_David-Neels.jpg' },
      '04-lama-yongden-preus.jpg': { autor: 'Preus museum', lic: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:Le_Lama_Yongden.jpg' },
      '14-traje-cantante-museo-mogen11.jpg': { autor: 'Mogen11', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Costume_de_cantatrice.jpg' },
      '10-sikkim-casa-bruce-1910.jpg': { autor: 'Charles Granville Bruce (1910)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:A-Public-House-Sikhim.jpg' },
      '11-arjopas-peregrinos-mendigos-preus.jpg': { autor: 'Preus museum', lic: 'CC BY 2.0', u: 'https://commons.wikimedia.org/wiki/File:08_Dette_er_virkelige_Arjopas_-_tiggende_pilegrimer_-_som_det_vrimler_av_i_Tibet..jpg' },
      '22-kampa-dzong-1904.jpg': { autor: 'John Claude White (1904)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Kampa_Dzong,_Tibet_1904_John_C._White_RESTORED.jpg' },
      '01-lhasa-1924-potala-adn-yongden.jpg': { autor: 'autor desconocido (1924)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Alexandra_David-Neel_in_Lhassa_1924.jpg' },
      '05-tribune-des-nations-1936-bnf.jpg': { autor: 'La Tribune des Nations, 1936 (BnF)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Alexandra_David-Neel._%22Alexandra_David-Neel,_exploratrice_et_philosophe%22,_par_Paule_Hutzler,_dans_%22La_Tribune_des_Nations%22,_16_janvier_1936_-_btv1b108708271.jpg' },
      '09-potala-tsybikov-1900.jpg': { autor: 'Gombojab Tsybikov (h. 1900)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Potala_Palace_from_the_West-Northwest_side,_Tsybikov-Smithsonian-1905-Plate-5.jpg' },
      '16-lhasa-peregrinos-camino-1905.jpg': { autor: 'National Geographic Magazine (1905)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:The_National_Geographic_Magazine_Vol_16_1905_-_On_the_Road_which_Circles_Lhasa.jpg' },
      '18-lhasa-calle-1905.jpg': { autor: 'National Geographic Magazine (1905)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:The_National_Geographic_Magazine_Vol_16_1905_-_A_Street_Scene_in_Lhasa.jpg' },
      '21-potala-color-1906.jpg': { autor: '«Lhasa and its mysteries» (1906)', lic: 'Sin restricciones', u: 'https://commons.wikimedia.org/wiki/File:%22Palace_of_Dalai_Lama_on_Potala_at_Lhasa%22_in_1906_-_Image_from_page_of_%22Lhasa_and_its_mysteries_-_with_a_record_of_the_expedition_of_1903-1904%22_(1906).jpg' },
      '15-potala-hoy-coolmanjackey-2013.jpg': { autor: 'Coolmanjackey', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:%E5%B8%83%E8%BE%BE%E6%8B%89%E5%AE%AB.jpg' },
    },
    creditosExtra: [
      ['Alexandra David-Néel y Yongden en Lhasa, 1924 · autor desconocido', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Alexandra_David-Neel_in_Lhassa_1924.jpg'],
      ['Retratos de Alexandra David-Néel y del lama Yongden, y peregrinos mendigos · Preus museum', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Alexandra_David-Neels.jpg'],
      ['Su traje de cantante · Mogen11', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Costume_de_cantatrice.jpg'],
      ['El Potala hoy · Coolmanjackey', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:%E5%B8%83%E8%BE%BE%E6%8B%89%E5%AE%AB.jpg'],
      ['Lhasa en 1905 · National Geographic Magazine', 'Public domain', 'https://commons.wikimedia.org/wiki/File:The_National_Geographic_Magazine_Vol_16_1905_-_A_View_of_Lhasa_from_a_Neighboring_Hill.jpg'],
      ['El Potala en los años 20 · álbum «Ajia Taikan»', 'Public domain', 'https://commons.wikimedia.org/wiki/File:%E4%BA%9C%E7%B4%B0%E4%BA%9C%E5%A4%A7%E8%A6%B3_03_157_%22%E3%83%9D%E3%82%BF%E3%83%A9%E7%8E%8B%E5%AE%AE%E3%82%92%E6%9C%9B%E3%82%80_%EF%BC%88%E8%A5%BF%E8%97%8F%EF%BC%89%22.jpg'],
      ['El Potala hacia 1900 · Gombojab Tsybikov (Smithsonian)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Potala_Palace_from_the_West-Northwest_side,_Tsybikov-Smithsonian-1905-Plate-5.jpg'],
      ['Kampa Dzong, 1904 · John Claude White', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Kampa_Dzong,_Tibet_1904_John_C._White_RESTORED.jpg'],
      ['Sikkim, 1910 · Charles Granville Bruce', 'Public domain', 'https://commons.wikimedia.org/wiki/File:A-Public-House-Sikhim.jpg'],
      ['«La Tribune des Nations», 1936 · Bibliothèque nationale de France', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Alexandra_David-Neel._%22Alexandra_David-Neel,_exploratrice_et_philosophe%22,_par_Paule_Hutzler,_dans_%22La_Tribune_des_Nations%22,_16_janvier_1936_-_btv1b108708271.jpg'],
    ],
    fotos: { portada: '02-calcuta-1924-estudio.jpg', galeria: [
      ['04-lama-yongden-preus.jpg', 'El lama Aphur Yongden, su compañero de viaje y luego su hijo adoptivo.'],
      ['09-potala-tsybikov-1900.jpg', 'El Potala hacia 1900, en una de las primeras fotos de Lhasa.'],
      ['16-lhasa-peregrinos-camino-1905.jpg', 'Peregrinos en el camino que rodea Lhasa (1905).'],
      ['18-lhasa-calle-1905.jpg', 'Una calle de Lhasa en 1905.'],
      ['21-potala-color-1906.jpg', 'El palacio del Dalái Lama en el Potala, en un libro de 1906.'],
      ['15-potala-hoy-coolmanjackey-2013.jpg', 'El Potala hoy.'],
    ] },
    cifras: [['55', 'Años, camino de Lhasa'], ['1924', 'Entra en Lhasa'], ['14', 'Años fuera de casa (1911-1925)']],
    story: {
      portadaSola: true, // la carátula ya lleva su texto: va sola delante
      portada: '02-calcuta-1924-estudio.jpg',
      slides: [
        { foto: '22-kampa-dzong-1904.jpg', h: 'Nochebuena de 1923', t: 'Atrapada por la nieve en el Tíbet y sin comida, cenó una sopa con el cuero de sus botas.', credito: ['John Claude White', 'Public domain'] },
        { foto: '03-adn-retrato-preus.jpg', h: 'Alexandra David-Néel', t: 'Francesa, 55 años. A los 15 ya se había escapado de casa para intentar cruzar sola a Inglaterra.', credito: ['Preus museum', 'CC BY 2.0'] },
        { foto: '14-traje-cantante-museo-mogen11.jpg', h: 'Cantante de ópera', t: 'Cantó en Hanói y en Túnez. En 1911 se fue sola a la India: prometió volver en 19 meses y volvió en 1925.', credito: ['Mogen11', 'CC BY-SA 4.0'] },
        { foto: '11-arjopas-peregrinos-mendigos-preus.jpg', h: 'Disfrazada de mendiga', t: 'Tinta china en el pelo, pelo de yak y la cara empolvada con cacao y carbón. (En la foto, peregrinos mendigos reales.)', credito: ['Preus museum', 'CC BY 2.0'] },
        { foto: '01-lhasa-1924-potala-adn-yongden.jpg', h: 'Lhasa, 1924', t: 'Fue la primera mujer occidental en entrar en la ciudad prohibida. Se quedó unos dos meses.', credito: ['autor desconocido', 'Public domain'] },
        { foto: '05-tribune-des-nations-1936-bnf.jpg', h: 'Con casi 100 años', t: 'En mayo de 1968 renovó el pasaporte para volver al Tíbet.', credito: ['La Tribune des Nations (BnF)', 'Public domain'], salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: 'Sopa de botas', foto: ['22-kampa-dzong-1904.jpg', 'Un fuerte tibetano en el camino del sur, en 1904 (Kampa Dzong).'], p: [
        '**Nochebuena de 1923.** En el país de Po, al sureste del Tíbet, la nieve atrapa a dos peregrinos sin refugio y casi sin comida: les quedan «tres o cuatro cucharadas de *tsampa*», la harina de cebada tostada de los tibetanos.',
        'Esa noche cenan una sopa con trozos del cuero de sus botas. Lo cuenta ella misma en *My Journey to Lhasa* (1927). La peregrina tenía **55 años**, era francesa y se llamaba **Alexandra David-Néel**.',
      ] },
      { h: 'Se escapó a los 15', foto: ['03-adn-retrato-preus.jpg', 'Retrato de Alexandra David-Néel (Preus museum).'], p: [
        'Nació en **1868** en Saint-Mandé, junto a París. A los 15 años se escapó durante unas vacaciones en Ostende y llegó a Flesinga, en Holanda, intentando pasar sola a Inglaterra. Volvió porque se quedó sin dinero.',
      ] },
      { h: 'Cantante de ópera', foto: ['14-traje-cantante-museo-mogen11.jpg', 'Su traje de cantante, hoy en su casa-museo.'], p: [
        'Fue cantante de ópera con el nombre de **Alexandra Myrial**: cantó en la Ópera de **Hanói**, en Atenas y en **Túnez**, donde conoció a **Philippe Néel**. Se casaron allí en **1904**.',
        'En **1911** se fue sola a la India. Le prometió volver en 19 meses. Volvió en **1925**.',
      ] },
      { h: 'Una cueva en el Himalaya', foto: ['10-sikkim-casa-bruce-1910.jpg', 'Una casa de Sikkim en 1910.'], p: [
        'En **Sikkim**, al norte de la India, vivió en una cueva a más de **4.000 metros**, más alto que cualquier montaña de España, como discípula de un lama ermitaño. Allí conoció a **Aphur Yongden**, un novicio de 15 años que la acompañaría el resto de su vida y al que adoptó en 1929.',
        'En **1916** entró en el Tíbet sin permiso, y los británicos la expulsaron de Sikkim.',
      ] },
      { h: 'Disfrazada de mendiga', foto: ['11-arjopas-peregrinos-mendigos-preus.jpg', 'Peregrinos mendigos del Tíbet hacia 1932. No es ella: así iba vestida.'], p: [
        'El Tíbet estaba cerrado a los extranjeros. En el otoño de **1923** salió a pie con Yongden desde la frontera del Yunnan, haciéndose pasar por una mendiga peregrina, madre de un lama.',
        'Se frotó el pelo con **tinta china**, lo alargó con **pelo de yak** y se empolvó la cara con **cacao y carbón machacado**. Caminaron meses, en pleno invierno, muchas veces de noche para que no los vieran.',
      ] },
      { h: 'La ciudad prohibida', foto: ['01-lhasa-1924-potala-adn-yongden.jpg', 'Alexandra David-Néel y Yongden ante el Potala, en Lhasa (1924).'], p: [
        'En **1924** entró en **Lhasa** mezclada con los peregrinos del Año Nuevo. Fue la primera mujer occidental en entrar en la ciudad. Se quedó unos **dos meses** y visitó el Potala.',
        'Casi la descubren: una vecina se fijó en que se lavaba cada mañana en el río, algo que ningún mendigo haría, y la denunció. Cuando fueron a buscarla, ya se había ido. En Francia la recibieron como a una heroína.',
      ] },
      { h: 'Con casi 100 años', foto: ['05-tribune-des-nations-1936-bnf.jpg', 'Alexandra David-Néel en «La Tribune des Nations» (1936).'], p: [
        'En mayo de **1968**, a punto de cumplir 100 años, renovó el pasaporte para volver al Tíbet.',
        'Murió en Digne-les-Bains, en Francia, en **1969**. Su casa, Samten Dzong, es hoy un museo.',
      ] },
    ],
    ficha: [
      '**Lhasa:** los extranjeros necesitan, además del visado chino, el permiso del Tíbet, y viajar con una agencia y un guía autorizados (lo explican las agencias de viaje al Tíbet; no hay un texto oficial publicado).',
      '**Su casa en Digne-les-Bains (Francia):** la Maison Alexandra David-Néel se visita con guía y reserva por teléfono; cierra los lunes (Turismo de Provenza-Alpes-Costa Azul).',
      '**Su libro:** «My Journey to Lhasa» (1927) se puede leer gratis en Internet Archive (enlace abajo).',
    ],
    nota: 'Datos de noviembre de 2026; los permisos del Tíbet y los horarios cambian, confírmalos antes de ir.',
    fuentes: [
      W('Alexandra David-Néel: «My Journey to Lhasa» (1927), Internet Archive', 'https://archive.org/details/dli.pahar.2325'),
      W('Herodote.net: «28 janvier 1924, Alexandra David-Néel pénètre à Lhassa»', 'https://www.herodote.net/28_janvier_1924-evenement-19240128.php'),
      W('ITER Newsline: «The old lady and the Himalayas» (2010)', 'https://iter.org/node/25441'),
      W('Bonjour Paris: Alexandra David-Néel', 'https://bonjourparis.com/history/alexandra-david-neel/'),
      W('Wikipedia (francés): Alexandra David-Néel', 'https://fr.wikipedia.org/wiki/Alexandra_David-N%C3%A9el'),
      W('Wikipedia: Alexandra David-Néel', 'https://en.wikipedia.org/wiki/Alexandra_David-N%C3%A9el'),
      W('Turismo de Provenza-Alpes-Costa Azul: Maison Alexandra David-Néel', 'https://provence-alpes-cotedazur.com/que-faire/culture-et-patrimoine/lieux/maison-alexandra-david-neel-digne-les-bains-fr-2856404/'),
    ],
    cierre: 'Viajeros del mundo: viajeros que contaron lo que vieron, y lo que pasó después.',
  },
  // Short 9:16 · «Viajeros del mundo · 4» (P12/P15; Paco: «Sí, hazla», 30 nov 2026) · montaje: salma marketing/pueblos/schwarzenbach (ULTIMA, v1)
  // Textos: pueblos/schwarzenbach/textos-youtube.txt · datos y fuentes: pueblos/schwarzenbach/expediente.md. YouTube kIHrouTne4U, mié 9 dic 2026 a las 16:00 (poner youtube: 'kIHrouTne4U' SOLO cuando sea público).
  // Fuera (❌ en el expediente): día exacto de la separación en Kabul, día de la caída en bici, quién conducía, «Model 91A». Sin bandidos ni tiroteos (Maillart: no los hubo).
  // Sin fotos con niños desconocidos (S04, S19, S39 fuera). La carátula lleva el retrato de Anita Forrer pasado a color (RECREACIÓN, se dice en «realidad»).
  {
    orden: 174,
    slug: 'mujeres-viajeras-en-un-ford-de-ginebra-a-kabul',
    variosPaises: true,
    fecha: '2026-12-09',
    serie: 'Pueblos borrados del mapa',
    cap: 'Viajeros del mundo · 4',
    pais: 'Afganistán',
    caratula: 'salma marketing/pueblos/schwarzenbach/caratula/schwarzenbach-caratula-color1.jpg', // miniatura de YouTube (Y13, «LA 1», 29 nov) = portada del blog y de la story (Y15)
    titulo: 'Annemarie Schwarzenbach: en un Ford de Ginebra a Kabul, huyendo de la morfina',
    resumen: 'En 1939, dos mujeres suizas cruzaron media Asia en un Ford, de Ginebra a Kabul. Una, la fotógrafa Annemarie Schwarzenbach, llevaba años enganchada a la morfina; la otra, la escritora Ella Maillart, se la llevó para intentar sacarla.',
    video: 'viajeros-4-schwarzenbach.mp4',
    realidad: 'Capítulo documental narrado por Salma. Lo que se cuenta sale del libro de Ella Maillart «The Cruel Way» (1947), donde a Annemarie la llama «Christina», y de las fuentes del final. Las fotos son de Wikimedia Commons (autores al final), casi todas de la propia Annemarie. En el vídeo, las escenas rotuladas «RECREACIÓN» y el color del retrato de la portada están recreados a partir de fotos reales. No es un viaje de Paco.',
    creditosDe: 'salma marketing/pueblos/schwarzenbach',
    creditosIds: [], // los autores van en atrFotos y creditosExtra (su ATRIBUCIONES.txt va en otro formato)
    creditosIntro: 'Fotos de Wikimedia Commons de dominio público o con licencia libre. Gracias a sus autores:',
    atrFotos: {
      'P4.jpg': { autor: 'Anita Forrer (1938)', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:SchwarzenbachForrer1938.jpg' },
      'S30.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Afghanistan,_Turkestan-Hindukusch-_Landschaft_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-21-047.jpg' },
      'S03.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Iran,_Meshed_(Mashhad)-_Britisches_Konsulat_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-19-116.jpg' },
      'S40.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Bulgarien-_Auto_(Lokalisierung_unsicher)_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-19-003.jpg' },
      'S33.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Afghanistan,_Bamiyan,_Bamyan_(Bamian)-_Menschen_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-20-174.jpg' },
      'S20.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Afghanistan,_Kabul-_Menschen_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-21-123.jpg' },
      'S10.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Schweiz,_Airolo-_Ford_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-23-174.jpg' },
      'S01.jpg': { autor: 'fotógrafo desconocido (1939)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:SchwarzenbachTurkestan1939.jpg' },
      'P3.jpg': { autor: 'ETH-Bibliothek Zürich, Bildarchiv/Stiftung Luftbild Schweiz / Fotograf: Swissair / LBS_SR01-01270', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Annemarie_Schwarzenbach_LBS_SR01-01270.tif' },
      'P2.jpg': { autor: 'fotógrafo desconocido', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:SchwarzenbachDrivingLicence.jpg' },
      'P1.jpg': { autor: 'fotógrafo desconocido (1934)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:SchwarzenbachPersepolis1934.jpg' },
      'S13.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Afghanistan,_Shibar_Pass_(Shebar_Pass,_Kowtal-e_Shebar)-_Landschaft_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-20-204.jpg' },
      'S09.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Ford_Model_91A_at_Torkham_-_Annemarie_Schwarzenbach.jpg' },
      'S27.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Afghanistan,_Islam_Kaleh_(Eslam_Qal%27eh)-_Menschen_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-19-144.jpg' },
      'S38.jpg': { autor: 'Annemarie Schwarzenbach (Biblioteca Nacional Suiza)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Afghanistan,_Shibar_Pass_(Shebar_Pass,_Kowtal-e_Shebar)-_Menschen_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-20-203.jpg' },
    },
    creditosExtra: [
      ['Fotos del viaje de 1939-1940 · Annemarie Schwarzenbach, Biblioteca Nacional Suiza / Archivo Suizo de Literatura', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Ford_Model_91A_at_Torkham_-_Annemarie_Schwarzenbach.jpg'],
      ['Annemarie Schwarzenbach en 1938 (retrato de la portada, pasado a color, y de perfil) · Anita Forrer', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:AnnemarieSchwarzenbach.jpg'],
      ['Annemarie en Dübendorf · ETH-Bibliothek Zürich, Bildarchiv/Stiftung Luftbild Schweiz / Fotograf: Swissair / LBS_SR01-01270', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Annemarie_Schwarzenbach_LBS_SR01-01270.tif'],
      ['Annemarie en Tashkurgan (1939) y en Persépolis (1934), y su carnet de conducir afgano · fotógrafos desconocidos', 'Public domain', 'https://commons.wikimedia.org/wiki/File:SchwarzenbachTurkestan1939.jpg'],
    ],
    fotos: { portada: 'P4.jpg', galeria: [
      ['S01.jpg', 'Annemarie en Tashkurgan, en el norte de Afganistán, en otoño de 1939.'],
      ['P2.jpg', 'Su carnet de conducir afgano.'],
      ['S13.jpg', 'El Ford en el paso de Shibar, en el Hindu Kush (agosto de 1939).'],
      ['S27.jpg', 'Jinetes en camello en Islam Qala, la frontera de Irán con Afganistán.'],
      ['S38.jpg', 'Mujeres tejiendo en un telar, en el paso de Shibar.'],
      ['S09.jpg', 'El Ford en Torkham, en la frontera de la India británica, a finales de 1939.'],
      ['P3.jpg', 'Annemarie en el aeródromo de Dübendorf, junto a Zúrich.'],
      ['P1.jpg', 'Annemarie en Persépolis (Irán) en 1934, en un viaje anterior.'],
    ] },
    cifras: [['1939', 'De Ginebra a Kabul en un Ford'], ['+3.000', 'Fotos suyas en la Biblioteca Nacional Suiza'], ['34', 'Años tenía al morir']],
    story: {
      portadaSola: true, // la carátula ya lleva su texto: va sola delante
      portada: 'P4.jpg',
      slides: [
        { foto: 'S30.jpg', h: 'Norte de Afganistán, 1939', t: 'El suelo del coche quemaba tanto que había que subir los pies al asiento. Y la rueda de repuesto también estaba pinchada.', credito: ['Annemarie Schwarzenbach', 'Public domain'] },
        { foto: 'P4.jpg', h: 'Annemarie Schwarzenbach', t: 'Suiza, de una familia rica de Zúrich. Doctora en Historia a los 23, escritora y fotógrafa. Y enganchada a la morfina.', credito: ['Anita Forrer', 'CC BY-SA 3.0'] },
        { foto: 'S03.jpg', h: 'Ella Maillart', t: 'La otra suiza del viaje. Se la llevó para intentar sacarla de la droga. En la foto, cargando el Ford en Irán.', credito: ['Annemarie Schwarzenbach', 'Public domain'] },
        { foto: 'S40.jpg', h: 'Sofía, al cuarto día', t: 'Maillart encontró en el suelo del baño una ampolla vacía. Annemarie había vuelto a caer.', credito: ['Annemarie Schwarzenbach', 'Public domain'] },
        { foto: 'S20.jpg', h: 'Kabul, 1939', t: 'Llegaron a finales de agosto. Días después estalló la guerra en Europa, y allí se separaron.', credito: ['Annemarie Schwarzenbach', 'Public domain'] },
        { foto: 'S10.jpg', h: 'Murió a los 34', t: 'Sobrevivió a la morfina y a Afganistán, y murió al caerse de una bicicleta en Suiza.', credito: ['Annemarie Schwarzenbach', 'Public domain'], salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: 'Una rueda pinchada en el desierto', foto: ['S30.jpg', 'Coches en una llanura del norte de Afganistán, fotografiados por Annemarie.'], p: [
        '**Agosto de 1939, norte de Afganistán.** Hace tanto calor que el suelo del coche quema los zapatos y hay que subir los pies al asiento. Revienta una rueda, y la de repuesto también está pinchada.',
        'Lo cuenta **Ella Maillart** en *The Cruel Way* (1947). Iba en un Ford con otra suiza, **Annemarie Schwarzenbach**, de Ginebra a Kabul. La propia Maillart avisa de que su libro decepcionará a quien busque aventuras: el peligro de verdad de este viaje no estaba en la carretera, sino en la **morfina**.',
      ] },
      { h: 'Hija de una familia rica de Zúrich', foto: ['P4.jpg', 'Annemarie Schwarzenbach en 1938, fotografiada por su amiga Anita Forrer.'], p: [
        'Annemarie nació en **Zúrich en 1908**, en una familia rica de la seda. En **1931**, con 23 años, ya era doctora en Historia y había publicado su primera novela.',
        'Ese mismo año, en Berlín, probó la morfina. Escritora y fotógrafa, viajó varias veces a Persia, y allí la adicción fue a peor. Entre 1938 y 1939 pasó por clínicas para intentar dejarla.',
      ] },
      { h: 'Un Ford nuevo', foto: ['S03.jpg', 'Ella Maillart cargando el Ford en el consulado británico de Mashhad (Irán), en 1939.'], p: [
        'En el invierno de 1938 a 1939, en su casa de la Engadina, Annemarie comentó que su padre le había prometido **un Ford nuevo**. Maillart, ginebrina, viajera y deportista, oyó «Ford» y pensó en Afganistán.',
        'Maillart quería estudiar los pueblos de montaña afganos. En su libro lo resume así: su doble objetivo era «Kabul, y ayudarla a ella». Annemarie dijo que el viaje era para luchar contra su adicción. El coche era un **Ford V8 De Luxe de 1939**.',
      ] },
      { h: 'Una ampolla en Sofía', foto: ['S40.jpg', 'Un coche aparcado bajo un árbol en Bulgaria, en 1939; probablemente el Ford.'], p: [
        'Salieron de Ginebra el **6 de junio de 1939**, tres meses antes de que empezara la Segunda Guerra Mundial. Cruzaron el Simplon, Italia y Yugoslavia hacia Sofía, Estambul, el mar Negro y Teherán.',
        'Al cuarto día, en Sofía, Maillart encontró en el suelo del baño **una ampolla vacía**. Annemarie le prometió que, si volvía a pasar, le dejaría el coche y se volvería a casa.',
      ] },
      { h: 'Hasta Bamiyán', foto: ['S33.jpg', 'Hombres al pie del Gran Buda de Bamiyán, en 1939. Los talibanes lo volaron en 2001.'], p: [
        'En Irán, un brote de **cólera** cerró la carretera del este y tuvieron que vacunarse. A finales de julio cruzaron de noche la frontera de Afganistán, en Islam Qala. El 2 de agosto salieron de Herat por la ruta del norte, la larga, camino de Kabul.',
        'Annemarie lo fotografió todo. Entre esas fotos está el **Gran Buda de Bamiyán**, una estatua de 55 metros que los talibanes volaron en **marzo de 2001**. Hoy solo queda el hueco en la roca.',
      ] },
      { h: 'La guerra las pilló en Kabul', foto: ['S20.jpg', 'Dos hombres y una mujer delante del Ford, en Kabul.'], p: [
        'Llegaron a **Kabul** a finales de agosto. Días después estalló la guerra en Europa, y a los extranjeros les prohibieron salir de la ciudad hacia el interior.',
        'Según Maillart, Annemarie le dio la jeringuilla y le dijo: «Este viaje me ha liberado de la droga». No era verdad. En otoño de 1939 se separaron en Kabul: Annemarie se fue al norte con unos arqueólogos. Se vieron una última vez en la India, en el Año Nuevo de 1940.',
      ] },
      { h: 'Un telegrama desde la India', foto: ['S10.jpg', 'El Ford, de vuelta a Suiza sobre un vagón de tren en Airolo, en enero de 1940.'], p: [
        'El Ford volvió a Suiza en tren en enero de 1940. Annemarie siguió viajando, a Nueva York y al Congo. En septiembre de 1942 se cayó de una bicicleta en la Engadina, y murió en Sils el **15 de noviembre de 1942**. Tenía **34 años**.',
        'Maillart pasó la guerra en el sur de la India. En la primavera de 1943, inquieta porque no sabía nada de ella, le mandó un telegrama. La respuesta llegó de Suiza: llevaba meses muerta. En su libro la llama «Christina», para protegerla.',
        'Sus **más de 3.000 fotos** están hoy en la Biblioteca Nacional Suiza, libres de derechos. Desde 2025, los legados de Annemarie Schwarzenbach y de Ella Maillart están en el registro **Memoria del Mundo** de la UNESCO.',
      ] },
    ],
    ficha: [
      '**Afganistán:** el Ministerio de Asuntos Exteriores recomienda no viajar bajo ninguna circunstancia, y España no tiene allí asistencia consular. Confírmalo en sus recomendaciones de viaje antes de plantearlo.',
      '**Sils (Engadina, Suiza):** el Sils Museum le dedica una exposición desde el verano de 2026 hasta el verano de 2027, con fotos, diarios y cartas (Turismo de Sils; los horarios, en la oficina de turismo).',
      '**Sus libros:** sus textos de este viaje están en español en «Todos los caminos están abiertos» (Minúscula); el libro de Ella Maillart es «The Cruel Way» (1947).',
    ],
    nota: 'Datos de noviembre de 2026; las recomendaciones de viaje y los horarios cambian, confírmalos antes de ir.',
    fuentes: [
      W('Ella K. Maillart: «The Cruel Way» (1947), Internet Archive', 'https://archive.org/details/dli.pahar.2876'),
      W('Wikipedia: Annemarie Schwarzenbach', 'https://en.wikipedia.org/wiki/Annemarie_Schwarzenbach'),
      W('Wikipedia (alemán): Annemarie Schwarzenbach', 'https://de.wikipedia.org/wiki/Annemarie_Schwarzenbach'),
      W('Wikipedia (francés): Annemarie Schwarzenbach', 'https://fr.wikipedia.org/wiki/Annemarie_Schwarzenbach'),
      W('Wikipedia: Ella Maillart', 'https://en.wikipedia.org/wiki/Ella_Maillart'),
      W('Swissinfo: «Annemarie Schwarzenbach, on desolate roads heading east» (2017)', 'https://www.swissinfo.ch/eng/culture/swisshistorypics_annemarie-schwarzenbach-on-desolate-roads-heading-east/43703188'),
      W('Ploughshares: reseña de «All the Roads Are Open»', 'https://pshares.org/blog/all-the-roads-are-open-by-annemarie-schwarzenbach/'),
      W('Comisión suiza para la UNESCO: Memoria del Mundo (abril de 2025)', 'https://www.unesco.ch/wp-content/uploads/2025/04/Press-release_Memory-of-the-World_EN.pdf'),
      W('Turismo de Sils: Annemarie Schwarzenbach', 'https://www.sils.ch/en/guide/art-culture/friedrich-nietzsche-und-annemarie-schwarzenbach-unesco-memory-of-the-world-in-sils'),
      W('Wikipedia: Budas de Bamiyán', 'https://en.wikipedia.org/wiki/Buddhas_of_Bamiyan'),
      W('Ministerio de Asuntos Exteriores: recomendaciones de viaje a Afganistán', 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Afganist%C3%A1n'),
    ],
    cierre: 'Viajeros del mundo: viajeros que contaron lo que vieron, y lo que pasó después.',
  },
  // Short 9:16 · «Viajeros del mundo · 5» (P12/P15; Paco: «Sí, hazla», 30 nov 2026) · montaje: salma marketing/pueblos/shackleton (ULTIMA, v15)
  // Textos: pueblos/shackleton/textos-youtube.txt · datos y fuentes: pueblos/shackleton/expediente.md. YouTube -rYT931QISs, jue 10 dic 2026 a las 16:00 (poner youtube: '-rYT931QISs' SOLO cuando sea público).
  // Fuera (❌ en el expediente): el anuncio «Men wanted…» (apócrifo), millas y días exactos del James Caird (se dice «1.300 km» y «16 días, según Shackleton»), días exactos del atrapamiento y de la travesía de Georgia.
  // «No murió ninguno» vale SOLO para los 28 del Endurance: el grupo del mar de Ross tuvo 3 muertos (se dice). Sin fotos del pecio (© FMHT/National Geographic). 19_all_safe fuera: Commons la fecha el día de la despedida, no el del rescate.
  {
    orden: 175,
    slug: 'shackleton-endurance-1300-km-en-un-bote-por-la-antartida',
    variosPaises: true,
    fecha: '2026-12-10',
    serie: 'Pueblos borrados del mapa',
    cap: 'Viajeros del mundo · 5',
    pais: 'Antártida',
    salmaPais: 'la Antártida',
    caratula: 'salma marketing/pueblos/shackleton/caratula/shackleton-caratula-bote.jpg', // miniatura de YouTube (Paco: «Carátula 2 + C») = portada del blog y de la story (Y15)
    titulo: 'Shackleton: el hielo aplastó su barco y cruzó 1.300 km de océano en un bote',
    resumen: 'En 1915, el hielo de la Antártida atrapó y aplastó el Endurance, el barco de Ernest Shackleton, con 28 hombres dentro. Nadie sabía dónde estaban. Para buscar ayuda cruzó 1.300 km de océano en un bote de siete metros… y no murió ninguno.',
    video: 'viajeros-5-shackleton.mp4',
    realidad: 'Capítulo documental narrado por Salma. Lo que se cuenta sale de «South» (1919), el libro del propio Shackleton, y de las fuentes del final. Las fotos son reales, casi todas de Frank Hurley, el fotógrafo de la expedición; la ola es un dibujo de época publicado en «South». No es un viaje de Paco.',
    creditosDe: 'salma marketing/pueblos/shackleton',
    creditosIds: [], // los autores van en atrFotos y creditosExtra (su ATRIBUCIONES.txt va en otro formato)
    creditosIntro: 'Fotos de Wikimedia Commons de dominio público o sin restricciones de derechos conocidas. Gracias a sus autores y a los archivos que las guardan:',
    atrFotos: {
      '01_endurance_noche_SLNSW.jpg': { autor: 'Frank Hurley (State Library of New South Wales)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Endurance_night_1915_SLNSW.jpg' },
      '03_endurance_atrapado_hielo.jpg': { autor: 'Frank Hurley', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Endurance_trapped_in_pack_ice.jpg' },
      '05_endurance_escorado_babor_RMG.jpg': { autor: 'Frank Hurley (Royal Museums Greenwich)', lic: 'No known copyright restrictions', u: 'https://commons.wikimedia.org/wiki/File:Endurance_heeled_to_port_by_the_ice_(4793353650).jpg' },
      '06_endurance_hundimiento_final.jpg': { autor: 'Frank Hurley', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Endurance_Final_Sinking.jpg' },
      '13_south_ocean_camp.jpg': { autor: 'Frank Hurley (libro «South»)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:South_-_the_story_of_Shackleton%27s_last_expedition,_1914-1917_-_Ocean_Camp.jpg' },
      '14_south_launching_james_caird.jpg': { autor: 'Frank Hurley (libro «South»)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:South_-_the_story_of_Shackleton%27s_last_expedition,_1914-1917_-_Launching_the_James_Caird.jpg' },
      '16_south_marooned_elephant.jpg': { autor: 'Frank Hurley (libro «South»)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:South_-_the_story_of_Shackleton%27s_last_expedition,_1914-1917_-_Marooned_on_Elephant_Island.jpg' },
      '20_yelcho_rescate_SLNSW.jpg': { autor: 'Frank Hurley (State Library of New South Wales)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Relieving_of_marooned_men_by_Chilean_tug_Yelcho,_1916_-_photographer_Frank_Hurley_(8725114142).jpg' },
      '21_south_the_yelcho.jpg': { autor: 'Frank Hurley (libro «South»)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:South_-_the_story_of_Shackleton%27s_last_expedition,_1914-1917_-_The_Yelcho.jpg' },
      '22_retrato_shackleton_gunn.jpg': { autor: 'Alex Gunn (State Library Victoria)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Ernest_Shackleton_c1914-1917.jpg' },
      '23_retrato_shackleton_hurley_1916.jpg': { autor: 'Frank Hurley (1916)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Ernest_Shackleton,_portrait_photo_by_Frank_Hurley,_1916.jpg' },
      'mas/n24-shackleton-campamento.jpg': { autor: 'Frank Hurley', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Hurley_shackleton_at_camp.jpg' },
      'mas/n50-cabana-elefante.jpg': { autor: 'Frank Hurley (libro «South»)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:South_-_the_story_of_Shackleton%27s_last_expedition,_1914-1917_-_The_hut_on_Elephant_island.jpg' },
      'mas/n70-marston-cerca-de-georgia.jpg': { autor: 'probablemente George Marston, pintor de la expedición (libro «South», 1919)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:InSightOfOurGoal-NearingSouthGeorgia.jpg' },
      'mas/n72-despedida-caird.jpg': { autor: 'Frank Hurley (State Library of New South Wales)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Elephant_Island_party_waving_goodbye_to_James_Caird_state_library_nsw_a423041h.jpg' },
    },
    creditosExtra: [
      ['Fotos de la expedición (1914-1916) · Frank Hurley, vía State Library of New South Wales, Royal Museums Greenwich y el libro «South» (1919)', 'Public domain', 'https://commons.wikimedia.org/wiki/Category:Photographs_of_Antarctica_by_Frank_Hurley'],
      ['El James Caird entre olas, cerca de Georgia del Sur · probablemente George Marston (publicado en «South», 1919)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:InSightOfOurGoal-NearingSouthGeorgia.jpg'],
      ['Retrato de Ernest Shackleton · Alex Gunn (State Library Victoria)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Ernest_Shackleton_c1914-1917.jpg'],
      ['En el vídeo, foto nocturna del Endurance · Underwood & Underwood (Library of Congress)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Shackleton%27s_expedition_to_the_Antarctic_winter_flashlight_scene_in_the_Weddell_Sea,_showing_Endurance_stuck_fast._LCCN2013646120.jpg'],
    ],
    fotos: { portada: '23_retrato_shackleton_hurley_1916.jpg', galeria: [
      ['03_endurance_atrapado_hielo.jpg', 'El Endurance atrapado en el hielo del mar de Weddell, en 1915.'],
      ['05_endurance_escorado_babor_RMG.jpg', 'La presión del hielo tumba el barco, en octubre de 1915.'],
      ['mas/n24-shackleton-campamento.jpg', 'Shackleton (a la derecha) en el campamento sobre el hielo.'],
      ['13_south_ocean_camp.jpg', 'Ocean Camp, el campamento sobre el hielo tras abandonar el barco.'],
      ['mas/n72-despedida-caird.jpg', 'Los de isla Elefante despiden al James Caird, el 24 de abril de 1916.'],
      ['mas/n50-cabana-elefante.jpg', 'El refugio de isla Elefante: dos botes boca abajo.'],
      ['21_south_the_yelcho.jpg', 'El Yelcho, el barco chileno que los rescató.'],
      ['22_retrato_shackleton_gunn.jpg', 'Ernest Shackleton, retratado por Alex Gunn.'],
    ] },
    cifras: [['28', 'Hombres en el Endurance. No murió ninguno'], ['1.300 km', 'En un bote de 6,9 metros'], ['3.008 m', 'Profundidad a la que apareció el barco en 2022']],
    story: {
      portadaSola: true, // la carátula ya lleva su texto: va sola delante
      portada: '23_retrato_shackleton_hurley_1916.jpg',
      slides: [
        { foto: '01_endurance_noche_SLNSW.jpg', h: 'Mar de Weddell, 1915', t: 'El hielo atrapó el Endurance con 28 hombres dentro. No llevaba radio para pedir ayuda: nadie sabía dónde estaban.', credito: ['Frank Hurley', 'Public domain'] },
        { foto: '23_retrato_shackleton_hurley_1916.jpg', h: 'Ernest Shackleton', t: 'Explorador nacido en Irlanda. En 1909 se quedó a unos 180 km del Polo Sur y se dio la vuelta para no morir.', credito: ['Frank Hurley', 'Public domain'] },
        { foto: '06_endurance_hundimiento_final.jpg', h: 'Octubre de 1915', t: 'Tras 281 días atrapado, el hielo aplastó el barco. Lo abandonaron a −26 °C, y un mes después se hundió.', credito: ['Frank Hurley', 'Public domain'] },
        { foto: '14_south_launching_james_caird.jpg', h: 'Isla Elefante, 1916', t: 'Shackleton y cinco hombres salieron en un bote de 6,9 metros a buscar ayuda: 1.300 km de océano hasta Georgia del Sur.', credito: ['Frank Hurley', 'Public domain'] },
        { foto: 'mas/n70-marston-cerca-de-georgia.jpg', h: 'La ola', t: '«En veintiséis años de mar nunca me había encontrado una ola tan gigantesca», escribió Shackleton.', credito: ['probablemente George Marston', 'Public domain'] },
        { foto: '20_yelcho_rescate_SLNSW.jpg', h: '30 de agosto de 1916', t: 'Un barco chileno, el Yelcho, rescató a los 22 de isla Elefante. De los 28 del Endurance no murió ninguno.', credito: ['Frank Hurley', 'Public domain'], salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: '«¡Por Dios, agarraos!»', foto: ['mas/n70-marston-cerca-de-georgia.jpg', 'El James Caird entre olas, cerca de Georgia del Sur. Dibujo de época publicado en «South» (1919).'], p: [
        '**Mayo de 1916, océano Antártico.** Medianoche. Ernest Shackleton va al timón de un bote de siete metros y cree ver que el cielo se abre. No es el cielo: es la cresta blanca de una ola enorme. Grita «¡Por Dios, agarraos! ¡Nos ha cogido!». El bote se llena de agua y achican durante horas.',
        'Lo cuenta él mismo en *South* (1919): «En veintiséis años de mar, en todos sus humores, nunca me había encontrado una ola tan gigantesca». Iban seis hombres en ese bote, el **James Caird**, y detrás dejaban a otros 22 esperando en una isla helada.',
      ] },
      { h: 'Más vale burro vivo que león muerto', foto: ['23_retrato_shackleton_hurley_1916.jpg', 'Ernest Shackleton, fotografiado por Frank Hurley en 1916.'], p: [
        'Shackleton nació en **1874 en el condado de Kildare (Irlanda)**. En **1909**, en la expedición Nimrod, llegó a unos **180 km del Polo Sur** y se dio la vuelta: si seguía, no volvían vivos. A su mujer le escribió que más vale un burro vivo que un león muerto.',
        'En 1914 se propuso algo más difícil todavía: **cruzar la Antártida de costa a costa**, del mar de Weddell al mar de Ross pasando por el Polo, con trineos tirados por perros. Se presentaron más de 5.000 voluntarios.',
      ] },
      { h: '281 días atrapados en el hielo', foto: ['01_endurance_noche_SLNSW.jpg', 'El Endurance de noche, atrapado en el hielo e iluminado con flash por Frank Hurley (1915).'], p: [
        'El **Endurance** salió de Plymouth en agosto de 1914, días después de empezar la Primera Guerra Mundial, y en diciembre dejó Georgia del Sur rumbo a la Antártida. En **enero de 1915**, en el mar de Weddell, el hielo lo atrapó.',
        'El barco no llevaba transmisor de radio, solo un receptor: **nadie en el mundo sabía dónde estaban**. Pasaron el invierno polar a bordo mientras el hielo los arrastraba cientos de kilómetros.',
      ] },
      { h: '«Se va, chicos»', foto: ['06_endurance_hundimiento_final.jpg', 'Lo que quedaba del Endurance poco antes de hundirse, en noviembre de 1915.'], p: [
        'El hielo fue apretando hasta reventarlo. El **27 de octubre de 1915**, tras **281 días** atrapados y a menos de **−26 °C**, abandonaron el barco y montaron tiendas encima del hielo.',
        'El **21 de noviembre** lo vieron hundirse de proa, con la popa al aire. Shackleton gritó «¡Se va, chicos!», y luego: «Se ha ido». Pasaron meses acampados sobre un témpano a la deriva, hasta que se rompió.',
      ] },
      { h: 'Isla Elefante', foto: ['16_south_marooned_elephant.jpg', 'Los náufragos en isla Elefante, en 1916.'], p: [
        'El 9 de abril de 1916 subieron a los tres botes que habían salvado del barco. El **15 de abril** llegaron a **isla Elefante**: era la primera vez que pisaban tierra firme desde diciembre de 1914.',
        'Pero allí no iba a buscarlos nadie. Shackleton decidió ir él a pedir ayuda a Georgia del Sur, donde había balleneros: unos **1.300 km** de océano, más que de Madrid a París, en el bote más grande, de **6,9 metros**.',
      ] },
      { h: '1.300 km en un bote y 36 horas a pie', foto: ['14_south_launching_james_caird.jpg', 'La botadura del James Caird en isla Elefante, el 24 de abril de 1916.'], p: [
        'Salieron el **24 de abril de 1916** seis hombres: Shackleton, el capitán Frank Worsley, Tom Crean, Harry McNish, John Vincent y Timothy McCarthy. Según el propio Shackleton, el viaje duró **16 días**.',
        'Llegaron al lado equivocado de Georgia del Sur. Shackleton, Worsley y Crean cruzaron a pie montañas y glaciares que nadie había cartografiado, **36 horas** sin parar, hasta la ballenera de **Stromness**, adonde llegaron el 20 de mayo.',
      ] },
      { h: '«All safe, all well»', foto: ['20_yelcho_rescate_SLNSW.jpg', 'El Yelcho rescata a los hombres de isla Elefante, el 30 de agosto de 1916.'], p: [
        'Después de **tres intentos fallidos**, el **30 de agosto de 1916** llegó a isla Elefante el **Yelcho**, un barco de la Armada de Chile al mando del piloto **Luis Pardo**. Shackleton preguntó desde el bote si estaban todos bien. Frank Wild contestó desde la orilla: «Todos a salvo, todos bien». De los **28 del Endurance no murió ninguno**. El otro grupo de la expedición, el del mar de Ross, sí tuvo tres muertos.',
        'Shackleton murió de un ataque al corazón el 5 de enero de 1922, a los 47 años, en Grytviken (Georgia del Sur), en su siguiente expedición. Lo enterraron allí el 5 de marzo de 1922.',
        '**Exactamente cien años después**, el 5 de marzo de 2022, una expedición encontró el Endurance a **3.008 metros** de profundidad en el mar de Weddell: intacto, con su nombre todavía en la popa. Está protegido por el Tratado Antártico: se puede filmar, pero no tocar.',
      ] },
    ],
    ficha: [
      '**Georgia del Sur (Grytviken):** solo se llega por mar, en barco de expedición, normalmente desde Ushuaia o las Malvinas en el verano austral (octubre a marzo); no hay vuelos. Allí están la tumba de Shackleton y el South Georgia Museum (Gobierno de Georgia del Sur).',
      '**Punta Arenas (Chile):** el Museo Nao Victoria tiene una réplica navegable del James Caird. **Puerto Williams (Chile):** la proa del Yelcho, en réplica desde 2016.',
      '**Athy (Irlanda):** The Shackleton Experience, el museo dedicado a él, reabrió en octubre de 2025 y guarda la cabina del barco donde murió.',
      '**El libro:** «South» (1919), de Ernest Shackleton, es de dominio público y se puede leer gratis en inglés.',
    ],
    nota: 'Datos de noviembre de 2026; los viajes a la Antártida y los horarios cambian, confírmalos antes de ir.',
    fuentes: [
      W('Ernest Shackleton: «South» (1919), Standard Ebooks', 'https://standardebooks.org/ebooks/ernest-shackleton/south'),
      W('Wikipedia: Imperial Trans-Antarctic Expedition', 'https://en.wikipedia.org/wiki/Imperial_Trans-Antarctic_Expedition'),
      W('Wikipedia: Ernest Shackleton', 'https://en.wikipedia.org/wiki/Ernest_Shackleton'),
      W('Wikipedia: Voyage of the James Caird', 'https://en.wikipedia.org/wiki/Voyage_of_the_James_Caird'),
      W('Wikipedia: Luis Pardo', 'https://en.wikipedia.org/wiki/Luis_Pardo'),
      W('Wikipedia: Yelcho', 'https://en.wikipedia.org/wiki/Yelcho_(1906_tug)'),
      W('National Geographic: hallazgo del Endurance (marzo de 2022)', 'https://www.nationalgeographic.com/magazine/article/endurance-shackleton-ship-found-off-antarctic-coast'),
      W('Endurance22: «Endurance is found»', 'https://endurance22.org/endurance-is-found'),
      W('Gobierno de Georgia del Sur: guía de Grytviken', 'https://gov.gs/wp-content/uploads/2025/11/GRY01-Grytviken.pdf'),
      W('South Georgia Museum', 'https://sgmuseum.gs/the-museum/explore-the-museum/'),
      W('Wikipedia: Museo Nao Victoria', 'https://en.wikipedia.org/wiki/Museo_Nao_Victoria'),
      W('The Irish Times: reapertura del museo de Shackleton en Athy (octubre de 2025)', 'https://www.irishtimes.com/life-style/people/2025/10/12/photo-essay-shackleton-museum-in-athy-reopens-with-some-striking-additions'),
    ],
    cierre: 'Viajeros del mundo: viajeros que contaron lo que vieron, y lo que pasó después.',
  },
];
