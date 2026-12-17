// Panggung di beranda: lapisan mengikuti kursor dan debu halus di udara.
// Semuanya berhenti saat panggung tidak terlihat atau pengguna memilih gerak minimal.
const panggung = document.querySelector('.panggung');
const adegan = document.querySelector('.adegan');
const kanvas = document.querySelector('.debu');
const html = document.documentElement;
const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;

let terlihat = false;
let jalan = 0;
const kursor = { x: 0, y: 0, kx: 0, ky: 0 };

if (matchMedia('(hover: hover)').matches && !diam) {
  panggung.addEventListener('pointermove', (e) => {
    kursor.x = (e.clientX / innerWidth - 0.5) * 2;
    kursor.y = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });
}

const g = kanvas.getContext('2d');
let lebar = 0;
let tinggi = 0;
let debu = [];
function ukur() {
  const r = Math.min(devicePixelRatio || 1, 1.5);
  lebar = panggung.clientWidth;
  tinggi = panggung.clientHeight;
  kanvas.width = Math.round(lebar * r);
  kanvas.height = Math.round(tinggi * r);
  g.setTransform(r, 0, 0, r, 0, 0);
  const n = lebar < 760 ? 30 : 72;
  debu = Array.from({ length: n }, (_, i) => {
    const besar = i % 7 === 0;
    return { x: Math.random() * lebar, y: Math.random() * tinggi, r: besar ? 2.2 + Math.random() * 2.2 : 0.6 + Math.random() * 1.3, a: besar ? 0.16 : 0.18 + Math.random() * 0.34, v: 0.05 + Math.random() * 0.16, f: Math.random() * 6.28 };
  });
}
function gambar(w = 0) {
  g.clearRect(0, 0, lebar, tinggi);
  g.fillStyle = '#F3D3CF';
  debu.forEach((d) => {
    if (!diam) {
      d.y -= d.v;
      d.x += Math.sin(w / 2600 + d.f) * 0.12;
      if (d.y < -6) { d.y = tinggi + 6; d.x = Math.random() * lebar; }
    }
    g.globalAlpha = d.a * (0.7 + 0.3 * Math.sin(w / 1400 + d.f));
    g.beginPath();
    g.arc(d.x - kursor.kx * d.r * 4, d.y - kursor.ky * d.r * 3, d.r, 0, 6.283);
    g.fill();
  });
}
function putar(w) {
  jalan = 0;
  if (!terlihat) return;
  const dx = kursor.x - kursor.kx;
  const dy = kursor.y - kursor.ky;
  if (Math.abs(dx) + Math.abs(dy) > 0.002) {
    kursor.kx += dx * 0.06;
    kursor.ky += dy * 0.06;
    adegan.style.setProperty('--mx', kursor.kx.toFixed(3));
    adegan.style.setProperty('--my', kursor.ky.toFixed(3));
  }
  gambar(w);
  jalan = requestAnimationFrame(putar);
}

new ResizeObserver(() => { ukur(); gambar(); }).observe(panggung);
new IntersectionObserver(([e]) => {
  terlihat = e.isIntersecting;
  panggung.classList.toggle('tampak', terlihat);
  if (terlihat && !diam && !jalan) jalan = requestAnimationFrame(putar);
}).observe(panggung);

// Kepala halaman tembus pandang hanya selama panggung masih di bawahnya.
const tinggiKepala = parseInt(getComputedStyle(html).getPropertyValue('--kepala'), 10) || 68;
new IntersectionObserver(([e]) => html.classList.toggle('di-panggung', e.isIntersecting), { rootMargin: `0px 0px -${innerHeight - tinggiKepala}px 0px` }).observe(panggung);
