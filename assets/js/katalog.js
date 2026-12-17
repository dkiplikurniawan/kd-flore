import { KATEGORI, MOMEN, JENIS, NUANSA } from './data.js';
import { $, $$, kartuProduk, ikon, esc } from './ui.js';
import * as S from './store.js';
import { t } from './bahasa.js';

const HARGA = [
  { id: 'a', nama: 'Di bawah Rp100.000', min: 0, maks: 99999 },
  { id: 'b', nama: 'Rp100.000 sampai 200.000', min: 100000, maks: 200000 },
  { id: 'c', nama: 'Rp200.000 sampai 350.000', min: 200001, maks: 350000 },
  { id: 'd', nama: 'Di atas Rp350.000', min: 350001, maks: Infinity },
];
const GRUP = [
  { id: 'momen', nama: 'Momen', opsi: MOMEN.map((m) => [m.id, m.nama]), cocok: (p, v) => p.momen.includes(v) },
  { id: 'kat', nama: 'Kategori', opsi: KATEGORI.map((k) => [k.id, k.nama]), cocok: (p, v) => p.kat === v },
  { id: 'harga', nama: 'Harga', opsi: HARGA.map((h) => [h.id, h.nama]), cocok: (p, v) => { const h = HARGA.find((x) => x.id === v); return h && p.harga >= h.min && p.harga <= h.maks; } },
  { id: 'nuansa', nama: 'Nuansa warna', opsi: NUANSA.map((n) => [n.id, n.nama, n.hex]), cocok: (p, v) => p.nuansa.includes(v) },
  { id: 'jenis', nama: 'Jenis bunga', opsi: JENIS.map((j) => [j, j]), cocok: (p, v) => p.jenis.includes(v) },
];

const url = new URLSearchParams(location.search);
const form = $('#saring');
form.innerHTML = `<fieldset style="border:0;padding-top:0"><label class="saklar"><input type="checkbox" name="hariini" value="1"><span><strong>Bisa hari ini</strong><br><span class="bantu">${S.masihHariIni() ? 'Pesan sebelum jam 15.00 WIB' : 'Tutup jam 15.00, ini daftar untuk besok'}</span></span></label></fieldset>`
  + GRUP.map((g) => `<fieldset><legend>${g.nama}</legend><div>${g.opsi.map(([v, n, hex]) => `<label class="cek"><input type="checkbox" name="${g.id}" value="${esc(v)}">${hex ? `<i style="background:${hex}"></i>` : ''}${esc(n)}</label>`).join('')}</div></fieldset>`).join('');

// Isi awal dari alamat halaman, jadi hasil saringan bisa dibagikan.
$$('input', form).forEach((i) => { i.checked = url.getAll(i.name).includes(i.value); });
$('#q').value = url.get('q') || '';
$('#urut').value = url.get('urut') || '';
if (url.get('fokus') === 'cari') $('#q').focus();

function baca() {
  const d = new FormData(form);
  return { hariini: d.has('hariini'), q: $('#q').value.trim().toLowerCase(), urut: $('#urut').value, ...Object.fromEntries(GRUP.map((g) => [g.id, d.getAll(g.id)])) };
}
function saring(f) {
  let h = S.produkAktif().filter((p) => p.aktif);
  if (f.hariini) h = h.filter((p) => p.hariIni && p.stok > 0);
  GRUP.forEach((g) => { if (f[g.id].length) h = h.filter((p) => f[g.id].some((v) => g.cocok(p, v))); });
  if (f.q) {
    const kata = f.q.split(/\s+/);
    h = h.filter((p) => {
      const teks = [p.nama, p.sub, ...p.jenis, ...p.nuansa, ...p.isi, ...p.momen.map((m) => MOMEN.find((x) => x.id === m).nama), KATEGORI.find((k) => k.id === p.kat).nama].flatMap((x) => [x, t(x)]).join(' ').toLowerCase();
      return kata.every((k) => teks.includes(k));
    });
  }
  const urut = { murah: (a, b) => a.harga - b.harga, mahal: (a, b) => b.harga - a.harga, nama: (a, b) => a.nama.localeCompare(b.nama, 'id') }[f.urut] || ((a, b) => (b.terlaris ? 1 : 0) - (a.terlaris ? 1 : 0));
  return h.sort(urut);
}
function tampil() {
  const f = baca();
  const hasil = saring(f);
  const aktif = [...(f.hariini ? [['hariini', '1', 'Bisa hari ini']] : []), ...GRUP.flatMap((g) => f[g.id].map((v) => [g.id, v, g.opsi.find((o) => o[0] === v)?.[1] ?? v]))];
  $('#aktif').innerHTML = aktif.map(([g, v, n]) => `<button type="button" data-g="${g}" data-v="${esc(v)}" aria-label="${esc(t('Hapus saringan {x}', { x: t(n) }))}">${esc(n)}${ikon('tutup')}</button>`).join('') + (aktif.length > 1 ? '<button type="button" data-semua style="background:none;text-decoration:underline;text-underline-offset:4px">Hapus semua</button>' : '');
  $('#aktif').hidden = !aktif.length;
  $('#jumlah').textContent = hasil.length ? t('{n} buket', { n: hasil.length }) : '';
  $('#hasil').innerHTML = hasil.map((p, i) => kartuProduk(p, { cepat: i < 3 })).join('') || '';
  $('#hasil').classList.toggle('kisi', !!hasil.length);
  if (!hasil.length) $('#hasil').innerHTML = '<div class="kosong"><h2>Belum ada yang cocok</h2><p>Kurangi satu saringan, atau ceritakan maunya seperti apa. Florist bisa merangkai yang tidak ada di katalog.</p><a class="tbl" href="rancang.html">Rancang buket</a></div>';
  $('#lembar-tutup').textContent = hasil.length ? t('Tampilkan {n} buket', { n: hasil.length }) : 'Belum ada yang cocok';

  const m = f.momen.length === 1 && MOMEN.find((x) => x.id === f.momen[0]);
  $('#judul').textContent = m ? m.nama : 'Semua buket';
  if (m) $('#judul-teks').textContent = m.teks;
  $('#banner').innerHTML = f.kat.includes('isi') ? '<div class="pita-info"><span>Buket uang dirangkai sesuai nominal dan warna pilihanmu.</span><a class="tbl garis kecil" href="rancang.html?bentuk=uang">Rancang buket uang</a></div>' : '';

  const u = new URLSearchParams();
  if (f.hariini) u.set('hariini', '1');
  GRUP.forEach((g) => f[g.id].forEach((v) => u.append(g.id, v)));
  if (f.q) u.set('q', f.q);
  if (f.urut) u.set('urut', f.urut);
  history.replaceState(null, '', u.size ? `?${u}` : location.pathname);
}
form.addEventListener('change', tampil);
form.addEventListener('submit', (e) => e.preventDefault());
let jeda;
$('#q').addEventListener('input', () => { clearTimeout(jeda); jeda = setTimeout(tampil, 160); });
$('#urut').addEventListener('change', tampil);
$('#aktif').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  $$('input', form).forEach((i) => { if ('semua' in b.dataset || (i.name === b.dataset.g && i.value === b.dataset.v)) i.checked = false; });
  tampil();
});

/* Di tablet dan HP, saringan pindah ke lembar bawah */
const lembar = $('#lembar');
const asal = form.parentElement;
$('#buka-saring').onclick = () => { $('#lembar-isi').append(form); lembar.showModal(); };
$('#lembar-tutup').onclick = () => lembar.close();
lembar.addEventListener('click', (e) => e.target === lembar && lembar.close());
lembar.addEventListener('close', () => asal.prepend(form));

S.pantau('produk', tampil);
tampil();
