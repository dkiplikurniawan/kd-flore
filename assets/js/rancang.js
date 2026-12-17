import { FOTO, WRAPPING, PITA, TAMBAHAN, NUANSA } from './data.js';
import { $, foto, kabar, wa, kecilkan, esc } from './ui.js';
import * as S from './store.js';
import { t as tr } from './bahasa.js';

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
let referensi = '';

const warna = (nama, opsi, awal) => opsi.map((o, i) => `<label><input type="radio" name="${nama}" value="${esc(o.nama)}"${i === awal ? ' checked' : ''}><span class="k"><i style="background:${o.hex}"></i>${esc(o.nama)}</span></label>`).join('');

form.innerHTML = `<div>
  <section class="blok"><h2>Bentuk</h2><div class="pilih">${BENTUK.map((b) => `<label><input type="radio" name="bentuk" value="${b.id}"${b.id === (url.get('bentuk') || 'buket') ? ' checked' : ''}><span class="k">${b.nama}</span></label>`).join('')}</div>
    <p class="bantu" id="ket-uang" hidden>Budget di bawah adalah biaya bunga dan jasa rangkai. Uangnya kamu serahkan di toko atau transfer terpisah, dan dihitung bersama sebelum dirangkai.</p></section>
  <section class="blok"><h2>Bunga utama</h2><p class="bantu">Pilih sampai tiga. Kosongkan kalau mau dipilihkan florist.</p>
    <div class="bunga-pilih">${TANGKAI.map((t) => `<label><input type="checkbox" name="bunga" value="${esc(t.nama)}"><span class="lengkung">${foto(t.foto, { sizes: '160px', lebar: [160, 320], fx: t.fx, fy: t.fy, z: t.z })}</span><span>${esc(t.nama)}</span><small>${tr('{x} per tangkai', { x: S.rupiah(t.harga) })}</small></label>`).join('')}</div></section>
  <section class="blok"><h2>Warna</h2><div class="medan"><span>Nuansa bunga</span><div class="pilih">${warna('nuansa', [{ nama: 'Pilihkan florist', hex: 'conic-gradient(#8E1B2E,#E7A3B2,#E5B93C,#8A6BA8,#8E1B2E)' }, ...NUANSA], 0)}</div></div>
    <div class="medan"><span>Kertas</span><div class="pilih">${warna('wrap', WRAPPING, 0)}</div></div>
    <div class="medan"><span>Pita</span><div class="pilih">${warna('pita', PITA, 0)}</div></div></section>
  <section class="blok"><h2>Budget</h2><output id="budget-angka" style="font-size:30px;font-weight:600"></output><input class="rentang" type="range" name="budget" min="50000" max="1000000" step="10000" value="200000" aria-label="Budget"><p class="bantu" id="perkiraan"></p></section>
  <section class="blok"><h2>Foto referensi</h2><label class="unggah"><input type="file" accept="image/*" id="ref"><span id="ref-isi"><strong>Unggah foto</strong><br><span class="bantu">Dari Instagram, Pinterest, atau galeri. Tidak harus persis, florist menyesuaikan dengan stok.</span></span></label><p class="galat" id="ref-galat" hidden></p>
    <label class="medan"><span>Catatan untuk florist</span><textarea name="catatan" maxlength="300" placeholder="Misalnya: jangan terlalu pink, kampusnya warna hijau."></textarea></label></section>
  <section class="blok"><h2>Tambahan dan kartu</h2><div class="pilih">${TAMBAHAN.map((t) => `<label><input type="checkbox" name="tambahan" value="${t.id}"><span class="k">${esc(t.nama)} <small>+${S.rupiah(t.harga)}</small></span></label>`).join('')}</div>
    <label class="medan"><span>Pesan di kartu, gratis</span><textarea name="teks" maxlength="180"></textarea></label></section>
</div>
<aside class="ringkas"><h2>Rancanganmu</h2><dl id="ringkas"></dl><button class="tbl terang penuh">Masukkan keranjang</button><p style="text-align:center;margin-top:10px"><button class="taut" type="button" id="diskusi">Diskusikan dulu dengan florist</button></p><p class="bantu">Florist mengecek rancangan ini sebelum dirangkai. Kalau perlu penyesuaian, kamu dihubungi dulu.</p></aside>`;

function baca() {
  const d = new FormData(form);
  return { bentuk: d.get('bentuk'), bunga: d.getAll('bunga'), nuansa: d.get('nuansa'), wrap: d.get('wrap'), pita: d.get('pita'), budget: Number(d.get('budget')), tambahan: d.getAll('tambahan'), catatan: d.get('catatan').trim(), teks: d.get('teks').trim() };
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
function tampil() {
  const f = baca();
  form.querySelectorAll('[name=bunga]').forEach((i) => { i.disabled = !i.checked && f.bunga.length >= 3; i.parentElement.style.opacity = i.disabled ? 0.45 : 1; });
  $('#ket-uang').hidden = f.bentuk !== 'uang';
  $('#budget-angka').textContent = S.rupiah(f.budget);
  $('#perkiraan').textContent = isiKira(f);
  const b = [['Bentuk', BENTUK.find((x) => x.id === f.bentuk).nama], ['Bunga', f.bunga.map((x) => tr(x)).join(', ') || 'Pilihan florist'], ['Nuansa', f.nuansa], ['Kertas', f.wrap], ['Pita', f.pita], ['Referensi', referensi ? 'Terlampir' : 'Belum ada'], ['Tambahan', f.tambahan.map((i) => tr(TAMBAHAN.find((t) => t.id === i).nama)).join(', ') || 'Tidak ada']];
  $('#ringkas').innerHTML = b.map(([k, v]) => `<div><dt>${k}</dt><dd style="text-align:right">${esc(v)}</dd></div>`).join('') + `<div class="total"><dt>Total</dt><dd>${S.rupiah(total(f))}</dd></div>`;
}
form.addEventListener('input', tampil);

$('#ref').addEventListener('change', async (e) => {
  const g = $('#ref-galat');
  g.hidden = true;
  if (!e.target.files[0]) return;
  try {
    referensi = await kecilkan(e.target.files[0], 700);
    $('#ref-isi').innerHTML = `<span style="display:flex;gap:16px;align-items:center"><img src="${referensi}" alt="Foto referensi"><span><strong>Foto terpasang</strong><br><span class="bantu">Ketuk untuk mengganti</span></span></span>`;
  } catch (x) { g.textContent = x.message; g.hidden = false; }
  tampil();
});

// WhatsApp hanya menerima teks lewat tautan, jadi fotonya dilampirkan pembeli di sana.
$('#diskusi').onclick = () => {
  const f = baca();
  const b = [
    tr('Halo K&D Floré, saya mau konsultasi buket custom.'),
    `${tr('Bentuk')}: ${tr(BENTUK.find((x) => x.id === f.bentuk).nama)}`,
    `${tr('Bunga')}: ${f.bunga.map((x) => tr(x)).join(', ') || tr('Pilihan florist')}`,
    `${tr('Nuansa')}: ${tr(f.nuansa)}`,
    `${tr('Kertas')}: ${tr(f.wrap)}, ${tr('Pita').toLowerCase()}: ${tr(f.pita)}`,
    `${tr('Budget')}: ${S.rupiah(f.budget)}`,
    f.catatan && `${tr('Catatan')}: ${f.catatan}`,
    referensi && tr('Foto referensinya saya kirim setelah pesan ini.'),
  ].filter(Boolean).join('\n');
  open(wa(b), '_blank', 'noopener');
  if (referensi) kabar('Lampirkan foto referensimu di WhatsApp ya');
};
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = baca();
  const po = Math.max(0, ...TANGKAI.filter((t) => f.bunga.includes(t.nama)).map((t) => t.po || 0));
  const utama = TANGKAI.find((t) => f.bunga.includes(t.nama));
  S.tambahKeranjang({
    pid: 'custom', custom: true, nama: `${BENTUK.find((x) => x.id === f.bentuk).nama} custom`, foto: referensi || FOTO[utama?.foto || 'campurTangan'], fx: utama?.fx, fy: utama?.fy,
    ukuran: '', wrap: f.wrap, pita: f.pita, tambahan: f.tambahan, tambahanNama: f.tambahan.map((i) => TAMBAHAN.find((t) => t.id === i).nama),
    bunga: f.bunga, nuansa: f.nuansa, catatan: f.catatan, po,
    kartu: { teks: f.teks, dari: '' }, harga: total(f), qty: 1,
  });
  kabar('Rancanganmu masuk keranjang', { ke: 'keranjang.html', teks: 'Lihat keranjang' });
});
tampil();
