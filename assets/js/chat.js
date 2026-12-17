// Chat: jawaban cepat otomatis, lalu diteruskan ke florist (inbox admin atau WhatsApp).
import { ARTI, ONGKIR, STATUS, TOKO, SLOT } from './data.js';
import { $, ikon, esc, urlFoto, wa, kecilkan } from './ui.js';
import * as S from './store.js';

let el;
let titipan = null; // pesan yang sudah disiapkan halaman lain, misalnya Rancang buket
const bawaan = () => ({ mode: 'bot', order: '', pesan: [{ dari: 'bot', teks: 'Halo, ada yang bisa dibantu? Aku bisa jawab soal ongkir, jam buka, status pesanan, arti bunga, dan rekomendasi sesuai budget.', pada: Date.now() }] });
const data = () => S.ambil('chat', bawaan());
const CEPAT = ['Rekomendasi Rp150 ribu', 'Ongkir ke mana saja?', 'Bisa sampai hari ini?', 'Cek status pesanan', 'Arti mawar', 'Bicara dengan florist'];

export function kirim(dari, teks, lain = {}) {
  const d = data();
  d.pesan.push({ dari, teks, pada: Date.now(), ...lain });
  if (dari === 'saya') d.belumDibaca = (d.belumDibaca || 0) + 1;
  Object.assign(d, lain.ubah || {});
  d.pesan.forEach((p) => delete p.ubah);
  d.pesan = d.pesan.slice(-80);
  S.simpan('chat', d);
}

function angka(t) {
  const m = t.replace(/\./g, '').match(/(?:rp\s*)?(\d+(?:,\d+)?)\s*(jt|juta|k|rb|ribu)?/i);
  if (!m) return 0;
  const n = Number(m[1].replace(',', '.'));
  const s = (m[2] || '').toLowerCase();
  if (/j/.test(s)) return n * 1e6;
  if (s) return n * 1e3;
  return n >= 10000 ? n : 0;
}
function jawab(teks) {
  const t = teks.toLowerCase();
  const no = teks.toUpperCase().match(/KD-\d{6}-[A-Z0-9]{3}/)?.[0];
  if (no) {
    const o = S.cariPesanan(no);
    if (!o) return { teks: `Nomor ${no} tidak ketemu di browser ini. Coba periksa lagi hurufnya.` };
    const st = { bayar: 'menunggu pembayaran', batal: 'dibatalkan' }[o.status] || STATUS[S.urutanStatus(o.status)].nama.toLowerCase();
    return { teks: `Pesanan ${no} sekarang ${st}. Jadwalnya ${S.tglPanjang(o.tgl)}, jam ${SLOT[o.slot]}.`, tautan: [`lacak.html?no=${no}`, 'Buka pelacakan'], ubah: { order: no } };
  }
  if (/florist|admin|manusia|orang|cs\b/.test(t)) return { teks: S.tokoBuka() ? 'Oke, florist melanjutkan dari sini. Tulis kebutuhanmu, dan lampirkan foto referensi kalau ada. Target balasannya 10 menit di jam buka.' : `Florist sedang tidak bertugas dan mulai membalas jam ${String(TOKO.buka).padStart(2, '0')}.00. Tulis saja dulu pesannya di sini.`, ubah: { mode: 'florist' }, wa: true };
  if (/status|lacak|pesananku|sampai mana/.test(t)) return { teks: 'Kirim nomor pesanannya, contohnya KD-261217-A1B.' };
  if (/arti|makna|filosofi|simbol/.test(t)) {
    const a = ARTI.find((x) => x.kunci.some((k) => t.includes(k)));
    return a ? { teks: `${a.nama}: ${a.arti}`, tautan: [`katalog.html?jenis=${encodeURIComponent(a.nama)}`, `Lihat buket ${a.nama.toLowerCase()}`] } : { teks: `Mau tahu arti bunga yang mana? ${ARTI.map((x) => x.nama).join(', ')}.` };
  }
  if (/hari ini|same ?day|sekarang|cepat|berapa lama|lama.*(kerja|buat)|pengerjaan/.test(t)) return { teks: S.masihHariIni() ? `Bisa, asal pesanan masuk sebelum jam ${TOKO.batasHariIni}.00. Merangkainya sekitar 1 sampai 2 jam.` : 'Pesanan untuk hari ini sudah ditutup. Yang dipesan sekarang bisa diantar mulai besok pagi.', tautan: ['katalog.html?hariini=1', 'Buket yang bisa cepat'] };
  if (/ongkir|antar|kirim|jangkauan|area|daerah/.test(t)) {
    const z = ONGKIR.find((o) => t.includes(o.nama.split(' (')[0].toLowerCase()) || (o.id === 'syiah-kuala' && t.includes('darussalam')));
    return { teks: z ? `Ongkir ke ${z.nama} ${S.rupiah(z.biaya)}.` : `Kami antar ke seluruh Banda Aceh dan Aceh Besar terdekat. Ongkirnya ${S.rupiah(ONGKIR[0].biaya)} sampai ${S.rupiah(ONGKIR.at(-1).biaya)}, tergantung kecamatan.`, tautan: ['bantuan.html#pengiriman', 'Lihat semua ongkir'] };
  }
  if (/jam|buka|tutup|operasional/.test(t)) return { teks: `Toko buka setiap hari jam ${String(TOKO.buka).padStart(2, '0')}.00 sampai ${TOKO.tutup}.00 WIB. ${S.tokoBuka() ? 'Sekarang masih buka.' : 'Sekarang sedang tutup.'}` };
  const budget = angka(t);
  if (budget || /rekomendasi|saran|cocok|budget|murah/.test(t)) {
    const b = budget || 150000;
    const p = S.produkAktif().filter((x) => x.aktif && x.stok > 0 && x.harga <= b).sort((a, c) => c.harga - a.harga || 0).slice(0, 3);
    return p.length ? { teks: `Dengan ${S.rupiah(b)}, ini yang paling pas:`, produk: p.map((x) => x.id) } : { teks: `Paling murah di katalog ${S.rupiah(Math.min(...S.produkAktif().map((x) => x.harga)))}. Mau lihat?`, tautan: ['katalog.html?urut=murah', 'Urutkan dari termurah'] };
  }
  if (/batal|refund|rusak|layu|ganti/.test(t)) return { teks: 'Batal dan ubah jadwal gratis sebelum buket dirangkai. Kalau buket tiba rusak atau layu, laporkan dengan foto dalam 3 jam, lalu pilih kirim ulang atau refund.', tautan: ['bantuan.html#kebijakan', 'Baca kebijakannya'] };
  if (/terima ?kasih|makasih/.test(t)) return { teks: 'Sama-sama. Semoga buketnya sampai di waktu yang pas.' };
  return { teks: 'Yang ini lebih baik dijawab florist langsung. Mau aku sambungkan?', cepat: true };
}

function gelembung(p) {
  const prod = (p.produk || []).map(S.cariProduk).filter(Boolean).map((x) => `<a class="mini" href="produk.html?id=${x.id}"><img src="${urlFoto(x.foto, { w: 112, ar: 56 / 64, fx: x.fx, fy: x.fy, z: x.z })}" alt="" loading="lazy"><span><b>${esc(x.nama)}</b><br>${S.rupiah(x.harga)}</span></a>`).join('');
  return `<div class="gelembung${p.dari === 'saya' ? ' saya' : ''}">${p.img ? `<img src="${esc(p.img)}" alt="Lampiran">` : ''}${esc(p.teks)}${p.tautan ? `\n<a href="${esc(p.tautan[0])}">${esc(p.tautan[1])}</a>` : ''}${p.wa ? `\n<a target="_blank" rel="noopener" href="${esc(wa('Halo K&D Floré, saya mau tanya soal buket.'))}">Lanjut di WhatsApp</a>` : ''}${prod}</div>`;
}
function tampil() {
  if (!el) return;
  const d = data();
  const buka = S.tokoBuka();
  $('.chat-kepala small', el).textContent = `${d.mode === 'florist' ? (buka ? 'Florist aktif, target balas 10 menit' : 'Florist membalas mulai 09.00') : 'Jawaban otomatis, 24 jam'}${d.order ? `, pesanan ${d.order}` : ''}`;
  const isi = $('.chat-isi', el);
  isi.innerHTML = d.pesan.map(gelembung).join('');
  isi.scrollTop = isi.scrollHeight;
}
function terima(teks, img) {
  if (!teks && !img) return;
  kirim('saya', teks, img ? { img } : {});
  if (data().mode === 'florist') return;
  if (img) { kirim('bot', 'Fotonya aku teruskan ke florist ya. Tulis juga budget dan tanggalnya supaya bisa langsung dihitung.', { wa: true, ubah: { mode: 'florist' } }); return; }
  const { ubah, cepat, ...j } = jawab(teks);
  setTimeout(() => kirim('bot', j.teks, { ...j, ubah }), 350);
}

export function buka(isi, paket) {
  if (!el) {
    el = document.createElement('section');
    el.className = 'chat';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Chat K&D Floré');
    el.innerHTML = `<div class="chat-kepala"><div><strong>K&amp;D Floré</strong><small></small></div><button type="button" data-x aria-label="Tutup chat">${ikon('tutup')}</button></div>
      <div class="chat-isi" aria-live="polite"></div>
      <div class="chat-cepat">${CEPAT.map((c) => `<button type="button">${c}</button>`).join('')}</div>
      <form class="chat-tulis"><label aria-label="Lampirkan foto">${ikon('klip')}<input type="file" accept="image/*" hidden></label><input type="text" name="t" placeholder="Tulis pesan" aria-label="Tulis pesan" autocomplete="off"><button aria-label="Kirim">${ikon('kirim')}</button></form>`;
    document.body.append(el);
    $('[data-x]', el).onclick = () => { el.hidden = true; $('.chat-tombol')?.focus(); };
    $('.chat-cepat', el).onclick = (e) => { if (e.target.tagName === 'BUTTON') { if (/florist/.test(e.target.textContent) === false && data().mode === 'florist') { const d = data(); d.mode = 'bot'; S.simpan('chat', d); } terima(e.target.textContent); } };
    $('form', el).onsubmit = (e) => { e.preventDefault(); const i = e.target.elements.t; const v = i.value.trim(); i.value = ''; terima(v); };
    $('input[type=file]', el).onchange = async (e) => {
      try { terima('', await kecilkan(e.target.files[0], 600)); } catch (x) { kirim('bot', x.message); }
      e.target.value = '';
    };
    el.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('[data-x]', el).click(); });
    S.pantau('chat', tampil);
  }
  el.hidden = false;
  if (isi === 'florist') {
    if (data().mode !== 'florist') { const { ubah, ...j } = jawab('florist'); kirim('bot', j.teks, { ...j, ubah }); }
    if (paket) { if (paket.img) kirim('saya', '', { img: paket.img }); kirim('saya', paket.teks); }
  } else if (isi?.startsWith('order:')) {
    const d = data(); d.order = isi.slice(6); S.simpan('chat', d);
    terima(`Status pesanan ${isi.slice(6)}`);
  } else if (isi?.startsWith('produk:')) {
    const p = S.cariProduk(isi.slice(7));
    const { ubah, ...j } = jawab('florist');
    kirim('saya', `Saya mau tanya soal ${p.nama}.`, { produk: [p.id] });
    kirim('bot', j.teks, { ...j, ubah });
  }
  tampil();
  if (matchMedia('(hover: hover)').matches) $('input[name=t]', el).focus();
}
