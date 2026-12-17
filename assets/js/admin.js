import { STATUS, SLOT, ONGKIR, KATEGORI, TOKO, WRAPPING, PITA } from './data.js';
import { $, $$, urlFoto, rincianItem, kabar, kecilkan, esc } from './ui.js';
import * as S from './store.js';

const kini = S.wib().tgl;
const TAB = [['ringkasan', 'Ringkasan'], ['pesanan', 'Pesanan'], ['produk', 'Produk dan stok'], ['slot', 'Slot kirim'], ['promo', 'Promo'], ['chat', 'Chat'], ['pelanggan', 'Pelanggan']];
let tab = TAB.some((t) => `#${t[0]}` === location.hash) ? location.hash.slice(1) : 'ringkasan';
let hari = kini;
let cari = '';
const panel = $('#panel');

/* ---------- Data contoh, supaya panel tidak kosong saat pertama dibuka ---------- */
function isiContoh() {
  const p = S.produkAktif();
  const orang = ['Rina', 'Fajar', 'Cut Maya', 'Iqbal', 'Sarah', 'Teuku Arif', 'Nadia', 'Haikal'];
  const acuan = ['rose-burgundy', 'satin-mini', 'matahari-kampus', 'awan-pink', 'lhoknga', 'ulee-lheue', 'rose-burgundy', 'gunongan', 'satin-mini', 'blang-padang', 'matahari-kampus', 'rose-burgundy', 'kering-krem', 'beruang-merah', 'awan-pink', 'vas-mawar-pink', 'satin-mini', 'seulawah'];
  const daftar = acuan.map((id, i) => {
    const x = p.find((y) => y.id === id);
    const uk = x.ukuran ? ['S', 'M', 'L'][i % 3] : '';
    const mundur = i < 6 ? 0 : 1 + Math.floor((i - 6) / 2);
    const harga = S.hargaUkuran(x, uk);
    const z = ONGKIR[i % 6];
    const qty = id === 'satin-mini' ? 4 : 1;
    return {
      contoh: true, no: `KD-${S.tambahHari(kini, -mundur).slice(2).replaceAll('-', '')}-C${String(i + 10)}`, dibuat: Date.now() - mundur * 864e5 - i * 6e5,
      status: mundur ? 'selesai' : ['masuk', 'konfirmasi', 'dirangkai', 'masuk', 'preview', 'dikirim'][i], log: {},
      items: [{ pid: id, nama: x.nama, foto: x.foto, fx: x.fx, fy: x.fy, z: x.z, ukuran: uk, wrap: uk ? WRAPPING[i % 6].nama : '', pita: uk ? PITA[i % 4].nama : '', tambahan: [], kartu: { teks: ['Selamat wisuda.', 'Selamat ulang tahun, Mak.', ''][i % 3], dari: orang[i % 8] }, harga, qty }],
      catatan: i === 2 ? 'Jangan terlalu lebar, dibawa naik motor.' : '', metode: 'antar', tgl: S.tambahHari(kini, -mundur), slot: [1, 2, 2, 4, 1, 0][i % 6], zona: z.id,
      pengirim: { nama: `${orang[i % 8]} (contoh)`, hp: '0800000000' }, penerima: { nama: `Penerima ${i + 1} (contoh)`, hp: '0800000000', alamat: 'Alamat contoh' },
      kejutan: i % 3 === 0, bayar: 'qris', promo: '', sub: harga * qty, ongkir: z.biaya, potong: 0, total: harga * qty + z.biaya,
    };
  });
  S.simpan('pesanan', [...S.pesanan(), ...daftar]);
  S.simpan('contoh', kini);
}
if (!S.ambil('contoh', '')) isiContoh();

/* ---------- Bagian-bagian panel ---------- */
const laku = (o) => !['bayar', 'batal'].includes(o.status);
const namaStatus = (s) => ({ bayar: 'Belum dibayar', batal: 'Dibatalkan' })[s] || STATUS[S.urutanStatus(s)].nama;
const fotoItem = (x) => (x.foto?.startsWith('data:') ? x.foto : urlFoto(x.foto, { w: 200, ar: 0.8, fx: x.fx, fy: x.fy, z: x.z }));
const ringkasRp = (n) => (n >= 1e6 ? `${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt` : n >= 1e3 ? `${Math.round(n / 1e3)} rb` : String(n));

const ISI = {
  ringkasan() {
    const semua = S.pesanan().filter(laku);
    const tujuh = Array.from({ length: 7 }, (_, i) => S.tambahHari(kini, i - 6)).map((t) => {
      const o = semua.filter((x) => x.tgl === t);
      return { t, n: o.length, rp: o.reduce((a, x) => a + x.total, 0) };
    });
    const ini = tujuh[6];
    const maks = Math.max(1, ...tujuh.map((x) => x.rp));
    const perlu = semua.filter((o) => o.tgl === kini && ['masuk', 'konfirmasi', 'dirangkai'].includes(o.status)).length;
    const total7 = tujuh.reduce((a, x) => a + x.rp, 0);
    const jml7 = tujuh.reduce((a, x) => a + x.n, 0);
    const produk = {};
    semua.filter((o) => o.tgl >= tujuh[0].t).forEach((o) => o.items.forEach((x) => { produk[x.nama] = (produk[x.nama] || 0) + x.qty; }));
    const top = Object.entries(produk).sort((a, b) => b[1] - a[1]).slice(0, 6);
    const tipis = S.produkAktif().filter((x) => x.aktif && x.stok < 5);
    return `<div class="angka-baris">
      <div><span>Omzet hari ini</span><strong>${S.rupiah(ini.rp)}</strong></div>
      <div><span>Pesanan hari ini</span><strong>${ini.n}</strong></div>
      <div><span>Masih harus dirangkai</span><strong>${perlu}</strong></div>
      <div><span>Rata-rata per pesanan, 7 hari</span><strong>${S.rupiah(jml7 ? total7 / jml7 : 0)}</strong></div></div>
    <div class="dua-kolom">
      <section><h2>Omzet 7 hari terakhir</h2><p class="redup">Total ${S.rupiah(total7)} dari ${jml7} pesanan</p>
        <div class="batang" role="img" aria-label="Grafik batang omzet tujuh hari terakhir">${tujuh.map((x, i) => `<div class="kol" tabindex="0" data-tip="${S.tglPanjang(x.t)}: ${S.rupiah(x.rp)}, ${x.n} pesanan"><span class="nilai">${x.rp === maks || i === 6 ? ringkasRp(x.rp) : ''}</span><i style="height:${(x.rp / maks) * 100}%"></i><small>${new Date(`${x.t}T12:00Z`).toLocaleDateString('id-ID', { weekday: 'short', timeZone: 'UTC' })}</small></div>`).join('')}</div>
        <details><summary class="taut">Lihat sebagai tabel</summary><table class="tabel"><thead><tr><th>Tanggal</th><th class="angka">Pesanan</th><th class="angka">Omzet</th></tr></thead><tbody>${tujuh.map((x) => `<tr><td>${S.tglPanjang(x.t)}</td><td class="angka">${x.n}</td><td class="angka">${S.rupiah(x.rp)}</td></tr>`).join('')}</tbody></table></details></section>
      <section><h2>Paling laku</h2><p class="redup">Jumlah terjual, 7 hari terakhir</p><div class="baring">${top.map(([n, v]) => `<div><span>${esc(n)}</span><i style="width:${(v / top[0][1]) * 100}%"></i><b>${v}</b></div>`).join('') || '<p>Belum ada penjualan.</p>'}</div></section></div>
    <section style="margin-top:44px"><h2>Stok menipis</h2>${tipis.length ? `<table class="tabel"><thead><tr><th>Produk</th><th class="angka">Cukup untuk</th></tr></thead><tbody>${tipis.map((x) => `<tr><td>${esc(x.nama)}</td><td class="angka">${x.stok} rangkaian</td></tr>`).join('')}</tbody></table>` : '<p class="redup">Semua stok aman.</p>'}</section>
    <p style="margin-top:36px" class="aksi-baris"><button class="tbl garis kecil" data-a="csv">Unduh laporan CSV</button><button class="taut" data-a="reset">Hapus data contoh</button></p>`;
  },
  pesanan() {
    const semua = S.pesanan().filter((o) => (cari ? (o.no + o.pengirim.nama + (o.penerima?.nama || '')).toLowerCase().includes(cari) : o.tgl === hari)).sort((a, b) => a.slot - b.slot || a.dibuat - b.dibuat);
    const aktif = semua.filter((o) => !['selesai', 'batal'].includes(o.status));
    const beres = semua.filter((o) => ['selesai', 'batal'].includes(o.status));
    const kartu = (o) => {
      const i = S.urutanStatus(o.status);
      const lanjut = { masuk: 'Konfirmasi pesanan', konfirmasi: 'Mulai merangkai', dikirim: 'Tandai diterima' }[o.status];
      return `<article class="pesan-kartu"><img src="${fotoItem(o.items[0])}" alt="" width="96" height="120" loading="lazy"><div class="pesan-isi">
        <div class="pesan-atas"><strong>${SLOT[o.slot]}</strong><span class="status s-${o.status}">${namaStatus(o.status)}</span></div>
        <p>${o.items.map((x) => `<b>${esc(x.nama)}</b>${x.qty > 1 ? ` ×${x.qty}` : ''}${rincianItem(x) || x.detail ? `, ${esc([x.detail, rincianItem(x)].filter(Boolean).join(', ').toLowerCase())}` : ''}`).join('<br>')}</p>
        ${o.items.some((x) => x.custom && x.foto?.startsWith('data:')) ? '<p class="redup">Ada foto referensi dari pembeli.</p>' : ''}
        ${o.catatan || o.items.some((x) => x.catatan) ? `<p class="catatan">Catatan: ${esc([o.catatan, ...o.items.map((x) => x.catatan)].filter(Boolean).join(' '))}</p>` : ''}
        ${o.revisi ? `<p class="catatan">Revisi: ${esc(o.revisi)}</p>` : ''}${o.komplain ? `<p class="catatan">Komplain: ${esc(o.komplain.teks)}${o.komplain.foto ? ' (ada foto)' : ''}</p>` : ''}
        <p class="redup">${o.no}, ${o.metode === 'ambil' ? 'diambil di toko' : `untuk ${esc(o.penerima?.nama)}, ${esc(ONGKIR.find((z) => z.id === o.zona)?.nama)}`}${o.kejutan ? ', kejutan' : ''}</p>
        <div class="aksi-baris">${lanjut ? `<button class="tbl kecil" data-a="maju" data-no="${o.no}">${lanjut}</button>` : ''}
          ${o.status === 'dirangkai' || o.status === 'preview' ? `<label class="tbl kecil${o.status === 'preview' ? ' garis' : ''}">${o.preview ? 'Ganti foto hasil' : 'Unggah foto hasil'}<input type="file" accept="image/*" data-foto="${o.no}" hidden></label>` : ''}
          ${o.status === 'dirangkai' ? `<button class="taut" data-a="maju" data-no="${o.no}">Pakai foto katalog</button>` : ''}
          ${o.status === 'preview' ? '<span class="redup">Menunggu persetujuan pembeli</span>' : ''}
          ${i >= 0 ? `<button class="taut" data-cetak="kartu" data-no="${o.no}">Cetak kartu</button><button class="taut" data-cetak="label" data-no="${o.no}">Cetak label</button>` : ''}
          ${o.komplain && !o.komplain.beres ? `<button class="taut" data-a="ulang" data-no="${o.no}">Kirim ulang</button><button class="taut" data-a="refund" data-no="${o.no}">Refund</button>` : ''}</div></div></article>`;
    };
    return `<div class="alat"><label class="medan"><span>Tanggal kirim</span><input type="date" id="hari" value="${hari}"></label><label class="medan" style="flex:1"><span>Cari</span><input type="search" id="cari" placeholder="Nomor pesanan atau nama" value="${esc(cari)}"></label></div>
      <p class="redup" style="margin-bottom:18px">${cari ? 'Hasil pencarian' : S.tglPanjang(hari)}, ${aktif.length} dikerjakan, ${beres.length} selesai. Diurutkan dari jam kirim paling awal.</p>
      ${aktif.map(kartu).join('') || '<p class="kosong">Tidak ada antrean di tanggal ini.</p>'}
      ${beres.length ? `<details style="margin-top:28px"><summary class="taut">Sudah selesai, ${beres.length} pesanan</summary>${beres.map(kartu).join('')}</details>` : ''}`;
  },
  produk() {
    return `<div class="gulir"><table class="tabel tabel-isi"><thead><tr><th>Produk</th><th>Kategori</th><th>Harga dasar</th><th>Stok</th><th>Tampil</th></tr></thead><tbody>${S.produkAktif().map((p) => `<tr><td><span class="sel-foto"><img src="${urlFoto(p.foto, { w: 88, ar: 0.8, fx: p.fx, fy: p.fy, z: p.z })}" alt="" width="44" height="55" loading="lazy">${esc(p.nama)}</span></td><td>${KATEGORI.find((k) => k.id === p.kat).nama}</td><td><input type="number" step="5000" min="0" value="${p.harga}" data-p="${p.id}" data-k="harga" aria-label="Harga ${esc(p.nama)}"></td><td><input type="number" min="0" value="${p.stok}" data-p="${p.id}" data-k="stok" aria-label="Stok ${esc(p.nama)}"></td><td><label class="saklar"><input type="checkbox" data-p="${p.id}" data-k="aktif"${p.aktif ? ' checked' : ''} aria-label="Tampilkan ${esc(p.nama)}"></label></td></tr>`).join('')}</tbody></table></div><p class="redup" style="margin-top:18px">Perubahan langsung terlihat di katalog. Stok 0 membuat produk bertanda "Stok habis".</p>`;
  },
  slot() {
    return `<div class="gulir"><table class="tabel tabel-isi"><thead><tr><th>Tanggal</th>${SLOT.map((s) => `<th>${s}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: 7 }, (_, i) => S.tambahHari(kini, i)).map((t) => `<tr><td style="white-space:nowrap">${S.tglPanjang(t)}</td>${SLOT.map((_, i) => { const k = S.kuota()[t]?.[i] ?? TOKO.kuotaPerSlot; const isi = S.pesanan().filter((o) => o.tgl === t && o.slot === i && o.status !== 'batal').length; return `<td><input type="number" min="0" max="50" value="${k}" data-slot="${t}" data-i="${i}" aria-label="Kuota ${t} ${SLOT[i]}"><small class="redup">${isi} terisi</small></td>`; }).join('')}</tr>`).join('')}</tbody></table></div><p class="redup" style="margin-top:18px">Isi 0 untuk menutup slot, misalnya saat libur atau hari wisuda sudah penuh.</p>`;
  },
  promo() {
    return `<table class="tabel" style="max-width:820px"><thead><tr><th>Kode</th><th>Keterangan</th><th>Aktif</th></tr></thead><tbody>${S.promo().map((v, i) => `<tr><td><strong>${esc(v.kode)}</strong></td><td>${esc(v.teks)}</td><td><label class="saklar"><input type="checkbox" data-promo="${i}"${v.aktif ? ' checked' : ''} aria-label="Aktifkan ${esc(v.kode)}"></label></td></tr>`).join('')}</tbody></table>
    <form id="promo-baru" class="blok" style="max-width:820px;border:0;margin-top:20px"><h2>Kode baru</h2><div class="dua"><label class="medan"><span>Kode</span><input name="kode" required maxlength="16" pattern="[A-Za-z0-9]+" style="text-transform:uppercase"></label><label class="medan"><span>Jenis</span><select name="jenis"><option value="persen">Persen</option><option value="rupiah">Rupiah</option></select></label><label class="medan"><span>Nilai</span><input name="nilai" type="number" min="1" required></label><label class="medan"><span>Minimal belanja</span><input name="min" type="number" min="0" step="5000" value="100000" required></label></div><div><button class="tbl">Simpan kode</button></div></form>`;
  },
  chat() {
    const d = S.ambil('chat', null);
    if (!d || d.pesan.length < 2) return '<div class="kosong"><h2>Belum ada chat</h2><p>Chat dari website masuk ke sini, lengkap dengan foto referensi dan nomor pesanannya.</p></div>';
    if (d.belumDibaca) { d.belumDibaca = 0; S.simpan('chat', d); }
    return `<div class="inbox"><p class="redup">Pengunjung browser ini${d.order ? `, terkait pesanan ${d.order}` : ''}. ${d.mode === 'florist' ? 'Menunggu balasan florist.' : 'Masih dilayani jawaban otomatis.'}</p><div class="inbox-isi">${d.pesan.map((p) => `<div class="gelembung${p.dari === 'saya' ? '' : ' saya'}">${p.img ? `<img src="${esc(p.img)}" alt="Lampiran">` : ''}${esc(p.teks)}</div>`).join('')}</div><form id="balas" style="display:flex;gap:10px"><label class="medan" style="flex:1"><input name="t" placeholder="Balas sebagai florist" aria-label="Balas" autocomplete="off" required></label><button class="tbl kecil">Kirim</button></form></div>`;
  },
  pelanggan() {
    const m = new Map();
    S.pesanan().filter(laku).forEach((o) => { const k = o.pengirim.nama; const x = m.get(k) || { n: 0, rp: 0, akhir: '', fav: {} }; x.n += 1; x.rp += o.total; if (o.tgl > x.akhir) x.akhir = o.tgl; o.items.forEach((i) => { x.fav[i.nama] = (x.fav[i.nama] || 0) + 1; }); m.set(k, x); });
    const b = [...m].sort((a, c) => c[1].rp - a[1].rp);
    return b.length ? `<div class="gulir"><table class="tabel"><thead><tr><th>Nama</th><th>Sering membeli</th><th>Terakhir</th><th class="angka">Pesanan</th><th class="angka">Total belanja</th></tr></thead><tbody>${b.map(([n, x]) => `<tr><td><strong>${esc(n)}</strong></td><td>${esc(Object.entries(x.fav).sort((a, c) => c[1] - a[1])[0][0])}</td><td>${S.tglPanjang(x.akhir)}</td><td class="angka">${x.n}</td><td class="angka">${S.rupiah(x.rp)}</td></tr>`).join('')}</tbody></table></div>` : '<div class="kosong"><h2>Belum ada pelanggan</h2><p>Data pelanggan terisi sendiri dari pesanan yang masuk.</p></div>';
  },
};

function tampil() {
  const belum = S.ambil('chat', {}).belumDibaca || 0;
  $('#tab').innerHTML = TAB.map(([id, n]) => `<button type="button" role="tab" data-t="${id}" aria-selected="${id === tab}">${n}${id === 'chat' && belum && tab !== 'chat' ? ` (${belum})` : ''}</button>`).join('');
  panel.innerHTML = ISI[tab]();
}
$('#tab').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { tab = b.dataset.t; history.replaceState(null, '', `#${tab}`); tampil(); } });

/* ---------- Aksi ---------- */
function cetak(jenis, o) {
  const k = $('#cetak');
  const kartu = o.items.filter((x) => x.kartu?.teks);
  if (jenis === 'kartu' && !kartu.length) return kabar('Pesanan ini tidak memakai kartu ucapan');
  k.innerHTML = jenis === 'kartu'
    ? kartu.map((x) => `<div class="c-kartu"><p>${esc(x.kartu.teks)}</p>${x.kartu.dari && !o.kejutan ? `<small>dari ${esc(x.kartu.dari)}</small>` : ''}<em>K&amp;D Floré</em></div>`).join('')
    : `<div class="c-label"><strong>K&amp;D Floré</strong><p>${o.no}</p><h3>${esc(o.penerima?.nama || 'Ambil di toko')}</h3><p>${esc(o.penerima?.hp || '')}</p><p>${esc(o.penerima?.alamat || '')}</p><p>${esc(ONGKIR.find((z) => z.id === o.zona)?.nama || '')}</p><p><b>${S.tglPanjang(o.tgl)}, ${SLOT[o.slot]}</b></p><p>${o.items.map((x) => esc(x.nama)).join(', ')}</p><p><b>${o.kejutan ? 'KEJUTAN: jangan sebut harga dan pengirim.' : ''} Jaga tegak, jangan ditumpuk.</b></p></div>`;
  print();
}
panel.addEventListener('click', (e) => {
  const c = e.target.closest('[data-cetak]');
  if (c) return cetak(c.dataset.cetak, S.cariPesanan(c.dataset.no));
  const b = e.target.closest('[data-a]');
  if (!b) return;
  const { a, no } = b.dataset;
  const o = no && S.cariPesanan(no);
  if (a === 'maju') S.ubahPesanan(no, { status: STATUS[S.urutanStatus(o.status) + 1].id });
  if (a === 'ulang') { S.ubahPesanan(no, { status: 'dirangkai', komplain: { ...o.komplain, beres: 'ulang' } }); kabar('Masuk antrean lagi untuk dikirim ulang'); }
  if (a === 'refund') { S.ubahPesanan(no, { status: 'batal', komplain: { ...o.komplain, beres: 'refund' } }); kabar('Ditandai refund'); }
  if (a === 'reset') { S.simpan('pesanan', S.pesanan().filter((x) => !x.contoh)); kabar('Data contoh dihapus'); }
  if (a === 'csv') {
    const aman = (s) => `"${String(s).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
    const baris = [['Nomor', 'Tanggal', 'Jam', 'Produk', 'Pengirim', 'Status', 'Ongkir', 'Total'], ...S.pesanan().map((x) => [x.no, x.tgl, SLOT[x.slot], x.items.map((i) => i.nama).join(' + '), x.pengirim.nama, namaStatus(x.status), x.ongkir, x.total])];
    const u = URL.createObjectURL(new Blob(['\ufeff' + baris.map((r) => r.map(aman).join(',')).join('\n')], { type: 'text/csv' }));
    Object.assign(document.createElement('a'), { href: u, download: `laporan-kd-flore-${kini}.csv` }).click();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
  }
});
panel.addEventListener('change', async (e) => {
  const i = e.target;
  if (i.dataset.foto) {
    try { const g = await kecilkan(i.files[0], 800); S.ubahPesanan(i.dataset.foto, { preview: g, status: 'preview' }); kabar('Foto dikirim ke pembeli untuk disetujui'); } catch (x) { kabar(x.message); }
  }
  if (i.dataset.p) { S.ubahProduk(i.dataset.p, { [i.dataset.k]: i.type === 'checkbox' ? i.checked : Math.max(0, Number(i.value)) }); kabar('Produk diperbarui'); }
  if (i.dataset.slot) { const k = S.kuota(); k[i.dataset.slot] = { ...k[i.dataset.slot], [i.dataset.i]: Math.max(0, Number(i.value)) }; S.simpan('kuota', k); kabar('Kuota diperbarui'); }
  if (i.dataset.promo) { const v = S.promo(); v[i.dataset.promo].aktif = i.checked; S.simpan('promo', v); kabar(i.checked ? 'Kode diaktifkan' : 'Kode dimatikan'); }
  if (i.id === 'hari' && i.value) { hari = i.value; cari = ''; tampil(); }
  if (i.id === 'cari') { cari = i.value.trim().toLowerCase(); tampil(); }
});
panel.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  if (e.target.id === 'promo-baru') {
    const n = Number(d.nilai);
    if (d.jenis === 'persen' && n > 90) return kabar('Potongan persen maksimal 90');
    const min = Number(d.min);
    S.simpan('promo', [...S.promo().filter((v) => v.kode !== d.kode.toUpperCase()), { kode: d.kode.toUpperCase(), jenis: d.jenis, nilai: n, min, aktif: true, teks: `Potongan ${d.jenis === 'persen' ? `${n}%` : S.rupiah(n)} untuk belanja mulai ${S.rupiah(min)}` }]);
    kabar('Kode promo disimpan'); tampil();
  }
  if (e.target.id === 'balas') { const c = S.ambil('chat', null); c.pesan.push({ dari: 'florist', teks: d.t, pada: Date.now() }); c.mode = 'florist'; S.simpan('chat', c); }
});

/* Tooltip grafik */
const tip = $('#tip');
const tunjuk = (e) => { const k = e.target.closest?.('[data-tip]'); tip.hidden = !k; if (k) { const r = k.getBoundingClientRect(); tip.textContent = k.dataset.tip; tip.style.left = `${Math.min(Math.max(r.left + r.width / 2, 120), innerWidth - 120)}px`; tip.style.top = `${r.top + scrollY - 8}px`; } };
panel.addEventListener('pointerover', tunjuk);
panel.addEventListener('focusin', tunjuk);
panel.addEventListener('pointerleave', () => { tip.hidden = true; });

S.pantau('pesanan', () => ['ringkasan', 'pesanan', 'slot', 'pelanggan'].includes(tab) && tampil());
S.pantau('chat', tampil);
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (ISI[h]) { tab = h; tampil(); } });
tampil();
