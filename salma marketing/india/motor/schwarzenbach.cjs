// VIAJEROS DEL MUNDO · 4 · Annemarie Schwarzenbach — 29 nov 2026, 🎬 Vídeo.
// Guion de dirección v2 (docs/schwarzenbach-guion-direccion.md, «Texto que va a la voz»), aprobado por Paco: «Sí, genera» (29 nov). Datos: pueblos/schwarzenbach/expediente.md.
// Título «Mujeres viajeras: en un FORD de Ginebra a Kabul 🇨🇭» y carátula color 1 («…HUÍA DE LA MORFINA Y ACABÓ EN KABUL»), elegidos por Paco el 29 nov.
// Fotos: Annemarie Schwarzenbach, dominio público (Biblioteca Nacional Suiza), salvo forrer.jpg (Anita Forrer 1938, CC BY-SA 3.0) y S01 (fotógrafo desconocido, dominio público).
// Runway (herramientas/runway-sch.cjs): solo movimiento en fotos reales + el retrato en color (RECREACIÓN).
const { build } = require('./motor.cjs');
const { SALMA_DOC } = require('./voces.cjs');
const B = 'C:/Users/User/Desktop/salma/salma marketing/pueblos/schwarzenbach';
const R = n => `FILE:${B}/recreaciones/${n}.mp4`, M = n => `FILE:${B}/mapas/${n}.mp4`;
const F = n => `FILE:${B}/fotos/${n}.jpg`, FORRER = `FILE:${B}/caratula/forrer.jpg`, REAL = { real: true };
const VIENTO = (db, ss = 0) => ({ src: 'SFX_viento-libre', ss, db });
const NOCHE = (db, ss = 0) => ({ src: 'SFX_noche-calma', ss, db });
const TT = process.env.TIKTOK === '1';
const SALMA_C = { ...SALMA_DOC, vs: { stability: 0.0, similarity_boost: 1.0 } }; // voz C de la serie (Paco, 26 nov)
const MUS = (de, a, ss, db = -1) => ({ de: { b: de }, a, ss, db, fi: 1.2, fo: 1.5, voz: 1 });
const S = b => ({ who: 'salma', scene: true, sceneEnd: true, ...b });
const cfg = {
  titulo: 'VIAJEROS DEL MUNDO · 4',
  id: 'viajeros-4-schwarzenbach-v1' + (TT ? '-tiktok' : ''),
  fecha: '2026-12-09', fechaTikTok: '2026-12-09', // Paco, 30 nov: «Sí, miércoles 9» (YouTube 16:00, TikTok 18:00)
  nombre: ['Annemarie Schwarzenbach'],
  out: B + '/salida', fotosSerie: B + '/fotos', ultima: B + (TT ? '/ULTIMA-tiktok' : '/ULTIMA'), ultimaNombre: 'mujeres-viajeras-en-un-ford-de-ginebra-a-kabul',
  look: 'portra', counter: 'RECREACIÓN',
  portada: { png: B + '/caratula/schwarzenbach-caratula-color1.png' },
  voices: { salma: SALMA_C }, voiceDb: { salma: -25 },
  musica: { src: 'SFX_fading-shoreline', ratio: 6, trozos: [MUS('ella', { b: 'serie', finB: 1 }, 2), MUS('origen', { b: 'salida', fin: 1, off: 0.6 }, 40), MUS('calor', { b: 'fotos', fin: 1, off: 0.6 }, 80), MUS('hoy', { b: 'pregunta-final', fin: 1, off: 0.6 }, 130)] }, // S5: Paco, «falta musica» y «NO SE OYE LA MUSICA» (30 nov): bosque-invierno era casi un ambiente; pasa a fading-shoreline con el nivel de los wodaabe; sin música en Sofía, Kabul y el telegrama (N14-4)
  cardSecs: 3.5, kb: 0.8, seguir: { activo: true, texto: 'GUÁRDALO Y COMPÁRTELO', seg: 20 },
  cardP1: 3.5, card: TT ? { l1: 'VIAJEROS DEL MUNDO', l2: 'SÍGUEME PARA MÁS', l3: '', l4: '', l5: '' } : { l1: 'VIAJEROS DEL MUNDO', l2: 'SUSCRÍBETE AL CANAL', l3: '', l4: '', l5: '' },
  descartes: {
    N10: 'serie «Viajeros del mundo» en formato de ~2 min, como los capítulos 2 y 3 (excepción de Paco para la serie; guion de ~2:15 aprobado con «Sí, genera», 29 nov)',
    M14: 'short (N10 con excepción): tarjeta de short de 3,5 s',
    M16: 'shorts sin clip de la app (18 nov)',
    M7: 'el mapa animado va como bloque propio (formato de la serie)',
    G2: 'biografía (G4, guion v3 de Paco 30 nov): se presenta a Annemarie con su nombre sobre su cara en la primera frase',
  },
  blocks: [
    // ── GANCHO v3 (G4: quién es, contraste, lo increíble, pregunta). Paco, 30 nov: «el guion es una puta mierda… no tiene gancho» → «SI, GRABALO Y MONTA» ──
    S({ id: 'quien', pico: true, pause: 0.2, amb: NOCHE(-34),
      text: 'Esta mujer se llama Annemarie Schwarzenbach. Parece una actriz de cine, ¿verdad? Pues en 1939 cruzó media Asia en un Ford, de Suiza a Afganistán… enganchada a la morfina.',
      voz: 'Esta mujer se llama Anemarí Shvártsenbaj. Parece una actriz de cine, ¿verdad? Pues en 1939 cruzó media Asia en un Ford, de Suiza a Afganistán… enganchada a la morfina.',
      subPartes: [['Esta mujer se llama', 'Annemarie Schwarzenbach.'], ['Parece una actriz de cine,', '¿verdad?'], ['Pues en 1939 cruzó media Asia', 'en un Ford,'], ['de Suiza a Afganistán…'], ['enganchada a la morfina.']],
      en: ['This woman is called Annemarie Schwarzenbach.', 'She looks like a film star, doesn’t she?', 'Well, in 1939 she crossed half of Asia in a Ford, from Switzerland to Afghanistan…', 'hooked on morphine.'],
      shots: [{ a: R('r-retrato'), sc: 'PM', etiqueta: 'RECREACIÓN' }, { ...REAL, a: FORRER, sc: 'PM', from: 'Parece', rotulo: 'ANNEMARIE · 1938 · FOTO: ANITA FORRER' }, { ...REAL, a: FORRER, sc: 'GP', from: '1939' }, { a: R('r-ford-montana'), sc: 'GP', from: 'media', etiqueta: 'RECREACIÓN' }, { ...REAL, a: F('S01'), sc: 'PM', from: 'de Suiza', rotulo: 'AFGANISTÁN · 1939' }, { ...REAL, a: FORRER, sc: 'PP', from: 'enganchada' }] }),
    S({ id: 'ella', pause: 0.4, amb: VIENTO(-30, 6),
      text: 'Con ella iba otra suiza, Ella Maillart, que se la llevó para intentar salvarla. ¿Lo consiguió?',
      voz: 'Con ella iba otra suiza, Ella Mayar, que se la llevó para intentar salvarla. ¿Lo consiguió?',
      subPartes: [['Con ella iba otra suiza,', 'Ella Maillart,'], ['que se la llevó', 'para intentar salvarla.'], ['¿Lo consiguió?']],
      en: ['With her went another Swiss woman, Ella Maillart, who took her along to try to save her.', 'Did she manage it?'],
      shots: [{ ...REAL, a: F('S03'), sc: 'PM', rotulo: 'ELLA MAILLART · 1939' }, { ...REAL, a: F('S04'), sc: 'GP', from: 'Maillart' }, { ...REAL, a: F('S05'), sc: 'GP', from: 'que se' }, { a: R('r-ford-torkham'), sc: 'PM', from: '¿Lo', etiqueta: 'RECREACIÓN' }] }),
    S({ id: 'serie', sinCounter: true, pause: 6.0, amb: VIENTO(-34, 12),
      text: 'Viajeros del mundo. Capítulo cuatro.',
      en: ['Travellers of the world.', 'Chapter four.'],
      shots: [{ ...REAL, a: F('S35'), sc: 'GP' }, { ...REAL, a: F('S32'), sc: 'GP', from: 'Capítulo', asombro: true }] }),
    { id: 'mapa', video: `${B}/mapas/viaje.mp4`, fixed: 3.2, amb: VIENTO(-28, 16) },
    // ── QUIÉN ERA ──
    S({ id: 'origen', cambioTono: true, emocion: 'calida', pause: 0.3, amb: NOCHE(-36, 3),
      text: 'Era hija de una familia rica de Zúrich, doctora en Historia a los 23 años, escritora y fotógrafa. Ese mismo año, en Berlín, probó la morfina.',
      subPartes: [['Era hija de una familia rica', 'de Zúrich,'], ['doctora en Historia', 'a los 23 años,'], ['escritora y fotógrafa.'], ['Ese mismo año, en Berlín,', 'probó la morfina.']],
      en: ['She was the daughter of a wealthy Zurich family, a doctor of History at 23, a writer and photographer.', 'That same year, in Berlin, she tried morphine.'],
      cifra: { word: 'Berlín', text: '1931', sub: '', dur: 1.4, size: 130, retraso: 0.1, y: 300 },
      shots: [{ ...REAL, a: F('P4'), sc: 'GP', rotulo: 'MALANS · SUIZA · 1938' }, { ...REAL, a: F('P3'), sc: 'PM', from: 'doctora', rotulo: 'DÜBENDORF · SUIZA' }, { ...REAL, a: F('P1'), sc: 'PM', from: 'escritora' }, { ...REAL, a: F('P1'), sc: 'PP', from: 'Ese mismo' }] }),
    S({ id: 'salida', pause: 0.3, amb: VIENTO(-34, 20),
      text: 'Salieron de Ginebra el 6 de junio de 1939, tres meses antes de la Segunda Guerra Mundial.',
      subPartes: [['Salieron de Ginebra', 'el 6 de junio de 1939,'], ['tres meses antes', 'de la Segunda Guerra Mundial.']],
      en: ['They left Geneva on 6 June 1939, three months before the Second World War.'],
      cifra: { word: 'junio', text: 'GINEBRA → KABUL', sub: '1939', dur: 1.6, size: 110, retraso: 0.2, y: 300 },
      shots: [{ ...REAL, a: 'FILE:'+B+'/recortes/S39-izq.jpg', sc: 'GP', rotulo: 'PASO DEL SIMPLON · SUIZA · JUNIO DE 1939' }, { ...REAL, a: 'FILE:'+B+'/recortes/S39-izq.jpg', sc: 'PM', from: 'de 1939' }, { ...REAL, a: 'FILE:'+B+'/recortes/S18-v.jpg', sc: 'GP', from: 'tres meses' }] }),
    S({ id: 'sofia', datoFuerte: true, emocion: 'fria', pause: 0.5, amb: NOCHE(-34, 1),
      text: 'Al cuarto día, en Sofía, cuenta Maillart, encontró en el suelo del baño una ampolla vacía. Annemarie había vuelto a caer.',
      voz: 'Al cuarto día, en Sofía, cuenta Mayar, encontró en el suelo del baño una ampolla vacía. Anemarí había vuelto a caer.',
      subPartes: [['Al cuarto día, en Sofía,', 'cuenta Maillart,'], ['encontró en el suelo del baño', 'una ampolla vacía.'], ['Annemarie había vuelto a caer.']],
      en: ['On the fourth day, in Sofia, Maillart says, she found an empty ampoule on the bathroom floor.', 'Annemarie had relapsed.'],
      shots: [{ ...REAL, a: F('S41'), sc: 'GP', rotulo: 'SOFÍA · JUNIO DE 1939' }, { ...REAL, a: F('S41'), sc: 'PM', from: 'cuenta' }, { ...REAL, a: F('S40'), sc: 'GP', from: 'encontró' }, { ...REAL, a: F('S40'), sc: 'PM', from: 'una ampolla' }, { a: R('r-retrato'), sc: 'PM', from: 'Annemarie', ss: 0.5 }] }),
    S({ id: 'calor', pause: 0.4, amb: VIENTO(-28, 26),
      text: 'En el norte de Afganistán, cuenta Maillart, el suelo del coche quemaba tanto que tuvo que subir los pies al asiento. Reventó una rueda… y la de repuesto también estaba pinchada.',
      voz: 'En el norte de Afganistán, cuenta Mayar, el suelo del coche quemaba tanto que tuvo que subir los pies al asiento. Reventó una rueda… y la de repuesto también estaba pinchada.',
      subPartes: [['En el norte de Afganistán,', 'cuenta Maillart,'], ['el suelo del coche quemaba tanto'], ['que tuvo que subir', 'los pies al asiento.'], ['Reventó una rueda…'], ['y la de repuesto', 'también estaba pinchada.']],
      en: ['In northern Afghanistan, Maillart says, the floor of the car was so hot she had to put her feet up on the seat.', 'A tyre burst…', 'and the spare was flat too.'],
      shots: [{ ...REAL, a: F('S30'), sc: 'GP', rotulo: 'NORTE DE AFGANISTÁN · 1939' }, { ...REAL, a: F('S30'), sc: 'PM', from: 'el suelo' }, { ...REAL, a: F('S22'), sc: 'GP', from: 'que tuvo', rotulo: 'TASHKURGAN · 1939' }, { ...REAL, a: F('S15'), sc: 'GP', from: 'Reventó' }, { ...REAL, a: F('S15'), sc: 'PM', from: 'y la' }] }),
    S({ id: 'fotos', cambioTono: true, emocion: 'calida', pause: 0.3, amb: VIENTO(-34, 32),
      text: 'Annemarie lo fotografió todo: el Buda gigante de Bamiyán, que los talibanes volaron en 2001.',
      voz: 'Anemarí lo fotografió todo: el Buda gigante de Bamiyán, que los talibanes volaron en 2001.',
      subPartes: [['Annemarie lo fotografió todo:'], ['el Buda gigante de Bamiyán,'], ['que los talibanes volaron en 2001.']],
      en: ['Annemarie photographed everything: the giant Buddha of Bamiyan, which the Taliban blew up in 2001.'],
      shots: [{ ...REAL, a: F('S19'), sc: 'GP', rotulo: 'BAMIYÁN · 1939 · FOTO: ANNEMARIE' }, { ...REAL, a: F('S33'), sc: 'GP', from: 'el Buda' }, { ...REAL, a: F('S33'), sc: 'PP', from: 'que los' }] }),
    S({ id: 'kabul', datoFuerte: true, emocion: 'fria', pause: 0.5, amb: NOCHE(-34, 4),
      text: 'A finales de agosto llegaron a Kabul. Días después estalló la guerra. Según Maillart, Annemarie le dio la jeringuilla: «Este viaje me ha liberado de la droga». No era verdad.',
      voz: 'A finales de agosto llegaron a Kabul. Días después estalló la guerra. Según Mayar, Anemarí le dio la jeringuilla: «Este viaje me ha liberado de la droga». No era verdad.',
      subPartes: [['A finales de agosto', 'llegaron a Kabul.'], ['Días después estalló la guerra.'], ['Según Maillart,', 'Annemarie le dio la jeringuilla:'], ['«Este viaje me ha liberado', 'de la droga».'], ['No era verdad.']],
      en: ['At the end of August they reached Kabul.', 'Days later the war broke out.', 'According to Maillart, Annemarie handed her the syringe: “This journey has freed me from the drug.”', 'It was not true.'],
      shots: [{ ...REAL, a: F('S20'), sc: 'GP', rotulo: 'KABUL · 1939' }, { ...REAL, a: F('S37'), sc: 'PM', from: 'Días' }, { a: R('r-retrato'), sc: 'PM', from: 'Según' }, { ...REAL, a: F('S01'), sc: 'PP', from: 'No era' }] }),
    S({ id: 'telegrama', pico: true, cambioTono: true, emocion: 'fria', pause: 0.9, amb: NOCHE(-36, 7),
      text: 'Allí se separaron. En 1943, cuenta Maillart, le mandó un telegrama desde la India. La respuesta llegó de Suiza: Annemarie llevaba meses muerta. Sobrevivió a la morfina y a Afganistán… y murió al caerse de una bicicleta. Tenía 34 años.',
      voz: 'Allí se separaron. En 1943, cuenta Mayar, le mandó un telegrama desde la India. La respuesta llegó de Suiza: Anemarí llevaba meses muerta. Sobrevivió a la morfina y a Afganistán… y murió al caerse de una bicicleta. Tenía 34 años.',
      subPartes: [['Allí se separaron.'], ['En 1943, cuenta Maillart,', 'le mandó un telegrama'], ['desde la India.'], ['La respuesta llegó de Suiza:'], ['Annemarie llevaba meses muerta.'], ['Sobrevivió a la morfina', 'y a Afganistán…'], ['y murió al caerse', 'de una bicicleta.'], ['Tenía 34 años.']],
      en: ['There they parted.', 'In 1943, Maillart says, she sent her a telegram from India.', 'The answer came from Switzerland: Annemarie had been dead for months.', 'She survived morphine and Afghanistan…', 'and died after falling off a bicycle.', 'She was 34.'],
      cifra: { word: 'Tenía', text: 'ANNEMARIE SCHWARZENBACH', sub: '1908 – 1942', dur: 1.6, size: 70, retraso: 0.2, y: 780 },
      shots: [{ a: R('r-dakka'), sc: 'GP' }, { ...REAL, a: F('S09'), sc: 'GP', from: 'En 1943', rotulo: 'FRONTERA DE LA INDIA · 1939' }, { ...REAL, a: F('S04'), sc: 'PM', from: 'un telegrama' }, { ...REAL, a: F('S12'), sc: 'GP', from: 'La respuesta' }, { ...REAL, a: F('P2'), sc: 'PM', from: 'Annemarie', rotulo: 'SU CARNET DE CONDUCIR AFGANO' }, { ...REAL, a: F('S13'), sc: 'GP', from: 'Sobrevivió' }, { ...REAL, a: FORRER, sc: 'PP', from: 'y murió' }, { ...REAL, a: FORRER, sc: 'PM', from: 'Tenía' }] }),
    S({ id: 'hoy', corteL: false, cambioTono: true, emocion: 'calida', pause: 0.4, amb: VIENTO(-36, 44),
      text: 'Sus más de tres mil fotos son hoy libres, en la Biblioteca Nacional Suiza.',
      subPartes: [['Sus más de tres mil fotos', 'son hoy libres,'], ['en la Biblioteca', 'Nacional Suiza.']],
      en: ['Her more than three thousand photos are free today, at the Swiss National Library.'],
      cifra: { word: 'tres', text: '+3.000 FOTOS', sub: 'LA MAYORÍA DE ESTE VÍDEO SON SUYAS', dur: 1.8, size: 110, retraso: 0.2, y: 300 },
      shots: [{ ...REAL, a: F('S27'), sc: 'GP' }, { ...REAL, a: 'FILE:'+B+'/recortes/S38-c.jpg', sc: 'PM', from: 'son hoy' }, { ...REAL, a: F('S10'), sc: 'GP', from: 'en la' }] }),
    // P19: pregunta final de comunidad antes de la tarjeta
    S({ id: 'pregunta-final', pause: 1.0,
      text: '¿Tú te habrías subido a ese Ford?',
      subPartes: [['¿Tú te habrías subido', 'a ese Ford?']],
      en: ['Would you have got into that Ford?'],
      shots: [{ a: R('r-ford-torkham'), sc: 'PM' }] }),
  ],
};
build(cfg).catch(e => { console.error('FALLO:', e.message); process.exit(1); });
