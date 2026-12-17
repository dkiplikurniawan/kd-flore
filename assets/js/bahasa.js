// Dua bahasa. Teks asli ditulis dalam bahasa Indonesia, terjemahannya ada di en.js.
// Teks biasa diterjemahkan otomatis saat tampil. Teks yang berisi angka atau nama
// memakai t('Masih {n} slot', { n }).
export const bahasa = document.documentElement.lang === 'en' ? 'en' : 'id';
const kamus = bahasa === 'en' ? (await import('./en.js')).default : null;
export const lokal = kamus ? 'en-GB' : 'id-ID';

export function t(teks, isi) {
  const hasil = (isi?.n === 1 && kamus?.[`${teks}#1`]) || (kamus?.[teks] ?? teks);
  return isi ? hasil.replace(/\{(\w+)\}/g, (_, k) => isi[k] ?? '') : hasil;
}

const ATRIBUT = ['aria-label', 'placeholder', 'alt', 'content', 'data-tip'];
function terjemahkan(akar) {
  if (akar.nodeType === Node.TEXT_NODE) return ganti(akar);
  if (akar.nodeType !== Node.ELEMENT_NODE) return;
  const jalan = document.createTreeWalker(akar, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  for (let n = jalan.currentNode; n; n = jalan.nextNode()) {
    if (n.nodeType === Node.TEXT_NODE) ganti(n);
    else ATRIBUT.forEach((a) => { const v = n.getAttribute(a); if (v && kamus[v]) n.setAttribute(a, kamus[v]); });
  }
}
function ganti(n) {
  const asli = n.nodeValue.trim();
  const arti = asli && kamus[asli.replace(/\s+/g, ' ')];
  if (arti && arti !== asli && !n.parentElement?.closest('[translate=no], script, style, textarea')) n.nodeValue = n.nodeValue.replace(asli, () => arti);
}
if (kamus) {
  terjemahkan(document.documentElement);
  new MutationObserver((m) => m.forEach((x) => x.addedNodes.forEach(terjemahkan))).observe(document.body, { childList: true, subtree: true });
}
document.documentElement.classList.remove('tunggu');
