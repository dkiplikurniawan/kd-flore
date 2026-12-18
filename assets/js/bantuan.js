import { FAQ, TOKO } from './data.js';
import { $, ikon, esc } from './ui.js';
import { t } from './bahasa.js';

$('#faq').innerHTML = FAQ.map((f) => `<details><summary>${esc(f.t)}${ikon('turun')}</summary><p>${esc(f.j)}</p></details>`).join('');
$('[data-alamat]').textContent = TOKO.alamat;
if (TOKO.peta) {
  const p = $('[data-peta]');
  p.innerHTML = `<a class="taut" href="${esc(TOKO.peta)}" target="_blank" rel="noopener">${esc(t('Buka peta'))}</a>`;
  p.hidden = false;
}
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
