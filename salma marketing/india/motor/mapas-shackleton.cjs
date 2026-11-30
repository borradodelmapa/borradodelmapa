




const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const { Resvg } = require('@resvg/resvg-js');
const topo = require('topojson-client');
const d3 = require('d3-geo');
const D = path.join(__dirname, 'datos');
const FF = path.join(__dirname, '../herramientas/node_modules/ffmpeg-static/ffmpeg.exe');
const OUT = path.join(__dirname, '../../pueblos/shackleton/mapas'); fs.mkdirSync(OUT, { recursive: true });
const W = 1080, H = 1920, CY = 820, FPS = 30;
const world = JSON.parse(fs.readFileSync(D + '/countries-50m.json', 'utf8'));
const countries = topo.feature(world, world.objects.countries).features;
const japon = countries.find(f => String(f.id) === '392');

const hokkaido = { type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: japon.geometry.coordinates.filter(p => d3.geoCentroid({ type: 'Polygon', coordinates: p })[1] > 41.4) } };
const TOKIO = [139.69, 35.69], BIRATORI = [142.13, 42.60], TEMPLO = [142.19, 42.66], LONDRES = [-0.13, 51.51], UPOPOY = [141.36, 42.55], CENTRO_HK = [142.8, 43.3];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = u => u * u * (3 - 2 * u), easeIO = u => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const lerp = (a, b, u) => a + (b - a) * u;
const VERDE = '#3BD16F', ROJO = '#E5483A', NAR = '#F4630B', GRIS = '#8a8a8a';

function base(center, scale) {
  const proj = d3.geoOrthographic().rotate([-center[0], -center[1]]).scale(scale).translate([W / 2, CY]).clipAngle(90).precision(0.3).clipExtent([[-60, -60], [W + 60, H + 60]]);
  const gen = d3.geoPath(proj);
  const P = ll => { const q = proj(ll); return q && q[0] > -50 && q[0] < W + 50 && q[1] > -50 && q[1] < H + 50 ? q : null; };
  const land = countries.map(f => `<path d="${gen(f) || ''}" fill="#454b52" stroke="#6a7178" stroke-width="${scale > 3000 ? 1.4 : 0.7}" stroke-linejoin="round"/>`).join('');
  const globe = scale < 3000 ? `<path d="${gen({ type: 'Sphere' })}" fill="#0f1a24" stroke="${NAR}" stroke-opacity="0.2" stroke-width="2"/>` : '';
  return { proj, gen, P, land, globe };
}
const defs = `<defs>
 <pattern id="rv" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="${VERDE}" fill-opacity="0.28"/><rect width="7" height="22" fill="${VERDE}" fill-opacity="0.85"/></pattern>
 <pattern id="rr" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="${ROJO}" fill-opacity="0.30"/><rect width="7" height="22" fill="${ROJO}" fill-opacity="0.85"/></pattern>
 <linearGradient id="gt" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0D0D0D" stop-opacity="0"/><stop offset="0.55" stop-color="#0D0D0D" stop-opacity="0.85"/><stop offset="1" stop-color="#0D0D0D" stop-opacity="1"/></linearGradient>
 <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D0D0D" stop-opacity="0"/><stop offset="0.5" stop-color="#0D0D0D" stop-opacity="0.85"/><stop offset="1" stop-color="#0D0D0D" stop-opacity="1"/></linearGradient>
</defs>`;

const terr = (d, col, pat, a) => d && a > 0.001 ? `<g opacity="${a.toFixed(3)}"><path d="${d}" fill="url(#${pat})" stroke="${col}" stroke-width="5" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-opacity="0.35" stroke-width="18" stroke-linejoin="round"/></g>` : '';
const pin = (q, t, a = 1, col = NAR) => q ? `<g opacity="${a.toFixed(2)}"><circle cx="${q[0]}" cy="${q[1]}" r="${(32 * (1 + 0.3 * Math.sin(t * 6))).toFixed(1)}" fill="none" stroke="${col}" stroke-opacity="0.6" stroke-width="4"/><circle cx="${q[0]}" cy="${q[1]}" r="17" fill="#0D0D0D"/><circle cx="${q[0]}" cy="${q[1]}" r="12" fill="#fff"/><circle cx="${q[0]}" cy="${q[1]}" r="6" fill="${col}"/></g>` : '';
const etq = (q, txt, a = 1, dx = 28, dy = -24, anchor = 'start', size = 46) => q ? `<text x="${q[0] + dx}" y="${q[1] + dy}" font-family="Arial" font-weight="700" font-size="${size}" fill="#fff" stroke="#0D0D0D" stroke-width="9" paint-order="stroke" text-anchor="${anchor}" letter-spacing="1" opacity="${a.toFixed(2)}">${txt}</text>` : '';

const arriba = (l1, l2, a, col = NAR, y = 430, size = 150) => a > 0.001 ? `<g opacity="${a.toFixed(3)}"><text x="540" y="${y}" font-family="Impact" font-size="${size}" fill="${col}" text-anchor="middle" letter-spacing="2" stroke="#0D0D0D" stroke-width="10" paint-order="stroke">${l1}</text>${l2 ? `<text x="540" y="${y + 70}" font-family="Arial" font-weight="700" font-size="46" fill="#fff" text-anchor="middle" letter-spacing="3" stroke="#0D0D0D" stroke-width="8" paint-order="stroke">${l2}</text>` : ''}</g>` : '';
const marco = inner => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}<rect width="${W}" height="${H}" fill="#0D0D0D"/>${inner}<rect x="0" y="0" width="${W}" height="560" fill="url(#gt)"/><rect x="0" y="1250" width="${W}" height="670" fill="url(#gb)"/>`;
const fin = top => `${top}</svg>`;

const hkHasta = lat => ({ type: 'Feature', geometry: { type: 'MultiPolygon', coordinates: hokkaido.geometry.coordinates.map(p => p.map(r => r.map(([x, y]) => [x, Math.min(y, lat)]))) } });

// Mapas de «Viajeros del mundo · 5 · Shackleton» (30 nov 2026), con las piezas de mapas-bird-vida.cjs (§12: un solo mapa).
const POLO = [0, -89.9], NIMROD = [162, -88.38], ROSS = [166.7, -77.85], VAHSEL = [-35, -77.8], ABANDONO = [-51.5, -69.08], ELEFANTE = [-55.2, -61.1], HAAKON = [-37.25, -54.15], STROMNESS = [-36.71, -54.16], GRYT = [-36.51, -54.28], USHUAIA = [-68.3, -54.8], STANLEY = [-57.85, -51.7];
const linea = (b, arc, u, col = NAR) => { const pts = []; for (let i = 0; i <= 80; i++) pts.push(arc(i / 80 * u)); return `<path d="${b.gen({ type: 'LineString', coordinates: pts })}" fill="none" stroke="${col}" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round"/>`; };
const ruta = (b, pts, u, col = NAR) => { const n = pts.length - 1, L = []; for (let i = 0; i <= 200; i++) { const x = i / 200 * u * n, k = Math.min(n - 1, Math.floor(x)); L.push(d3.geoInterpolate(pts[k], pts[k + 1])(x - k)); } return `<path d="${b.gen({ type: 'LineString', coordinates: L })}" fill="none" stroke="${col}" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round"/>`; };
const ESC = {
  // bloque 5: Nimrod, 1909: a 180 km del Polo Sur
  nimrod: { T: 6, f: t => { const b = base([150, -88.6], 5200), a = clamp((t - 2.6) / 0.4);
    return fin(marco(b.globe + b.land + linea(b, d3.geoInterpolate(ROSS, NIMROD), ease(clamp((t - 0.6) / 2))) + pin(b.P(NIMROD), t, a) + etq(b.P(NIMROD), 'SE DA LA VUELTA', a, -28, 64, 'end', 40) + pin(b.P(POLO), t, 0.9, GRIS) + etq(b.P(POLO), 'POLO SUR', 0.9, 28, -30, 'start'))
      + arriba('1909', 'EXPEDICIÓN NIMROD', clamp((t - 3.0) / 0.5), NAR, 430, 170)); } },
  // bloque 6: el plan, cruzar la Antártida de costa a costa
  cruce: { T: 6, f: t => { const b = base([-60, -80], 900), u = ease(clamp((t - 0.8) / 3.6));
    return fin(marco(b.globe + b.land + ruta(b, [VAHSEL, POLO, ROSS], u, '#fff') + pin(b.P(VAHSEL), t, 1) + etq(b.P(VAHSEL), 'MAR DE WEDDELL', 1, 0, 74, 'middle', 40) + pin(b.P(ROSS), t, clamp((t - 4.2) / 0.4)) + etq(b.P(ROSS), 'MAR DE ROSS', clamp((t - 4.2) / 0.4), 0, -36, 'middle', 40))
      + arriba('1914', 'DE COSTA A COSTA', clamp((t - 0.2) / 0.5), '#fff', 430, 170)); } },
  // bloque 11: el bote, de isla Elefante a Georgia del Sur
  bote: { T: 6.5, f: t => { const b = base([-46, -58], 2600), u = ease(clamp((t - 0.8) / 4)), a = clamp((t - 4.8) / 0.4);
    return fin(marco(b.globe + b.land + linea(b, d3.geoInterpolate(ELEFANTE, HAAKON), u) + pin(b.P(ELEFANTE), t, 1) + etq(b.P(ELEFANTE), 'ISLA ELEFANTE', 1, 0, 74, 'middle', 40) + pin(b.P(HAAKON), t, a) + etq(b.P(HAAKON), 'GEORGIA DEL SUR', a, 0, -36, 'middle', 40))
      + arriba('1.300 KM', 'MÁS QUE DE MADRID A PARÍS', clamp((t - 0.2) / 0.5), NAR, 430, 170)); } },
  // bloque 13: cruzar Georgia del Sur a pie hasta Stromness
  georgia: { T: 6, f: t => { const b = base([-37.0, -54.15], 60000), u = ease(clamp((t - 0.8) / 3.6)), a = clamp((t - 4.4) / 0.4);
    return fin(marco(b.land + linea(b, d3.geoInterpolate(HAAKON, STROMNESS), u, '#fff') + pin(b.P(HAAKON), t, 1) + pin(b.P(STROMNESS), t, a) + etq(b.P(STROMNESS), 'STROMNESS', a, 0, -36, 'middle', 42))
      + arriba('36 HORAS', 'MONTAÑAS SIN MAPA', clamp((t - 4.6) / 0.5), '#fff', 430, 170)); } },
  // bloque 18: hoy, Grytviken (desde Ushuaia o las Malvinas)
  hoy: { T: 6, f: t => { const b = base([-50, -54], 2000), a = clamp((t - 3.6) / 0.4);
    return fin(marco(b.globe + b.land + linea(b, d3.geoInterpolate(USHUAIA, GRYT), ease(clamp((t - 0.6) / 3))) + linea(b, d3.geoInterpolate(STANLEY, GRYT), ease(clamp((t - 1) / 3)), '#fff') + pin(b.P(USHUAIA), t, 1) + etq(b.P(USHUAIA), 'USHUAIA', 1, 0, 74, 'middle', 40) + pin(b.P(STANLEY), t, 1) + etq(b.P(STANLEY), 'MALVINAS', 1, 0, -36, 'middle', 40) + pin(b.P(GRYT), t, a) + etq(b.P(GRYT), 'GRYTVIKEN', a, 0, 74, 'middle', 40))
      + arriba('HOY', 'NO HAY VUELOS', clamp((t - 0.2) / 0.5), NAR, 430, 170)); } },
};
const render = (k, t) => new Resvg(ESC[k].f(t), { font: { loadSystemFonts: true }, fitTo: { mode: 'width', value: W } }).render().asPng();
async function make(k) {
  const out = `${OUT}/mapa-${k}.mp4`, sp = spawn(FF, ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', out]);
  const done = new Promise(r => sp.on('close', r)); sp.stdin.on('error', () => {});
  for (let f = 0, n = Math.round(ESC[k].T * FPS); f < n; f++) { if (!sp.stdin.write(render(k, f / FPS))) await new Promise(r => sp.stdin.once('drain', r)); }
  sp.stdin.end(); await done; console.log('ok', k);
}
if (require.main === module) { const a = process.argv.slice(2);
  if (a[0] === 'png') { fs.writeFileSync(a[2], render(a[1], parseFloat(a[3] || '3'))); console.log('png', a[2]); }
  else (async () => { for (const k of (a.length ? a : Object.keys(ESC))) await make(k); })(); }
