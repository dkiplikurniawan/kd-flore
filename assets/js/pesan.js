// Lembar pesan, satu-satunya langkah "checkout" di situs ini.
// Pembeli cukup memilih cara ambil, hari, jam, dan menulis nama. Tombolnya membuka
// WhatsApp toko dengan pesanan yang sudah tersusun. Toko tidak mengantar sendiri:
// buket diambil di toko atau dijemput Gojek/Grab yang dipesan pembeli.
import { TOKO } from './data.js';
import * as S from './store.js';
import { t } from './bahasa.js';
import { esc, ikon, wa } from './ui.js';

const CARA = [
  { id: 'toko', nama: 'Ambil sendiri', sub: 'Di toko, Darussalam' },
  { id: 'kurir', nama: 'Dijemput Gojek atau Grab', sub: 'Kamu yang pesan kurirnya' },
];

let dlg;
let data;

function siapkan() {
  dlg = document.createElement('dialog');
  dlg.className = 'pesan';
  dlg.setAttribute('aria-labelledby', 'pesan-judul');
  document.body.append(dlg);
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-tutup-pesan]')) dlg.close(); });
  dlg.addEventListener('change', (e) => {
    if (e.target.name === 'cara') ketCara();
    if (e.target.name === 'hari') pilihHari();
    if (e.target.name === 'tgl') isiJam(e.target.value);
    e.target.closest('.galat-ada')?.classList.remove('galat-ada');
  });
  dlg.addEventListener('input', (e) => e.target.closest('.galat-ada')?.classList.remove('galat-ada'));
  dlg.addEventListener('submit', kirim);
}

// Tiga hari terdekat yang bisa dipilih, ditambah "Tanggal lain".
function daftarHari() {
  const kini = S.wib().tgl;
  let mulai = S.tambahHari(kini, data.po || 0);
  if (mulai === kini && !S.jamAmbil(kini).length) mulai = S.tambahHari(kini, 1);
  return { mulai, hari: [0, 1, 2].map((i) => S.tambahHari(mulai, i)) };
}
function namaHari(tgl) {
  const kini = S.wib().tgl;
  if (tgl === kini) return t('Hari ini');
  if (tgl === S.tambahHari(kini, 1)) return t('Besok');
  return S.tglPendek(tgl);
}

export function bukaPesan(isi) {
  if (!dlg) siapkan();
  data = isi;
  const { mulai, hari } = daftarHari();
  dlg.innerHTML = `<form novalidate>
    <div class="pesan-kepala"><h2 id="pesan-judul">Pesan buket</h2><button class="pesan-tutup" type="button" data-tutup-pesan aria-label="Tutup">${ikon('tutup')}</button></div>
    <div class="pesan-isi">
      <div class="pesan-ringkas">${isi.gambar || ''}<div><strong>${esc(isi.nama)}</strong><span>${esc(isi.rincian)}</span><b>${isi.harga ? S.rupiah(isi.harga) : ''}</b></div></div>
      <fieldset class="pesan-blok"><legend>Cara ambil</legend>
        <div class="cara-ambil">${CARA.map((c, i) => `<label><input type="radio" name="cara" value="${c.id}"${i ? '' : ' checked'}><span><strong>${c.nama}</strong><small>${c.sub}</small></span></label>`).join('')}</div>
        <p class="bantu" id="ket-cara"></p>
      </fieldset>
      <fieldset class="pesan-blok" id="blok-waktu"><legend>Kapan diambil?</legend>
        <div class="pilih hari">${hari.map((h, i) => `<label><input type="radio" name="hari" value="${h}"${i ? '' : ' checked'}><span class="k">${esc(namaHari(h))}</span></label>`).join('')}<label><input type="radio" name="hari" value="lain"><span class="k">Tanggal lain</span></label></div>
        <label class="medan" id="tgl-lain" hidden><span>Tanggal</span><input type="date" name="tgl" min="${mulai}" max="${S.tambahHari(mulai, 90)}"></label>
        <label class="medan"><span>Jam</span><select name="jam" required></select></label>
        <p class="galat" id="galat-waktu" hidden>Pilih jam ambilnya dulu.</p>
      </fieldset>
      <label class="medan pesan-blok" id="blok-nama"><span>Nama kamu</span><input name="nama" autocomplete="name" maxlength="40" required placeholder="Untuk dicocokkan saat buket diambil"><span class="galat" hidden>Tulis namamu dulu.</span></label>
    </div>
    <div class="pesan-kaki">
      <button class="tbl penuh">${ikon('wa')}Kirim pesanan lewat WhatsApp</button>
      <p class="bantu">Belum ada yang dibayar di sini. Florist membalas di WhatsApp untuk konfirmasi stok dan cara bayar.</p>
    </div>
  </form>`;
  ketCara();
  isiJam(hari[0]);
  dlg.showModal();
}

function ketCara() {
  const kurir = dlg.querySelector('[name=cara]:checked').value === 'kurir';
  const peta = TOKO.peta ? ` <a href="${esc(TOKO.peta)}" target="_blank" rel="noopener">${esc(t('Buka peta'))}</a>` : '';
  dlg.querySelector('#ket-cara').innerHTML = kurir
    ? esc(t('Kami kabari di WhatsApp begitu buketnya siap. Pesan GoSend atau GrabExpress dengan titik jemput K&D Floré, ongkirnya dibayar ke kurir.')) + (data.besar ? ` <strong>${esc(t('Buket ini besar, pilih layanan mobil seperti GoCar atau GrabCar.'))}</strong>` : '')
    : esc(t('{x}. Sebutkan namamu saat mengambil.', { x: TOKO.alamat })) + peta;
  dlg.querySelector('#blok-waktu legend').textContent = t(kurir ? 'Kapan dijemput?' : 'Kapan diambil?');
}

function pilihHari() {
  const v = dlg.querySelector('[name=hari]:checked').value;
  const lain = dlg.querySelector('#tgl-lain');
  lain.hidden = v !== 'lain';
  isiJam(v === 'lain' ? lain.querySelector('input').value : v);
  if (v === 'lain') lain.querySelector('input').focus();
}

function isiJam(tgl) {
  const sel = dlg.querySelector('[name=jam]');
  const jamJam = tgl ? S.jamAmbil(tgl) : [];
  const lama = sel.value;
  sel.innerHTML = `<option value="">${esc(t(tgl ? 'Pilih jam' : 'Pilih tanggalnya dulu'))}</option>${jamJam.map((j) => `<option value="${j}"${j === lama ? ' selected' : ''}>${S.jam(j)}</option>`).join('')}`;
}

function tanggalTerpilih() {
  const v = dlg.querySelector('[name=hari]:checked').value;
  const tgl = v === 'lain' ? dlg.querySelector('[name=tgl]').value : v;
  return tgl && tgl >= dlg.querySelector('[name=tgl]').min ? tgl : '';
}

function kirim(e) {
  e.preventDefault();
  const f = e.target;
  const nama = f.nama.value.trim();
  const tgl = tanggalTerpilih();
  const jamAmbil = f.jam.value;
  const salah = [];
  if (!tgl || !jamAmbil) salah.push(dlg.querySelector('#blok-waktu'));
  if (!nama) salah.push(dlg.querySelector('#blok-nama'));
  dlg.querySelector('#galat-waktu').hidden = !!(tgl && jamAmbil);
  dlg.querySelector('#galat-waktu').textContent = t(tgl ? 'Pilih jam ambilnya dulu.' : 'Pilih tanggalnya dulu.');
  dlg.querySelector('#blok-nama .galat').hidden = !!nama;
  salah.forEach((x) => x.classList.add('galat-ada'));
  if (salah.length) {
    const hariLain = dlg.querySelector('[name=hari]:checked').value === 'lain';
    (salah[0].id === 'blok-nama' ? f.nama : hariLain && !tgl ? f.tgl : f.jam).focus();
    return;
  }

  const kurir = f.cara.value === 'kurir';
  const blok = [
    [t('Halo K&D Floré, saya mau pesan:')],
    [...data.baris, data.harga && data.hargaDiPesan !== false ? `${t(data.perkiraan ? 'Perkiraan total' : 'Harga')}: ${S.rupiah(data.harga)}` : ''],
    [
      `${t('Cara ambil')}: ${t(kurir ? 'dijemput Gojek/Grab, saya yang pesan kurirnya' : 'ambil sendiri di toko')}`,
      `${t('Waktu')}: ${S.tglPanjang(tgl)}, ${t('jam {x}', { x: S.jam(jamAmbil) })}`,
      `${t('Nama')}: ${nama}`,
    ],
    [data.tautan || ''],
  ];
  const teks = blok.map((b) => b.filter(Boolean).join('\n')).filter(Boolean).join('\n\n');
  const url = wa(teks);
  window.open(url, '_blank', 'noopener');

  dlg.innerHTML = `<div class="pesan-selesai">
    <div class="pesan-kepala"><h2 id="pesan-judul">Tinggal tekan kirim di WhatsApp</h2><button class="pesan-tutup" type="button" data-tutup-pesan aria-label="Tutup">${ikon('tutup')}</button></div>
    <p>Pesananmu sudah tersusun di chat K&amp;D Floré. Setelah terkirim, florist membalas untuk konfirmasi stok dan cara bayar, lalu mengabari saat buketnya siap.</p>
    <div class="pesan-aksi"><a class="tbl" href="${esc(url)}" target="_blank" rel="noopener">${ikon('wa')}Buka WhatsApp lagi</a><button class="taut" type="button" data-tutup-pesan>Selesai</button></div>
  </div>`;
}
