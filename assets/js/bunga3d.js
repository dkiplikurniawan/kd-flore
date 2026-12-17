// Bunga 3D yang berputar, WebGL2 tanpa pustaka tambahan.
// Cahaya lembut dan bayangan antar kelopak sudah dihitung di Blender dan disimpan per titik,
// jadi di perangkat hanya tinggal menjumlahkan sembilan angka. Sumbernya ada di docs/sumber-3d.

const BAGIAN = 120 * Math.PI / 180;
/* Sudut kamera, titik tuju, perbesaran, dan pencahayaan per bunga */
const TATA = {
  mawar: { naik: 38, z: -0.22, k: 1.17, ev: 0.34 },
  tulip: { naik: 13, z: -0.30, k: 1.08, ev: 0.12 },
  lily: { naik: 18, z: -0.16, k: 0.88, ev: 0 },
  hydrangea: { naik: 20, z: -0.40, k: 0.90, ev: 0.05 },
  anyelir: { naik: 30, z: -0.36, k: 1.14, ev: 0.1 },
  baby: { naik: 14, z: -0.26, k: 0.91, ev: 0 },
};
/* arah, kuat, warna */
const LAMPU = [
  [[-4.5, -5, 6.3], 3.1, [1, 0.91, 0.83]],
  [[5, 3, 3.8], 5.9, [1, 0.62, 0.55]],
  [[-5, 4, 2.4], 4.3, [1, 0.70, 0.76]],
  [[2.5, -7, -0.2], 0.75, [1, 0.80, 0.78]],
].map(([d, e, c]) => { const n = Math.hypot(...d); return { d: d.map((x) => x / n), c: c.map((x) => x * e) }; });
const SEKITAR = [0.030, 0.016, 0.018];
const KHUSUS = { lily: 1, hyd: 2 };

const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aU;
layout(location=3) in vec4 aF0; layout(location=4) in vec4 aF1; layout(location=5) in vec2 aF2;
layout(location=6) in vec4 aB0; layout(location=7) in vec4 aB1; layout(location=8) in vec2 aB2;
uniform mat4 uVP; uniform vec3 uLo, uHi, uL[9], uRata; uniform float uS[10], uMekar; uniform vec2 uPutar;
uniform vec3 uC[40]; uniform vec4 uM[10]; uniform int uJ[10];
out vec3 vEf, vEb, vN, vW, vO, vT; out vec2 vI, vBk;
flat out vec3 c0, c1, c2, c3; flat out vec4 mt; flat out int jn;
vec3 terang(vec4 a, vec4 b, float c) {
  vec3 e = uL[0]*a.x*uS[0] + uL[1]*a.y*uS[1] + uL[2]*a.z*uS[2] + uL[3]*a.w*uS[3] + uL[4]*b.x*uS[4] + uL[5]*b.y*uS[5] + uL[6]*b.z*uS[6] + uL[7]*b.w*uS[7] + uL[8]*c*uS[8];
  return max(e, 0.0);
}
void main() {
  vec3 p = uLo + aP * (uHi - uLo); int b = int(aU.w * 255.0 + 0.5);
  vO = p; vT = vec3(aU.x * 2.0 - 1.0, aU.y, aU.z);
  float r = length(p.xy), t = 1.0 - uMekar; float atas = smoothstep(-1.6, -0.4, p.z);
  p.xy *= mix(1.0, mix(0.62, 0.34, atas), t); p.z += t * (r * 0.62 * atas - 0.35);
  vec3 w = vec3(p.x*uPutar.x - p.y*uPutar.y, p.x*uPutar.y + p.y*uPutar.x, p.z);
  vN = vec3(aN.x*uPutar.x - aN.y*uPutar.y, aN.x*uPutar.y + aN.y*uPutar.x, aN.z); vW = w;
  vEf = terang(aF0, aF1, aF2.x); vEb = terang(aB0, aB1, aB2.x); vI = max(vec2(aF2.y, aB2.y) * uS[9], 0.0);
  vBk = vec2(aF0.x, aB0.x) * uS[0] / 0.282095; c0 = uC[b*4]; c1 = uC[b*4+1]; c2 = uC[b*4+2]; c3 = uC[b*4+3]; mt = uM[b]; jn = uJ[b];
  gl_Position = uVP * vec4(w, 1.0);
}`;

const FS = `#version 300 es
precision highp float;
in vec3 vEf, vEb, vN, vW, vO, vT; in vec2 vI, vBk;
flat in vec3 c0, c1, c2, c3; flat in vec4 mt; flat in int jn;
uniform vec3 uMata, uRata, uLd[4], uLc[4]; uniform float uEv;
out vec4 o;
float h(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec2 h2(vec2 p) { return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453); }
float titik(vec2 p) { vec2 i = floor(p), f = fract(p); float m = 9.0; for (int y=-1;y<=1;y++) for (int x=-1;x<=1;x++) { vec2 g = vec2(x,y); m = min(m, length(g + h2(i+g) - f)); } return m; }
vec3 kurva(vec3 x) { vec3 a = x*x, b = a*a; return 15.5*b*a - 40.14*b*x + 31.96*b - 6.868*a*x + 0.4298*a + 0.1191*x - 0.00232; }
vec3 agx(vec3 c) {
  c = mat3(0.842479062253094,0.0423282422610123,0.0423756549057051,0.0784335999999992,0.878468636469772,0.0784336,0.0792237451477643,0.0791661274605434,0.879142973793104) * c;
  c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0.0, 1.0); c = kurva(c);
  float l = dot(c, vec3(0.2126,0.7152,0.0722)); c = pow(c, vec3(1.36)); l = dot(c, vec3(0.2126,0.7152,0.0722)); c = l + 1.20 * (c - l);
  return clamp(mat3(1.19687900512017,-0.0528968517574562,-0.0529716355144438,-0.0980208811401368,1.15190312990417,-0.0980434501171241,-0.0990297440797205,-0.0989611768448433,1.15107367264116) * c, 0.0, 1.0);
}
void main() {
  float u = vT.x, v = vT.y, s = vT.z; bool depan = gl_FrontFacing;
  vec3 N = normalize(vN) * (depan ? 1.0 : -1.0), V = normalize(uMata - vW);
  vec3 d = mix(c0, c1, smoothstep(0.10, 0.64, v)); d = mix(d, c2, smoothstep(0.60, 0.96, v)); d = mix(d, c3, smoothstep(0.965, 1.0, v) * 0.8);
  if (jn == 1) {
    float g = smoothstep(0.74, 0.02, abs(u)) * smoothstep(0.10, 0.34, v) * smoothstep(0.98, 0.62, v);
    d = mix(d, vec3(0.62, 0.050, 0.135), g * 0.86);
    float b = smoothstep(0.24, 0.17, titik(vec2(u * 6.9, v * 24.0))) * smoothstep(0.60, 0.42, v) * smoothstep(0.12, 0.30, v); d = mix(d, vec3(0.26, 0.008, 0.035), b * 0.8);
  } else if (jn == 2) {
    vec3 a = mix(vec3(0.17,0.27,0.66), vec3(0.36,0.32,0.74), smoothstep(0.0,0.45,s)); a = mix(a, vec3(0.52,0.36,0.74), smoothstep(0.45,0.75,s)); a = mix(a, vec3(0.66,0.28,0.52), smoothstep(0.75,1.0,s));
    d = mix(c0, a, smoothstep(0.05, 0.42, v) * 0.92); d = mix(d, c3, smoothstep(0.95, 1.0, v) * 0.5);
  }
  if (jn != 1 && mt.w > 0.2) d = mix(d, jn == 2 ? d * 1.35 : mix(d, c2, 0.75), smoothstep(0.55, 1.0, abs(u)) * smoothstep(0.12, 0.5, v) * 0.6);
  float urat = n3(vec3(u * 26.0, v * 1.3, s * 97.0)) * 0.6 + n3(vec3(u * 61.0, v * 2.1, s * 41.0)) * 0.4;
  d *= (0.93 + 0.14 * n3(vO * 2.6)) * (0.88 + 0.24 * urat);
  vec3 Ea = depan ? vEf : vEb, Eb = depan ? vEb : vEf; vec2 I = depan ? vI : vI.yx;
  vec2 bk = clamp((depan ? vBk : vBk.yx) / 0.62, 0.0, 1.0); Ea *= mix(0.42, 1.12, bk.x); Eb *= mix(0.5, 1.0, bk.y);
  float tr = mt.y * 0.62 + mt.w * 0.10; vec3 E = mix(Ea, Eb, tr);
  vec3 c = d * E + d * mix(d, vec3(dot(d, vec3(0.33))), 0.12) * uRata * mix(I.x, I.y, tr) * 1.15;
  float nv = max(dot(N, V), 0.0), tampak = clamp(dot(Ea, vec3(0.9)), 0.0, 1.0);
  float a = mt.x * mt.x, a2 = a * a; vec3 sp = vec3(0.0);
  for (int i = 0; i < 3; i++) { vec3 L = uLd[i], H = normalize(L + V); float nl = max(dot(N, L), 0.0), nh = max(dot(N, H), 0.0), q = nh*nh*(a2-1.0)+1.0, k = (mt.x+1.0)*(mt.x+1.0)/8.0;
    float F = 0.034 + 0.966 * pow(1.0 - max(dot(V, H), 0.0), 5.0); sp += uLc[i] * nl * F * a2 / (3.14159*q*q) / (4.0*(nl*(1.0-k)+k)*(nv*(1.0-k)+k)); }
  c += sp * tampak * (0.92 + 0.16 * urat);
  c += mt.z * pow(1.0 - nv, 3.5) * (Ea + 0.4 * Eb) * mix(vec3(0.5, 0.31, 0.31), d, 0.82) * 0.6;
  o = vec4(agx(c * exp2(uEv)), 1.0);
}`;

const Y = (x, y, z) => [0.282095, 0.488603 * y, 0.488603 * z, 0.488603 * x, 1.092548 * x * y, 1.092548 * y * z, 0.315392 * (3 * z * z - 1), 1.092548 * x * z, 0.546274 * (x * x - y * y)];
const HALUS = [1, 0.96, 0.96, 0.96, 0.8, 0.8, 0.8, 0.8, 0.8];

async function muat(alamat) {
  const r = await fetch(alamat);
  if (!r.ok) throw new Error(`Gagal memuat ${alamat}`);
  const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const ph = new DataView(b).getUint32(0, true);
  const H = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, ph)));
  let o = 4 + ph + ((4 - (ph % 4)) % 4);
  const n = H.n;
  const jalin = (Tipe, k, asal) => { // per komponen + selisih, dikembalikan ke susunan biasa
    const a = new Tipe(b.slice(o, o + n * k * Tipe.BYTES_PER_ELEMENT));
    o += a.byteLength;
    const lk = asal || k;
    const h = new Tipe(n * lk);
    for (let c = 0; c < k; c++) { let t = 0; for (let i = 0; i < n; i++) { t += a[c * n + i]; h[i * lk + c] = t; } }
    return h;
  };
  const P = jalin(Uint16Array, 3, 4);
  const N = jalin(Int8Array, 3, 4);
  const U = jalin(Uint8Array, 4);
  const F = jalin(Int8Array, 10, 12);
  const B = jalin(Int8Array, 10, 12);
  o += (4 - ((n * 33) % 4)) % 4;
  const z = new Uint8Array(b, o);
  const I = new Uint16Array(H.i);
  let t = 0;
  for (let i = 0; i < H.i; i++) { const q = z[i] | (z[H.i + i] << 8) | (z[2 * H.i + i] << 16); t += q & 1 ? -((q + 1) >> 1) : q >> 1; I[i] = t; }
  return { H, P, N, U, F, B, I };
}

export class Bunga3D {
  static bisa() { return typeof DecompressionStream !== 'undefined' && typeof WebGL2RenderingContext !== 'undefined'; }

  constructor(kanvas, { dasar = 'assets/bunga/', diam = false, saatBerat = () => {} } = {}) {
    this.k = kanvas; this.dasar = dasar; this.diam = diam; this.saatBerat = saatBerat; this.tajam = 1; this.ukuran = [];
    const g = this.g = kanvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!g) throw new Error('WebGL2 tidak tersedia');
    const rakit = (j, s) => { const x = g.createShader(j); g.shaderSource(x, s); g.compileShader(x); return x; };
    const p = this.p = g.createProgram();
    const a = rakit(g.VERTEX_SHADER, VS); const b = rakit(g.FRAGMENT_SHADER, FS);
    g.attachShader(p, a); g.attachShader(p, b); g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getShaderInfoLog(a) || g.getShaderInfoLog(b) || g.getProgramInfoLog(p));
    this.u = {};
    for (let i = 0; i < g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i++) { const n = g.getActiveUniform(p, i).name.replace('[0]', ''); this.u[n] = g.getUniformLocation(p, n); }
    g.useProgram(p); g.enable(g.DEPTH_TEST); g.clearColor(0, 0, 0, 0);
    const rata = [0, 1, 2].map((c) => LAMPU.reduce((t, l) => t + l.c[c], 0) / 4 + SEKITAR[c] * 3);
    g.uniform3fv(this.u.uRata, rata); g.uniform3fv(this.u.uLd, LAMPU.flatMap((l) => l.d)); g.uniform3fv(this.u.uLc, LAMPU.flatMap((l) => l.c));
    this.model = {}; this.kini = null; this.sudut = 0.35; this.laju = 0.36; this.geser = 0; this.angkat = 0; this.mekar = 1; this.hidup = false; this.jeda = diam;
    this.#kendali();
    new ResizeObserver(() => this.#ukur()).observe(kanvas);
    this.#ukur();
  }

  #ukur() {
    const r = Math.min(devicePixelRatio || 1, 2) * this.tajam;
    const w = Math.max(1, Math.round(this.k.clientWidth * r)); const t = Math.max(1, Math.round(this.k.clientHeight * r));
    if (w !== this.k.width || t !== this.k.height) { this.k.width = w; this.k.height = t; this.gambar(); }
  }

  #kendali() {
    let x = 0; let y = 0; let tarik = false;
    this.k.addEventListener('pointerdown', (e) => { tarik = true; x = e.clientX; y = e.clientY; this.geser = 0; this.k.setPointerCapture(e.pointerId); this.k.classList.add('tarik'); });
    this.k.addEventListener('pointermove', (e) => {
      if (!tarik) return;
      const dx = (e.clientX - x) * 0.011; x = e.clientX;
      this.sudut += dx; this.geser = dx * 60;
      if (e.pointerType === 'mouse') this.angkat = Math.max(-0.3, Math.min(0.6, this.angkat + (e.clientY - y) * 0.004));
      y = e.clientY;
      if (!this.jalan) this.gambar();
    });
    const lepas = () => { tarik = false; this.k.classList.remove('tarik'); };
    this.k.addEventListener('pointerup', lepas); this.k.addEventListener('pointercancel', lepas);
    this.ditarik = () => tarik;
  }

  async siapkan(nama) {
    if (this.model[nama]) return this.model[nama];
    const g = this.g;
    return (this.model[nama] = muat(`${this.dasar}${nama}.bin`).then((d) => {
      const vao = g.createVertexArray(); g.bindVertexArray(vao);
      const isi = (data, daftar) => { g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, data, g.STATIC_DRAW); daftar.forEach(([l, n, t, s, o]) => { g.enableVertexAttribArray(l); g.vertexAttribPointer(l, n, t, true, s, o); }); };
      isi(d.P, [[0, 3, g.UNSIGNED_SHORT, 8, 0]]); isi(d.N, [[1, 3, g.BYTE, 4, 0]]); isi(d.U, [[2, 4, g.UNSIGNED_BYTE, 4, 0]]);
      isi(d.F, [[3, 4, g.BYTE, 12, 0], [4, 4, g.BYTE, 12, 4], [5, 2, g.BYTE, 12, 8]]); isi(d.B, [[6, 4, g.BYTE, 12, 0], [7, 4, g.BYTE, 12, 4], [8, 2, g.BYTE, 12, 8]]);
      g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, d.I, g.STATIC_DRAW); g.bindVertexArray(null);
      const C = []; const M = []; const J = [];
      d.H.bahan.forEach(([nm, p]) => { const polos = p[10] + p[11] === 0; C.push(...p.slice(0, 9), ...(nm === 'lily' ? [0.8, 0.62, 0.6] : nm === 'hyd' ? [0.28, 0.28, 0.66] : p.slice(6, 9).map((x) => x * (polos ? 1 : 0.42)))); M.push(p[9], p[10], p[11], p[12]); J.push(KHUSUS[nm] || 0); });
      return { vao, H: d.H, C: new Float32Array(C), M: new Float32Array(M), J: new Int32Array(J), tata: TATA[nama] };
    }).catch((e) => { delete this.model[nama]; throw e; }));
  }

  async tampilkan(nama) {
    this.tuju = nama;
    const m = await this.siapkan(nama);
    if (this.tuju !== nama) return false;
    const awal = !this.kini; this.lanjut = m;
    if (awal || this.diam || !this.hidup) { this.#pasang(m); if (this.diam || !this.hidup) this.mekar = 1; this.gambar(); } else this.fase = 'tutup';
    return true;
  }

  #pasang(m) {
    const { g, u } = this; this.kini = m; this.lanjut = null; this.mekar = 0; this.fase = 'buka'; this.waktu = 0;
    g.uniform3fv(u.uLo, m.H.lo); g.uniform3fv(u.uHi, m.H.hi); g.uniform1fv(u.uS, m.H.sk); g.uniform3fv(u.uC, m.C); g.uniform4fv(u.uM, m.M); g.uniform1iv(u.uJ, m.J); g.uniform1f(u.uEv, m.tata.ev);
  }

  mulai() { if (this.hidup) return; this.hidup = true; this.lalu = 0; this.ukuran = []; if (!this.jalan) this.jalan = requestAnimationFrame((w) => this.#putar(w)); }
  henti() { this.hidup = false; }

  #putar(w) {
    this.jalan = 0;
    if (!this.hidup) return;
    const jarak = this.lalu ? w - this.lalu : 0; const dt = Math.min(0.05, jarak ? jarak / 1000 : 0.016); this.lalu = w;
    if (jarak) this.#pantau(jarak);
    if (!this.hidup) return;
    if (!this.ditarik()) {
      this.geser *= Math.exp(-dt * 2.6);
      this.sudut += dt * ((this.jeda ? 0 : this.laju) + this.geser);
      this.angkat *= Math.exp(-dt * 0.9);
    }
    if (this.fase === 'tutup') { this.mekar = Math.max(0, this.mekar - dt * 4.5); if (!this.mekar) this.#pasang(this.lanjut); } else if (this.fase === 'buka') { this.waktu += dt; const t = Math.min(1, this.waktu / 1.5); this.mekar = 1 - (1 - t) ** 3.4; if (t === 1) this.fase = ''; }
    this.gambar();
    this.jalan = requestAnimationFrame((x) => this.#putar(x));
  }

  // Perangkat yang kewalahan mendapat resolusi lebih rendah. Kalau masih berat, pemanggil diberi tahu.
  #pantau(ms) {
    if (ms > 600) { this.ukuran = []; return; } // jendela tertutup atau di latar, bukan perangkat lambat
    this.ukuran.push(ms);
    const jumlah = this.ukuran.reduce((a, b) => a + b, 0);
    if (this.ukuran.length < 30 && jumlah < 1200) return;
    const tengah = [...this.ukuran].sort((a, b) => a - b)[this.ukuran.length >> 1];
    this.ukuran = [];
    if (tengah < 40) { this.berat = 0; return; } // 33 ms wajar di mode hemat baterai
    this.berat = (this.berat || 0) + 1;
    if (tengah > 90 && this.tajam < 1) { this.henti(); this.saatBerat(); } else if ((this.berat > 1 || tengah > 60) && this.tajam > 0.5) { this.tajam = Math.max(0.5, this.tajam - 0.25); this.#ukur(); }
  }

  gambar() {
    const { g, u, kini: m } = this;
    if (!m) return;
    const W = this.k.width; const T = this.k.height; const a = W / T;
    const e = m.tata.naik * Math.PI / 180 + this.angkat; const D = 11.5 / m.tata.k * Math.max(1, 0.8333 / a);
    const mata = [0, -D * Math.cos(e), m.tata.z + D * Math.sin(e)];
    // kamera menghadap titik tuju di sumbu bunga
    const f = [0, Math.cos(e), -Math.sin(e)]; const at = [0, Math.sin(e), Math.cos(e)];
    const q = 85 / 18; const n = 4; const j = 40; const A = (j + n) / (n - j); const Bz = 2 * j * n / (n - j);
    const ty = -(at[1] * mata[1] + at[2] * mata[2]); const tz = f[1] * mata[1] + f[2] * mata[2];
    const VP = [q / a, 0, 0, 0, 0, q * at[1], -A * f[1], f[1], 0, q * at[2], -A * f[2], f[2], 0, q * ty, A * tz + Bz, -tz];
    g.viewport(0, 0, W, T); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    g.uniformMatrix4fv(u.uVP, false, VP); g.uniform3fv(u.uMata, mata); g.uniform1f(u.uMekar, this.mekar); g.bindVertexArray(m.vao);
    for (let k = 0; k < 3; k++) {
      const s = this.sudut + k * BAGIAN; const c = Math.cos(s); const z = Math.sin(s); const L = new Float32Array(27);
      LAMPU.forEach((l) => { const y = Y(l.d[0] * c + l.d[1] * z, -l.d[0] * z + l.d[1] * c, l.d[2]); for (let i = 0; i < 9; i++) for (let w = 0; w < 3; w++) L[i * 3 + w] += l.c[w] * y[i] * HALUS[i]; });
      for (let w = 0; w < 3; w++) L[w] += SEKITAR[w] * 3.5449;
      g.uniform3fv(u.uL, L); g.uniform2f(u.uPutar, c, z); g.drawElements(g.TRIANGLES, m.H.iS, g.UNSIGNED_SHORT, 0);
      if (!k && m.H.i > m.H.iS) g.drawElements(g.TRIANGLES, m.H.i - m.H.iS, g.UNSIGNED_SHORT, m.H.iS * 2);
    }
    g.bindVertexArray(null);
  }
}
