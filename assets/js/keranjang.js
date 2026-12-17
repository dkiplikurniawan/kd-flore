import { ONGKIR, BAYAR, SLOT, FOTO } from './data.js';
import { $, $$, urlFoto, rincianItem, kabar, esc } from './ui.js';
import * as S from './store.js';
import { t } from './bahasa.js';

const wadah = $('#keranjang');
const kini = S.wib().tgl;
// Isian disimpan sementara supaya tidak hilang saat halaman dimuat ulang.
const f = { metode: 'antar', zona: 'syiah-kuala', bayar: 'qris', kejutan: false, slot: null, promo: '', ...S.ambil('isian', {}) };
let galat = {};
let pesanPromo = '';

const minHari = (items) => Math.max(0, ...items.map((x) => x.po || S.cariProduk(x.pid)?.po || 0));
const medan = (nama, label, o = {}) => `<label class="medan${galat[nama] ? ' salah' : ''}"><span>${label}</span><input name="${nama}" value="${esc(f[nama] || '')}" ${o.attr || ''}>${galat[nama] ? `<span class="galat">${galat[nama]}</span>` : o.bantu ? `<small>${o.bantu}</small>` : ''}</label>`;

function hitung(items) {
  const sub = S.subtotal(items);
  const ongkir = S.hitungOngkir(f.zona, items, f.metode);
  const cek = f.promo ? S.cekPromo(f.promo, sub, f.metode === 'ambil' ? '' : f.zona) : {};
  const potong = S.nilaiPromo(cek.promo, sub, ongkir);
  return { sub, ongkir, potong, total: sub + ongkir - potong, promo: cek.promo, galatPromo: cek.galat };
}

function tampil() {
  const items = S.keranjang();
  if (!items.length) {
    wadah.innerHTML = '<div class="kosong"><h2>Belum ada buket di sini</h2><p>Mulai dari yang paling sering dipilih, atau rancang sendiri sesuai budget.</p><p style="display:flex;gap:24px;flex-wrap:wrap;align-items:center;margin-top:22px"><a class="tbl" style="margin:0" href="katalog.html">Lihat katalog</a><a class="taut" href="rancang.html">Rancang buket</a></p></div>';
    return;
  }
  const min = S.tambahHari(kini, minHari(items));
  if (!f.tgl || f.tgl < min) { f.tgl = S.slotTersedia(min, minHari(items)).some((s) => s.sisa) ? min : S.tambahHari(min, 1); f.slot = null; }
  const slot = S.slotTersedia(f.tgl, minHari(items));
  if (f.slot !== null && !slot[f.slot]?.sisa) f.slot = null;
  const h = hitung(items);
  const alamat = S.ambil('alamat', []);

  wadah.innerHTML = `<form class="bayar" novalidate><div>
    <section class="blok">${items.map((x) => `<div class="baris"><img src="${x.foto?.startsWith('data:') ? x.foto : urlFoto(x.foto, { w: 184, ar: 92 / 112, fx: x.fx, fy: x.fy, z: x.z })}" alt="" width="92" height="112" loading="lazy">
        <div><h3>${x.custom ? esc(x.nama) : `<a href="produk.html?id=${x.pid}" style="text-decoration:none">${esc(x.nama)}</a>`}</h3><p>${esc(rincianItem(x))}</p>${x.kartu?.teks ? `<p>${t('Kartu')}: <span translate="no">${esc(x.kartu.teks)}</span></p>` : ''}</div><strong>${S.rupiah(x.harga * x.qty)}</strong>
        <div class="baris-kaki"><div class="jumlah"><button type="button" data-q="-1" data-uid="${x.uid}" aria-label="${esc(t('Kurangi {x}', { x: t(x.nama) }))}">−</button><output>${x.qty}</output><button type="button" data-q="1" data-uid="${x.uid}" aria-label="${esc(t('Tambah {x}', { x: t(x.nama) }))}">+</button></div><button class="taut" type="button" data-hapus="${x.uid}">Hapus</button></div></div>`).join('')}
      <label class="medan"><span>Catatan untuk florist</span><textarea name="catatan" maxlength="300" placeholder="Misalnya: tolong jangan pakai bunga yang terlalu wangi.">${esc(f.catatan || '')}</textarea></label></section>

    <section class="blok"><h2>Kapan dan di mana</h2>
      <div class="pilih">${[['antar', 'Antar ke alamat'], ['ambil', 'Ambil di toko, gratis']].map(([v, n]) => `<label><input type="radio" name="metode" value="${v}"${f.metode === v ? ' checked' : ''}><span class="k">${n}</span></label>`).join('')}</div>
      <label class="medan" style="max-width:280px"><span>Tanggal</span><input type="date" name="tgl" value="${f.tgl}" min="${min}" max="${S.tambahHari(kini, 60)}"></label>
      ${minHari(items) ? `<p class="bantu">${t('Ada bunga pre-order di keranjang, jadi paling cepat {x}.', { x: S.tglPanjang(min) })}</p>` : ''}
      <div class="medan" id="slot"><span>Jam</span><div class="pilih">${slot.map((s) => `<label><input type="radio" name="slot" value="${s.i}"${f.slot === s.i ? ' checked' : ''}${s.sisa ? '' : ' disabled'}><span class="k">${s.nama} <small>${s.sisa ? t('sisa {n}', { n: s.sisa }) : s.alasan}</small></span></label>`).join('')}</div>${galat.slot ? `<span class="galat">${galat.slot}</span>` : ''}${slot.some((s) => s.sisa) ? '' : '<p class="bantu">Semua slot tanggal ini sudah tidak tersedia. Coba tanggal berikutnya.</p>'}</div></section>

    <section class="blok"><h2>Pengirim</h2><div class="dua">${medan('nama', 'Namamu', { attr: 'autocomplete="name"' })}${medan('hp', 'Nomor WhatsApp', { attr: 'type="tel" inputmode="tel" autocomplete="tel" placeholder="08…"', bantu: 'Foto hasil rangkaian dikirim ke sini.' })}</div></section>

    ${f.metode === 'antar' ? `<section class="blok"><h2>Penerima</h2>
      ${alamat.length ? `<label class="medan"><span>Pakai alamat tersimpan</span><select name="simpanan"><option value="">Isi alamat baru</option>${alamat.map((a, i) => `<option value="${i}" translate="no">${esc(a.nama)}, ${esc(a.alamat)}</option>`).join('')}</select></label>` : ''}
      <div class="dua">${medan('pNama', 'Nama penerima')}${medan('pHp', 'Nomor penerima', { attr: 'type="tel" inputmode="tel" placeholder="08…"' })}</div>
      <label class="medan"><span>Kecamatan</span><select name="zona">${ONGKIR.map((o) => `<option value="${o.id}"${o.id === f.zona ? ' selected' : ''}>${esc(t(o.nama))}, ${S.rupiah(o.biaya)}</option>`).join('')}</select></label>
      <label class="medan${galat.pAlamat ? ' salah' : ''}"><span>Alamat lengkap</span><textarea name="pAlamat" placeholder="Jalan, nomor rumah, patokan">${esc(f.pAlamat || '')}</textarea>${galat.pAlamat ? `<span class="galat">${galat.pAlamat}</span>` : ''}</label>
      <label class="saklar"><input type="checkbox" name="simpanAlamat"${f.simpanAlamat ? ' checked' : ''}><span>Simpan alamat ini di akun</span></label>
      <label class="saklar"><input type="checkbox" name="kejutan"${f.kejutan ? ' checked' : ''}><span><strong>Kirim sebagai kejutan</strong><br><span class="bantu">Harga tidak tercantum di nota, dan kurir tidak menyebut namamu.</span></span></label></section>` : ''}

    <section class="blok"><h2>Pembayaran</h2><div class="pilih">${BAYAR.map((b) => `<label><input type="radio" name="bayar" value="${b.id}"${f.bayar === b.id ? ' checked' : ''}><span class="k"><span>${b.nama}<br><small>${b.teks}</small></span></span></label>`).join('')}</div></section>
  </div>
  <aside class="ringkas"><h2>Ringkasan</h2>
    <dl><div><dt>Subtotal</dt><dd>${S.rupiah(h.sub)}</dd></div><div><dt>${f.metode === 'ambil' ? 'Ambil di toko' : 'Ongkir'}</dt><dd>${h.ongkir ? S.rupiah(h.ongkir) : 'Gratis'}</dd></div>${h.potong ? `<div><dt>Promo ${esc(h.promo.kode)}</dt><dd>−${S.rupiah(h.potong)}</dd></div>` : ''}<div class="total"><dt>Total</dt><dd>${S.rupiah(h.total)}</dd></div></dl>
    <div class="kode"><input id="kode" value="${esc(f.promo)}" placeholder="Kode promo" aria-label="Kode promo"><button class="tbl terang kecil" type="button" id="pakai">Pakai</button></div>
    <p role="status" class="${h.galatPromo ? 'galat' : 'bantu'}" style="margin-top:8px">${h.galatPromo || (h.promo ? esc(S.teksPromo(h.promo)) : pesanPromo || 'Coba WISUDA10 atau KDBARU')}</p>
    ${S.hitungOngkir(f.zona, items, f.metode) > (ONGKIR.find((o) => o.id === f.zona)?.biaya || 0) ? '<p class="bantu">Ongkir sudah termasuk mobil toko untuk rangkaian besar.</p>' : ''}
    <button class="tbl terang penuh">Buat pesanan</button>
    <p class="bantu">Mode demo: pesanan dicatat, tetapi tidak ada uang yang ditagih.</p></aside></form>`;
}

const simpanIsian = () => S.simpan('isian', f);
function bacaForm() {
  const form = $('form', wadah);
  if (!form) return;
  const d = new FormData(form);
  ['catatan', 'metode', 'tgl', 'nama', 'hp', 'pNama', 'pHp', 'zona', 'pAlamat', 'bayar'].forEach((k) => { if (d.has(k)) f[k] = d.get(k); });
  f.slot = d.has('slot') ? Number(d.get('slot')) : null;
  if (f.metode === 'antar' && form.elements.kejutan) { f.kejutan = d.has('kejutan'); f.simpanAlamat = d.has('simpanAlamat'); }
  simpanIsian();
}
wadah.addEventListener('input', (e) => {
  bacaForm();
  // Pesan galat hilang begitu isiannya mulai diperbaiki.
  if (galat[e.target.name]) {
    delete galat[e.target.name];
    const m = e.target.closest('.medan');
    m.classList.remove('salah');
    m.querySelector('.galat')?.remove();
  }
});
wadah.addEventListener('change', (e) => {
  bacaForm();
  if (e.target.name === 'simpanan' && e.target.value !== '') {
    const a = S.ambil('alamat', [])[e.target.value];
    Object.assign(f, { pNama: a.nama, pHp: a.hp, pAlamat: a.alamat, zona: a.zona });
    simpanIsian();
  }
  if (['metode', 'tgl', 'zona', 'simpanan'].includes(e.target.name)) tampil();
});
wadah.addEventListener('click', (e) => {
  const q = e.target.closest('[data-q]');
  const h = e.target.closest('[data-hapus]');
  if (q) { const x = S.keranjang().find((i) => i.uid === q.dataset.uid); S.ubahItem(x.uid, { qty: x.qty + Number(q.dataset.q) }); }
  if (h) { S.ubahItem(h.dataset.hapus, { qty: 0 }); kabar('Buket dihapus dari keranjang'); }
  if (e.target.id === 'pakai') { f.promo = $('#kode').value.trim().toUpperCase(); simpanIsian(); tampil(); }
});
wadah.addEventListener('keydown', (e) => { if (e.target.id === 'kode' && e.key === 'Enter') { e.preventDefault(); $('#pakai').click(); } });

wadah.addEventListener('submit', (e) => {
  e.preventDefault();
  bacaForm();
  const nomor = (n) => /^(\+?62|0)8\d{7,12}$/.test((n || '').replace(/[\s-]/g, ''));
  galat = {};
  if (f.slot === null) galat.slot = 'Pilih jam pengiriman.';
  if (!f.nama?.trim()) galat.nama = 'Isi namamu.';
  if (!nomor(f.hp)) galat.hp = 'Isi nomor yang aktif, misalnya 081234567890.';
  if (f.metode === 'antar') {
    if (!f.pNama?.trim()) galat.pNama = 'Isi nama penerima.';
    if (!nomor(f.pHp)) galat.pHp = 'Isi nomor penerima supaya kurir bisa menghubungi.';
    if ((f.pAlamat || '').trim().length < 8) galat.pAlamat = 'Isi alamat lengkap dan patokannya.';
  }
  if (Object.keys(galat).length) {
    tampil();
    const el = $('.salah input, .salah textarea', wadah) || $('#slot input:not(:disabled)', wadah);
    el?.focus({ preventScroll: true });
    ($('.galat:not(.ringkas .galat)', wadah) || wadah).scrollIntoView({ block: 'center' });
    return;
  }
  const items = S.keranjang();
  const h = hitung(items);
  const antar = f.metode === 'antar';
  if (antar && f.simpanAlamat) {
    const a = S.ambil('alamat', []);
    if (!a.some((x) => x.alamat === f.pAlamat)) S.simpan('alamat', [...a, { nama: f.pNama, hp: f.pHp, alamat: f.pAlamat, zona: f.zona }]);
  }
  const o = S.buatPesanan({
    items, catatan: f.catatan || '', metode: f.metode, tgl: f.tgl, slot: f.slot, zona: antar ? f.zona : '',
    pengirim: { nama: f.nama.trim(), hp: f.hp }, penerima: antar ? { nama: f.pNama.trim(), hp: f.pHp, alamat: f.pAlamat.trim() } : null,
    kejutan: antar && f.kejutan, bayar: f.bayar, promo: h.promo?.kode || '', sub: h.sub, ongkir: h.ongkir, potong: h.potong, total: h.total,
  });
  S.simpan('milikku', [o.no, ...S.ambil('milikku', [])]);
  S.simpan('keranjang', []);
  S.simpan('isian', { nama: f.nama, hp: f.hp });
  location.href = `lacak.html?no=${o.no}`;
});

S.pantau('keranjang', tampil);
tampil();
