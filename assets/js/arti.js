// Bagian "Setiap bunga sudah punya kalimatnya".
// Nama bunga berganti sendiri selama terlihat, dan berhenti begitu pengunjung memilih atau menjeda.
import { t } from './bahasa.js';

const LAMA = 8000;
const CAHAYA = { mawar: '#8E2F48', tulip: '#9C4A44', lily: '#8C3350', hydrangea: '#4F4488', anyelir: '#99553F', baby: '#6E5A48' };

export function bungaArti({ data, tombol, bingkai, teks, saatGanti }) {
  const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let kini = 0;
  let mesin = null;
  let otomatis = !diam;
  let terlihat = false;
  let jam = 0;

  bingkai.insertAdjacentHTML('beforeend', `<canvas role="img"></canvas>
    <p class="arti-petunjuk">Geser untuk memutar</p>
    <button class="arti-jeda" type="button" aria-pressed="${diam}" aria-label="Jeda putaran"><svg viewBox="0 0 16 16" aria-hidden="true"><path class="p" d="M3 2h3.500v12H3zM9.500 2H13v12H9.500z"/><path class="m" d="M4 2l10 6-10 6z"/></svg></button>`);
  const kanvas = bingkai.querySelector('canvas');
  const jeda = bingkai.querySelector('.arti-jeda');
  tombol.style.setProperty('--lama', `${LAMA}ms`);

  function pasang(i) {
    kini = i;
    const a = data[i];
    [...tombol.children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
    bingkai.style.setProperty('--cahaya', CAHAYA[a.tiga]);
    kanvas.setAttribute('aria-label', t('{x} 3D yang berputar', { x: t(a.nama) }));
    saatGanti(a);
    if (mesin) mesin.tampilkan(a.tiga).then(() => mesin.siapkan(data[(i + 1) % data.length].tiga)).catch(cadangan);
    else if (mesin === false) cadangan();
  }

  // Tanpa WebGL2, berkas gagal dimuat, atau perangkat terlalu lemah: gambar diam dari bunga yang sama.
  function cadangan() {
    mesin = false;
    kanvas.hidden = true;
    jeda.hidden = true;
    bingkai.classList.add('disentuh');
    let g = bingkai.querySelector('img');
    if (!g) { g = new Image(); bingkai.append(g); }
    g.alt = t(data[kini].nama);
    g.src = `assets/bunga/${data[kini].tiga}.webp`;
  }

  function atur() {
    clearTimeout(jam);
    const jalan = otomatis && terlihat && !document.hidden;
    tombol.classList.toggle('otomatis', jalan);
    if (jalan) jam = setTimeout(() => { pasang((kini + 1) % data.length); atur(); }, LAMA);
    if (mesin) { if (terlihat && !document.hidden) mesin.mulai(); else mesin.henti(); }
  }
  function berhenti() {
    if (!otomatis) return;
    otomatis = false;
    teks.setAttribute('aria-live', 'polite');
    atur();
  }

  tombol.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    berhenti();
    pasang(Number(b.dataset.i));
  });
  kanvas.addEventListener('pointerdown', () => { bingkai.classList.add('disentuh'); berhenti(); });
  jeda.addEventListener('click', () => {
    const j = jeda.getAttribute('aria-pressed') !== 'true';
    jeda.setAttribute('aria-pressed', j);
    if (mesin) mesin.jeda = j;
    if (j) berhenti();
  });
  document.addEventListener('visibilitychange', atur);

  // Mesin 3D baru diunduh saat bagian ini hampir terlihat.
  const dekat = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    dekat.disconnect();
    try {
      const { Bunga3D } = await import('./bunga3d.js');
      if (!Bunga3D.bisa()) throw new Error('WebGL2 tidak tersedia');
      mesin = new Bunga3D(kanvas, { diam, saatBerat: cadangan });
      kanvas.addEventListener('webglcontextlost', (x) => { x.preventDefault(); cadangan(); });
      pasang(kini);
      atur();
    } catch { cadangan(); }
  }, { rootMargin: '900px 0px' });
  dekat.observe(bingkai);
  new IntersectionObserver(([e]) => { terlihat = e.isIntersecting; atur(); }, { threshold: 0.2 }).observe(bingkai);
  pasang(0);
}
