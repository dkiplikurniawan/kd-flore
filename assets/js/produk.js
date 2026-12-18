import { UKURAN, WRAPPING, TAMBAHAN, ARTI } from './data.js';
import { $, $$, foto, kartuProduk, tanda, esc } from './ui.js';
import * as S from './store.js';
import { t } from './bahasa.js';
import { bukaPesan } from './pesan.js';

const p = S.cariProduk(new URLSearchParams(location.search).get('id'));
const wadah = $('#produk');

if (!p) {
  wadah.innerHTML = '<div class="kosong"><h2>Buket ini tidak ada lagi</h2><p>Mungkin sudah diganti dengan rangkaian baru.</p><a class="tbl" href="katalog.html">Buka katalog</a></div>';
} else {
  document.title = `${t(p.nama)}, K&D Floré`;
  const pilihan = { ukuran: p.ukuran ? 'M' : '', wrap: WRAPPING[0].nama, tambahan: [], teks: '', qty: 1 };
  const pakaiKertas = p.ukuran && !['gunongan', 'seulawah', 'mawar-putih'].includes(p.id);
  const arti = ARTI.find((a) => p.jenis.includes(a.nama));
  const radio = (nama, opsi, awal) => opsi.map((o) => `<label><input type="radio" name="${nama}" value="${esc(o.nama)}"${o.nama === awal ? ' checked' : ''}><span class="k"><i style="background:${o.hex}"></i>${esc(o.nama)}</span></label>`).join('');

  wadah.innerHTML = `<div class="produk">
    <div class="galeri">
      ${foto(p.foto, { alt: `${t(p.nama)}, ${t(p.sub)}`, sizes: '(min-width:760px) 52vw, 100vw', lebar: [480, 720, 1080, 1440], fx: p.fx, fy: p.fy, z: p.z, cepat: true })}
      ${p.dekat ? foto(p.dekat, { alt: t('{x} dari dekat', { x: t(p.nama) }), sizes: '(min-width:760px) 26vw, 100vw', ar: 1 }) : foto(p.foto, { alt: t('{x} dari dekat', { x: t(p.nama) }), sizes: '(min-width:760px) 26vw, 100vw', ar: 1, z: 2.3 * (p.z || 1) ** 0.5, fx: p.fx, fy: p.fy })}
      ${p.detail.map((d) => foto(d, { alt: 'Detail bunga sejenis', sizes: '(min-width:760px) 26vw, 100vw', ar: 1 })).join('')}
    </div>
    <form class="produk-info" novalidate>
      <h1>${esc(p.nama)}</h1>
      <p class="redup">${esc(p.sub)}</p>
      <p class="produk-harga" id="harga"></p>
      <p>${tanda(p)}${p.stok > 0 && p.stok < 6 ? ` <span class="redup">${t('Sisa bahan untuk {n} rangkaian', { n: p.stok })}</span>` : ''}</p>
      <p style="margin-top:18px;max-width:54ch">${esc(p.cerita)}</p>
      <p class="bantu" style="margin-top:10px;max-width:54ch">Foto ilustrasi. Rangkaian kami bisa sedikit berbeda, dan fotonya kami kirim di WhatsApp sebelum buketnya diambil.</p>

      ${p.ukuran ? `<div class="kelompok"><span class="label">Ukuran</span><div class="banding" role="group" aria-label="Perbandingan ukuran">${UKURAN.map((u) => `<button type="button" data-ukuran="${u.id}" aria-pressed="${u.id === 'M'}"><i style="--t:${u.cm * 1.55}">${foto(p.foto, { lebar: [120, 240], sizes: '100px', fx: p.fx, fy: p.fy, z: p.z })}</i><span>${u.id}, ${u.cm} cm</span></button>`).join('')}</div><p class="bantu" id="ket-ukuran"></p></div>` : ''}
      ${pakaiKertas ? `<div class="kelompok"><span class="label">Warna kertas</span><div class="pilih">${radio('wrap', WRAPPING, pilihan.wrap)}</div></div>` : ''}
      <div class="kelompok"><span class="label">Tambahan, boleh dilewati</span><div class="pilih">${TAMBAHAN.map((x) => `<label><input type="checkbox" name="tambahan" value="${x.id}"><span class="k">${esc(x.nama)} <small>+${S.rupiah(x.harga)}</small></span></label>`).join('')}</div></div>
      <div class="kelompok">
        <label class="medan"><span>Tulisan di kartu, gratis dan boleh kosong</span><textarea name="teks" maxlength="180" placeholder="Selamat wisuda, akhirnya giliranmu yang difoto."></textarea></label>
        <div class="kartu-ucapan" id="kartu" aria-live="polite"></div>
      </div>
      <div class="beli">
        <div class="jumlah"><button type="button" data-q="-1" aria-label="Kurangi">−</button><output id="qty">1</output><button type="button" data-q="1" aria-label="Tambah">+</button></div>
        <button class="tbl" id="pesan"${p.stok < 1 ? ' disabled' : ''}></button>
      </div>
      <div class="kelompok" style="border-top:0"><span class="label">Isi rangkaian</span><ul class="butir">${p.isi.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="kelompok"><span class="label">Ketahanan</span><p>${esc(t(p.tahan))}. <a href="bantuan.html#rawat">Cara merawatnya</a></p></div>
      ${arti ? `<div class="kelompok"><span class="label">${esc(t('Arti {x}', { x: t(arti.nama).toLowerCase() }))}</span><p>${esc(arti.arti)}</p></div>` : ''}
      <button class="taut" type="button" data-chat="produk:${p.id}">Tanya florist soal buket ini</button>
    </form>
  </div>`;

  // Galeri ikut bergulir sampai ujung bawahnya terlihat, lalu diam.
  const galeri = $('.galeri', wadah);
  const atur = () => galeri.style.setProperty('--atas', `${Math.min(88, innerHeight - galeri.offsetHeight - 20)}px`);
  new ResizeObserver(atur).observe(galeri);
  addEventListener('resize', atur);

  const form = $('form', wadah);
  const satuan = () => S.hargaUkuran(p, pilihan.ukuran) + S.hargaTambahan(pilihan.tambahan);
  const perbarui = () => {
    $('#harga').textContent = S.rupiah(satuan());
    $('#qty').textContent = pilihan.qty;
    $('#pesan').textContent = p.stok < 1 ? t('Stok habis') : t('Pesan sekarang, {x}', { x: S.rupiah(satuan() * pilihan.qty) });
    const u = UKURAN.find((x) => x.id === pilihan.ukuran);
    if (u) $('#ket-ukuran').textContent = t('{x}, tinggi sekitar {n} cm.', { x: t(u.teks), n: u.cm });
    $('#kartu').innerHTML = pilihan.teks ? `<span translate="no">${esc(pilihan.teks)}</span>` : '<span class="redup">Tulisanmu muncul di sini</span>';
  };
  form.addEventListener('input', () => {
    const d = new FormData(form);
    pilihan.wrap = d.get('wrap') || pilihan.wrap;
    pilihan.tambahan = d.getAll('tambahan');
    pilihan.teks = d.get('teks').trim();
    perbarui();
  });
  form.addEventListener('click', (e) => {
    const u = e.target.closest('[data-ukuran]');
    const q = e.target.closest('[data-q]');
    if (u) { pilihan.ukuran = u.dataset.ukuran; $$('[data-ukuran]').forEach((b) => b.setAttribute('aria-pressed', b === u)); perbarui(); }
    if (q) { pilihan.qty = Math.min(Math.max(1, pilihan.qty + Number(q.dataset.q)), Math.max(1, p.stok)); perbarui(); }
  });
  // Pesan langsung, tanpa keranjang: rincian buket ini dibawa ke lembar pesan.
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const kecil = (x) => t(x).toLowerCase();
    const tambah = pilihan.tambahan.map((id) => kecil(TAMBAHAN.find((x) => x.id === id).nama));
    const rincian = [
      pilihan.ukuran && t('Ukuran {x}', { x: pilihan.ukuran }),
      pakaiKertas && t('kertas {x}', { x: kecil(pilihan.wrap) }),
      pilihan.qty > 1 && t('{n} buket', { n: pilihan.qty }),
    ].filter(Boolean);
    bukaPesan({
      nama: t(p.nama),
      rincian: [...rincian, ...tambah.map((x) => `+ ${x}`)].join(', '),
      gambar: foto(p.foto, { sizes: '84px', lebar: [160, 240], fx: p.fx, fy: p.fy, z: p.z }),
      harga: satuan() * pilihan.qty,
      po: p.hariIni ? 0 : p.po,
      besar: p.besar || pilihan.ukuran === 'XL',
      baris: [
        `*${t(p.nama)}*`,
        [pilihan.ukuran && t('Ukuran {x}', { x: pilihan.ukuran }), pakaiKertas && t('kertas {x}', { x: kecil(pilihan.wrap) })].filter(Boolean).join(', '),
        `${t('Jumlah')}: ${pilihan.qty}`,
        tambah.length ? `${t('Tambahan')}: ${tambah.join(', ')}` : '',
        pilihan.teks ? `${t('Tulisan kartu')}: "${pilihan.teks}"` : '',
      ],
      tautan: `${location.origin}${location.pathname}?id=${p.id}`,
    });
  });
  perbarui();

  const serupa = S.produkAktif().filter((x) => x.id !== p.id).map((x) => [x, x.momen.filter((m) => p.momen.includes(m)).length + (x.kat === p.kat ? 1 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, 4);
  $('#serupa').innerHTML = `<div class="laris-kepala"><h2>Untuk momen yang sama</h2></div><div class="kisi">${serupa.map(([x]) => kartuProduk(x)).join('')}</div>`;
}
