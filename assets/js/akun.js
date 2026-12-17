import { ONGKIR, STATUS } from './data.js';
import { $, $$, kartuProduk, kabar, esc } from './ui.js';
import * as S from './store.js';
import { t } from './bahasa.js';

const TAB = [['pesanan', 'Pesanan'], ['favorit', 'Favorit'], ['alamat', 'Alamat penerima'], ['tanggal', 'Tanggal penting']];
let kini = TAB.some((x) => `#${x[0]}` === location.hash) ? location.hash.slice(1) : 'pesanan';
const panel = $('#panel');
const kosong = (h, p, ke, tombol) => `<div class="kosong" style="padding-top:20px"><h2>${h}</h2><p>${p}</p>${ke ? `<a class="tbl" href="${ke}">${tombol}</a>` : ''}</div>`;

function hariLagi(bln) { // 'MM-DD'
  const { tgl } = S.wib();
  let d = `${tgl.slice(0, 4)}-${bln}`;
  if (d < tgl) d = `${Number(tgl.slice(0, 4)) + 1}-${bln}`;
  return { tgl: d, n: Math.round((Date.parse(d) - Date.parse(tgl)) / 864e5) };
}
const judul = (x) => t('{acara} {nama}', { acara: t(x.acara), nama: x.nama });
const ISI = {
  pesanan() {
    const o = S.ambil('milikku', []).map(S.cariPesanan).filter(Boolean);
    if (!o.length) return kosong('Belum ada pesanan', 'Pesanan yang kamu buat di browser ini muncul di sini.', 'katalog.html', 'Lihat katalog');
    return `<div class="daftar">${o.map((x) => `<a href="lacak.html?no=${x.no}" style="text-decoration:none"><span><strong>${esc(x.items.map((i) => t(i.nama)).join(', '))}</strong><br><span class="redup">${x.no}, ${S.tglPanjang(x.tgl)}</span></span><span style="text-align:right">${S.rupiah(x.total)}<br><span class="redup">${({ bayar: 'Menunggu pembayaran', batal: 'Dibatalkan' })[x.status] || STATUS[S.urutanStatus(x.status)].nama}</span></span></a>`).join('')}</div>`;
  },
  favorit() {
    const p = S.favorit().map(S.cariProduk).filter(Boolean);
    return p.length ? `<div class="kisi">${p.map((x) => kartuProduk(x)).join('')}</div>` : kosong('Belum ada favorit', 'Ketuk ikon hati di foto buket untuk menyimpannya.', 'katalog.html', 'Lihat katalog');
  },
  alamat() {
    const a = S.ambil('alamat', []);
    return `${a.length ? `<div class="daftar" style="max-width:720px;margin-bottom:44px">${a.map((x, i) => `<div><span translate="no"><strong>${esc(x.nama)}</strong><br><span class="redup">${esc(x.alamat)}, ${esc(t(ONGKIR.find((o) => o.id === x.zona)?.nama))}<br>${esc(x.hp)}</span></span><button class="taut" data-hapus="alamat" data-i="${i}">Hapus</button></div>`).join('')}</div>` : ''}
    <form data-f="alamat" class="blok" style="max-width:720px;border:0"><h2>Tambah alamat</h2><div class="dua"><label class="medan"><span>Nama penerima</span><input name="nama" required></label><label class="medan"><span>Nomor penerima</span><input name="hp" type="tel" required></label></div><label class="medan"><span>Kecamatan</span><select name="zona">${ONGKIR.map((o) => `<option value="${o.id}">${esc(o.nama)}</option>`).join('')}</select></label><label class="medan"><span>Alamat lengkap</span><textarea name="alamat" required></textarea></label><div><button class="tbl">Simpan alamat</button></div></form>`;
  },
  tanggal() {
    const daftar = S.ambil('tanggal', []).map((x, i) => ({ ...x, i, ...hariLagi(x.bln) })).sort((a, b) => a.n - b.n);
    return `${daftar.length ? `<div class="daftar" style="max-width:720px;margin-bottom:44px">${daftar.map((x) => `<div><span><strong translate="no">${esc(judul(x))}</strong><br><span class="redup">${S.tglPanjang(x.tgl)}, ${x.n === 0 ? t('hari ini') : t('{n} hari lagi', { n: x.n })}</span></span><span class="aksi-baris"><button class="taut" data-ics="${x.i}">Pasang di kalender</button><button class="taut" data-hapus="tanggal" data-i="${x.i}">Hapus</button></span></div>`).join('')}</div>` : ''}
    <form data-f="tanggal" class="blok" style="max-width:720px;border:0"><h2>Tambah tanggal</h2><p class="redup">Simpan sekali, lalu pasang di kalender HP. Pengingatnya berbunyi 5 hari sebelumnya, setiap tahun.</p><div class="dua"><label class="medan"><span>Untuk siapa</span><input name="nama" required placeholder="Mamak, Kak Rina"></label><label class="medan"><span>Acara</span><select name="acara">${['Ulang tahun', 'Anniversary', 'Wisuda', 'Hari penting'].map((a) => `<option value="${a}">${a}</option>`).join('')}</select></label></div><label class="medan" style="max-width:280px"><span>Tanggal</span><input type="date" name="tgl" required></label><div><button class="tbl">Simpan tanggal</button></div></form>`;
  },
};
function tampil() {
  $('#tab').innerHTML = TAB.map(([id, n]) => `<button role="tab" type="button" data-t="${id}" aria-selected="${id === kini}">${n}</button>`).join('');
  panel.innerHTML = ISI[kini]();
}
$('#tab').addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (b) { kini = b.dataset.t; history.replaceState(null, '', `#${kini}`); tampil(); } });
panel.addEventListener('submit', (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const k = e.target.dataset.f;
  S.simpan(k, [...S.ambil(k, []), k === 'tanggal' ? { nama: d.nama, acara: d.acara, bln: d.tgl.slice(5) } : d]);
  kabar(k === 'tanggal' ? 'Tanggal disimpan' : 'Alamat disimpan');
  tampil();
});
panel.addEventListener('click', (e) => {
  const h = e.target.closest('[data-hapus]');
  const c = e.target.closest('[data-ics]');
  if (h) { S.simpan(h.dataset.hapus, S.ambil(h.dataset.hapus, []).filter((_, i) => i !== Number(h.dataset.i))); tampil(); }
  if (c) {
    const x = S.ambil('tanggal', [])[c.dataset.ics];
    const tgl = hariLagi(x.bln).tgl.replaceAll('-', '');
    const aman = (s) => s.replace(/[\\,;]/g, ' ').replace(/\s+/g, ' ');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KD Flore//ID', 'BEGIN:VEVENT', `UID:${tgl}-${c.dataset.ics}@kd-flore`, `DTSTAMP:${tgl}T000000Z`, `DTSTART;VALUE=DATE:${tgl}`, 'RRULE:FREQ=YEARLY', `SUMMARY:${aman(judul(x))}`, `DESCRIPTION:${t('Waktunya pesan bunga di K&D Floré')}`, 'BEGIN:VALARM', 'TRIGGER:-P5D', 'ACTION:DISPLAY', `DESCRIPTION:${aman(`${judul(x)}, ${t('{n} hari lagi', { n: 5 })}`)}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'pengingat-kd-flore.ics';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
});
S.pantau('favorit', () => kini === 'favorit' && tampil());
S.pantau('pesanan', () => kini === 'pesanan' && tampil());
addEventListener('hashchange', () => { kini = location.hash.slice(1) || 'pesanan'; if (ISI[kini]) tampil(); });
tampil();
