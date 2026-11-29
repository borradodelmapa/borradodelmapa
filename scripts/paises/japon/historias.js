// Historias del blog de japon (una entrada por objeto). Las junta scripts/blog-viajes-data.js; «orden» = orden en el blog.
const W = (t, u) => ({ t, u });

module.exports = [
  // Ep.7 Los ainu · guion y fuentes: docs/pueblos-ep7-ainu-guion-direccion.md · vídeo: salma marketing/pueblos/ainu/ULTIMA
  // Sin destino: no hay página de Japón en destinos/ (el generador quita el «Más sobre…»).
  {
    orden: 180,
    slug: 'japon-ainu-hokkaido-tatuaje-prohibido',
    fecha: '2026-11-02',
    serie: 'Pueblos borrados del mapa',
    cap: 'Episodio 7',
    pais: 'Japón',
    redes: { tituloYT: 'Los ainu: el tatuaje que Japón prohibió · Hokkaido', tituloTT: 'Ainu: el pueblo indígena de Japón', hashtags: ['#ainu', '#hokkaido', '#pueblosborradosdelmapa'] },
    titulo: 'Los ainu: el tatuaje que Japón prohibió',
    resumen: 'Las niñas ainu se tatuaban la boca desde pequeñas hasta que Japón lo prohibió en 1871. Después les quitaron la caza, la pesca y el idioma, que hoy tiene como mucho dos hablantes nativos. Japón no los reconoció como pueblo indígena hasta 2019.',
    video: 'pueblos-ep7-ainu.mp4',
    realidad: 'Capítulo documental: lo cuenta Salma con fotos de Wikimedia Commons, casi todas antiguas y de dominio público (autores al final), y fuentes citadas. No es un viaje de Paco.',
    creditosDe: 'salma marketing/pueblos/ainu',
    fotos: { portada: 'W4', galeria: [['W5', 'Mujer ainu con el tatuaje de la boca (colección Bälz).'], ['W11', 'Mujer de Shiraoi con el traje de fiesta.'], ['W13', 'Una familia ainu ante su casa.'], ['W22', 'Un anciano ainu hacia 1930.'], ['W25', 'Casa ainu de Hokkaido en 1912.'], ['W37', 'El lago Poroto desde el Museo Nacional Ainu.']] },
    cifras: [['1871', 'Prohibición del tatuaje'], ['2', 'Hablantes nativos del ainu (2025)'], ['2019', 'Reconocidos como pueblo indígena']],
    // Web Story (stories/<slug>/, scripts/build-stories.js, 8 nov 2026): 5-7 slides, una idea por slide, frases cortas. La última lleva al artículo.
    story: {
      portada: 'W5',
      slides: [
        { foto: 'W5', h: 'El tatuaje que Japón prohibió', t: 'Las niñas ainu se tatuaban la boca desde pequeñas. En 1871, Japón lo prohibió.', credito: ['anónimo', 'Public domain'] },
        { foto: 'W12', h: 'El pueblo del norte', t: 'Los ainu son el pueblo indígena de Hokkaido. Antes vivían también en Sajalín, las Kuriles y el norte de Honshu.', credito: ['Museo Nacional de Dinamarca', 'No restrictions'] },
        { foto: 'W7', h: 'El tatuaje de la boca', t: 'Empezaba entre los 10 y los 13 años. Marcaba el paso a mujer y protegía de los malos espíritus.', credito: ['Tamoto Kenzō', 'Public domain'] },
        { foto: 'W30', h: 'Antiguos aborígenes', t: 'Así los llamó una ley de 1899. En la práctica les negó la caza, la recolección y su lengua.', credito: ['Sapporo Ward', 'Public domain'] },
        { foto: 'W10', h: 'Una lengua casi muda', t: 'Al ainu le quedan, como mucho, dos hablantes nativos. Cada vez más gente lo aprende de adulta.', credito: ['autor desconocido', 'Public domain'] },
        { foto: 'W29', h: 'Reconocidos en 2019', t: 'Fue la primera vez que una ley nacional de Japón los reconocía como pueblo indígena.', credito: ['munechika tanaka', 'CC BY 2.0'] },
        { foto: 'W39', h: 'Visitar Upopoy', t: 'El Museo Nacional Ainu, en Shiraoi, a una hora de Sapporo. Pregunta antes de fotografiar a nadie en las danzas.', credito: ['掬茶', 'CC BY-SA 4.0'], salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: 'El pueblo del norte', foto: ['W12', 'Un hombre ainu de Shiraoi.'], p: [
        'Los **ainu** son el pueblo indígena de **Hokkaido**, la isla más al norte de Japón. Antes vivían también en Sajalín, en las Kuriles y en el norte de Honshu.',
        'En la encuesta oficial de Hokkaido de 2023 respondieron 11.450 personas, pero la cifra real es mayor: muchos descendientes no saben que lo son o no lo dicen. En Rusia quedan unos 300 (censo de 2021).' ] },
      { h: 'El tatuaje de la boca', foto: ['W7', 'Dos mujeres ainu tatuadas, fotografiadas por Tamoto Kenzō.'], p: [
        'Las niñas ainu empezaban a tatuarse alrededor de la boca entre los 10 y los 13 años, a veces antes. Era la marca de que se hacían mujeres y una protección contra los malos espíritus.',
        'En **1871**, el Gobierno japonés lo prohibió por «demasiado cruel». Muchas siguieron tatuándose a escondidas: creían que sin el tatuaje no podrían casarse ni llegar al otro mundo. Según las fuentes divulgativas, la última mujer con el tatuaje completo murió en **1998**.' ] },
      { h: 'Antiguos aborígenes', foto: ['W30', 'Alumnos ainu en una escuela de Tokio.'], p: [
        'En **1899**, la Ley de Protección de los Antiguos Aborígenes de Hokkaido los llamó así, «antiguos aborígenes», con la idea de integrarlos del todo. En la práctica les negó la caza, la recolección y su lengua, y los empujó a vivir como japoneses.' ] },
      { h: 'Una lengua casi muda', foto: ['W10', 'La poeta ainu Imekanu con el lingüista Kindaichi Kyōsuke.'], p: [
        'Hoy al ainu le quedan, como mucho, **dos hablantes nativos** (Endangered Languages Project, 2025). En la encuesta de Hokkaido de 2023, solo el 0,8 % de los ainu que respondieron podía mantener una conversación.',
        'Shigeru Kayano, el primer diputado ainu, abrió una escuela de lengua en 1987, y desde 2001 la radio FM Pipaushi emite clases. Hay cada vez más «neohablantes», gente que la aprende de adulta.' ] },
      { h: 'Reconocidos, por fin', foto: ['W29', 'Una boda ainu de hoy.'], p: [
        'En 2008, el Parlamento de Japón aprobó por unanimidad una resolución que pedía reconocerlos como pueblo indígena. La ley llegó en **2019**: fue la primera vez que una ley nacional lo decía.' ] },
      { h: 'Upopoy', foto: ['W39', 'Upopoy, el Museo Nacional Ainu, en Shiraoi.'], p: [
        'En julio de 2020 abrió en Shiraoi **Upopoy**, el Museo Nacional Ainu, junto al lago Poroto, con danzas, música y talleres. Desde el museo dicen que recuperar la lengua es uno de sus objetivos principales.',
        'Otros lugares para conocerlos: el pueblo de Nibutani, en el valle del río Saru, con el museo que fundó Shigeru Kayano.' ] },
    ],
    ficha: [
      '**Upopoy (Shiraoi):** de 9:00 a 17:00 (cambia según la época), cerrado los lunes (si es festivo, al día siguiente); entrada de adulto, 1.200 yenes (web oficial, abril de 2026). A una hora de Sapporo en tren.',
      '**Nibutani (Biratori):** museos ainu en el valle del río Saru, al sur de Hokkaido.',
      '**Respeto:** pregunta antes de fotografiar a nadie en las danzas o talleres y respeta lo que te digan en las ceremonias.',
    ],
    nota: 'Datos de noviembre de 2026; horarios y precios cambian, confírmalos en la web oficial de Upopoy antes de ir.',
    fuentes: [
      W('Wikipedia: Ainu people', 'https://en.wikipedia.org/wiki/Ainu_people'),
      W('Wikipedia: Ainu language', 'https://en.wikipedia.org/wiki/Ainu_language'),
      W('Rekishi Nihon: el tatuaje ainu', 'https://rekishinihon.com/2013/12/05/ainu-tattooing/'),
      W('Nippon.com: el tatuaje en Japón', 'https://www.nippon.com/en/articles/-/12663'),
      W('FPCJ: la ley ainu de 2019', 'https://fpcj.jp/wp/wp-content/uploads/2019/11/b8102b519c7b7c4a4e129763f23ed690.pdf'),
      W('Upopoy: información oficial (abril de 2026)', 'https://ainu-upopoy.go.jp/en/wp-content/uploads/sites/2/2026/04/0a861bc42e82b35e4bc85ab3090b23c2.pdf'),
      W('Sonido: viento en un pinar, W.carter, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Wind_in_Swedish_pine_forest_at_25_mps.ogg'),
      W('Sonido: pájaros en Bourne Woods, Robert EA Harvey, CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Birdsong_Bourne_Woods_2020-04-27_0722.mp3'),
    ],
    cierre: 'Próximo episodio: los mosuo, junto al lago Lugu, en China.',
  },
  // Short 9:16 · «Diario de grandes viajeros · 1» (P12/P15, encargo de Vídeo 2, 25 nov 2026) · montaje: salma marketing/pueblos/ainu-bird (ULTIMA)
  // Textos y fuentes: pueblos/ainu-bird/textos-youtube.txt y el guion v4 (claude.ai/artifact/RsTGVLoKfbhEusSRnDYxiL). YouTube jue 26 nov 2026 a las 16:00.
  // Va en el carril de «Pueblos borrados del mapa» porque el vídeo manda a borradodelmapa.com/pueblos. Las escenas de Runway no se usan como fotos.
  {
    orden: 167,
    slug: 'los-ainu-confiaron-en-una-viajera-inglesa',
    fecha: '2026-11-26',
    serie: 'Pueblos borrados del mapa',
    cap: 'Diario de grandes viajeros · 1',
    pais: 'Japón',
    titulo: 'Isabella Bird y los ainu: le pidieron que el Gobierno no se enterara',
    resumen: 'En 1878, los ainu de Biratori, en Hokkaido, le suplicaron a una viajera inglesa que no contara al Gobierno japonés lo que le enseñaban. Dos años después, Isabella Bird lo publicó todo en Londres. Hoy ese libro se lee en japonés.',
    video: 'viajeros-1-bird-ainu.mp4',
    realidad: 'Capítulo documental narrado por Salma. Lo que pasó en Biratori sale de las cartas de Isabella Bird; las fotos son de Wikimedia Commons (autores al final). En el vídeo, la viajera a caballo, su carta, Londres y la mujer que pasa a color son recreaciones. No es un viaje de Paco.',
    caratula: 'salma marketing/pueblos/ainu-bird/caratula/bird-F3.png', // carátula de YouTube (F3) = portada del blog y de la story (Y15), aviso de Vídeo 2 del 25 nov 2026
    creditosDe: 'salma marketing/pueblos/ainu-bird',
    otraSerie: 'salma marketing/pueblos',
    atrFotos: {
      'Isabella_Bird.jpg': { autor: 'autor desconocido', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Isabella_Bird.jpg' },
      'Ainu_by_Isabella_Bird.jpg': { autor: 'Isabella Bird', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Ainu_by_Isabella_Bird.jpg' },
      'Nibutani-lago.jpg': { autor: 'Calistemon', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Swans_on_Lake_Nibutani,_Hokkaido,_April_2023_01.jpg' },
    },
    creditosExtra: [
      ['Grabado de Isabella Bird · autor desconocido', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Isabella_Bird.jpg'],
      ['Grabado «Ainu» de su libro · Isabella Bird', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ainu_by_Isabella_Bird.jpg'],
      ['Lago de Nibutani · Calistemon', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Swans_on_Lake_Nibutani,_Hokkaido,_April_2023_01.jpg'],
    ],
    fotos: { portada: 'Isabella_Bird.jpg', galeria: [
      ['ainu/W16', 'Jefes ainu de Piratori, el Biratori de hoy.'],
      ['ainu/W20', 'Mujeres y niños ainu ante una casa.'],
      ['ainu/W5', 'Mujer ainu con el tatuaje de la boca (colección Bälz).'],
      ['ainu/W11', 'Mujer de Shiraoi con el traje de fiesta.'],
      ['Nibutani-lago.jpg', 'El lago de Nibutani, en el valle del río Saru (Biratori).'],
      ['ainu/W39', 'Upopoy, el Museo Nacional Ainu, en Shiraoi.'],
    ] },
    cifras: [['1878', 'Bird llega a Biratori'], ['1880', 'Su libro sale en Londres'], ['1973', 'Primera traducción al japonés']],
    story: {
      portadaSola: true, // la carátula F3 ya lleva su texto: va sola delante
      portada: 'Isabella_Bird.jpg',
      slides: [
        { foto: 'Isabella_Bird.jpg', h: 'Le pidieron silencio', t: 'En 1878, los ainu le suplicaron a una viajera inglesa que no se lo contara al Gobierno japonés. Ella lo publicó todo.', credito: ['autor desconocido', 'Public domain'] },
        { foto: 'ainu/W16', h: 'Biratori, 1878', t: 'Isabella Bird tenía 46 años. Salió de Tokio en junio y llegó a esta aldea de Hokkaido el 23 de agosto.' },
        { foto: 'ainu/W3', h: 'Un tatuaje prohibido', t: 'Japón lo había prohibido en 1871. Bird vio cómo tatuaban la boca a una niña con un cuchillo y hollín.' },
        { foto: 'ainu/W13', h: 'El miedo', t: 'Un padre rechazó la medicina para su hijo enfermo, «porque el Gobierno japonés se enfadaría».' },
        { foto: 'Ainu_by_Isabella_Bird.jpg', h: 'Londres, 1880', t: 'Dos años después, todo estaba impreso. En el mismo párrafo, voces «las más dulces» y «niños adultos».', credito: ['Isabella Bird', 'CC BY-SA 4.0'] },
        { foto: 'ainu/W39', h: 'Y Japón lo leyó', t: 'Su libro se tradujo al japonés en 1973. En 2019, una ley reconoció a los ainu como pueblo indígena.', salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: 'Una isla que cambió de nombre', foto: ['ainu/W9', 'Un matrimonio ainu; ella lleva el tatuaje de la boca.'], p: [
        'La isla del norte de Japón se llamaba **Ezo** y era la tierra de los **ainu**. En **1869**, Japón la anexionó, la rebautizó como **Hokkaido** y creó una Comisión de Colonización (*Kaitakushi*) para llenarla de colonos.',
        'En **1871** prohibió el tatuaje de las mujeres ainu, el que llevaban alrededor de la boca.',
      ] },
      { h: 'Una inglesa a caballo', foto: ['Isabella_Bird.jpg', 'Isabella Bird, en un grabado.'], p: [
        '**Isabella Bird** era inglesa y tenía **46 años**. Enferma desde niña, los médicos le recetaron viajar, y acabó recorriendo medio mundo: de las Montañas Rocosas al Tíbet.',
        'Salió de Tokio en junio de **1878** con un intérprete, **Itō Tsurukichi**, y llegó a **Biratori**, en el valle del río Saru, el **23 de agosto**. Lo que sigue lo cuenta ella en sus cartas.',
      ] },
      { h: 'El tatuaje', foto: ['ainu/W3', 'Mujer ainu con el tatuaje de la boca.'], p: [
        'En Biratori vio cómo una mujer le hacía cortes en el labio a una niña con un cuchillo grande y le frotaba hollín. La niña apretó las manos y no lloró.',
        'Le explicaron que sin ese tatuaje ninguna mujer podía casarse («*no woman could marry without it*»), y que la prohibición los tenía muy afligidos.',
      ] },
      { h: 'El secreto', foto: ['ainu/W13', 'Una familia ainu ante su casa.'], p: [
        'Antes de contarle nada, le suplicaron que no informara al Gobierno japonés. Tenían miedo: un padre no quiso que le enviara medicina para su niño enfermo, porque «el Gobierno japonés se enfadaría».',
        'Aun así, la subieron al monte que hay sobre la aldea y le enseñaron su templo, que según le dijeron no había visto ningún extranjero. Otra vez le pidieron que el Gobierno no se enterara.',
      ] },
      { h: 'El libro', foto: ['Ainu_by_Isabella_Bird.jpg', 'Grabado «Ainu» de su libro.'], p: [
        'Dos años después, en **1880**, todo estaba impreso en Londres: *Unbeaten Tracks in Japan* (John Murray).',
        'En el mismo párrafo escribió que su voz era «más suave y dulce que nada que haya oído» y que eran «*adult children*», niños adultos.',
      ] },
      { h: 'Lo que pasó después', foto: ['ainu/W39', 'Upopoy, el Museo Nacional Ainu, en Shiraoi.'], p: [
        'Japón mantuvo la prohibición. Según las fuentes divulgativas, la última mujer con el tatuaje completo murió en **1998**.',
        'En **2019**, una ley reconoció por primera vez a los ainu como pueblo indígena de Japón, y en 2020 abrió **Upopoy**, el Museo Nacional Ainu, en Shiraoi.',
        'El libro que no debía llegar al Gobierno se tradujo al japonés en **1973** (Kenkichi Takanashi, Heibonsha) y hoy tiene varias traducciones más.',
      ], enlaces: [['Los ainu: el tatuaje que Japón prohibió', '/blog/viajes/japon-ainu-hokkaido-tatuaje-prohibido']] },
    ],
    ficha: [
      '**Upopoy (Shiraoi):** de 9:00 a 17:00 (cambia según la época), cerrado los lunes; entrada de adulto, 1.200 yenes (web oficial, abril de 2026). A una hora de Sapporo en tren.',
      '**Nibutani (Biratori):** museos ainu en el valle del río Saru, al sur de Hokkaido.',
      '**Respeto:** pregunta antes de fotografiar a nadie en las danzas o talleres.',
    ],
    nota: 'Datos de noviembre de 2026; horarios y precios cambian, confírmalos en la web oficial de Upopoy antes de ir. Lo que pasó en Biratori es lo que cuenta Bird en su libro.',
    fuentes: [
      W('Isabella Bird: «Unbeaten Tracks in Japan» (1880), texto en Internet Archive', 'https://archive.org/details/unbeatentracksin02184gut'),
      W('Wikipedia: Unbeaten Tracks in Japan', 'https://en.wikipedia.org/wiki/Unbeaten_Tracks_in_Japan'),
      W('Wikipedia (japonés): 日本奥地紀行, traducciones', 'https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E5%A5%A5%E5%9C%B0%E7%B4%80%E8%A1%8C'),
      W('Wikipedia: Isabella Bird', 'https://en.wikipedia.org/wiki/Isabella_Bird'),
      W('Wikipedia: Hokkaido', 'https://en.wikipedia.org/wiki/Hokkaido'),
      W('Wikipedia: Hokkaidō Development Commission', 'https://en.wikipedia.org/wiki/Hokkaid%C5%8D_Development_Commission'),
      W('Rekishi Nihon: el tatuaje ainu', 'https://rekishinihon.com/2013/12/05/ainu-tattooing/'),
      W('Nippon.com: el tatuaje en Japón', 'https://www.nippon.com/en/articles/-/12663'),
      W('FPCJ: la ley ainu de 2019', 'https://fpcj.jp/wp/wp-content/uploads/2019/11/b8102b519c7b7c4a4e129763f23ed690.pdf'),
      W('Upopoy: información oficial (abril de 2026)', 'https://ainu-upopoy.go.jp/en/wp-content/uploads/sites/2/2026/04/0a861bc42e82b35e4bc85ab3090b23c2.pdf'),
    ],
    cierre: 'Diario de grandes viajeros: viajeros que contaron lo que vieron, y lo que pasó después.',
  },
  // Short 9:16 · T40 (encargo de Estrategia, 29 nov 2026) · montaje: salma marketing/pueblos/cormoranes (ULTIMA-short) · guion y fuentes: docs/pueblos-cormoranes-short-guion-direccion.md
  // Textos: pueblos/cormoranes/textos-youtube.txt. YouTube i8h5TFYtzhI, mié 2 dic 2026 a las 16:00 (poner youtube: 'i8h5TFYtzhI' SOLO cuando sea público), TikTok a las 18:00. Las fotos de C01-C35 llevan su autor aquí (su ATRIBUCIONES.txt va con «|»).
  {
    orden: 168,
    slug: 'el-pajaro-que-pesca-para-el-hombre-cormoranes-japon',
    fecha: '2026-12-02',
    serie: 'Pueblos borrados del mapa',
    cap: 'Japón',
    pais: 'Japón',
    caratula: 'salma marketing/pueblos/cormoranes/caratula/corm-L.png', // carátula de YouTube (aprobada por Paco el 28 nov) = portada del blog y de la story (Y15)
    titulo: 'La pesca con cormoranes en Japón: el pájaro que pesca para el hombre',
    resumen: 'En Japón, la pesca con cormoranes tiene más de 1.300 años, y sus maestros creían que en cautividad no ponían huevos. En 2014, en Uji, una pareja puso cinco. De uno nació Utty, y con él la única pesca sin cuerda de Japón.',
    video: 'pueblos-cormoranes.mp4',
    realidad: 'Capítulo documental narrado por Salma con fotos y vídeos de Wikimedia Commons (autores al final). La portada es un pescador con su cormorán en el río Li, en Guilin (China), de Pexels; lo demás es de Japón. Los vídeos de Uji son de antes de 2010: ningún pájaro que se ve es Utty. No hemos estado en Uji: cada dato sale de las fuentes que citamos.',
    creditosDe: 'salma marketing/pueblos/cormoranes',
    creditosIds: [], // sin tiempos.json: todos los autores van en creditosExtra
    creditosIntro: 'Fotos y vídeos de Wikimedia Commons y Pexels con licencia libre. Gracias a sus autores:',
    atrFotos: {
      'C29.jpg': { autor: 'Ludger Heide', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Cormorant_fishing_on_the_Nagara_River_-_Jul_7,_2025.jpg' },
      'C30.jpg': { autor: 'Kenichi Inagaki', lic: 'CC BY 4.0', u: 'https://commons.wikimedia.org/wiki/File:Gifu_Nagaragawa_Ukai_xl.jpg' },
      'C31.jpg': { autor: 'KKPCW', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Usyou_explaining_Ukai_to_customers_-_2.jpg' },
      'C32.jpg': { autor: 'yellow_bird_woodstock', lic: 'CC BY-SA 2.0', u: 'https://commons.wikimedia.org/wiki/File:Phalacrocorax_capillatus_-head.jpg' },
      'C05.jpg': { autor: 'Hide-sp', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Ukai_Gifu_Nagaragawa_Ukago_01.JPG' },
      'C23.jpg': { autor: 'KITLV', lic: 'CC BY 4.0', u: 'https://commons.wikimedia.org/wiki/File:Ayu-fishing_by_cormorants._River_of_Nagara,_Gifu,_KITLV_1402369.tiff' },
      'C24.jpg': { autor: 'KITLV', lic: 'CC BY 4.0', u: 'https://commons.wikimedia.org/wiki/File:Ayu-fishing_by_cormorants_river_of_Nagara,_Gifu,_KITLV_1402560.tiff' },
      'C17.jpg': { autor: 'Utagawa Kunisada I y Utagawa Kuniteru II', lic: 'Dominio público', u: 'https://commons.wikimedia.org/wiki/File:Enjoying_Cormorant_Fishing,_Utagawa_Kunisada_I_and_Utagawa_Kuniteru_II,_1852,_print_-_Jordan_Schnitzer_Museum_of_Art,_University_of_Oregon_-_Eugene,_Oregon_-_DSC09325.jpg' },
      'C27.jpg': { autor: 'Alpsdake', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Phalacrocorax_capillatus_on_the_reef.jpg' },
      'C33.jpg': { autor: 'Klaus Rassinger y Gerhard Cammerer, Museum Wiesbaden', lic: 'CC BY-SA 3.0', u: 'https://commons.wikimedia.org/wiki/File:Phalacrocorax_capillatus_MWNH_0529.JPG' },
    },
    creditosExtra: [
      ['Portada: Willian Justen de Vasconcellos (Pexels), pescador del río Li, China', 'Licencia Pexels', 'https://www.pexels.com/photo/traditional-fisherman-with-cormorant-in-guilin-china-36398285/'],
      ['Vídeo «Ujigawa Ukai» · Lens on Japan', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Ujigawa_Ukai,_-2010%3F_a.ogv'],
      ['Vídeo de cormorán japonés en Kushiro · Junichi Kubota', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Phalacrocorax_capillatus_at_the_riviermouth_of_the_Shin-Kushiro,_-1_Jul._2012_a.webm'],
      ['Grabado de 1852 · Utagawa Kunisada I y Utagawa Kuniteru II', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Enjoying_Cormorant_Fishing,_Utagawa_Kunisada_I_and_Utagawa_Kuniteru_II,_1852,_print_-_Jordan_Schnitzer_Museum_of_Art,_University_of_Oregon_-_Eugene,_Oregon_-_DSC09325.jpg'],
      ['Postales antiguas del río Nagara · KITLV', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Ayu-fishing_by_cormorants_river_of_Nagara,_Gifu,_KITLV_1402560.tiff'],
      ['Ukai del río Nagara · Kenichi Inagaki', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Gifu_Nagaragawa_Ukai_xl.jpg'],
      ['Pesca en el río Nagara (2025) · Ludger Heide', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cormorant_fishing_on_the_Nagara_River_-_Jul_7,_2025.jpg'],
      ['Cormoranes japoneses en la roca · Alpsdake', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Phalacrocorax_capillatus_on_the_reef.jpg'],
      ['Cabeza de cormorán del ukai · yellow_bird_woodstock', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Phalacrocorax_capillatus_-head.jpg'],
      ['Maestro del ukai del río Kiso · KKPCW', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Usyou_explaining_Ukai_to_customers_-_2.jpg'],
      ['Cestas de los cormoranes · Hide-sp', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ukai_Gifu_Nagaragawa_Ukago_01.JPG'],
      ['Huevos de cormorán japonés · Klaus Rassinger y Gerhard Cammerer, Museum Wiesbaden', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Phalacrocorax_capillatus_MWNH_0529.JPG'],
    ],
    fotos: { portada: 'C29.jpg', galeria: [
      ['C30.jpg', 'El ukai del río Nagara, en Gifu, de noche.'],
      ['C29.jpg', 'Un maestro y sus cormoranes en el río Nagara (julio de 2025).'],
      ['C32.jpg', 'La cabeza de un cormorán del ukai, en Gifu.'],
      ['C05.jpg', 'Las cestas donde viajan los cormoranes, en Gifu.'],
      ['C23.jpg', 'Las barcas del ukai en el río Nagara, en una postal antigua.'],
      ['C31.jpg', 'Un maestro del ukai del río Kiso, en Inuyama, con su cormorán.'],
    ] },
    cifras: [['1.300', 'Años de oficio en Japón'], ['+100 → 11', 'Lugares donde se pesca así'], ['12', 'Cormoranes nacidos en Uji']],
    story: {
      portadaSola: true, // la carátula corm-L es vertical y ya lleva su texto: va sola delante
      portada: 'C29.jpg',
      slides: [
        { foto: 'C29.jpg', h: 'Pesca para el hombre', t: 'El cormorán lleva un nudo en el cuello: no puede tragarse los peces grandes. Los pequeños, sí.', credito: ['Ludger Heide', 'CC BY-SA 4.0'] },
        { foto: 'C17.jpg', h: '1.300 años', t: 'Así de antiguo es el oficio en Japón. Este grabado es de 1852.', credito: ['Utagawa Kunisada I y Utagawa Kuniteru II', 'Dominio público'] },
        { foto: 'C24.jpg', h: 'De cien a once', t: 'Antes se pescaba así en más de cien lugares de Japón. Hoy quedan once.', credito: ['KITLV', 'CC BY 4.0'] },
        { foto: 'C33.jpg', h: 'Cinco huevos', t: 'Sus maestros creían que en cautividad no ponían huevos. En 2014, en Uji, una pareja puso cinco. Nació uno: Utty.', credito: ['Museum Wiesbaden', 'CC BY-SA 3.0'] },
        { foto: 'C32.jpg', h: 'Sin cuerda', t: 'Hoy hay doce Utty. No temen a las personas, y en Uji los sueltan sin cuerda: es el único sitio de Japón donde se hace.', credito: ['yellow_bird_woodstock', 'CC BY-SA 2.0'] },
        { foto: 'C30.jpg', h: 'Todavía se pesca así', t: 'En once sitios de Japón, como este del río Nagara. El de Uji se ve de julio a septiembre, de noche y en barca.', credito: ['Kenichi Inagaki', 'CC BY 4.0'], salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: 'Un nudo en el cuello', foto: ['C29.jpg', 'Pesca con cormoranes en el río Nagara, en Gifu (julio de 2025).'], p: [
        'El cormorán pesca para el hombre. Lleva un nudo en el cuello: no puede tragarse los peces grandes, que se queda el maestro, pero los pequeños sí (National Geographic, 2018).',
        'En japonés se llama **ukai**. Se pesca de noche, desde una barca con fuego en la proa, y el pez que se busca es el **ayu**.',
      ] },
      { h: 'Más de 1.300 años', foto: ['C17.jpg', 'Grabado de Utagawa Kunisada I y Utagawa Kuniteru II (1852): un paseo en barca para ver la pesca con cormoranes.'], p: [
        'En Japón, el oficio tiene **más de 1.300 años**. Textos chinos de principios del siglo VII ya lo describen allí (nippon.com).',
      ] },
      { h: 'Un solo acantilado', foto: ['C27.jpg', 'Cormoranes japoneses salvajes sobre una roca de la costa.'], p: [
        'Durante siglos, sus maestros creyeron que en cautividad **no ponían huevos** (Fundación Sasakawa para la Paz, 2022).',
        'Casi todos los cormoranes del ukai se capturan salvajes en la costa de **Ishihama**, en Hitachi (Ibaraki), el único lugar de Japón donde está permitido. Desde allí se reparten a los sitios donde aún se pesca así (BE-PAL, 2026).',
      ] },
      { h: 'De más de cien a once', foto: ['C24.jpg', 'Pesca con cormoranes en el río Nagara, en una postal antigua.'], p: [
        'Antes se pescaba así en **más de cien lugares** de Japón. Hoy quedan **once** (Fundación Sasakawa para la Paz, 2022; BE-PAL, 2026).',
      ] },
      { h: 'Cinco huevos', foto: ['C33.jpg', 'Huevos de cormorán japonés en la colección del Museo de Wiesbaden (no son los de Uji).'], p: [
        'En **2014**, en el ukai del río **Uji** (Kioto), una pareja puso **cinco huevos** entre el 19 de mayo y el 2 de junio. Los incubaron y solo nació uno, el 29 de junio.',
        'Lo llamaron **Utty** (ウッティー), un nombre elegido por concurso. Según la Asociación de Turismo de Uji, fue el primer cormorán de Japón nacido por incubación artificial, y creció creyendo que los maestros eran sus padres.',
      ] },
      { h: 'Sin cuerda', foto: ['C31.jpg', 'Un maestro del ukai del río Kiso, en Inuyama, explica el oficio con su cormorán.'], p: [
        'Desde entonces nacen más cada año: hoy hay **doce**, y todos se llaman Utty. Como no temen a las personas, en Uji se ha recuperado el **hanachi ukai**: los sueltan sin cuerda y vuelven cuando los llaman. Es el único sitio de Japón donde se hace.',
        'Para el etnólogo **Shūhei Uda**, del Museo Nacional de Etnología de Japón, criarlos así será clave para que el oficio siga.',
        'En Uji pesca **Mariko Sawaki**, la primera mujer maestra cormoranera de la ciudad.',
      ] },
    ],
    ficha: [
      '**Dónde:** el ukai del río Uji, en Uji (Kioto), junto a la isla de Tō-no-shima, donde viven los cormoranes.',
      '**Cuándo:** de julio a septiembre, de noche y en barca (Asociación de Turismo de Uji). Se suspende con mal tiempo o si el río crece.',
      '**Respeto:** pregunta antes de fotografiar de cerca a los maestros.',
    ],
    nota: 'Datos de noviembre de 2026; la temporada, el horario y el precio cambian: confírmalos en la web de la Asociación de Turismo de Uji antes de ir.',
    fuentes: [
      W('Uda Shūhei: Ocean Newsletter n.º 357, Fundación Sasakawa para la Paz (2015)', 'https://www.spf.org/opri/newsletter/357_3.html'),
      W('Uda Shūhei: Ocean Newsletter n.º 526, Fundación Sasakawa para la Paz (2022)', 'https://www.spf.org/opri/newsletter/526_2.html'),
      W('Asociación de Turismo de Uji: el ukai del río Uji', 'https://www.kyoto-uji-kankou.or.jp/ukai-en.html'),
      W('Asociación de Turismo de Uji: el hanachi ukai y Utty', 'https://www.kyoto-uji-kankou.or.jp/hanachi-ukai.html'),
      W('Asociación de Turismo de Uji: folleto del ukai (2026)', 'https://kyoto-uji-kankou.or.jp/pdf/ukai-pamphlet2026.pdf'),
      W('BE-PAL: los once lugares del ukai y la costa de Ishihama (2026)', 'https://www.bepal.net/archives/713440'),
      W('National Geographic: la pesca con cormoranes (2018)', 'https://www.nationalgeographic.com/animals/article/ukai-comorant-fishing-japan-news'),
      W('nippon.com: la pesca con cormoranes del río Nagara', 'https://www.nippon.com/en/articles/-/12654'),
      W('Culture Hub Kyoto: los Utty de Uji (2023)', 'https://culturehub.kyoto/980'),
      W('Uji News: Mariko Sawaki (2019)', 'https://uji-news.com/?p=4144'),
    ],
    cierre: 'Pueblos borrados del mapa: pueblos, oficios y costumbres que se están borrando, y cómo verlos con respeto.',
  },
  // Short 9:16 · «Viajeros del mundo · 2» (P12/P15; Paco: «Sí, hazla», 29 nov 2026) · montaje: salma marketing/pueblos/bird-vida (ULTIMA, v52)
  // Textos y fuentes: pueblos/bird-vida/textos-youtube.txt y docs/bird-biografia-guion-v8.md (+ la tabla F4 de bird-biografia-guion-direccion.md). YouTube uskIvjNyo5o, mar 1 dic 2026 a las 16:00 (poner youtube: 'uskIvjNyo5o' SOLO cuando sea público).
  // Las recreaciones de Runway no se usan como fotos: todo lo de la entrada son grabados y fotos reales de Wikimedia Commons.
  {
    orden: 169,
    slug: 'isabella-bird-mujeres-viajeras-medio-mundo-sola',
    fecha: '2026-12-01',
    serie: 'Pueblos borrados del mapa',
    cap: 'Viajeros del mundo · 2',
    pais: 'Japón',
    caratula: 'salma marketing/pueblos/bird-vida/caratula/bird-vida-caratula-desafio.png', // miniatura de YouTube (Y13, «OK» de Paco 28 nov) = portada del blog y de la story (Y15)
    titulo: 'Isabella Bird: la viajera que recorrió medio mundo sola y levantó cinco hospitales',
    resumen: 'De niña la daban por inválida. Isabella Bird acabó recorriendo medio mundo sola para contar cómo vivían pueblos lejanos, de los ainu de Japón a los kurdos, y con su dinero levantó cinco hospitales.',
    video: 'viajeros-2-bird-vida.mp4',
    realidad: 'Capítulo documental narrado por Salma. Lo que se cuenta sale de sus libros y de la biografía de Anna M. Stoddart (1906); las fotos de esta página son grabados y fotos reales de Wikimedia Commons (autores al final). En el vídeo, las escenas rotuladas «RECREACIÓN» y la cara de la portada están recreadas. No es un viaje de Paco.',
    creditosDe: 'salma marketing/pueblos/bird-vida',
    creditosIds: [], // los autores de las fotos van en atrFotos y creditosExtra
    atrFotos: {
      'bird-1900.png': { autor: 'fotógrafo sin nombre (Woman\'s Work for Woman, 1900)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Isabella_Bird_Bishop_(Woman%27s_Work_for_Woman,_1900).png' },
      'reales/fildes-doctor.png': { autor: 'Luke Fildes', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Luke_Fildes_(1891)_The_Doctor.png' },
      'reales/jackson-longs-sureste.jpg': { autor: 'William Henry Jackson (NARA)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Long%27s_Peak,_from_the_southeast._Larimer_County,_Colorado_-_NARA_-_517495.jpg' },
      'reales/jackson-longs-estes.jpg': { autor: 'William Henry Jackson (Library of Congress)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Long%27s_Peak,_from_Estes_Park_-_W.H._Jackson_photo._LCCN95514237.jpg' },
      'reales/lady-p88.png': { autor: 'grabado de «A Lady\'s Life in the Rocky Mountains» (1879)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:A_lady%27s_life_in_the_Rocky_mountains_p88.png' },
      'reales/torii-bird.jpg': { autor: 'Isabella Bird', lic: 'CC BY-SA 4.0', u: 'https://commons.wikimedia.org/wiki/File:Torii_by_Isabella_Bird.jpg' },
      'reales/persia-tienda.png': { autor: 'grabado de «Journeys in Persia and Kurdistan» (1891)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Dastgird_Tent.png' },
      'reales/persia-castillo.png': { autor: 'grabado de «Journeys in Persia and Kurdistan» (1891)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:Castle_of_Ardal.png' },
      'reales/corea-seul-1894.png': { autor: 'Isabella Bird', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:1894_seoul.png' },
      'yangtze-237-foto.jpg': { autor: 'Isabella Bird («The Yangtze Valley and Beyond»)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:The_Yangtze_Valley_and_Beyond_by_Isabella_Bird_page_237.jpg' },
      'yangtze-107-foto.jpg': { autor: 'Isabella Bird («The Yangtze Valley and Beyond»)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:The_Yangtze_Valley_and_Beyond_by_Isabella_Bird_page_107.jpg' },
      'yangtze-116-foto.jpg': { autor: 'Isabella Bird («The Yangtze Valley and Beyond»)', lic: 'Public domain', u: 'https://commons.wikimedia.org/wiki/File:The_Yangtze_Valley_and_Beyond_by_Isabella_Bird_page_116.jpg' },
      'longs-hoy.jpg': { autor: 'Thomson200', lic: 'CC0', u: 'https://commons.wikimedia.org/wiki/File:Longs_Peak_viewed_from_RMNP,_July_2016.jpg' },
    },
    creditosIntro: 'Grabados y fotos de Wikimedia Commons con licencia libre o de dominio público. Gracias a sus autores:',
    creditosExtra: [
      ['Isabella Bird hacia 1900 · fotógrafo sin nombre', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Isabella_Bird_Bishop_(Woman%27s_Work_for_Woman,_1900).png'],
      ['«The Doctor» (1891) · Luke Fildes', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Luke_Fildes_(1891)_The_Doctor.png'],
      ['El pico Longs en 1872-1873 · William Henry Jackson (NARA, Library of Congress)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Long%27s_Peak,_from_the_southeast._Larimer_County,_Colorado_-_NARA_-_517495.jpg'],
      ['Estes Park y el pico Longs (h. 1876) · Albert Bierstadt', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Albert_Bierstadt,_Estes_Park_and_Longs_Peak,_circa_1876.jpg'],
      ['El pico Longs hoy · Thomson200', 'CC0', 'https://commons.wikimedia.org/wiki/File:Longs_Peak_viewed_from_RMNP,_July_2016.jpg'],
      ['El pico Longs al amanecer · OKJaguar', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Longs_Peak_from_the_Dream_Lake_trail_at_sunrise,_Rocky_Mountain_National_Park,_Colorado,_USA.jpg'],
      ['«Ainu» y «Torii» · Isabella Bird', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Torii_by_Isabella_Bird.jpg'],
      ['Foto de viaje de Isabella Bird · National Library of Scotland', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Travel_photograph_by_Isabella_Bird.jpg'],
      ['Corea, páginas de «Korea and Her Neighbours» · The British Library', 'Sin restricciones', 'https://commons.wikimedia.org/wiki/File:315_of_%27Korea_and_her_Neighbours._A_narrative_of_travel,_with_an_account_of_the_recent_vicissitudes_and_present_position_of_the_country_..._With_maps_and_illustrations%27_(11249152694).jpg'],
      ['Grabados y fotos de sus libros de las Rocosas, Persia, Corea y China · Isabella Bird', 'Public domain', 'https://commons.wikimedia.org/wiki/File:The_Yangtze_Valley_and_Beyond_by_Isabella_Bird_page_Frontispiece.jpg'],
    ],
    fotos: { portada: 'bird-1900.png', galeria: [
      ['reales/jackson-longs-estes.jpg', 'El pico Longs desde Estes Park, en una foto de 1872.'],
      ['reales/lady-p88.png', 'Grabado de su libro de las Montañas Rocosas (1879).'],
      ['yangtze-116-foto.jpg', 'Los rápidos del Yangtsé en invierno, foto de Isabella Bird.'],
      ['reales/persia-castillo.png', 'El castillo de Ardal, grabado de su libro de Persia (1891).'],
      ['yangtze-107-foto.jpg', 'Los sirgadores de su barca por el Yangtsé, foto de Isabella Bird.'],
      ['longs-hoy.jpg', 'El pico Longs hoy, desde el Parque Nacional de las Montañas Rocosas.'],
    ] },
    cifras: [['1831', 'Nace en Inglaterra'], ['4.346 m', 'El pico Longs, en 1873'], ['5', 'Hospitales con su dinero']],
    story: {
      portadaSola: true, // la carátula ya lleva su texto: va sola delante
      portada: 'bird-1900.png',
      slides: [
        { foto: 'bird-1900.png', h: 'Una misión', t: 'Isabella Bird recorrió medio mundo, sola, para contar cómo vivían pueblos lejanos.', credito: ['fotógrafo sin nombre', 'Public domain'] },
        { foto: 'reales/fildes-doctor.png', h: 'La inválida', t: 'De niña tenía la espalda mal. A los 22, un médico le recetó un viaje en barco, y volvió mucho más sana.', credito: ['Luke Fildes', 'Public domain'] },
        { foto: 'reales/jackson-longs-sureste.jpg', h: 'Las Rocosas, 1873', t: 'Subió el pico Longs, de 4.346 metros, con un trampero tuerto. Y se lo contó todo a su hermana.', credito: ['William Henry Jackson', 'Public domain'] },
        { foto: 'reales/persia-tienda.png', h: 'Persia y Kurdistán', t: 'En 1890 durmió en casas kurdas compartidas con mulas, burros y vacas.', credito: ['Isabella Bird', 'Public domain'] },
        { foto: 'yangtze-107-foto.jpg', h: 'China, 1896', t: 'Hacía sus propias fotos. Allí, a los 64, le dieron una pedrada en la cabeza. Y siguió.', credito: ['Isabella Bird', 'Public domain'] },
        { foto: 'reales/corea-seul-1894.png', h: 'Cinco hospitales', t: 'Con su dinero levantó hospitales en Cachemira, la India, Corea y China.', credito: ['Isabella Bird', 'Public domain'], salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: 'La inválida', foto: ['reales/fildes-doctor.png', '«The Doctor», cuadro de Luke Fildes (1891).'], p: [
        '**Isabella Bird** nació en Inglaterra en **1831**. De pequeña tenía la espalda mal, dolores de cabeza y no dormía, y siempre decía lo mismo: que estaba muy cansada.',
        'A los **22 años** un médico le recetó un viaje por mar. Se fue a Canadá y Estados Unidos y volvió mucho más sana. Años después, un médico de Edimburgo la resumió así: «*the invalid at home and the Samson abroad*», inválida en casa y Sansón de viaje.',
      ] },
      { h: 'Cartas que se hicieron libros', foto: ['reales/jackson-longs-sureste.jpg', 'El pico Longs en 1873, en una foto de William Henry Jackson.'], p: [
        'Viajaba sola y lo contaba todo en cartas a su hermana **Henrietta**. Esas cartas acabaron siendo libros: *A Lady\'s Life in the Rocky Mountains* (1879) y *Unbeaten Tracks in Japan* (1880).',
        'En **1873** subió el **pico Longs**, en Colorado (4.346 metros), con un trampero al que le faltaba un ojo, «Rocky Mountain Jim». Según el Servicio de Parques Nacionales de EE. UU., fue la cuarta mujer en llegar arriba.',
      ] },
      { h: 'Contar cómo vivían', foto: ['reales/torii-bird.jpg', 'Un torii, dibujado por Isabella Bird en Japón.'], p: [
        'Viajaba con una misión: ver y contar cómo vivían pueblos lejanos.',
        'En **1878** durmió en las casas de los **ainu** de Hokkaido y lo apuntó todo: su viaje con ellos es el capítulo uno de esta serie.',
      ], enlaces: [['Isabella Bird y los ainu: le pidieron que el Gobierno no se enterara', '/blog/viajes/los-ainu-confiaron-en-una-viajera-inglesa']] },
      { h: 'Persia, el Kurdistán y China', foto: ['reales/persia-tienda.png', 'Una tienda en Dastgird, grabado de su libro de Persia (1891).'], p: [
        'En **1890** cruzó Persia y el Kurdistán. Su biógrafa cuenta que dormía en casas kurdas compartidas con mulas, burros y vacas.',
        'En China, en **1896**, hacía sus propias fotos, que salieron en *The Yangtze Valley and Beyond* (1899). En Liangshan, una turba le gritó «diablo extranjero» y le dio una pedrada en la cabeza. Tenía **64 años**, y siguió viajando.',
      ] },
      { h: 'Cinco hospitales', foto: ['reales/corea-seul-1894.png', 'Seúl en 1894, en una foto de Isabella Bird.'], p: [
        'En **1881**, a los 49 años, se casó con **John Bishop**, el médico de su hermana. Él murió en **1886**.',
        'Con su dinero levantó hospitales: el **John Bishop Memorial**, en Cachemira, el **Henrietta Bird**, cerca de Amritsar (India), y tres más en **Seúl**, Paoning-fu y Chow-fu, en China. Ella los llamaba «*memorials of my husband, my parents, and my sister*».',
        'Para mantenerlos, según su biógrafa, recortaba al máximo sus propios gastos.',
      ] },
      { h: 'Con una escalera', foto: ['bird-1900.png', 'Isabella Bird hacia 1900.'], p: [
        'A los **69 años** recorrió Marruecos, y para subir al caballo llevaba una escalera ligera.',
        'Murió en Edimburgo en **1904**. Sus libros se siguen leyendo para saber cómo vivían aquellos pueblos.',
      ] },
    ],
    ficha: [
      '**Pico Longs:** en el Parque Nacional de las Montañas Rocosas (Colorado, EE. UU.), 4.346 metros. Subir a la cima es una ruta larga y de alta montaña: infórmate en la web del parque.',
      '**Upopoy (Shiraoi, Hokkaido):** el Museo Nacional Ainu, a una hora de Sapporo en tren. Cierra los lunes (web oficial).',
      '**Sus libros:** están libres y gratis en Internet Archive (enlaces abajo).',
    ],
    nota: 'Datos de noviembre de 2026; horarios y accesos cambian, confírmalos en la web oficial antes de ir.',
    fuentes: [
      W('Anna M. Stoddart: «The Life of Isabella Bird (Mrs. Bishop)» (1906), Internet Archive', 'https://archive.org/details/lifeofisabellabi00stoduoft'),
      W('Isabella Bird: «A Lady\'s Life in the Rocky Mountains» (1879), Internet Archive', 'https://archive.org/details/ladyslifeinrocky00birdrich'),
      W('Isabella Bird: «Unbeaten Tracks in Japan» (1880), Internet Archive', 'https://archive.org/details/unbeatentracksin02184gut'),
      W('Isabella Bird: «Journeys in Persia and Kurdistan» (1891), Internet Archive', 'https://archive.org/details/journeysinpersia01birdiala'),
      W('Isabella Bird: «Korea and Her Neighbours» (1898), Internet Archive', 'https://archive.org/details/koreaherneighbou0000bird'),
      W('Isabella Bird: «The Yangtze Valley and Beyond» (1899), Internet Archive', 'https://archive.org/details/yangtzevalleybe00bird'),
      W('Servicio de Parques Nacionales de EE. UU.: la subida de Bird al pico Longs', 'https://www.nps.gov/romo/bird_climb_longs_peak.htm'),
      W('Wikipedia: Isabella Bird', 'https://en.wikipedia.org/wiki/Isabella_Bird'),
      W('Wikipedia: Longs Peak', 'https://en.wikipedia.org/wiki/Longs_Peak'),
      W('Upopoy: información oficial (abril de 2026)', 'https://ainu-upopoy.go.jp/en/wp-content/uploads/sites/2/2026/04/0a861bc42e82b35e4bc85ab3090b23c2.pdf'),
    ],
    cierre: 'Viajeros del mundo: viajeros que contaron lo que vieron, y lo que pasó después.',
  },
];
