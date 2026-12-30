// Personajes: cuadros de su hoja (8 columnas de 112x96) para respirar y para atacar, y su ficha en cada idioma.
{
const BESTIAS = [
  { hoja: 'wolf', filas: 8, color: '#8f2330', ataque: [54, 55, 56, 57, 58, 59], nombre: ['Lobo', 'Wolf'],
    datos: [['A garra limpia', 'Bare claws'], ['Rápido y ágil', 'Fast and agile'], ['No salta muy alto', 'Does not jump very high'], ['Dubstep', 'Dubstep']] },
  { hoja: 'pig', filas: 10, color: '#0d5f62', ataque: [54, 55, 56, 57, 58, 62, 63, 62, 63], nombre: ['Cerdo', 'Pig'],
    datos: [['Cerca y lejos', 'Close and far'], ['Poderes de fuego', 'Fire powers'], ['Tarda en cubrirse', 'Slow to block'], ['8-bit', '8-bit']] },
  { hoja: 'panda', filas: 10, color: '#6b2a86', ataque: [67, 68, 69, 70, 71, 72], nombre: ['Panda', 'Panda'],
    datos: [['Baile a distancia', 'Dances from afar'], ['Dispara abanicos', 'Throws fans'], ['Es lento', 'Slow'], ['J-pop y future funk', 'J-pop and future funk']] },
  { hoja: 'eagle', filas: 10, color: '#1f4a94', ataque: [61, 62, 63, 62, 63, 64, 65], nombre: ['Águila', 'Eagle'],
    datos: [['A distancia', 'Keeps its distance'], ['Doble brinco y planeo', 'Double jump and glide'], ['No ataca al caer', 'Cannot attack while falling'], ['Ambiental y coros', 'Ambient and choirs']] },
];
const ETIQUETAS = [['Estilo', 'Style'], ['Fuerte', 'Strength'], ['Débil', 'Weakness'], ['Música', 'Music']];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const vivos = [];

function crear(b) {
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'bestia';
  boton.style.backgroundImage = `url(img/${b.hoja}.png)`;
  const vivo = { b, boton, cola: [], paso: vivos.length };
  boton.addEventListener('click', () => { vivo.cola = b.ataque.flatMap((c) => [c, c]); });
  vivos.push(vivo);
  mostrar(vivo, 0);
  return boton;
}
function mostrar({ b, boton }, cuadro) {
  boton.style.backgroundPosition = `${(cuadro % 8) / 7 * 100}% ${Math.floor(cuadro / 8) / (b.filas - 1) * 100}%`;
}
setInterval(() => {
  for (const v of vivos) {
    if (v.cola.length) mostrar(v, v.cola.shift());
    else if (quieto.matches) mostrar(v, 0);
    else mostrar(v, Math.floor(v.paso++ / 3) % 4);
  }
}, 60);

const fichas = document.getElementById('fichas');
for (const b of BESTIAS) document.getElementById('bestias').append(crear(b));
for (const b of BESTIAS) {
  const ficha = document.createElement('article');
  ficha.className = 'ficha';
  ficha.style.setProperty('--c', b.color);
  ficha.append(crear(b), document.createElement('h3'), document.createElement('dl'));
  fichas.append(ficha);
}

// Idioma: ?lang=en o ?lang=es manda; si no, lo último elegido; si no, el del navegador.
const textos = [...document.querySelectorAll('[data-en]')].map((e) => ({ e, es: e.textContent, en: e.dataset.en }));
const boton = document.getElementById('idioma');
function poner(idioma) {
  const n = idioma === 'en' ? 1 : 0;
  document.documentElement.lang = idioma;
  for (const t of textos) t.e.textContent = t[idioma];
  [...fichas.children].forEach((f, i) => {
    f.querySelector('h3').textContent = BESTIAS[i].nombre[n];
    f.querySelector('dl').replaceChildren(...ETIQUETAS.flatMap((et, k) => {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = et[n]; dd.textContent = BESTIAS[i].datos[k][n];
      return [dt, dd];
    }));
  });
  for (const v of vivos) v.boton.setAttribute('aria-label', (n ? 'Attack: ' : 'Atacar: ') + v.b.nombre[n]);
  boton.textContent = n ? 'ES' : 'EN';
  boton.lang = n ? 'es' : 'en';
  boton.setAttribute('aria-label', n ? 'Cambiar a español' : 'Switch to English');
}
let guardado = null;
try { guardado = localStorage.getItem('idioma'); } catch {}
const pedido = new URLSearchParams(location.search).get('lang') || guardado || navigator.language.slice(0, 2);
poner(pedido === 'es' ? 'es' : 'en');
boton.addEventListener('click', () => {
  const nuevo = document.documentElement.lang === 'es' ? 'en' : 'es';
  try { localStorage.setItem('idioma', nuevo); } catch {}
  poner(nuevo);
});
}
