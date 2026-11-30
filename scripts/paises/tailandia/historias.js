// Historias del blog de tailandia (una entrada por objeto). Las junta scripts/blog-viajes-data.js; «orden» = orden en el blog.
const W = (t, u) => ({ t, u });

module.exports = [
  {
    orden: 10,
    slug: 'tailandia-chiang-mai',
    cifras: [["1296","Año de fundación"],["1,5 km","De foso por lado"],["25 min","El casco, a pie"]],
    destino: ['chiang-mai-tailandia', 'Chiang Mai'],
    serie: 'Tailandia en moto',
    cap: 'Capítulo 1 de 5',
    titulo: 'Chiang Mai: la «ciudad nueva» de 1296',
    resumen: 'Una ciudad cuadrada, un foso y un plan tan ordenado que cuesta perderse. Alguien lo consiguió.',
    video: 'cp-asia-cap1-v5.mp4',
    fotosDe: { '': 'salma marketing/editor/listas/origen/chiang-mai-todo.lst' },
    fotos: { portada: '014', galeria: [['028', 'Uno de los templos del casco antiguo.'], ['026', 'Tejados de templo contra el cielo de Chiang Mai.'], ['027', 'Buda dorado en un templo del casco.'], ['039', 'Monjes junto al foso al atardecer.'], ['169', 'La noche, entre puestos y motos.'], ['188', 'La moto del viaje.']] },
    // Web Story (stories/<slug>/, scripts/build-stories.js, 8 nov 2026): 5-7 slides, una idea por slide, frases cortas. La última lleva al artículo.
    story: {
      portada: '014',
      slides: [
        { foto: '014', h: 'Chiang Mai, la «ciudad nueva»', t: 'Una ciudad cuadrada, un foso y un plan tan ordenado que cuesta perderse. Alguien lo consiguió.' },
        { foto: '028', h: '1296: la funda Mangrai', t: 'El rey Mangrai la fundó como capital de su reino, Lan Na, y la llamó «Ciudad Nueva». Siete siglos después sigue llamándose así.' },
        { foto: '148', h: 'Un foso de 1,5 km', t: 'La trazó casi cuadrada, con un foso de kilómetro y medio por lado. Las murallas de hoy están muy restauradas.' },
        { foto: '024', h: 'Y aun así, alguien se perdió', t: 'Basta preguntar a Salma: te dice cómo llegar y que el casco antiguo se cruza andando en unos veinticinco minutos.' },
        { foto: '026', h: 'En los templos', t: 'Hombros y rodillas tapados, y a nadie se le toca la cabeza. Y no pites: el claxon trae mal karma.' },
        { foto: '169', h: 'El songthaew rojo', t: 'La camioneta compartida sale por unos 30 o 40 bahts dentro del casco. Pregunta el precio antes de subir.', salida: 'Leer el capítulo completo' },
      ],
    },
    secciones: [
      { h: 'Una ciudad con plan', foto: ['148', 'El foso sigue marcando el cuadrado del casco antiguo.'], p: [
        'Chiang Mai tiene más de setecientos años de historia. La fundó el rey **Mangrai** en 1296 como capital de su reino, **Lan Na**, y la llamó «Ciudad Nueva». Siete siglos después sigue llamándose así.',
        'La trazó casi cuadrada, con un foso de kilómetro y medio por lado. Las murallas que se ven hoy están muy restauradas, así que no conviene presumir de «originales». Aun así, el trazado se entiende a la primera: una ciudad con plan, en la que hasta alguien con muy poco sentido de la orientación debería poder moverse.',
      ] },
      { h: 'Y aun así, alguien se perdió', foto: ['024', 'Calles del casco antiguo: imposible perderse. Casi.'], p: [
        'Para eso está Salma. Basta preguntar por un gimnasio de Muay Thai en el casco antiguo: te dice cómo llegar, cuánto cuesta cada transporte y que el casco se cruza andando en unos veinticinco minutos.',
        'Del idioma, este Paco no sabía ni «hola» y contestaba a todo el mundo en andaluz. Y funcionaba.',
      ] },
    ],
    ficha: [
      'No pites: el claxon trae mal karma.',
      'En los templos, hombros y rodillas tapados, y a nadie se le toca la cabeza.',
      'El songthaew rojo, la camioneta compartida, sale por unos 30 o 40 bahts dentro del casco. Pregunta el precio antes de subir.',
    ],
    fuentes: [
      W('Mangrai (Wikipedia)', 'https://en.wikipedia.org/wiki/Mangrai'),
      W('Mangrai (Britannica)', 'https://www.britannica.com/biography/Mangrai'),
      W('Reino de Lan Na (Wikipedia)', 'https://en.wikipedia.org/wiki/Lan_Na'),
      W('Puerta Tha Phae (Wikipedia)', 'https://en.wikipedia.org/wiki/Tha_Phae_Gate'),
    ],
    nota: 'Los precios del transporte son los que dio Salma en la app en octubre de 2026; cambian, pregunta siempre antes.',
    cierre: 'Esa semana, el viajero llegó a una frontera. Siguiente parada: el Triángulo de Oro.',
  },
  {
    orden: 20,
    slug: 'tailandia-triangulo-de-oro',
    cifras: [["3","Países en un río"],["1971","Nace el nombre"],["1997","Empieza el Templo Blanco"]],
    destino: ['chiang-rai-tailandia', 'Chiang Rai'],
    serie: 'Tailandia en moto',
    cap: 'Capítulo 2 de 5',
    titulo: 'El Triángulo de Oro, donde se tocan tres países',
    resumen: 'Donde el río Ruak se echa al Mekong y se juntan Tailandia, Laos y Birmania. Y un templo blanco que lleva casi treinta años sin terminarse.',
    video: 'cp-asia-cap2-v5.mp4',
    fotosDe: { '': 'salma marketing/editor/listas/origen/triangulo-oro.lst' },
    fotos: { portada: '63', galeria: [['13', 'El Templo Blanco, todavía sin terminar.'], ['47', 'El Buda dorado del Triángulo de Oro.'], ['34', 'La torre del reloj de Chiang Rai.'], ['06', 'Un templo dorado de camino.'], ['46', 'Altar a orillas del Mekong.'], ['65', 'El río, frontera de tres países.']] },
    // Web Story (stories/<slug>/, scripts/build-stories.js, 8 nov 2026): 5-7 slides, una idea por slide, frases cortas. La última lleva al artículo.
    story: {
      portada: '63',
      slides: [
        { foto: '63', h: 'Donde se tocan tres países', t: 'El río Ruak desemboca en el Mekong y se juntan Tailandia, Laos y Birmania.' },
        { foto: '55', h: 'Un nombre de 1971', t: 'En el siglo XX fue una de las mayores fuentes de opio del mundo. El nombre lo popularizó el diplomático Marshall Green en 1971.' },
        { foto: '47', h: 'Lo que queda hoy', t: 'Del lado tailandés, un museo del opio, un Buda dorado y mucha gente haciéndose fotos.' },
        { foto: '11', h: 'El Templo Blanco', t: 'Chalermchai Kositpipat construye Wat Rong Khun desde 1997 (otras fuentes dicen 1996 o 1999). Todavía no lo ha terminado.' },
        { foto: '66', h: 'El viajero no cruzó', t: 'Se quedó mirando Laos desde el lado tailandés, que es una forma muy cara de decir que no tenía visado.' },
        { foto: '65', h: 'Antes de ir a la frontera', t: 'El puente de la Amistad no se cruza andando: hay un autobús lanzadera. Y cierra por la noche.', salida: 'Leer el capítulo completo' },
      ],
    },
    secciones: [
      { h: 'Donde se juntan tres países', foto: ['55', 'El Mekong desde el lado tailandés.'], p: [
        'El Triángulo de Oro es el sitio donde el río **Ruak** desemboca en el **Mekong** y se tocan Tailandia, Laos y Birmania. En el siglo XX fue una de las mayores fuentes de opio del mundo, y el nombre lo popularizó un diplomático estadounidense, Marshall Green, en 1971, después de que lo adoptara la agencia antidrogas de Estados Unidos.',
        'Hoy, del lado tailandés, queda un museo del opio, un Buda dorado y mucha gente haciéndose fotos.',
      ] },
      { h: 'Antes, Chiang Rai y su templo blanco', foto: ['11', 'Wat Rong Khun, el Templo Blanco.'], p: [
        'De camino está **Wat Rong Khun**, el Templo Blanco. Su artista, Chalermchai Kositpipat, lo lleva construyendo desde 1997 (otras fuentes dicen 1996 o 1999) y todavía no lo ha terminado. Hay a quien le pasa lo mismo con la casa.',
      ] },
      { h: 'El viajero no cruzó', foto: ['66', 'El viajero, en el lado tailandés.'], p: [
        'Este Paco se quedó mirando Laos desde el lado tailandés, que es una forma muy cara de decir que no tenía visado.',
      ] },
    ],
    ficha: [
      'El puente de la Amistad sobre el Mekong no se cruza andando: hay un autobús lanzadera.',
      'Desde Chiang Rai salen autobuses locales hacia la frontera, unas dos horas.',
      'Ojo con las horas: el puente cierra por la noche y los autobuses paran antes.',
    ],
    fuentes: [
      W('El Triángulo de Oro (Wikipedia)', 'https://en.wikipedia.org/wiki/Golden_Triangle_(Southeast_Asia)'),
      W('Wat Rong Khun, Chalermchai Kositpipat (SPACES)', 'https://spacesarchives.org/explore/search-the-online-collection/chalermchai-kositpipat-wat-rong-khun-white-temple'),
      W('Wat Rong Khun (Amusing Planet)', 'https://www.amusingplanet.com/2013/02/wat-rong-khun-buddhist-temple-inspired.html'),
      W('Cruce Chiang Khong – Huay Xai (Hobo Maps)', 'https://hobomaps.com/TravelCKHX'),
    ],
    nota: 'Horarios y precios de la frontera no se dan aquí a propósito: las fuentes son antiguas y cambian. Compruébalos antes de ir.',
    cierre: 'Siguiente parada: la carretera a Pai.',
  },
  {
    orden: 30,
    slug: 'tailandia-carretera-a-pai',
    cifras: [["762","Curvas hasta Pai"],["100 km","De carretera"],["1.864","Curvas el bucle entero"]],
    destino: ['pai-tailandia', 'Pai'],
    serie: 'Tailandia en moto',
    cap: 'Capítulo 3 de 5',
    titulo: '762 curvas hasta Pai: la carretera 1095',
    resumen: 'Poco más de cien kilómetros de curvas, un valle pequeño y una calle peatonal llena de farolillos.',
    video: 'cp-asia-cap3-v5b.mp4',
    fotosDe: { '': 'salma marketing/editor/listas/origen/pai.lst' },
    fotos: { portada: '55', galeria: [['06', 'Más curvas, entre pinos.'], ['61', 'El valle desde un mirador.'], ['68', 'Farolillos al caer la noche.'], ['63', 'Parada para repostar.'], ['64', 'Atardecer junto a un Buda.'], ['56', 'Casco puesto, y a seguir.']] },
    // Web Story (stories/<slug>/, scripts/build-stories.js, 8 nov 2026): 5-7 slides, una idea por slide, frases cortas. La última lleva al artículo.
    story: {
      portada: '55',
      slides: [
        { foto: '55', h: '762 curvas hasta Pai', t: 'La carretera 1095, de Chiang Mai a Pai, en moto.' },
        { foto: '05', h: 'La carretera 1095', t: 'Poco más de cien kilómetros entre Chiang Mai y Pai. Y 762 curvas.' },
        { foto: '06', h: '¿La abrieron los japoneses?', t: 'Según algunas fuentes, durante la Segunda Guerra Mundial. Es el dato que más se repite y el que menos fuentes tiene.' },
        { foto: '61', h: 'Pai', t: 'Un valle pequeño, de unos tres mil vecinos, con herencia shan y tailandesa.' },
        { foto: '68', h: 'De noche, farolillos', t: 'Una calle peatonal llena de farolillos. Y el cañón de Pai, para ver un precipicio con vistas.' },
        { foto: '52', h: 'Antes de ir en moto', t: 'Carné español y permiso internacional: sin él, el seguro no te cubre. Se conduce por la izquierda y con casco.', salida: 'Leer el capítulo completo' },
      ],
    },
    secciones: [
      { h: 'La carretera', foto: ['05', 'Una de las 762 curvas.'], p: [
        'Entre Chiang Mai y Pai hay **762 curvas** (el bucle completo de Mae Hong Son suma 1.864). La carretera 1095 tiene poco más de cien kilómetros y, según algunas fuentes, la abrió el ejército japonés durante la Segunda Guerra Mundial. Es el dato que más se repite y el que menos fuentes tiene, así que lo contamos con esa cautela.',
        'El viajero la hizo en una moto de alquiler que no sabía lo que le esperaba.',
      ] },
      { h: 'Pai', foto: ['57', 'El cañón de Pai.'], p: [
        'Al final espera un valle pequeño, de unos tres mil vecinos, con herencia shan y tailandesa, y una calle peatonal que por la noche se llena de farolillos. Y el cañón de Pai, para quien quiera ver un precipicio con vistas.',
      ] },
      { h: 'Elegir ruta', foto: ['52', 'La moto de alquiler.'], p: [
        'Si dudas cuántos días dedicarle, basta preguntar a Salma: para el **Mae Hong Son Loop** salen cinco días, con mapa, paradas verificadas y consejos para ir en moto.',
      ] },
    ],
    ficha: [
      'Carné español más permiso internacional de conducción: sin él, el seguro no te cubre.',
      'Se conduce por la izquierda y el casco es obligatorio.',
      'Calzado cerrado, nada de chanclas.',
    ],
    fuentes: [
      W('Carretera 1095 (Wikipedia)', 'https://en.wikipedia.org/wiki/Highway_1095_(Thailand)'),
      W('Pai (Wikipedia)', 'https://en.wikipedia.org/wiki/Pai,_Thailand'),
      W('Mae Hong Son Loop (Lonely Planet)', 'https://www.lonelyplanet.com/articles/mae-hong-son-loop-thailand-road-trip'),
    ],
    nota: 'Lo del permiso internacional y el seguro es la respuesta que dio Salma en la app en octubre de 2026; confirma las condiciones de tu seguro.',
    cierre: 'A la mañana siguiente, el motorista cambió Pai por un pueblo chino en mitad de Tailandia.',
  },
  {
    orden: 40,
    slug: 'tailandia-ban-rak-thai',
    cifras: [["1949","Llegan los soldados"],["1996","Traslados forzosos"],["⅓","Desplazado en Kayah (ONG)"]],
    destino: ['tailandia', 'Tailandia'],
    serie: 'Tailandia en moto',
    cap: 'Capítulo 4 de 5',
    titulo: 'Ban Rak Thai y los kayan: un pueblo olvidado',
    resumen: 'Un pueblo de té y niebla que fundaron soldados chinos, y a pocos kilómetros otra frontera y otra historia.',
    video: 'cp-asia-cap4-v5.mp4',
    fotosDe: { 'c': 'salma marketing/editor/listas/origen/ban-rak-thai.lst', 'k': 'salma marketing/editor/listas/origen/kayan-canon-feb7.lst' },
    fotos: { portada: 'k10', galeria: [['c05', 'El lago de Ban Rak Thai.'], ['k16', 'Niebla de la mañana sobre el lago.'], ['c10', 'La calle principal del pueblo.'], ['c54', 'Casas de una aldea junto a la frontera.'], ['k49', 'Una mujer kayan junto a sus telas.'], ['c55', 'Cartel pidiendo donativos para la aldea.']] },
    // Web Story (stories/<slug>/, scripts/build-stories.js, 8 nov 2026): 5-7 slides, una idea por slide, frases cortas. La última lleva al artículo.
    story: {
      portada: 'k10',
      slides: [
        { foto: 'k10', h: 'Ban Rak Thai y los kayan', t: 'Un pueblo de té y niebla que fundaron soldados chinos. Y a pocos kilómetros, otra frontera y otra historia.' },
        { foto: 'k18', h: 'Un pueblo chino en Tailandia', t: 'Lo fundaron soldados nacionalistas chinos del Kuomintang que huían en 1949. Se quedaron a cambio de vigilar la frontera.' },
        { foto: 'k47', h: 'Se dice «kayan»', t: '«Mujeres jirafa» es una forma despectiva de nombrar a un pueblo. Rechazan también «padaung». No son una atracción.' },
        { foto: 'c54', h: 'Huyeron de la guerra', t: 'Según organizaciones de derechos humanos, desde 1996 el ejército forzó el traslado de aldeas enteras en el este de Birmania.' },
        { foto: 'c55', h: 'Sin ciudadanía', t: 'Esas organizaciones calculan que hasta un tercio del estado de Kayah quedó desplazado. Muchos siguen sin ciudadanía en ningún país.' },
        { foto: 'k49', h: 'Si visitas una aldea', t: 'La entrada ronda los 250 bahts y no siempre llega a ellos: pregunta adónde va. Y pide permiso antes de fotografiar.', salida: 'Leer el capítulo completo' },
      ],
    },
    secciones: [
      { h: 'Un pueblo chino en Tailandia', foto: ['k18', 'Ban Rak Thai: farolillos rojos sobre el lago.'], p: [
        '**Ban Rak Thai** es un pueblo de té y niebla que fundaron soldados chinos nacionalistas (del Kuomintang) que huían en 1949. Se quedaron a cambio de vigilar la frontera.',
      ] },
      { h: 'Se dice «kayan»', foto: ['k47', 'Una mujer kayan.'], p: [
        'Si alguna vez has oído «mujeres jirafa», olvídalo: es una forma despectiva de nombrar a un pueblo. Se llaman **kayan**. Rechazan también «padaung». No son una atracción: son un pueblo olvidado.',
        'Huyeron de la guerra en el este de Birmania. Según organizaciones de derechos humanos, desde 1996 el ejército forzó el traslado de aldeas enteras y hasta un tercio de la población del estado de Kayah quedó desplazada. Muchos siguen sin ciudadanía en ningún país.',
        'El viajero cruzó un poco la frontera para verlos. Tú no lo hagas: consulta antes las recomendaciones de viaje de tu país.',
      ] },
    ],
    ficha: [
      'Se dice kayan.',
      'Si visitas una aldea, la entrada ronda los 250 bahts y no siempre llega a ellos: pregunta adónde va.',
      'Pide permiso antes de fotografiar a nadie.',
    ],
    fuentes: [
      W('Chinos del Kuomintang en Tailandia (Wikipedia)', 'https://en.wikipedia.org/wiki/Kuomintang_Chinese_in_Thailand'),
      W('Ban Rak Thai (Legal Nomads)', 'https://www.legalnomads.com/ban-rak-thai/'),
      W('Los kayan como atracción turística (Frontier Myanmar)', 'https://www.frontiermyanmar.net/en/the-safest-way-generations-of-kayan-lahwi-find-security-as-a-tourist-attraction/'),
      W('Karenni Human Rights Group: traslados forzosos', 'https://khrg.org/node/1114'),
      W('Amnistía Internacional: informe sobre Birmania (1999)', 'https://www.amnesty.org/fr/wp-content/uploads/2021/06/asa160121999en.pdf'),
    ],
    nota: 'Las cifras de desplazados proceden de organizaciones de derechos humanos, no de datos oficiales.',
    cierre: 'Una pista para el siguiente capítulo: la persona a la que más se parece Salma se organiza muy bien. Cosa que a este Paco no se le da.',
  },
  {
    orden: 50,
    slug: 'tailandia-doi-inthanon',
    cifras: [["2.565 m","Doi Inthanon"],["300 THB","Entrada al parque"],["1.864","Curvas del bucle"]],
    destino: ['tailandia', 'Tailandia'],
    serie: 'Tailandia en moto',
    cap: 'Capítulo 5 de 5',
    titulo: 'Doi Inthanon, el techo de Tailandia',
    resumen: '1.864 curvas después, el bucle de Mae Hong Son se cierra. Y hay una camiseta que lo demuestra.',
    video: 'cp-asia-cap5-v5b.mp4',
    fotosDe: { '': 'salma marketing/editor/listas/origen/doi-inthanon-a.lst' },
    fotos: { portada: '41', galeria: [['02', 'La moto, en ruta.'], ['03', 'Valles del bucle de Mae Hong Son.'], ['37', 'Vachirathan, de cerca.'], ['58', 'Elefante en el santuario.'], ['17', 'Atardecer sobre el río.'], ['21', 'Orquídeas junto al río.']] },
    // Web Story (stories/<slug>/, scripts/build-stories.js, 8 nov 2026): 5-7 slides, una idea por slide, frases cortas. La última lleva al artículo.
    story: {
      portada: '41',
      slides: [
        { foto: '41', h: 'El techo de Tailandia', t: '1.864 curvas después, el bucle de Mae Hong Son se cierra. Y hay una camiseta que lo demuestra.' },
        { foto: '03', h: 'Khun Yuam y la guerra', t: 'Un museo, abierto en 1995, guarda restos del ejército japonés que cruzó por aquí hacia Birmania en la Segunda Guerra Mundial.' },
        { foto: '36', h: 'Doi Inthanon, 2.565 metros', t: 'Lleva el nombre de Inthawichayanon, último rey de Chiang Mai, cuyas cenizas descansan en la cumbre. A sus pies, la cascada Vachirathan.' },
        { foto: '56', h: 'Elefantes, pero de los buenos', t: 'Los buenos santuarios no permiten montarlos ni montan espectáculos. Eso es lo que hay que buscar.' },
        { foto: '32', h: '1.864 curvas', t: 'La camiseta que lo demuestra: el bucle de Mae Hong Son, cerrado en moto.' },
        { foto: '02', h: 'Antes de ir', t: 'La entrada al parque cuesta 300 bahts para extranjeros, más 30 por moto. Llena el depósito en Mae Hong Son.', salida: 'Leer el capítulo completo' },
      ],
    },
    secciones: [
      { h: 'El último tramo del bucle', foto: ['32', 'La camiseta que lo demuestra: 1.864 curvas.'], p: [
        'En **Khun Yuam**, un museo guarda los restos del ejército japonés que cruzó por aquí hacia Birmania durante la Segunda Guerra Mundial. Allí hubo una base japonesa y el museo se abrió en 1995; la cifra de soldados varía según la fuente, así que no la damos.',
      ] },
      { h: 'El techo del país', foto: ['36', 'La cascada Vachirathan, a los pies del Doi Inthanon.'], p: [
        '**Doi Inthanon** mide 2.565 metros. Lleva el nombre del último rey de Chiang Mai, Inthawichayanon, y sus cenizas descansan en la cumbre. A sus pies cae la cascada Vachirathan.',
      ] },
      { h: 'Elefantes, pero de los buenos', foto: ['56', 'En un santuario de elefantes.'], p: [
        'Por el camino hay santuarios de elefantes. Los buenos son los que no permiten montarlos y no montan espectáculos. Eso es lo que hay que buscar.',
      ] },
    ],
    ficha: [
      'La entrada al parque de Doi Inthanon cuesta 300 bahts para extranjeros, más 30 por moto.',
      'Llena el depósito en Mae Hong Son: en la ruta a veces hay pocas gasolineras.',
      'Con los elefantes, huye de los paseos y de los espectáculos.',
    ],
    fuentes: [
      W('Aeródromo de Khun Yuam (Wikipedia)', 'https://en.wikipedia.org/wiki/Khun_Yuam_Airfield'),
      W('Museo de la Segunda Guerra Mundial, Mae Hong Son (Love Thailand)', 'https://www.lovethailand.org/travel/en/5-Mae-Hong-Son/655-World-War-II-Museum.html'),
      W('Doi Inthanon (Wikipedia)', 'https://en.wikipedia.org/wiki/Doi_Inthanon'),
    ],
    nota: 'El precio de la entrada y lo de las gasolineras es lo que contó Salma en la app en octubre de 2026. Los precios cambian.',
    cierre: 'Una semana después, un avión. Y una isla.',
  },
  {
    orden: 60,
    slug: 'tailandia-muay-thai-ko-samui',
    formato: '16:9',
    // Largo T3.3 (Paco lo aprobó el 16 nov 2026). YouTube YHatBARXBf4, jue 10 dic 2026 a las 10:00 (tablero de Estrategia; poner youtube: 'YHatBARXBf4' SOLO cuando sea público)
    // textos: salma marketing/tailandia-largos/T3.3-textos-finales.md · guion: docs/tailandia-3-muay-thai-guion-n14.md
    caratula: 'salma marketing/tailandia-largos/caratulas-y18/ENTREGA/T3.3-muay-thai-caratula.jpg', // Y15; foto de Paco, sin retoque
    cifras: [["8","Extremidades"],["2022","Primer combate femenino en Rajadamnern"],["17 mar","Día Nacional"]],
    destino: ['tailandia', 'Tailandia'],
    serie: 'Tailandia en moto',
    cap: 'Especial',
    titulo: 'Una noche de muay thai en Tailandia: así es por dentro',
    resumen: 'Así es una velada de muay thai por dentro: del vestuario al ring, con Lina, luchadora profesional alemana, la noche de su pelea en el estadio Phetch Buncha de Koh Samui. Y lo que conviene saber para verlo en directo.',
    video: 'una-noche-de-muay-thai-en-tailandia.mp4',
    montaje: 'salma marketing/tailandia-largos/T3', // carpeta del montaje: la usa comprobar-nada-atras para saber que este vídeo tiene entrada (T36)
    realidad: 'Fotos y vídeo del viaje de Borrado del Mapa, con permiso de Lina (@lina.srk) y de su equipo. Las fotos antiguas y las del estadio de Bangkok son de archivo (autores al final).',
    fotosDe: { '': 'salma marketing/editor/proyectos/muay-thai/drive.lst' }, fotosBase: 'D:/salma-movil/camara-canon/drive/',
    creditosIntro: 'Fotos de archivo de Wikimedia Commons, con licencia libre. Gracias a sus autores:',
    creditosExtra: [
      ['Kojach', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rajadamnern_stadium.jpg'],
      ['kwankwan', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rajadamnern_Stadium_2.jpg'],
      ['kwankwan', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Rajadamnern_Stadium_3.jpg'],
      ['BrokenSphere', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Muay_Thai_match_at_Rajadamnern_Stadium_2007-05-20_15.JPG'],
      ['BrokenSphere', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Muay_Thai_match_at_Rajadamnern_Stadium_2007-05-20_4.JPG'],
      ['BrokenSphere', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Muay_Thai_match_at_Rajadamnern_Stadium_2007-05-20_7.JPG'],
      ['Kru Tony Moore', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Muay_Boran_old.jpg'],
      ['Kru Tony Moore', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Nai_Khanom_Dtom_story.jpg'],
      ['Judge761', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B8%A3%E0%B8%B3%E0%B8%A5%E0%B8%B6%E0%B8%81%E0%B8%99%E0%B8%B2%E0%B8%A2%E0%B8%82%E0%B8%99%E0%B8%A1%E0%B8%95%E0%B9%89%E0%B8%A1_2560.jpg'],
      ['DiverDave', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rajadamnern_Stadium.jpg'],
      ['John Thomson, 1865', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Muay_Thai_match_in_Siam_1865_John_Thomson.jpg'],
      ['Autor desconocido, hacia 1915', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Muay_Thai_Boran_Fighters_Bang_vs_Tian_c1915.png'],
      ['Autor desconocido, años veinte', 'Dominio público', 'https://commons.wikimedia.org/wiki/File:Siamese_Boxing_in_Bangkok_(Muay_Thai_Boran)_1920s.png'],
    ],
    fotos: { portada: 'IMG_4212', galeria: [['IMG_4048', 'Concentración antes de salir.'], ['IMG_4036', 'El vendaje, antes de la pelea.'], ['IMG_4206', 'La entrada al ring.'], ['IMG_4238', 'El Wai Khru, paso a paso.'], ['IMG_4269', 'La pelea.'], ['IMG_4011', 'Koh Samui.']] },
    // Web Story (stories/<slug>/): la primera slide lleva la carátula (Y15)
    story: {
      portada: 'IMG_4206',
      slides: [
        { foto: 'IMG_4206', h: 'Una noche de muay thai', t: 'Lina, luchadora profesional alemana, la noche de su pelea en Koh Samui. Así es por dentro.' },
        { foto: 'IMG_4036', h: 'En el vestuario', t: 'El vendaje, vuelta a vuelta. Un masaje con aceite. Y el entrenador y ella, concentrados en silencio.' },
        { foto: 'IMG_4238', h: 'El Wai Khru', t: 'Rodea el ring parándose en cada esquina, se inclina en el centro y honra a sus maestros, a sus padres y a sus antepasados.' },
        { foto: 'IMG_4253', h: 'Mujeres en el ring', t: 'En Rajadamnern, en Bangkok, el primer combate femenino llegó en 2022. Esa noche, Lina estaba en el cartel.' },
        { foto: 'IMG_4269', h: 'La leyenda de 1767', t: 'Nai Khanom Tom habría vencido a diez luchadores birmanos seguidos. Es una leyenda, escrita mucho después.' },
        { foto: 'IMG_4011', h: 'Dónde verlo', t: 'Phetch Buncha, en Chaweng: lunes, miércoles y sábados desde las 21:00. 1.500 bahts; 2.000 a pie de ring.', salida: 'Ver el documental' },
      ],
    },
    secciones: [
      { h: 'Una noche de muay thai, por dentro', min: '0:00', foto: ['IMG_4036', 'El vendaje, antes de la pelea.'], p: [
        'Faltan minutos para que suba al ring. Le vendan las manos. Nadie habla. Se llama **Lina**, es luchadora profesional, es alemana, y esta noche pelea en una isla de Tailandia, en el estadio **Phetch Buncha** de Koh Samui. Antes del primer golpe hará el **Wai Khru**, delante de todo el estadio.' ] },
      { h: '¿Qué es el muay thai?', min: '0:22', foto: ['IMG_4253', 'Puños, codos, rodillas y piernas: las ocho extremidades.'], p: [
        'Puños, codos, rodillas y piernas: por eso lo llaman **el arte de las ocho extremidades**. Nació como arte de guerra, entre los soldados del antiguo Siam: manos vendadas con cuerda, sin guantes y sin asaltos.',
        'Las reglas de hoy, con **guantes, asaltos y árbitro**, llegaron en los años treinta.' ] },
      { h: '¿Qué pasa en el vestuario?', min: '0:48', foto: ['IMG_4048', 'Concentración antes de salir.'], p: [
        'Esto casi nunca se ve. Una sala pequeña, con ventiladores, compartida con los demás luchadores de la noche. Primero, el **vendaje**: vuelta a vuelta, hasta que el puño es una piedra. Después, un **masaje con aceite** en las piernas. Y antes de salir, el entrenador y ella se concentran juntos, en silencio.' ] },
      { h: '¿Qué es el Wai Khru?', min: '1:16', foto: ['IMG_4238', 'El Wai Khru, paso a paso.'], p: [
        'Sube con una cinta en la cabeza, el **mongkhon**. Se la pone su entrenador, y se la quitará él antes de pelear. Entonces empieza el **Wai Khru**, el saludo al maestro: rodea el ring parándose en cada esquina, se inclina en el centro y honra a sus maestros, a sus padres y a sus antepasados.',
        'Después, el **Ram Muay**: una danza personal que también honra a sus maestros. En sus movimientos se ve quién le enseñó y de dónde viene. Lina lo hizo entero, despacio.' ] },
      { h: '¿Pelean mujeres?', min: '1:55', foto: ['IMG_4233', 'Lina, en el ring de Phetch Buncha.'], p: [
        'En los dos grandes estadios de Bangkok, las mujeres **tuvieron prohibido subir al ring durante décadas**. No era una ley: era tradición. En **Rajadamnern**, el primer combate femenino llegó en **2022**. Y esa noche, en Koh Samui, Lina estaba en el cartel.' ] },
      { h: '¿Es verdad la historia de 1767?', min: '2:23', foto: ['IMG_4269', 'La pelea.'], p: [
        'Te la contarán: en 1767, tras la caída de Ayutthaya, un prisionero, **Nai Khanom Tom**, habría vencido a diez luchadores birmanos seguidos y ganado su libertad. Los historiadores la consideran **una leyenda**, escrita mucho después.',
        'Pero cada **17 de marzo** Tailandia celebra el día del muay thai.' ] },
      { h: '¿Dónde verlo y cuánto cuesta?', min: '2:45', foto: ['IMG_4011', 'Koh Samui.'], p: [
        'En **Chaweng**, en Koh Samui, el estadio **Phetch Buncha** tiene velada los **lunes, miércoles y sábados, desde las 21:00**. Seis combates o más, y no suele empezar puntual.',
        'La entrada normal cuesta **1.500 bahts**; a pie de ring, **2.000**. En las webs de reventa, bastante más: compra en la del estadio o en taquilla. Datos de noviembre de 2026: confírmalos antes de ir.' ] },
      { h: '¿Cómo comportarse en el estadio?', min: '3:10', p: [
        'Llega pronto y busca un buen sitio **frente al ring**. Durante el Wai Khru, **mira y calla**: es un ritual. Y aprende un poco de su historia antes de ir: cambia lo que ves.' ] },
    ],
    ficha: [
      'Estadio **Phetch Buncha** (Chaweng, Koh Samui): veladas los **lunes, miércoles y sábados desde las 21:00**; entradas de 1.500 bahts y 2.000 a pie de ring, en la web del estadio o en taquilla. Confírmalo antes de ir: cambia.',
      'Llega pronto y siéntate frente al ring, no en diagonal.',
      'Durante el Wai Khru, mira y calla.',
    ],
    fuentes: [
      W('Wai khru ram muay (Wikipedia)', 'https://en.wikipedia.org/wiki/Wai_khru_ram_muay'),
      W('Qué es el Wai Kru Ram Muay (Muay Thai Records)', 'https://muaythairecords.com/guides/what-is-the-wai-kru-ram-muay-in-muay-thai'),
      W('Día Nacional del Muay Thai (Yokkao)', 'https://th.yokkao.com/blogs/news/national-muay-thai-day'),
      W('Thai Holiday Guide: estadio Phetchbuncha (Chaweng)', 'https://www.thaiholidayguide.com/surat-thani/koh-samui/phetch-buncha-boxing-stadium'),
      W('Nai Khanom Tom (Bernie Gourley)', 'https://berniegourley.com/tag/nai-khanomtom/'),
      W('The Nation Thailand: las primeras luchadoras en Rajadamnern (2022)', 'https://www.nationthailand.com/life/40018547'),
    ],
    nota: 'Lo de Nai Khanom Tom es leyenda, no historia documentada. Horario y precios de Phetch Buncha comprobados en noviembre de 2026; confírmalos antes de ir. Gracias, Lina: @lina.srk.',
    cierre: 'Este capítulo es para Lola, para cuando vayamos a Tailandia a pelear.',
  },
  // Ep.5 Los moken · guion y fuentes: docs/pueblos-ep5-moken-guion-direccion.md · vídeo: salma marketing/pueblos/moken/ULTIMA
  {
    orden: 160,
    slug: 'tailandia-moken-nomadas-del-mar-surin',
    fecha: '2026-11-01',
    serie: 'Pueblos borrados del mapa',
    cap: 'Episodio 5',
    pais: 'Tailandia',
    redes: { tituloYT: 'Los moken: el pueblo que vivía en el mar · Islas Surin, Tailandia', tituloTT: 'Moken: los nómadas del mar de Tailandia', hashtags: ['#moken', '#tailandia', '#pueblosborradosdelmapa'] },
    titulo: 'Los moken: los nómadas del mar de Andamán',
    resumen: 'Durante siglos, los moken vivieron en barcas entre Tailandia y Birmania. En 2004 se salvaron del tsunami porque reconocieron la ola de sus leyendas. Hoy viven en un poblado fijo y el último kabang de Surin se construyó en 2006.',
    video: 'pueblos-ep5-moken.mp4',
    realidad: 'Capítulo documental: lo cuenta Salma con fotos de Wikimedia Commons, vídeos del tsunami con licencia libre (grabados en Ko Lanta, no en Surin) y sonido de Freesound (autores al final), con fuentes citadas. No es un viaje de Paco.',
    destino: ['tailandia', 'Tailandia'],
    creditosDe: 'salma marketing/pueblos/moken',
    fotos: { portada: 'W4', galeria: [['W25', 'Una anciana moken de Surin.'], ['W27', 'Un poblado moken cerca de Mergui, en Birmania (2004).'], ['W7', 'Una niña moken en Surin.'], ['W22', 'La costa del parque nacional de Surin.'], ['W16', 'El fondo marino de Surin.'], ['W18', 'La bahía de Chong Khad, en Surin.']] },
    cita: { tras: 3, t: 'La gran ola llevaba mucho tiempo sin comerse a nadie y quería volver a probar', de: 'Saleh Kalathalay, moken de Surin (CBS, 60 Minutes)' },
    cifras: [['×2', 'Agudeza bajo el agua de sus niños (2003)'], ['2006', 'El último kabang de Surin'], ['15 oct - 15 may', 'Temporada del parque']],
    // Web Story (stories/<slug>/, scripts/build-stories.js, 8 nov 2026): 5-7 slides, una idea por slide, frases cortas. La última lleva al artículo.
    story: {
      portada: 'W25',
      slides: [
        { foto: 'W25', h: 'Los moken, nómadas del mar', t: 'Durante siglos vivieron en barcas entre Tailandia y Birmania, en el mar de Andamán.', credito: ['Phuket@photographer.net', 'CC BY 2.0'] },
        { foto: 'W2', h: 'Una barca por casa', t: 'El kabang era transporte, cocina, dormitorio y casa. Iban de isla en isla. El último de Surin se construyó en 2006.', credito: ['Ronnakorn Potisuwan', 'CC BY-SA 3.0'] },
        { foto: 'W16', h: 'Ver bajo el agua', t: 'En 2003, un estudio vio que sus niños veían bajo el agua aproximadamente el doble de bien que los niños europeos.', credito: ['Kent Wang', 'CC BY-SA 2.0'] },
        { foto: 'W17', h: 'La ola que se come a la gente', t: 'En 2004 el mar se retiró antes del tsunami. Reconocieron la laboon de sus leyendas y subieron al monte.', credito: ['The Cosmonaut', 'CC BY-SA 2.5 ca'] },
        { foto: 'W5', h: 'Un poblado fijo', t: 'Tras el tsunami los juntaron en un solo poblado, dentro del parque nacional. Sus niños pasan cada vez menos tiempo en el mar.', credito: ['The Cosmonaut', 'CC BY-SA 2.5 ca'] },
        { foto: 'W27', h: 'Sin papeles', t: 'Parte de los moken de Surin sigue sin nacionalidad. En Birmania, los avances se pararon con el golpe de Estado de 2021.', credito: ['LawrieM', 'Public domain'] },
        { foto: 'W19', h: 'Visitar sin molestar', t: 'Si vas, ve con calma, compra su artesanía y pregunta antes de hacer fotos: es su casa.', credito: ['Andromeda8549', 'CC BY-SA 4.0'], salida: 'Ver el documental' },
      ],
    },
    secciones: [
      { h: 'Gente del mar', foto: ['W1', 'El poblado moken de Ao Bon Yai, en Surin (2025).'], p: [
        'Los **moken** son un pueblo austronesio del **archipiélago de Mergui**, unas 800 islas repartidas entre Birmania y Tailandia, y de las **islas Surin**. También viven en la costa tailandesa del mar de Andamán, de Ranong a Krabi. En Birmania los llaman *salone*; en Tailandia, *chao le*, «gente del mar».',
        'Tienen su propia lengua, y los intentos de Tailandia y Birmania por asimilarlos han tenido, según Wikipedia, muy poco éxito.' ] },
      { h: 'Una barca por casa', foto: ['W2', 'Un kabang en la playa de Surin, en 2006.'], p: [
        'En la estación seca vivían en el ***kabang***, una barca que era a la vez transporte, cocina, dormitorio y casa. Iban en grupos de dos a diez familias, de isla en isla, viviendo de lo que daban el mar y el bosque.',
        'El último *kabang* de Surin se construyó en **2006**. Desde 2018 hay un intento de recuperar su construcción.' ] },
      { h: 'Ver bajo el agua', foto: ['W3', 'Niños moken en Surin, en 2006.'], p: [
        'En 2003, un equipo de la Universidad de Lund publicó en *Current Biology* que los niños moken veían bajo el agua **aproximadamente el doble de bien** que los niños europeos. Al bucear estrechaban la pupila (1,96 mm frente a 2,50) y enfocaban al límite de lo que puede el ojo humano.',
        'No parece un don genético: un estudio de 2006 consiguió que niños europeos aprendieran a hacer lo mismo con entrenamiento. La propia investigadora, Anna Gislén, dudaba de que la generación actual lo conserve, porque los niños ya pasan mucho menos tiempo en el mar.' ] },
      { h: 'La ola que se come a la gente', foto: ['W17', 'Marea baja en una playa de Surin.'], p: [
        'El 26 de diciembre de 2004, antes de que llegara el tsunami, el mar se retiró de golpe. Los moken de Surin reconocieron la señal de sus leyendas, la ***laboon***, «la ola que se come a la gente», y subieron al monte.',
        'Cuántos murieron no está claro: unas fuentes dicen que ninguno, el *South China Morning Post* habla de uno y un reportaje de *Himal Southasian* pone en duda la versión de «ninguna víctima». Por eso no damos una cifra.',
        'Las imágenes del tsunami del vídeo no son de Surin: las grabaron Fabio Campo y Alberto Piccinini ese mismo día en Ko Lanta, unos 250 km al sur, en el mismo mar.' ] },
      { h: 'Lo que se está borrando', foto: ['W5', 'El poblado fijo sobre pilotes, dentro del parque nacional.'], p: [
        'Tras el tsunami, las autoridades del parque juntaron los dos poblados de Surin en uno, en la bahía de **Ao Bon Yai**. Hoy viven allí de forma fija, dentro del parque nacional, y sus niños pasan cada vez menos tiempo en el mar.',
        'Cuántos son tampoco está claro: las guías hablan de unas 300 personas en unas 70 casas, una encuesta de la Universidad de Chulalongkorn contó 362 en 2022 y un medio birmano habla de unos 400 en 2026.' ] },
      { h: 'Sin papeles', foto: ['W24', 'Una niña moken en Surin.'], p: [
        'En Tailandia, una parte de los moken de Surin sigue sin nacionalidad, por la lengua, el coste de los trámites y lo difícil que es viajar en el monzón. En Birmania, los avances para darles papeles se pararon con el golpe de Estado de 2021.' ] },
      { h: 'Visitar sin molestar', foto: ['W19', 'La bahía de Chong Khad, en el parque nacional de Surin.'], p: [
        'Hay quien llama al poblado de Surin «un zoo humano» por las excursiones que pasan por allí. Si vas, ve con calma, compra su artesanía y pregunta antes de hacer fotos: es su casa.' ] },
    ],
    ficha: [
      '**Parque nacional de Mu Ko Surin:** abre del 15 de octubre al 15 de mayo (temporada 2026/27: del 15 oct 2026 al 15 may 2027) y puede cerrar antes por el monzón. Desde el 15 de octubre de 2025 la entrada es electrónica: cómprala antes.',
      '**Cómo llegar:** en lancha desde Khura Buri o en excursión desde Khao Lak o Phuket; el poblado moken está en Ko Surin Tai.',
      '**Respeto:** no hay entrada al poblado, pero se agradece que compres su artesanía; sigue al guía del poblado y pide permiso antes de fotografiar a nadie.',
    ],
    nota: 'Datos de noviembre de 2026; fechas y entradas del parque cambian, confírmalas con el Departamento de Parques Nacionales de Tailandia antes de ir.',
    fuentes: [
      W('Wikipedia: Moken', 'https://en.wikipedia.org/wiki/Moken'),
      W('Gislén y otros, Current Biology 2003: visión bajo el agua (Universidad de Lund)', 'https://lup.lub.lu.se/search/publication/310971'),
      W('ScienceAlert: los niños moken y el entrenamiento de 2006', 'https://www.sciencealert.com/these-sea-nomad-children-can-see-underwater-like-dolphins'),
      W('CBS News, 60 Minutes: los moken y la laboon', 'https://www.cbsnews.com/news/sea-gypsies-saw-signs-in-the-waves/'),
      W('South China Morning Post: Troubled water', 'https://www.scmp.com/article/502345/troubled-water'),
      W('Himal Southasian: Riding the wave', 'https://himalmag.com/archives/riding-the-wave'),
      W('Chulalongkorn (CUSRI), 2022: los moken de Surin y la nacionalidad', 'https://cusri.chula.ac.th/?p=6777'),
      W('Cheva-Isarakul y Sperfeldt, Citizenship Studies 2023', 'https://researchers.mq.edu.au/en/publications/citizenship-and-statelessness-among-mobile-maritime-populations-t/'),
      W('Aeon: ¿hay que salvar a los moken de nuestra forma de vida?', 'https://aeon.co/essays/do-thailand-s-sea-gypsies-need-saving-from-our-way-of-life'),
      W('TAT News, 23 oct 2026: reapertura de los parques del Andamán', 'https://www.tatnews.org/2026/10/the-andaman-opens-its-doors-again/'),
      W('Vídeo: «2004 TSUNAMI Thailand (Ko Lanta)», Fabio Campo y Alberto Piccinini, CC BY', 'https://www.youtube.com/watch?v=6PrpsB5AuN8'),
      W('Vídeo: «The 2004 Indonesia Tsunami», simulación de NOAA, CC BY', 'https://www.youtube.com/watch?v=pOcq0S4qNB0'),
      W('Sonido: «Small Waves at the Beach», ultradust, CC BY 4.0', 'https://freesound.org/people/ultradust/sounds/165126/'),
      W('Sonido: «Korean island shore at night», rizzin, CC BY 3.0', 'https://freesound.org/people/rizzin/sounds/400791/'),
    ],
    cierre: 'Próximo episodio: los ainu, el pueblo indígena del norte de Japón.',
  },
  // Largo 16:9 «Tailandia 1» (T3.1/T12) · guion: docs/tailandia-1-preguntas-guion.md (v5) · descripción y capítulos: salma marketing/tailandia-largos/caratulas-y18/ENTREGA/T3.1-descripcion.md
  // YouTube: lun 30 nov 2026 a las 10:00 (poner youtube: '<id>' SOLO cuando sea público). Minutos: los del montaje final (revisar al recibir el vídeo).
  {
    orden: 70,
    slug: 'viajar-a-tailandia-10-dudas',
    formato: '16:9',
    caratula: 'salma marketing/tailandia-largos/caratulas-y18/ENTREGA/T3.1-que-saber-antes-de-ir-caratula.jpg', // Y15; aprobada por Paco el 15 nov 2026
    fecha: '2026-11-30',
    serie: 'Conoce cada país',
    cap: 'Tailandia',
    pais: 'Tailandia',
    titulo: '10 cosas que debes saber antes de viajar a Tailandia', // guion v6.2 (docs/tailandia-1-guion-v6-2.md): esperar vídeo y capítulos nuevos de Vídeo 2
    resumen: 'Las 10 dudas que todo el mundo tiene antes de ir a Tailandia: visado, cuándo ir, si es seguro, cuánto cuesta, la moto, lo que no debes hacer, vacunas, dinero y si elegir el norte o las islas.',
    video: 'viajar-a-tailandia-10-dudas.mp4',
    montaje: 'salma marketing/tailandia-largos/T1', // v12 (15 nov 2026), YouTube yCfScNFFLFA el lun 30 nov: poner youtube: 'yCfScNFFLFA' cuando sea público (T36)
    youtube: 'yCfScNFFLFA', // público desde el 30 nov 2026 (comprobado con oEmbed)
    realidad: 'Basado en el viaje de Paco por Tailandia, de enero a abril de 2026: las fotos son suyas. Los datos prácticos llevan su fuente al final. La imagen de portada está retocada.',
    destino: ['tailandia', 'Tailandia'],
    fotosDe: {
      cm: 'salma marketing/editor/listas/origen/chiang-mai-todo.lst',
      to: 'salma marketing/editor/listas/origen/triangulo-oro.lst',
      pa: 'salma marketing/editor/listas/origen/pai.lst',
      bc: 'salma marketing/editor/listas/origen/ban-rak-thai.lst',
      di: 'salma marketing/editor/listas/origen/doi-inthanon-a.lst',
    },
    fotos: { portada: 'cm014', galeria: [['to13', 'El Templo Blanco de Chiang Rai, todavía en obras.'], ['pa61', 'El valle de Pai desde un mirador.'], ['bc05', 'El lago de Ban Rak Thai, junto a la frontera con Birmania.'], ['di41', 'Doi Inthanon, el techo del país.'], ['cm039', 'Monjes junto al foso de Chiang Mai.'], ['to47', 'El Buda dorado del Triángulo de Oro.']] },
    cifras: [['30', 'Días sin visado'], ['1.864', 'Curvas del bucle'], ['5 min', 'De vídeo']],
    story: {
      portada: 'cm014',
      slides: [
        { foto: 'cm014', h: 'Viajar a Tailandia', t: 'Las 10 dudas de antes de ir, resueltas en cinco minutos.' },
        { foto: 'cm028', h: 'Visado: 30 días', t: 'Con pasaporte español, 30 días sin visado desde el 15 de septiembre de 2026. Y la tarjeta de llegada digital, tres días antes.' },
        { foto: 'cm039', h: 'Cuándo ir', t: 'De noviembre a febrero, la época seca y fresca. De enero a marzo, humo en el norte por las quemas.' },
        { foto: 'pa55', h: 'La moto', t: 'Te la alquilan sin pedirte el carné, pero sin permiso internacional el seguro no te cubre.' },
        { foto: 'di58', h: 'Elefantes, sin montar', t: 'En Chiang Mai hay santuarios donde no se montan ni hacen espectáculos.' },
        { foto: 'to13', h: 'Cuánto cuesta', t: 'La camioneta roja de Chiang Mai, unos 30 bahts. El Templo Blanco subió a 200 bahts en enero de 2026.' },
        { foto: 'bc05', h: '¿Norte o islas?', t: 'Templos, montaña y carretera, o el ring de Koh Samui. Las dos cosas, en el vídeo.', salida: 'Ver el vídeo' },
      ],
    },
    secciones: [
      { h: 'Tres meses en Tailandia', min: '0:00', foto: ['cm014', 'Chiang Mai.'], p: [
        'Tres meses en Tailandia, del ring de una isla a las 1.864 curvas del norte. Antes de ir, todo el mundo tiene las mismas dudas: el visado, el dinero, la moto, si es seguro. Aquí van las respuestas, rápidas y con su fuente.' ] },
      { h: '¿Necesito visado?', min: '0:19', p: [
        'Con **pasaporte español y de turismo, no**. Pero cambió: desde el **15 de septiembre de 2026** son **30 días** sin visado (antes eran 60), con una prórroga de otros 30 en una oficina de Inmigración.',
        'El pasaporte, con **6 meses de validez**. Y un trámite obligatorio: la **tarjeta de llegada digital**, que se rellena por internet en los **tres días antes de entrar**.',
        'Pasarse de fecha cuesta **500 bahts por día** (hasta 20.000) y puede acabar en **deportación**.' ] },
      { h: '¿Cuándo ir?', min: '0:48', foto: ['cm028', 'Un templo del casco antiguo de Chiang Mai.'], p: [
        'La mejor época es la seca y fresca: **de noviembre a febrero**. **De mayo a noviembre llueve**: inundaciones en las ciudades y corrientes fuertes en la costa.',
        'Y un aviso que casi nadie mira: **de enero a marzo el aire empeora mucho**, sobre todo en el norte, cuando se quema el campo.' ] },
      { h: '¿Es seguro?', min: '1:13', p: [
        'Para viajar, sí. Exteriores pide no ir a **tres zonas**: la **frontera con Camboya** (con los pasos por tierra cerrados: a Camboya, en avión), las provincias de **Yala, Pattani y Narathiwat**, en el extremo sur, y la **frontera con Birmania**.',
        'El peligro de verdad es **la carretera**: las muertes por accidente de moto son muy comunes. Y dos timos clásicos: las joyerías con «gangas» para revender en España y las bebidas de un desconocido.',
        'Policía turística: **1155**.' ] },
      { h: '¿Cuánto cuesta?', min: '1:38', foto: ['to13', 'El Templo Blanco de Chiang Rai.'], p: [
        'Moverse por Chiang Mai: la **camioneta roja compartida**, unos **30 bahts** por persona dentro de la ciudad; el precio se acuerda antes de subir. Con la aplicación **Grab** ves el precio antes de pedir el coche.',
        'Lo que sube la cuenta son las **entradas para extranjeros**: **Doi Inthanon**, el techo del país, **300 bahts**; el **Templo Blanco** de Chiang Rai dobló la suya en enero de 2026: **200 bahts**.' ], enlaces: [['Doi Inthanon', '/blog/viajes/tailandia-doi-inthanon'], ['El Triángulo de Oro y el Templo Blanco', '/blog/viajes/tailandia-triangulo-de-oro']] },
      { h: '¿Cómo me muevo?', min: '1:59', p: [
        'En ciudad, **camioneta compartida o Grab**. El **tuk-tuk**, negociando el precio antes de subir. El centro viejo de Chiang Mai es un cuadrado con foso: se cruza andando en **veinticinco minutos**.',
        'En barcos y ferris, mira que haya **chalecos**: muchos van sobrecargados.' ], enlaces: [['Chiang Mai', '/blog/viajes/tailandia-chiang-mai']] },
      { h: '¿Puedo alquilar una moto?', min: '2:22', foto: ['pa55', 'La carretera a Pai.'], p: [
        'Te la alquilan sin pedirte el carné. Y ese es el problema: para conducir hace falta el **permiso internacional**, y con el **carné de coche europeo no se puede llevar moto**. Sin él, si te caes, **el seguro no te cubre**.',
        'Es muy común **dejar el pasaporte como fianza**, pero no es recomendable: si hay un problema, se queda con él quien te alquila. Revisa la moto antes de salir: al devolverla, pueden pedirte dinero por daños que ya estaban.',
        'Paco hizo el norte en moto: **762 curvas** hasta Pai y **1.864** en el bucle de Mae Hong Son. Se conduce **por la izquierda**, y con casco siempre.' ], enlaces: [['762 curvas hasta Pai', '/blog/viajes/tailandia-carretera-a-pai']] },
      { h: '¿Qué no debo hacer?', min: '3:04', foto: ['di58', 'Un elefante en un santuario de Chiang Mai.'], p: [
        '**Vapear**: los cigarrillos electrónicos están **prohibidos**; si te paran, te lo quitan y te multan, y según Exteriores la multa puede llegar a los **1.000 €**. Con las **drogas, cárcel**, también por consumir.',
        'La **marihuana** es otra historia: verás tiendas por todas partes. Desde junio de 2025 hace falta **receta médica**, y en la tienda te la hacen allí mismo. Lo que no se puede es **fumar en la calle**.',
        'En el norte te ofrecerán ver a las «mujeres jirafa». Se llaman **kayán**, y ese nombre se considera despectivo. Huyeron de la guerra de Birmania y muchos siguen **sin ciudadanía**. Si vas, pregunta adónde va el dinero de la entrada y pide permiso antes de hacer una foto.',
        'Si quieres ver **elefantes**, en Chiang Mai hay **santuarios donde no se montan ni hacen espectáculos**. El más conocido es **Elephant Nature Park**, a unos 60 km al norte de la ciudad: se reserva antes por internet.' ], enlaces: [['Los kayán de Ban Rak Thai', '/blog/viajes/tailandia-ban-rak-thai']] },
      { h: 'Vacunas, agua y seguro', min: '4:00', p: [
        'Viajando desde España, **ninguna vacuna es obligatoria**. Exteriores recomienda **hepatitis A y B, tétanos, rabia y encefalitis japonesa**: pregunta con tiempo en un centro de vacunación internacional.',
        'El agua, **embotellada**. En época de lluvias hay **dengue**: con fiebre, al médico, y sin aspirina. Y **seguro de viaje**: la Seguridad Social no te cubre allí.' ] },
      { h: 'Dinero y cajeros', min: '4:24', p: [
        'La moneda es el **baht**. Hay cajeros por todas partes y funcionan con tarjeta española. Pero van **al revés** que en España: **primero te dan el dinero y después sale la tarjeta**. Espérala: si te olvidas, el cajero se la traga.',
        'Cuidado con pagar con tarjeta en discotecas y clubes de Bangkok y Chiang Mai: hay **fraudes y extorsiones**.' ] },
      { h: '¿Norte o islas?', min: '4:46', foto: ['bc05', 'El lago de Ban Rak Thai.'], p: [
        'El **norte** es templos, montaña y carretera: Chiang Mai, la «ciudad nueva» de 1296; el Templo Blanco de Chiang Rai, en obras desde 1997; y el Triángulo de Oro, donde se tocan tres países.',
        'La **isla** es otra cosa. En Koh Samui, una luchadora alemana se para en cada esquina del ring antes de su pelea: el **Wai Khru**, el saludo al maestro. Las dos historias tienen su vídeo: el norte en moto, el 8 de diciembre, y el muay thai, el 10.' ], enlaces: [['Muay thai en Koh Samui', '/blog/viajes/tailandia-muay-thai-ko-samui'], ['Tailandia: qué ver', '/destinos/tailandia.html']] },
    ],
    nota: 'Datos de noviembre de 2026 (Exteriores, recomendaciones vigentes a 14 de noviembre); confírmalos siempre en fuentes oficiales antes de viajar. Lo de los cajeros, la marihuana en tiendas y el pasaporte de fianza es lo que vio Paco en su viaje (enero-abril de 2026).',
    fuentes: [
      W('Ministerio de Asuntos Exteriores: recomendaciones de viaje a Tailandia', 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Tailandia'),
      W('Khaosod English: el Templo Blanco dobla su entrada (2026)', 'https://www.khaosodenglish.com/tourism/2025/11/10/chiang-rais-white-temple-doubles-admission-fee-for-foreign-tourists/'),
    ],
    cierre: 'Sigue con la serie del viaje: Chiang Mai, el Triángulo de Oro, la carretera a Pai, Ban Rak Thai, Doi Inthanon y el muay thai de Koh Samui.',
  },
  // Short 9:16 · T33 · montaje: salma marketing/pueblos/mlabri (ULTIMA) · expediente: docs/mlabri-expediente.md · textos: pueblos/mlabri/textos-youtube.txt
  // YouTube y TikTok mar 24 nov 2026 (T36: cada vídeo con su entrada). Los shorts llevan su vídeo propio en la entrada.
  {
    orden: 165,
    slug: 'mlabri-los-espiritus-de-las-hojas-amarillas',
    fecha: '2026-11-24',
    serie: 'Pueblos borrados del mapa',
    cap: 'Tailandia',
    pais: 'Tailandia',
    titulo: 'Mlabri, los espíritus de las hojas amarillas',
    resumen: 'En el norte de Tailandia a los mlabri los llaman «Phi Tong Luang», los espíritus de las hojas amarillas: cuando las hojas de sus refugios amarilleaban, se iban. Su ADN y una leyenda de sus vecinos cuentan la misma historia.',
    video: 'pueblos-mlabri.mp4',
    realidad: 'Capítulo documental narrado por Salma con fotos de Wikimedia Commons y vídeo con licencia libre (autores al final). No hemos estado en sus aldeas: cada dato sale de las fuentes que citamos.',
    creditosDe: 'salma marketing/pueblos/mlabri',
    creditosIntro: 'Fotos de Wikimedia Commons y vídeo con licencia libre. Gracias a sus autores:',
    creditosExtra: [
      ['Vídeo: BN SAOLAO, visitas a los mlabri en Laos y a la aldea de Huai Lu, Nan (2023-2024)', 'CC BY', 'https://www.youtube.com/@BNSAOLAO'],
    ],
    fotos: { portada: 'C1-grupo-mlabri.png', galeria: [
      ['C2-refugio-museo-1.jpg', 'Un refugio mlabri de hojas, reconstruido en un museo de pueblos del norte de Tailandia.'],
      ['C3-refugio-museo-2.jpg', 'Otro refugio de hojas en el mismo museo.'],
      ['C5-doi-phu-kha-montes.jpg', 'Las montañas de Doi Phu Kha, en la provincia de Nan.'],
      ['C7-rio-nan.jpg', 'El río Nan.'],
      ['C9-chaloem-phra-kiat-nan.jpg', 'El distrito de Chaloem Phra Kiat, en Nan.'],
      ['C6-doi-phu-kha-cima.jpg', 'La cima de Doi Phu Kha.'],
    ] },
    cifras: [['58 de 58', 'Muestras de ADN materno idénticas'], ['356', 'Mlabri en Tailandia (recuento de 2010)'], ['500-800', 'Años desde su origen, según el estudio']],
    story: {
      portada: 'C2-refugio-museo-1.jpg',
      slides: [
        { foto: 'C2-refugio-museo-1.jpg', h: 'Los espíritus de las hojas amarillas', t: 'Así llaman a los mlabri en el norte de Tailandia: cuando las hojas de sus refugios amarilleaban, se iban.', credito: ['FredTC', 'CC BY-SA 4.0'] },
        { foto: 'C1-grupo-mlabri.png', h: '58 de 58', t: 'En 2005, el genetista Hiroki Oota analizó el ADN materno de 58 mlabri. Las 58 secuencias eran idénticas.', credito: ['Takafumi Ishida', 'CC BY 2.5'] },
        { foto: 'C4-grafico-fundadoras.png', h: '¿Una sola mujer?', t: 'Según el estudio, el pueblo se fundó hace unos 500-800 años con no más de dos mujeres, quizá solo una.', credito: ['Oota y otros, PLoS Biology', 'CC BY 2.5'] },
        { foto: 'C8-rio-nan-2.jpg', h: 'La leyenda', t: 'Sus vecinos, los tin, cuentan que una aldea echó río abajo a dos niños en una balsa. De ellos vendrían los mlabri.', credito: ['Ellnik', 'CC BY-SA 3.0'] },
        { foto: 'C5-doi-phu-kha-montes.jpg', h: 'De vuelta a la selva', t: 'Según el mismo estudio, sus antepasados probablemente eran agricultores y volvieron a vivir de la caza y la recolección.', credito: ['Takeaway', 'CC BY-SA 3.0'] },
        { foto: 'C9-chaloem-phra-kiat-nan.jpg', h: 'Hoy', t: 'En 2010 eran 356 en Tailandia, en aldeas de Nan y Phrae. Muchos trabajan de jornaleros para sus vecinos hmong.', credito: ['Takeaway', 'CC BY-SA 3.0'], salida: 'Leer la historia completa' },
      ],
    },
    secciones: [
      { h: 'Los espíritus de las hojas amarillas', foto: ['C2-refugio-museo-1.jpg', 'Un refugio mlabri de hojas, reconstruido en un museo de pueblos del norte de Tailandia.'], p: [
        'En el norte de Tailandia, a los **mlabri** los llaman ***Phi Tong Luang***, «los espíritus de las hojas amarillas». Vivían en el bosque, en refugios de hojas, y cuando las hojas amarilleaban se iban a otro sitio: solo se encontraba el refugio vacío.',
      ] },
      { h: 'Lo que dice su ADN', foto: ['C4-grafico-fundadoras.png', 'Gráfico del estudio de 2005: cuántas fundadoras explican que no haya diversidad en el ADN materno.'], p: [
        'En **2005**, el equipo del genetista **Hiroki Oota** analizó el ADN mitocondrial, el que se hereda de la madre, de **58 mlabri**. Las 58 secuencias eran **idénticas**.',
        'Según el estudio (*PLoS Biology*), el pueblo se fundó hace unos **500-800 años** con «no más de dos mujeres… quizá solo una». Por eso en el vídeo es un «quizá»: el antropólogo Tony Waters discutió en la misma revista cómo se interpretaban esos datos.',
      ] },
      { h: 'La leyenda de los tin', foto: ['C8-rio-nan-2.jpg', 'El río Nan.'], p: [
        'Sus vecinos, los **tin**, ya lo contaban: hace siglos, una de sus aldeas echó río abajo a dos niños en una balsa. Sobrevivieron en la selva y de ellos vendrían los mlabri. El estudio de 2005 dice que la leyenda se parece de forma llamativa a lo que muestran los genes.',
        'Y añade algo más: sus antepasados probablemente eran **agricultores** y pasaron a vivir de la caza y la recolección. Los genetistas lo llaman «reversión cultural».',
      ] },
      { h: 'Los mlabri hoy', foto: ['C1-grupo-mlabri.png', 'Un grupo de mlabri.'], p: [
        'En el recuento de **2010** eran **356** en Tailandia: 238 en la provincia de Nan y 118 en la de Phrae. No hay un censo posterior. Muchos trabajan de jornaleros para sus vecinos hmong (Sakkarin Na Nan, *Senri Ethnological Studies*, 2016).',
        'Las aldeas mlabri están en Nan y Phrae. A una aldea se entra con permiso de la comunidad, y antes de fotografiar a nadie se pide permiso.',
      ], enlaces: [['Tailandia', '/destinos/tailandia.html']] },
    ],
    cierre: 'Datos de noviembre de 2026: confírmalos antes de ir.',
    nota: 'Datos revisados en noviembre de 2026. Que todos desciendan de una sola mujer es una posibilidad que plantea el estudio de 2005, no un hecho cerrado. La cifra de 356 es de 2010: no hay un recuento posterior.',
    fuentes: [
      W('Oota y otros: «Recent Origin and Cultural Reversion of a Hunter–Gatherer Group», PLoS Biology (2005)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1044832'),
      W('Waters: comentario en PLoS Biology (2005)', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1187857/'),
      W('Wikipedia: mlabri', 'https://en.wikipedia.org/wiki/Mlabri_people'),
      W('Asian Geographic: «Spirits of the Yellow Leaves»', 'https://asiangeo.com/culture_and_people/spirits-of-the-yellow-leaves'),
      W('Chiang Mai City Life: los mlabri', 'https://www.chiangmaicitylife.com/clg/our-city/mlabri-the-resilient-nnes/'),
    ],
  },
  // Largo 16:9 «Tailandia 2» (T3.2) · montaje: salma marketing/tailandia-largos/T2 (v3, ULTIMA) · textos: tailandia-largos/T3.2-textos-finales.md · guion: docs/tailandia-2-norte-en-moto-guion.md
  // YouTube tToGJVR1VFE, lun 7 dic 2026 a las 10:00: poner youtube: 'tToGJVR1VFE' SOLO cuando sea público (T36). Fotos de Paco (fotosDe), sin autor.
  {
    orden: 75,
    slug: 'asi-es-el-norte-de-tailandia-en-moto',
    formato: '16:9',
    caratula: 'salma marketing/tailandia-largos/caratulas-y18/ENTREGA/T3.2-norte-en-moto-caratula.jpg', // Y15
    fecha: '2026-12-07',
    serie: 'Conoce cada país',
    cap: 'Tailandia',
    pais: 'Tailandia',
    titulo: 'Así es el norte de Tailandia en moto: Chiang Mai y Pai',
    resumen: 'El bucle de Mae Hong Son en moto: unos 600 kilómetros de montaña y 1.864 curvas pegados a la frontera con Birmania, de Chiang Mai a Chiang Mai. Lo recorrimos entero en seis días, y aquí va todo lo que necesitas saber antes de arrancar.',
    video: 'tailandia-norte-en-moto.mp4',
    montaje: 'salma marketing/tailandia-largos/T2',
    fotosDe: {
      cm: 'salma marketing/editor/listas/origen/chiang-mai-todo.lst',
      pa: 'salma marketing/editor/listas/origen/pai.lst',
      bc: 'salma marketing/editor/listas/origen/ban-rak-thai.lst',
      ky: 'salma marketing/editor/listas/origen/kayan-canon-feb7.lst',
      di: 'salma marketing/editor/listas/origen/doi-inthanon-a.lst',
    },
    fotos: { portada: 'pa55', galeria: [
      ['pa06', 'Más curvas, entre pinos, camino de Pai.'],
      ['pa61', 'El valle de Pai desde un mirador.'],
      ['pa68', 'Farolillos al caer la noche en Pai.'],
      ['bc05', 'El lago de Ban Rak Thai, junto a la frontera con Birmania.'],
      ['di03', 'Valles del bucle de Mae Hong Son.'],
      ['di17', 'Atardecer sobre el río.'],
    ] },
    cifras: [['1.864', 'Curvas del bucle'], ['600 km', 'De montaña'], ['6 días', 'Para hacerlo entero']],
    story: {
      portada: 'pa55',
      slides: [
        { foto: 'pa55', h: '1.864 curvas', t: 'El bucle de Mae Hong Son: seis días en moto por el norte de Tailandia, pegados a la frontera con Birmania.' },
        { foto: 'cm014', h: '¿Cuántos días?', t: 'Cuatro, como mínimo. Con cinco o seis te da tiempo a desviarte.' },
        { foto: 'pa06', h: 'Los papeles', t: 'Hace falta el permiso internacional: el carné de coche europeo no vale para moto. Sin él, el seguro puede no cubrirte.' },
        { foto: 'pa61', h: '762 curvas hasta Pai', t: 'Un pueblo en un valle, con herencia shan y tailandesa, y una calle que de noche se llena de puestos.' },
        { foto: 'bc05', h: 'Un pueblo chino', t: 'Ban Rak Thai lo levantaron soldados chinos nacionalistas que salieron de China en 1949.' },
        { foto: 'di03', h: 'El techo de Tailandia', t: 'Doi Inthanon, 2.565 metros. La entrada cuesta 300 bahts por extranjero.' },
        { foto: 'di17', h: 'Cuándo ir', t: 'Noviembre y diciembre. De mayo a noviembre llueve, y de enero a marzo el aire empeora por la quema del campo.', salida: 'Ver el vídeo' },
      ],
    },
    secciones: [
      { h: '1.864 curvas en moto', min: '0:00', foto: ['pa55', 'La carretera a Pai.'], p: [
        'Mil ochocientas sesenta y cuatro curvas, seis días, una moto y un pueblo chino en mitad de Tailandia. Es el **bucle de Mae Hong Son**, una de las rutas en moto más famosas del país. Lo hicimos entero.',
      ] },
      { h: '¿Qué es el bucle de Mae Hong Son?', min: '0:18', foto: ['cm014', 'Chiang Mai.'], p: [
        'Unos **600 kilómetros** de montaña, pegados a la frontera con Birmania. Es un circuito: sale de **Chiang Mai** y vuelve a Chiang Mai por dos carreteras, la **1095** y la **108**, pasando por Pai, Mae Hong Son y Mae Sariang. Y empieza en una ciudad con foso: Chiang Mai, fundada en 1296.',
      ], enlaces: [['Chiang Mai', '/blog/viajes/tailandia-chiang-mai']] },
      { h: '¿Cuántos días hacen falta?', min: '0:42', p: [
        '**Cuatro, como mínimo.** Con cinco o seis te da tiempo a desviarte. Nosotros tardamos seis: Pai, el lago de Ban Rak Thai, Mae Sariang y la subida al techo del país.',
      ] },
      { h: '¿Qué carné hace falta?', min: '1:00', foto: ['pa56', 'Casco puesto, y a seguir.'], p: [
        'Para conducir hace falta el **permiso internacional**, porque el carné de coche europeo **no vale para moto**. Sin él, si tienes un percance, el seguro puede no cubrirte.',
        'Alquila en una tienda seria de Chiang Mai: hay muchas. Mejor no dejar el pasaporte de fianza, y haz fotos a la moto antes de salir.',
      ] },
      { h: '¿Cómo son las curvas?', min: '1:31', foto: ['pa06', 'Curvas entre pinos, camino de Pai.'], p: [
        '**762 curvas** en poco más de cien kilómetros, y eso solo hasta Pai. Se disfruta sin prisa: en Tailandia, donde más cuidado hay que tener es en la carretera. Por la izquierda, con casco y calzado cerrado, y atención a la grava y la arena en las curvas, sobre todo si llueve.',
      ], enlaces: [['La carretera a Pai', '/blog/viajes/tailandia-carretera-a-pai']] },
      { h: '¿Qué hay en Pai?', min: '1:57', foto: ['pa68', 'Farolillos al caer la noche en Pai.'], p: [
        '**Pai** es un pueblo pequeño en un valle, con herencia shan y tailandesa. De noche, su calle peatonal se llena de puestos de comida, artesanía y música. De día, el cañón: un precipicio con vistas.',
        'Y la carretera que te lleva hasta allí la abrió como pista de tierra el ejército japonés en la Segunda Guerra Mundial, camino de Birmania.',
      ] },
      { h: 'Ban Rak Thai, un pueblo chino', min: '2:26', foto: ['bc05', 'El lago de Ban Rak Thai.'], p: [
        'Farolillos rojos, tejados chinos y plantaciones de té junto a un lago entre montañas, al norte de Mae Hong Son. **Ban Rak Thai** lo levantaron soldados chinos nacionalistas que salieron de China tras perder la guerra civil, en **1949**, y vivieron años a caballo de la frontera con Birmania. El pueblo no tuvo nombre tailandés hasta los años ochenta.',
        'A las siete de la mañana, el lago es niebla, barcas y monjes pidiendo limosna.',
      ], enlaces: [['Ban Rak Thai y los kayán', '/blog/viajes/tailandia-ban-rak-thai']] },
      { h: '¿Y los kayán?', min: '3:04', p: [
        'A veces los anuncian como «mujeres jirafa», un nombre que se considera despectivo. Se llaman **kayán** y huyeron de la guerra en el este de Birmania; muchos siguen sin ciudadanía en ningún país.',
        'Se puede ir por libre: a nosotros no nos cobraron nada. Si vas con agencia, pregunta cuánto llega a la aldea, y pide permiso antes de cada foto. Y antes de ir, mira la ficha de Exteriores: pide no acercarse a la frontera con Birmania.',
      ] },
      { h: 'Khun Yuam y Doi Inthanon', min: '3:50', foto: ['di03', 'Valles del bucle de Mae Hong Son.'], p: [
        'Bajando hacia el sur, en **Khun Yuam**, un museo pequeño recuerda a los soldados japoneses que pasaron por allí hacia Birmania en la Segunda Guerra Mundial, y a los que volvieron en retirada.',
        'Y al final, el techo de Tailandia: **Doi Inthanon**, 2.565 metros. Lleva el nombre de Inthawichayanon, uno de los últimos reyes de Chiang Mai, y sus cenizas están en la cumbre. La entrada cuesta **300 bahts** por extranjero adulto. Por el camino hay santuarios de elefantes: los buenos, sin montar y sin espectáculos.',
      ], enlaces: [['Doi Inthanon', '/blog/viajes/tailandia-doi-inthanon']] },
      { h: '¿Cuándo ir?', min: '4:27', foto: ['di17', 'Atardecer sobre el río.'], p: [
        'De mayo a noviembre llueve, y en moto se nota. De noviembre a febrero es seco y fresco, pero de enero a marzo el aire del norte empeora mucho por la quema del campo. Lo mejor: **noviembre y diciembre**.',
        'Último consejo: llena el depósito en Mae Hong Son. En algunos tramos hay pocas gasolineras.',
      ], enlaces: [['Tailandia', '/destinos/tailandia.html']] },
    ],
    cierre: 'Datos de noviembre de 2026: confírmalos siempre en fuentes oficiales antes de ir.',
    nota: 'Datos revisados en noviembre de 2026. Ruta, días, curvas y consejos salen de nuestro viaje; los papeles, la época y los precios, de las fuentes que citamos.',
    fuentes: [
      W('Ministerio de Asuntos Exteriores de España: recomendaciones de viaje a Tailandia', 'https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Tailandia'),
      W('Wikivoyage: el bucle de Mae Hong Son', 'https://en.wikivoyage.org/wiki/Mae_Hong_Son_Loop'),
      W('Wikivoyage: Ban Rak Thai', 'https://en.wikivoyage.org/wiki/Ban_Rak_Thai'),
    ],
  },
];
