import { MOMEN, ARTI, FAQ } from './data.js';
import { $, $$, foto, kartuProduk, ikon, esc } from './ui.js';
import * as S from './store.js';
import { t } from './bahasa.js';
import './panggung.js';

/* Info pengiriman di hero mengikuti jam sekarang */
const { tgl, jam } = S.wib();
$('#info-hari-ini').textContent = jam < 15
  ? t('Masih bisa sampai hari ini, {n} slot tersisa', { n: S.slotTersedia(tgl).filter((s) => s.sisa).length })
  : t('Pesan sekarang, paling cepat sampai besok');

/* Momen */
$('#momen-foto').innerHTML = MOMEN.map((m, i) => foto(m.foto, { sizes: '38vw', fy: m.fy, kelas: i ? '' : 'aktif', alt: '' })).join('');
$('#momen').innerHTML = MOMEN.map((m, i) => `<li><a href="katalog.html?momen=${m.id}" data-i="${i}">${foto(m.foto, { sizes: '74px', fy: m.fy, lebar: [160, 240], alt: '' })}<strong>${esc(m.nama)}</strong><span>${esc(m.teks)}</span>${ikon('panah')}</a></li>`).join('');
const gambar = $$('#momen-foto img');
const tampil = (e) => {
  const a = e.target.closest('[data-i]');
  if (a) gambar.forEach((g, i) => g.classList.toggle('aktif', i === Number(a.dataset.i)));
};
$('#momen').addEventListener('pointerover', tampil);
$('#momen').addEventListener('focusin', tampil);

/* Terlaris */
$('#laris').innerHTML = S.produkAktif().filter((p) => p.terlaris && p.aktif).slice(0, 10)
  .map((p) => kartuProduk(p, { sizes: '(min-width:760px) 350px, 68vw' })).join('');

/* Arti bunga */
$('#arti').innerHTML = ARTI.map((a, i) => `<button type="button" aria-pressed="${!i}" data-i="${i}">${esc(t(a.nama))}${i < ARTI.length - 1 ? ',' : ''}</button>`).join('');
$('#arti-foto').innerHTML = ARTI.map((a, i) => foto(a.foto, { sizes: '(min-width:760px) 45vw, 340px', ar: 5 / 6, fx: a.fx, fy: a.fy, kelas: i ? '' : 'aktif', alt: i ? '' : 'Mawar' })).join('');
const pilihArti = (i) => {
  $$('#arti button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $$('#arti-foto img').forEach((g, n) => g.classList.toggle('aktif', n === i));
  $('#arti-teks').textContent = ARTI[i].arti;
  const taut = $('#arti-tautan');
  taut.textContent = t('Lihat buket {x}', { x: t(ARTI[i].nama).toLowerCase() });
  taut.href = `katalog.html?jenis=${encodeURIComponent(ARTI[i].nama)}`;
};
pilihArti(0);
$('#arti').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pilihArti(Number(b.dataset.i)); });

/* Ulasan contoh. Ganti dengan ulasan pembeli asli saat toko berjalan. */
const CONTOH = [
  { foto: 'babyPink', fy: 0.4, teks: 'Buketnya sama persis dengan foto yang dikirim sebelum berangkat.', dari: 'Contoh ulasan, buket wisuda' },
  { foto: 'campurTangan', fy: 0.4, teks: 'Cuma kirim foto referensi dan budget, sisanya dibantu florist.', dari: 'Contoh ulasan, buket custom' },
  { foto: 'mawarPeluk', fy: 0.5, teks: 'Harganya tidak tercantum di nota, jadi kejutannya aman.', dari: 'Contoh ulasan, kirim sebagai kejutan' },
];
$('#ulasan').innerHTML = CONTOH.map((u) => `<figure>${foto(u.foto, { sizes: '(min-width:760px) 30vw, 76vw', fy: u.fy, alt: 'Foto ilustrasi buket' })}<blockquote>${esc(u.teks)}</blockquote><figcaption>${esc(u.dari)}</figcaption></figure>`).join('');

/* Tanya jawab */
$('#faq').innerHTML = FAQ.map((f, i) => `<details name="faq"${i ? '' : ' open'}><summary>${esc(f.t)}${ikon('turun')}</summary><p>${esc(f.j)}</p></details>`).join('');

/* Teks berjalan hanya bergerak saat terlihat */
new IntersectionObserver(([e]) => e.target.classList.toggle('hidup', e.isIntersecting)).observe($('#jalan'));
