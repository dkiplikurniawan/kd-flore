import { STATUS, BAYAR, ONGKIR, TOKO } from './data.js';
import { $, ikon, urlFoto, rincianItem, kabar, kecilkan, wa, esc } from './ui.js';
import * as S from './store.js';
import { t } from './bahasa.js';

const wadah = $('#lacak');
let no = new URLSearchParams(location.search).get('no')?.toUpperCase() || '';
let mode = ''; // 'jadwal' | 'revisi' | 'komplain' | 'batal' | 'ulasan'

const fotoItem = (x, w = 160) => (x.foto?.startsWith('data:') ? x.foto : urlFoto(x.foto, { w, ar: 0.8, fx: x.fx, fy: x.fy, z: x.z }));

function awal() {
  const milik = S.ambil('milikku', []).map(S.cariPesanan).filter(Boolean);
  wadah.innerHTML = `<div class="kosong"><h2>${no ? 'Nomor ini tidak ditemukan' : 'Masukkan nomor pesananmu'}</h2><p>${no ? 'Periksa lagi hurufnya. Di versi demo, pesanan hanya bisa dilacak dari browser yang dipakai memesan.' : 'Nomornya ada di halaman konfirmasi dan di pesan WhatsApp.'}</p>${milik.length ? '' : '<button class="tbl" type="button" id="contoh">Buat pesanan contoh</button>'}</div>
  ${milik.length ? `<div class="daftar" style="padding-bottom:100px;max-width:720px">${milik.map((o) => `<a href="?no=${o.no}" style="text-decoration:none"><span><strong>${o.no}</strong><br><span class="redup">${esc(o.items.map((x) => t(x.nama)).join(', '))}, ${S.tglPanjang(o.tgl)}</span></span><span>${esc(namaStatus(o))}</span></a>`).join('')}</div>` : ''}`;
}
const namaStatus = (o) => ({ bayar: 'Menunggu pembayaran', batal: 'Dibatalkan' })[o.status] || STATUS[S.urutanStatus(o.status)].nama;

function tampil() {
  const o = S.cariPesanan(no);
  if (!o) return awal();
  document.title = `${t('Pesanan {x}', { x: o.no })}, K&D Floré`;
  const ke = S.urutanStatus(o.status);
  const bisaUbah = ['bayar', 'masuk', 'konfirmasi'].includes(o.status);
  const jejak = STATUS.map((s, i) => {
    const kelas = i < ke || o.status === 'selesai' ? 'lewat' : i === ke ? 'kini' : '';
    let isi = '';
    if (s.id === 'preview' && ke >= 3) {
      const f = o.preview || fotoItem(o.items[0], 800);
      isi = `<div class="pratinjau"><img src="${f}" alt="Foto hasil rangkaian">${o.preview ? '' : '<small class="bantu">Contoh foto. Di toko, florist mengunggah foto buket yang sudah jadi.</small>'}${o.revisi ? `<p>${t('Catatan revisi')}: <span translate="no">${esc(o.revisi)}</span></p>` : ''}
      ${o.status === 'preview' ? (mode === 'revisi' ? form('revisi', 'Apa yang perlu diubah?', 'Misalnya: pitanya dibuat lebih panjang.', 'Kirim revisi') : `<div class="aksi-baris"><button class="tbl" data-a="setuju">Setuju, kirim buketnya</button><button class="taut" data-m="revisi">Minta revisi</button></div>`) : ''}</div>`;
    }
    return `<li class="${kelas}"${i === ke ? ' aria-current="step"' : ''}><span class="bulat">${ikon('cek')}</span><strong>${s.nama}</strong>${o.log[s.id] ? `<time>${S.jamMenit(o.log[s.id])}</time>` : ''}<p>${s.teks}</p>${isi}</li>`;
  }).join('');

  const kiri = o.status === 'bayar' ? `<h2 style="font-size:clamp(30px,3.4vw,48px)">Selesaikan pembayaran</h2>
      <p style="margin:16px 0 22px;max-width:50ch">${t('Pesananmu sudah tercatat. Bayar {x} lewat {cara}, lalu konfirmasinya masuk otomatis.', { x: S.rupiah(o.total), cara: t(BAYAR.find((b) => b.id === o.bayar).nama) })}</p>
      <div class="demo"><p>Mode demo: di toko yang sudah berjalan, halaman payment gateway resmi (misalnya Midtrans atau Xendit) terbuka di sini. Tidak ada uang yang ditagih.</p><button class="tbl" data-a="lunas">Anggap sudah dibayar</button></div>`
    : o.status === 'batal' ? '<h2 style="font-size:clamp(30px,3.4vw,48px)">Pesanan dibatalkan</h2><p style="margin-top:16px;max-width:46ch">Dana yang sudah dibayar kembali penuh dalam 1 sampai 3 hari kerja.</p><a class="tbl" href="katalog.html" style="margin-top:22px">Pilih buket lain</a>'
      : `<ol class="jejak">${jejak}</ol>
      ${o.status === 'selesai' ? selesai(o) : `<div class="demo"><p>Mode demo: status ini diubah florist dari <a href="admin.html#pesanan">panel admin</a>. Buka di tab lain untuk melihatnya berubah langsung, atau majukan dari sini.</p>${o.status === 'preview' ? '' : '<button class="tbl garis kecil" data-a="maju">Majukan satu status</button>'}</div>`}`;

  wadah.innerHTML = `<div class="lacak"><div>${kiri}</div>
    <div class="rinci"><div><p class="redup">Nomor pesanan</p><p style="font-size:26px;font-weight:600">${o.no}</p></div>
      ${o.items.map((x) => `<div class="baris" style="grid-template-columns:70px 1fr"><img src="${fotoItem(x)}" alt="" style="width:70px;height:86px"><div><h3>${esc(x.qty > 1 ? t('{x}, {n} buah', { x: t(x.nama), n: x.qty }) : x.nama)}</h3><p>${esc(rincianItem(x))}</p>${x.kartu?.teks ? `<p>${t('Kartu')}: <span translate="no">${esc(x.kartu.teks)}</span></p>` : ''}</div></div>`).join('')}
      <dl><div><dt>${o.metode === 'ambil' ? 'Diambil di toko' : 'Dikirim'}</dt><dd>${S.tglPanjang(o.tgl)}, ${S.slotNama(o.slot)} WIB</dd></div>
      ${o.penerima ? `<div><dt>Penerima</dt><dd translate="no">${esc(o.penerima.nama)}, ${esc(o.penerima.alamat)}, ${esc(t(ONGKIR.find((z) => z.id === o.zona)?.nama))}</dd></div>` : `<div><dt>Alamat toko</dt><dd>${TOKO.alamat}</dd></div>`}
      ${o.kejutan ? '<div><dt>Kejutan</dt><dd>Harga dan nama pengirim disembunyikan</dd></div>' : ''}${o.catatan ? `<div><dt>Catatan</dt><dd translate="no">${esc(o.catatan)}</dd></div>` : ''}
      <div><dt>Total</dt><dd><strong>${S.rupiah(o.total)}</strong> <span class="redup">${t('termasuk ongkir {x}', { x: S.rupiah(o.ongkir) })}</span></dd></div></dl>
      ${mode === 'jadwal' ? jadwal(o) : mode === 'batal' ? '<div class="demo"><p>Batalkan pesanan ini? Dana kembali penuh karena bunganya belum dirangkai.</p><div class="aksi-baris"><button class="tbl kecil" data-a="batal">Ya, batalkan</button><button class="taut" data-m="">Tidak jadi</button></div></div>' : ''}
      <div class="aksi-baris">${bisaUbah && !mode ? '<button class="taut" data-m="jadwal">Ubah jadwal</button><button class="taut" data-m="batal">Batalkan</button>' : ''}<a class="taut" target="_blank" rel="noopener" href="${esc(wa(teksWa(o)))}">Kirim ringkasan ke WhatsApp</a><button class="taut" data-chat="order:${o.no}">Chat soal pesanan ini</button></div></div></div>`;
}
const form = (nama, label, contoh, tombol, unggah) => `<form data-f="${nama}" class="rinci" style="background:none;padding:18px"><label class="medan"><span>${label}</span><textarea name="teks" required placeholder="${contoh}"></textarea></label>${unggah ? '<label class="medan"><span>Foto</span><input type="file" name="foto" accept="image/*"></label>' : ''}<div class="aksi-baris"><button class="tbl kecil">${tombol}</button><button type="button" class="taut" data-m="">Tutup</button></div></form>`;
function selesai(o) {
  if (mode === 'komplain') return form('komplain', 'Apa yang tidak sesuai?', 'Misalnya: dua tangkai patah saat tiba.', 'Kirim laporan', true);
  if (mode === 'ulasan') return form('ulasan', 'Bagaimana buketnya?', 'Ceritakan singkat saja.', 'Kirim ulasan', true);
  return `<div class="rinci" style="background:none">${o.komplain ? `<p><strong>Laporanmu sudah diterima.</strong> Florist membalas lewat WhatsApp, lalu kamu pilih kirim ulang atau refund.</p>` : ''}${o.ulasan ? '<p><strong>Terima kasih ulasannya.</strong></p>' : ''}<div class="aksi-baris">${o.ulasan ? '' : '<button class="tbl kecil" data-m="ulasan">Tulis ulasan</button>'}${o.komplain ? '' : '<button class="taut" data-m="komplain">Buket rusak atau layu</button>'}</div></div>`;
}
function jadwal(o) {
  const tgl = o._tgl || o.tgl;
  return `<form data-f="jadwal" class="medan"><span>Jadwal baru</span><input type="date" name="tgl" value="${tgl}" min="${S.wib().tgl}"><div class="pilih">${S.slotTersedia(tgl).map((s) => `<label><input type="radio" name="slot" value="${s.i}"${s.sisa ? '' : ' disabled'}><span class="k">${s.nama}</span></label>`).join('')}</div><div class="aksi-baris"><button class="tbl kecil">Simpan jadwal</button><button type="button" class="taut" data-m="">Tutup</button></div></form>`;
}
const teksWa = (o) => [
  t('Halo K&D Floré, ini pesanan {x}.', { x: o.no }),
  ...o.items.map((x) => `- ${t(x.nama)}${x.ukuran ? ` (${x.ukuran})` : ''} x${x.qty}`),
  `${t('Jadwal')}: ${S.tglPanjang(o.tgl)}, ${S.slotNama(o.slot)} WIB`,
  `Total: ${S.rupiah(o.total)}`,
].join('\n');

wadah.addEventListener('click', (e) => {
  const m = e.target.closest('[data-m]');
  const a = e.target.closest('[data-a]')?.dataset.a;
  if (m) { mode = m.dataset.m; tampil(); }
  if (e.target.id === 'contoh') buatContoh();
  if (!a) return;
  const o = S.cariPesanan(no);
  mode = '';
  if (a === 'lunas') { S.ubahPesanan(no, { status: 'masuk' }); S.geserStok(o, -1); kabar('Pembayaran dikonfirmasi'); scrollTo({ top: 0 }); }
  if (a === 'maju') S.ubahPesanan(no, { status: STATUS[Math.min(S.urutanStatus(o.status) + 1, STATUS.length - 1)].id });
  if (a === 'setuju') { S.ubahPesanan(no, { status: 'dikirim' }); kabar('Disetujui, kurir segera berangkat'); }
  if (a === 'batal') { S.ubahPesanan(no, { status: 'batal' }); if (o.status !== 'bayar') S.geserStok(o, 1); kabar('Pesanan dibatalkan'); }
});
wadah.addEventListener('change', (e) => {
  if (e.target.name === 'tgl') { S.ubahPesanan(no, { _tgl: e.target.value }); }
});
wadah.addEventListener('submit', async (e) => {
  e.preventDefault();
  const jenis = e.target.dataset.f;
  const d = new FormData(e.target);
  if (jenis === 'jadwal') {
    if (!d.has('slot')) return kabar('Pilih jamnya dulu');
    S.ubahPesanan(no, { tgl: d.get('tgl'), slot: Number(d.get('slot')), _tgl: undefined });
    mode = ''; kabar('Jadwal diperbarui'); return tampil();
  }
  let gambar = '';
  try { if (d.get('foto')?.size) gambar = await kecilkan(d.get('foto'), 700); } catch (x) { return kabar(x.message); }
  mode = '';
  if (jenis === 'revisi') { S.ubahPesanan(no, { status: 'dirangkai', revisi: d.get('teks') }); kabar('Catatan revisi dikirim ke florist'); }
  else { S.ubahPesanan(no, { [jenis]: { teks: d.get('teks'), foto: gambar, pada: Date.now() } }); kabar(jenis === 'komplain' ? 'Laporan dikirim' : 'Ulasan dikirim'); }
});
$('#cari-no').addEventListener('submit', (e) => {
  e.preventDefault();
  no = new FormData(e.target).get('no').trim().toUpperCase();
  mode = '';
  history.replaceState(null, '', no ? `?no=${encodeURIComponent(no)}` : 'lacak.html');
  tampil();
});

function buatContoh() {
  const p = S.cariProduk('rose-burgundy');
  const o = S.buatPesanan({
    items: [{ pid: p.id, nama: p.nama, foto: p.foto, fx: p.fx, fy: p.fy, z: p.z, ukuran: 'M', wrap: 'Putih susu', pita: 'Satin burgundy', tambahan: [], kartu: { teks: 'Selamat ulang tahun.', dari: '' }, harga: S.hargaUkuran(p, 'M'), qty: 1 }],
    metode: 'antar', tgl: S.tambahHari(S.wib().tgl, 1), slot: 2, zona: 'kuta-alam', pengirim: { nama: 'Pembeli contoh', hp: '0800000000' },
    penerima: { nama: 'Penerima contoh', hp: '0800000000', alamat: 'Alamat contoh' }, kejutan: true, bayar: 'qris', sub: S.hargaUkuran(p, 'M'), ongkir: 15000, potong: 0, total: S.hargaUkuran(p, 'M') + 15000,
  });
  S.simpan('milikku', [o.no, ...S.ambil('milikku', [])]);
  S.ubahPesanan(o.no, { status: 'masuk' });
  no = o.no;
  history.replaceState(null, '', `?no=${no}`);
  tampil();
}
S.pantau('pesanan', tampil);
tampil();
