// Tiga langkah: satu buket yang sama diikuti dari dipilih sampai siap diambil.
// Di layar lebar langkahnya berganti sendiri, di HP mengikuti gulir.
const daftar = document.querySelector('#langkah');
const meja = document.querySelector('#meja');
const butir = [...daftar.querySelectorAll('.langkah')];
const diam = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lebar = matchMedia('(min-width: 901px)');
const LAMA = [4600, 5400, 6600];

let kini = 0;
let otomatis = !diam;
let terlihat = false;
let jam = 0;
let cap = 0;

function adegan() {
  clearTimeout(cap);
  meja.classList.remove('setuju');
  if (!terlihat) return;
  // Balasan florist muncul setelah pesan terkirim.
  if (kini === 2) cap = setTimeout(() => meja.classList.add('setuju'), diam ? 0 : 1900);
}
function pilih(n) {
  kini = n;
  butir.forEach((b, i) => b.classList.toggle('aktif', i === n));
  butir.forEach((b, i) => b.querySelector('button').toggleAttribute('aria-current', i === n));
  daftar.style.setProperty('--n', n);
  daftar.style.setProperty('--lama', `${LAMA[n]}ms`);
  meja.dataset.n = n;
  adegan();
}
function atur() {
  clearTimeout(jam);
  const jalan = otomatis && terlihat && lebar.matches && !document.hidden;
  daftar.classList.toggle('otomatis', jalan);
  if (jalan) jam = setTimeout(() => { pilih((kini + 1) % butir.length); atur(); }, LAMA[kini]);
}

daftar.addEventListener('click', (e) => {
  const b = e.target.closest('[data-langkah]');
  if (!b) return;
  otomatis = false;
  const n = Number(b.dataset.langkah);
  if (lebar.matches) pilih(n);
  else butir[n].scrollIntoView({ behavior: diam ? 'auto' : 'smooth', block: 'end' });
  atur();
});
new IntersectionObserver(([e]) => {
  if (terlihat === e.isIntersecting) return;
  terlihat = e.isIntersecting;
  adegan();
  atur();
}, { threshold: 0.35 }).observe(meja);
document.addEventListener('visibilitychange', atur);
lebar.addEventListener('change', atur);

// HP dan tablet: langkah yang sedang dibaca menentukan isi meja.
const baca = new IntersectionObserver((daftarE) => {
  if (lebar.matches) return;
  daftarE.forEach((e) => { const n = butir.indexOf(e.target); if (e.isIntersecting && n !== kini) pilih(n); });
}, { rootMargin: '-72% 0px -27% 0px' });
butir.forEach((b) => baca.observe(b));
pilih(0);
