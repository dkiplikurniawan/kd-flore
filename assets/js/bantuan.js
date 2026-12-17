import { ONGKIR, FAQ } from './data.js';
import { $, ikon, esc, kabar } from './ui.js';
import * as S from './store.js';

$('#ongkir').innerHTML = ONGKIR.map((o) => `<tr><td>${esc(o.nama)}</td><td class="angka">${S.rupiah(o.biaya)}</td></tr>`).join('');
$('#faq').innerHTML = FAQ.map((f) => `<details><summary>${esc(f.t)}${ikon('turun')}</summary><p>${esc(f.j)}</p></details>`).join('');
$('#hapus-data').onclick = (e) => {
  const b = e.currentTarget;
  if (!b.dataset.yakin) { b.dataset.yakin = '1'; b.textContent = 'Klik sekali lagi untuk menghapus'; return; }
  Object.keys(localStorage).filter((k) => k.startsWith('kdf.')).forEach((k) => localStorage.removeItem(k));
  dispatchEvent(new CustomEvent('kdf:ubah', { detail: 'keranjang' }));
  b.textContent = 'Hapus semua data di browser ini';
  delete b.dataset.yakin;
  kabar('Semua data di browser ini sudah dihapus');
};
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
