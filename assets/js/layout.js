// Kepala, menu, dan kaki halaman. Dimuat langsung di <head> supaya tampil
// bersama HTML pertama, tanpa kedip.
(() => {
  // Bahasa dipilih sebelum halaman digambar. ?lang=en bisa dipakai untuk membagikan versi Inggris.
  let lang = new URLSearchParams(location.search).get('lang');
  try {
    if (lang) localStorage.setItem('kdf.v1.bahasa', JSON.stringify(lang === 'en' ? 'en' : 'id'));
    else lang = JSON.parse(localStorage.getItem('kdf.v1.bahasa'));
  } catch { /* penyimpanan diblokir, pakai bahasa Indonesia */ }
  const html = document.documentElement;
  if (lang === 'en') {
    html.lang = 'en';
    html.classList.add('tunggu');
    setTimeout(() => html.classList.remove('tunggu'), 2500);
  }
  const en = html.lang === 'en';

  const ini = location.pathname.split('/').pop() || 'index.html';
  const kini = (f) => (ini === f ? ' aria-current="page"' : '');
  const nav = [['katalog.html', 'Katalog'], ['rancang.html', 'Rancang buket'], ['lacak.html', 'Lacak pesanan'], ['bantuan.html', 'Bantuan']];

  const simbol = {
    cari: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    hati: '<path d="M12 20S4 14.8 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 14.8 12 20 12 20Z"/>',
    tas: '<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    akun: '<circle cx="12" cy="8.5" r="3.7"/><path d="M4.8 20c.8-3.8 3.6-5.6 7.2-5.6s6.4 1.8 7.2 5.6"/>',
    tutup: '<path d="m6 6 12 12M18 6 6 18"/>',
    chat: '<path d="M4 5.5h16v11H11l-4.5 3.5v-3.5H4v-11Z"/>',
    cek: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    klip: '<path d="m19 11-7.6 7.6a4.4 4.4 0 0 1-6.2-6.2l8-8a3 3 0 0 1 4.2 4.2l-7.8 7.8a1.4 1.4 0 0 1-2-2L14.5 8"/>',
    kirim: '<path d="M4 12 20 4l-5 16-3.5-6.5L4 12Z"/>',
    panah: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    turun: '<path d="m6 9 6 6 6-6"/>',
    saring: '<path d="M4 7h16M7 12h10M10 17h4"/>',
    wa: '<path d="M4 20l1.2-4A8 8 0 1 1 8.2 19L4 20Z"/><path d="M9 8.8c.2 3 2.700 5.800 6 6.200l1-1.600-2-1.200-1 .9c-1-.4-1.900-1.300-2.300-2.300l.9-1-1.200-2L9 8.800Z"/>',
  };
  const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(simbol)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</svg>`;
  const ik = (n) => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;

  customElements.define('kd-kepala', class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `${sprite}<a class="lompat" href="#isi">Langsung ke isi</a>
      <div class="kepala-isi">
        <a class="logo" href="index.html" aria-label="K&D Floré, beranda">K&amp;D Floré</a>
        <nav class="kepala-nav" aria-label="Utama">${nav.map(([h, t]) => `<a href="${h}"${kini(h)}>${t}</a>`).join('')}</nav>
        <div class="kepala-aksi">
          <a href="katalog.html?fokus=cari" aria-label="Cari bunga">${ik('cari')}</a>
          <a class="hanya-lebar" href="akun.html" aria-label="Akun dan favorit"${kini('akun.html')}>${ik('akun')}</a>
          <a href="keranjang.html" aria-label="Keranjang"${kini('keranjang.html')}>${ik('tas')}<b data-jumlah hidden>0</b></a>
          <button class="tombol-bahasa" type="button" data-bahasa translate="no" aria-label="${en ? 'Ganti ke bahasa Indonesia' : 'Switch to English'}"><span${en ? '' : ' class="kini"'}>ID</span><span${en ? ' class="kini"' : ''}>EN</span></button>
          <button class="tombol-menu" type="button" aria-haspopup="dialog">Menu</button>
        </div>
      </div>
      <dialog class="menu" aria-label="Menu">
        <div class="menu-atas"><span class="logo">K&amp;D Floré</span><button type="button" data-tutup>Tutup</button></div>
        <nav>${[['index.html', 'Beranda'], ...nav, ['akun.html', 'Akun']].map(([h, t]) => `<a href="${h}"${kini(h)}>${t}</a>`).join('')}</nav>
        <p>Darussalam, Banda Aceh<br><span data-buka-toko></span></p>
      </dialog>`;
      const d = this.querySelector('dialog');
      this.querySelector('.tombol-menu').onclick = () => d.showModal();
      this.querySelector('[data-tutup]').onclick = () => d.close();
    }
  });

  customElements.define('kd-kaki', class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `<div class="kaki-isi">
        <div class="kaki-kolom">
          <div><h2>Kunjungi</h2><p>Darussalam, Banda Aceh<br>Setiap hari, 09.00 sampai 21.00 WIB</p><p data-buka-toko class="status-toko"></p></div>
          <div><h2>Belanja</h2><a href="katalog.html">Semua buket</a><a href="katalog.html?hariini=1">Bisa hari ini</a><a href="rancang.html">Rancang buket</a><a href="keranjang.html">Keranjang</a></div>
          <div><h2>Bantuan</h2><a href="lacak.html">Lacak pesanan</a><a href="bantuan.html#pengiriman">Pengiriman</a><a href="bantuan.html#kebijakan">Penggantian dan refund</a><a href="bantuan.html#rawat">Merawat bunga</a></div>
          <div><h2>Hubungi</h2><a href="#" data-chat>WhatsApp +62 823-6076-0559</a><a href="akun.html">Akun saya</a><a href="admin.html">Panel admin</a></div>
        </div>
        <p class="kaki-nama" aria-hidden="true">K&amp;D Floré</p>
        <p class="kaki-catatan">Situs ini masih versi demo. Harga, stok, promo, dan ulasan adalah contoh, pembayaran belum diproses, dan data pesanan hanya tersimpan di browser ini. Foto dari <a href="https://unsplash.com" rel="noopener">Unsplash</a>, <a href="bantuan.html#foto">daftar fotografer</a>.</p>
      </div>
      <button class="chat-tombol" type="button" data-chat aria-label="Chat lewat WhatsApp">${ik('wa')}<span>WhatsApp</span></button>`;
    }
  });
})();
