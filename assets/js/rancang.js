// Buket custom: cukup budget, bentuk, dan selera warnanya. Sisanya florist yang mengisi.
// Foto contoh dikirim pembeli langsung di WhatsApp, jadi tidak diunggah ke situs.
import { NUANSA, TAMBAHAN } from './data.js';
import { $, foto, esc } from './ui.js';
import * as S from './store.js';
import { t as tr } from './bahasa.js';
import { bukaPesan } from './pesan.js';

const BENTUK = [
  { id: 'buket', nama: 'Buket genggam' },
  { id: 'kotak', nama: 'Kotak bunga' },
  { id: 'vas', nama: 'Vas meja' },
  { id: 'uang', nama: 'Buket uang' },
];
// Harga per tangkai, dipakai untuk memperkirakan isi buket dari budget.
const TANGKAI = [
  { nama: 'Mawar', harga: 15000, foto: 'mawarKebun' },
  { nama: "Baby's breath", harga: 25000, foto: 'babyGelap' },
  { nama: 'Hydrangea', harga: 65000, foto: 'hydrangeaBiruDekat', fy: 0.4 },
  { nama: 'Anyelir', harga: 10000, foto: 'anyelirPeach', fx: 0.62 },
  { nama: 'Lily', harga: 35000, foto: 'lilyGelap' },
  { nama: 'Matahari', harga: 25000, foto: 'matahari', fx: 0.42, fy: 0.42, z: 2.6 },
  { nama: 'Tulip', harga: 28000, foto: 'tulipDekat', fy: 0.35, po: 3 },
  { nama: 'Bunga kering', harga: 12000, foto: 'kering', z: 1.6 },
];
const JASA = 35000;
const url = new URLSearchParams(location.search);
const form = $('#rancang');

form.innerHTML = `<div>
  <section class="blok"><h2>Budget</h2><output id="budget-angka" class="budget-angka"></output><input class="rentang" type="range" name="budget" min="50000" max="1000000" step="10000" value="200000" aria-label="Budget"><p class="bantu" id="perkiraan"></p></section>
  <section class="blok"><h2>Bentuk</h2><div class="pilih">${BENTUK.map((b) => `<label><input type="radio" name="bentuk" value="${b.id}"${b.id === (url.get('bentuk') || 'buket') ? ' checked' : ''}><span class="k">${b.nama}</span></label>`).join('')}</div>
    <p class="bantu" id="ket-uang" hidden>Budget di atas adalah biaya bunga dan jasa rangkai. Uang untuk buketnya kamu serahkan di toko.</p></section>
  <section class="blok"><h2>Bunga dan warna, boleh dilewati</h2><p class="bantu">Pilih sampai tiga bunga. Kosongkan kalau mau dipilihkan florist.</p>
    <div class="bunga-pilih">${TANGKAI.map((t) => `<label><input type="checkbox" name="bunga" value="${esc(t.nama)}"><span class="lengkung">${foto(t.foto, { sizes: '160px', lebar: [160, 320], fx: t.fx, fy: t.fy, z: t.z })}</span><span>${esc(t.nama)}</span></label>`).join('')}</div>
    <div class="medan"><span>Nuansa warna</span><div class="pilih">${[{ nama: 'Pilihkan florist', hex: 'conic-gradient(#8E1B2E,#E7A3B2,#E5B93C,#8A6BA8,#8E1B2E)' }, ...NUANSA].map((o, i) => `<label><input type="radio" name="nuansa" value="${esc(o.nama)}"${i ? '' : ' checked'}><span class="k"><i style="background:${o.hex}"></i>${esc(o.nama)}</span></label>`).join('')}</div></div></section>
  <section class="blok"><h2>Catatan dan kartu</h2>
    <label class="medan"><span>Catatan untuk florist</span><textarea name="catatan" maxlength="300" placeholder="Misalnya: jangan terlalu pink, kampusnya warna hijau."></textarea><small>Punya foto contoh dari Instagram atau Pinterest? Kirim di WhatsApp setelah pesananmu terbuka.</small></label>
    <label class="medan"><span>Tulisan di kartu, gratis dan boleh kosong</span><textarea name="teks" maxlength="180"></textarea></label>
    <div class="medan"><span>Tambahan, boleh dilewati</span><div class="pilih">${TAMBAHAN.map((t) => `<label><input type="checkbox" name="tambahan" value="${t.id}"><span class="k">${esc(t.nama)} <small>+${S.rupiah(t.harga)}</small></span></label>`).join('')}</div></div></section>
</div>
<aside class="ringkas"><h2>Buket custom-mu</h2><dl id="ringkas"></dl><button class="tbl terang penuh">Pesan sekarang</button><p class="bantu">Florist membalas di WhatsApp dengan usulan bunga dan total harganya sebelum mulai merangkai.</p></aside>`;

function baca() {
  const d = new FormData(form);
  return { bentuk: d.get('bentuk'), bunga: d.getAll('bunga'), nuansa: d.get('nuansa'), budget: Number(d.get('budget')), tambahan: d.getAll('tambahan'), catatan: d.get('catatan').trim(), teks: d.get('teks').trim() };
}
function isiKira(f) {
  const dipilih = TANGKAI.filter((t) => f.bunga.includes(t.nama));
  const acuan = dipilih.length ? dipilih : [TANGKAI[0]];
  const rata = acuan.reduce((t, x) => t + x.harga, 0) / acuan.length;
  const n = Math.floor((f.budget - JASA) / rata);
  if (n < 1) return 'Budget ini belum cukup untuk satu tangkai dan jasa rangkai. Geser sedikit ke kanan.';
  const ukuran = f.budget < 120000 ? 'kecil' : f.budget < 250000 ? 'sedang' : f.budget < 450000 ? 'besar' : 'sangat besar';
  const bunga = dipilih.length ? dipilih.map((x) => tr(x.nama).toLowerCase()).join(tr(' dan ')) : tr('campuran');
  return tr('Kira-kira {n} tangkai {bunga}, ukuran {ukuran}, sudah termasuk jasa rangkai.', { n, bunga, ukuran: tr(ukuran) });
}
const total = (f) => f.budget + S.hargaTambahan(f.tambahan);
const namaBentuk = (f) => BENTUK.find((x) => x.id === f.bentuk).nama;
const namaTambahan = (f) => f.tambahan.map((i) => tr(TAMBAHAN.find((t) => t.id === i).nama));

function tampil() {
  const f = baca();
  form.querySelectorAll('[name=bunga]').forEach((i) => { i.disabled = !i.checked && f.bunga.length >= 3; i.parentElement.style.opacity = i.disabled ? 0.45 : 1; });
  $('#ket-uang').hidden = f.bentuk !== 'uang';
  $('#budget-angka').textContent = S.rupiah(f.budget);
  $('#perkiraan').textContent = isiKira(f);
  const b = [['Bentuk', namaBentuk(f)], ['Bunga', f.bunga.map((x) => tr(x)).join(', ') || 'Pilihan florist'], ['Nuansa', f.nuansa], ['Tambahan', namaTambahan(f).join(', ') || 'Tidak ada']];
  $('#ringkas').innerHTML = b.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('') + `<div class="total"><dt>Perkiraan</dt><dd>${S.rupiah(total(f))}</dd></div>`;
}
form.addEventListener('input', tampil);

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = baca();
  const po = Math.max(0, ...TANGKAI.filter((t) => f.bunga.includes(t.nama)).map((t) => t.po || 0));
  const utama = TANGKAI.find((t) => f.bunga.includes(t.nama));
  const bunga = f.bunga.map((x) => tr(x)).join(', ') || tr('Pilihan florist');
  bukaPesan({
    nama: tr('{x} custom', { x: tr(namaBentuk(f)) }),
    rincian: [bunga, tr('nuansa {x}', { x: tr(f.nuansa).toLowerCase() })].join(', '),
    gambar: foto(utama?.foto || 'campurTangan', { sizes: '84px', lebar: [160, 240], fx: utama?.fx, fy: utama?.fy, z: utama?.z }),
    harga: total(f),
    perkiraan: true,
    hargaDiPesan: f.tambahan.length > 0, // tanpa tambahan, budget di atas sudah jadi harganya
    po,
    besar: f.budget >= 450000 || f.bentuk === 'vas',
    baris: [
      `*${tr('{x} custom', { x: tr(namaBentuk(f)) })}*`,
      `${tr('Budget')}: ${S.rupiah(f.budget)}`,
      `${tr('Bunga')}: ${bunga}`,
      `${tr('Nuansa')}: ${tr(f.nuansa)}`,
      f.tambahan.length ? `${tr('Tambahan')}: ${namaTambahan(f).join(', ').toLowerCase()}` : '',
      f.catatan ? `${tr('Catatan')}: ${f.catatan}` : '',
      f.teks ? `${tr('Tulisan kartu')}: "${f.teks}"` : '',
    ],
  });
});
tampil();
