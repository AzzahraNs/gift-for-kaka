// DAFTAR BAGIAN
//  1. LANGIT DAN KEMBANG API
//  2. HALAMAN AWAL (roket)
//  3. CONFETTI KECIL
//  4. ORBIT
//  5. AMPLOP SURAT
//  6. ISI SURAT (3 lembar)
//  7. KUE DAN LILIN
//  8. GAME BASKET
//  9. PESAN SUARA (BACKSOUND + EFEK NGETIK + 2 KERTAS)
// 10. 18 SINYAL JADI LOVE
// 11. LENTERA
// 12. BINTANG MEMBENTUK NAMA
// 13. LAGU LATAR
// 14. BUNYI DUAR + TEPUK TANGAN
// 15. SEMBURAN CONFETTI
// 16. MISI SELESAI
// 17. SELESAI TANPA TEPUK TANGAN
// 18. PESAN PENUTUP
// 19. KEJUTAN TERAKHIR

// Nama, surat, dan subtitle ada di paling atas, sebelum bagian 1.

// ===== GANTI BAGIAN INI =====
const NAMA = "Kaka";
const SUBTITLE = [
  [0, "Hai kaka, aku cuma mau bilang, jangan ngerasa sendiri ya."],
  [5, "Kurang-kurangin deh galau sama ovt nya wkwk. Makin jago juga main basket nya"],
  [10, "Jaga kesehatan ya. Jangan terlalu keras ama diri sendiri, badan kamu juga butuh istirahat."],
  [19, "Dan jangan keseringan begadang ya, Gabaik! Tapi kalo begadangnya sama aku ayo aja hehe canda kok canda."],
  [27, "Oh ya buat kedepannya semoga kita berdua ga asing ya. Dan aku bakal seneng banget kalo kamu cerita hal-hal yang di alamin."],
  [35, "Mau itu yang kemarin, hari ini, ataupun kapan aja. Yang seru ataupun kurang seru juga gapapa, gausa sungkan untuk cerita hal random atau pas lagi sedih."],
  [47, "Ga harus berurutan atau rapi kok, yang penting kamu udah bisa ngeluarin isi pikiran kamu gitu."],
  [59, "Oh ya dan juga kalo cerita gabakalan masalah kok, karena kadang cuman butuh di dengerin biar lebih lega, ga harus nahan semuanya sendirian kok."],
  [69, "Kadang sekedar berbagi cerita bisa bikin pikiran kita lebih enteng tanpa ngubah apapun. Jadi ya gitu deh pokoknya hehe"],
  [79, "Semangat terus ya!!"],
]; // [detik, kalimat vn]
const SURAT =
  "happy birthday ya kak🥳🙌🏻‼️ Nggak kerasa ya udah nambah umur lagi aja wkwk. Di umur yang baru ini aku doain semakin lancar dan dimudahkan segala urusannya, semakin banyak juga rezeki dan hal baik yang dateng, terus dikasih kesehatan terus. Apa yang lagi kamu usahain sekarang semoga pelan-pelan tercapai ya kak!✨\n\n" +
  "Terima kasih ya udah berjuang keras selama setahun terakhir ini, kamu berhak ngerayain hari bahagiamu. Jangan pernah nyerah buat ngejar apa yang kamu impiin, bikin masa depanmu sebaik mungkin, dan teruslah jadi kebanggaan buat diri kamu sendiri, keluarga, teman-teman di sekitarmu, dan mungkin buat aku juga hehe (canda)👀✌🏻. Semoga dengan tambahnya umur kali ini bawa banyak kebaikan, kesehatan, dan hal-hal indah di hidupmu.\n\n" +
  "Sebenernya aku ada hal yang ingin aku kasih tau ke kamu, cuma kayaknya bakal susah deh di lakuin ama kamu nya wkwk, karena kita nggak lebih dari teman atau adik-kakak👀. Sekali lagi happy birthday ya kak!💙✨";
const RAMALAN = [
  "Rezeki jajan lancar",
  "Tugas kelar tanpa drama",
  "Bakal sering ketawa",
  "Dapat kabar baik",
  "Tidur cukup (mungkin)",
];
const FOTO = ["foto1.jpg", "foto2.jpg", "foto3.jpg"];
// ============================

const layar = document.getElementById("layar");
const sudah = new Set();
const acak = (n) => Math.random() * n;

// ---------- langit: bintang, komet, kembang api ----------
const c = document.getElementById("langit"),
  g = c.getContext("2d");
let percikan = [];
let titik = [];
const bintang = Array.from({ length: 90 }, () => ({
  x: acak(1),
  y: acak(1),
  r: acak(1.6),
  v: 0.0002 + acak(0.0008),
}));
function ledakan(x = acak(innerWidth), y = acak(innerHeight * 0.6)) {
  const warna = `hsl(${acak(360)},90%,70%)`;
  for (let i = 0; i < 50; i++) {
    const a = acak(6.3),
      s = 1 + acak(4);
    percikan.push({ x, y, dx: Math.cos(a) * s, dy: Math.sin(a) * s, umur: 60, warna });
  }
}

// ========== BAGIAN 1: LANGIT DAN KEMBANG API ==========
// Gunanya: gambar latar di canvas
function gambar() {
  c.width = innerWidth;
  c.height = innerHeight;
  g.fillStyle = "#fff";
  bintang.forEach((b) => {
    b.y = (b.y + b.v) % 1;
    g.fillRect(b.x * c.width, b.y * c.height, b.r, b.r);
  });
  titik.forEach((p) => {
    p.x += (p.tx - p.x) * 0.05;
    p.y += (p.ty - p.y) * 0.05;
    g.fillStyle = "#ffe9a8";
    g.fillRect(p.x, p.y, 2.5, 2.5);
  });
  percikan.forEach((p) => {
    p.x += p.dx;
    p.y += p.dy;
    p.dy += 0.05;
    p.umur--;
    g.fillStyle = p.warna;
    g.fillRect(p.x, p.y, 3, 3);
  });
  percikan = percikan.filter((p) => p.umur > 0);
  requestAnimationFrame(gambar);
}
gambar();

// ---------- alat bantu ----------
let hal = 0;
const tampil = (html) => {
  hal++;
  if (!html.includes('id="album"')) document.body.classList.remove("merah");
  document.body.classList.remove("di-rasi");
  document.getElementById("kawanan")?.remove();
  layar.classList.remove("tengah");
  titik = [];
  document.onclick = null;
  layar.innerHTML = html;
};
const nanti = (ms, f) => {
  const h = hal;
  setTimeout(() => h === hal && f(), ms);
};
function tombol(teks, aksi, induk = layar) {
  const b = document.createElement("button");
  b.innerHTML = teks;
  b.onclick = () => aksi();
  induk.appendChild(b);
  return b;
}
const kembali = () => {};

// ---------- peluncuran ----------

// ========== BAGIAN 2: HALAMAN AWAL (roket) ==========
// Gunanya: layar pertama dan roket yang meluncur
function awal() {
  tampil(
    `<div id="astro">🧑‍🚀</div><p class="kecil">hari ini dunia merayakan lahirnya kamu</p><h1 class="emas">Selamat<br>Ulang Tahun</h1><h1 class="emas nama">${NAMA}</h1><p>Ada satu semesta kecil yang dibuat aku, khusus untuk kamu.</p>`,
  );
  const tb = tombol(`Buka hadiahnya kalo mau tau <span id="roket">🚀</span>`, () => {
    mulaiLagu();
    const r = document.getElementById("roket").getBoundingClientRect();
    document.getElementById("roket").style.visibility = "hidden";
    const a = document.createElement("span");
    a.textContent = "🚀";
    a.style.cssText = `position:fixed;left:${r.x}px;top:${r.y}px;font-size:70px;z-index:9;pointer-events:none`;
    document.body.appendChild(a);
    a.animate(
      [
        { transform: "scale(.4)" },
        { transform: "translateY(50px) scale(1.4) rotate(-45deg)", offset: 0.3 },
        { transform: "translateY(-110vh) rotate(-45deg)" },
      ],
      { duration: 2000, fill: "forwards" },
    ).onfinish = () => a.remove();
    const jejak = setInterval(() => {
      const p = a.getBoundingClientRect();
      ledakan(p.x + 30, p.y + 70);
    }, 150);
    setTimeout(() => {
      clearInterval(jejak);
      peta();
    }, 2100);
  });
  taburan(100);
}

// ========== BAGIAN 3: CONFETTI KECIL ==========
// Gunanya: kertas warna-warni yang jatuh
function taburan(n) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement("i");
    s.style.cssText = `position:fixed;z-index:6;top:-20px;left:${acak(100)}vw;width:${4 + acak(6)}px;height:${8 + acak(10)}px;pointer-events:none;background:${["#ffd86b", "#fff3c4", "#d9a441", "#ff8fc1"][i % 4]}`;
    document.body.appendChild(s);
    s.animate(
      { transform: `translateY(115vh) rotate(${acak(1440)}deg)` },
      { duration: 3000 + acak(3000), delay: acak(2000) },
    ).onfinish = () => s.remove();
  }
}

// ---------- peta planet yang berputar ----------
const PLANET = [
  ["💌", "surat", surat, 70],
  ["🏀", "basket", basket, 70],
  ["🎂", "kue", kue, 115],
  ["🎙️", "suara", suara, 115],
  ["✨", "rasi", rasi, 155],
  ["🏮", "lentera", lentera, 155],
];

// ========== BAGIAN 4: ORBIT ==========
// Gunanya: planet yang muter dan bintang progres
function peta() {
  if (sudah.size === PLANET.length) return tamat();
  diam = false;
  if (lagu.paused) mulaiLagu();
  tampil(`<p class="kecil">semesta ini milik</p><h2 class="emas">${NAMA}</h2><div id="tata"><div id="matahari">🧑‍🚀</div></div>
    <div id="kristal">${PLANET.map((p, i) => `<span class="${i < sudah.size ? "nyala" : ""}">⭐</span>`).join("")}</div><p id="bisik">Tiap planet nyimpen satu bintang yaa!!. Kumpulin semuanya!!.SEMANGAT!!</p>`);
  const tata = document.getElementById("tata");
  [70, 115, 155].forEach((r) =>
    tata.insertAdjacentHTML(
      "beforeend",
      `<div class="cincin" style="left:${170 - r}px;top:${170 - r}px;width:${2 * r}px;height:${2 * r}px"></div>`,
    ),
  );
  for (let i = 0; i < 35; i++)
    tata.insertAdjacentHTML(
      "beforeend",
      `<span class="kelip" style="left:${acak(330)}px;top:${acak(330)}px;animation-delay:${-acak(2)}s">✦</span>`,
    );
  const buka = (nama, fungsi) => () => fungsi();
  const bola = PLANET.map(([ikon, nama, fungsi]) => {
    const b = tombol(ikon, buka(nama, fungsi), tata);
    b.className = sudah.has(nama) ? "sudah" : "";
    b.insertAdjacentHTML("beforeend", `<small>${nama}</small>`);
    return b;
  });
  const ufo = tombol(
    "🛸",
    () => {
      const P = [
        "Psst, Kaka hari ini keren",
        "Alien juga ngucapin selamat!",
        "Jangan lupa bikin permintaan",
        "Kue bagianku mana?",
      ];
      document.getElementById("bisik").textContent = P[Math.floor(acak(P.length))];
      ledakan();
    },
    tata,
  );
  ufo.id = "ufo";
  tata.insertAdjacentHTML(
    "beforeend",
    `<span class="bulan">🌙</span><span class="saturnus">🪐</span>`,
  );
  (function putar(t = 0) {
    if (!tata.isConnected) return;
    bola.forEach((b, i) => {
      const r = PLANET[i][3],
        a = t / (r * 60) + (i % 2) * Math.PI + i;
      b.style.left = 170 + r * Math.cos(a) + "px";
      b.style.top = 170 + r * Math.sin(a) + "px";
    });
    requestAnimationFrame(putar);
  })();
  if (sudah.size === PLANET.length) tombol("👑 Buka kejutan terakhir", akhir);
}

// ---------- isi tiap planet ----------

// ========== BAGIAN 5: AMPLOP SURAT ==========
// Gunanya: amplop yang kebuka
function surat() {
  tampil(
    `<div id="pos"><div id="kertasKecil">Buat ${NAMA}</div><div id="belakang"></div><div id="depan"></div><div id="lidah"></div><div id="hati">★</div></div><p id="petunjuk">ketuk bintangnya kak</p>`,
  );
  document.body.classList.add("merah");
  const h = hal;
  const melayang = setInterval(() => {
    if (h !== hal) return clearInterval(melayang);
    const s = document.createElement("span");
    s.textContent = "★";
    s.style.cssText = `position:fixed;bottom:-40px;left:${acak(95)}vw;font-size:${18 + acak(30)}px;color:${["#2f5fb3", "#6d9be0", "#a9c8f5"][Math.floor(acak(3))]};pointer-events:none`;
    document.body.appendChild(s);
    s.animate(
      { translate: `${acak(80) - 40}px -115vh`, rotate: `${acak(80) - 40}deg` },
      4500,
    ).onfinish = () => s.remove();
  }, 350);
  const pos = document.getElementById("pos");
  pos.onclick = () => {
    pos.onclick = null;
    pos.classList.add("buka");
    document.getElementById("petunjuk").textContent = "";
    nanti(1900, () => pos.classList.add("maju"));
    nanti(3600, bacaSurat);
  };
}

// ========== BAGIAN 6: ISI SURAT (3 lembar) ==========
// Gunanya: lembaran yang bisa dibolak-balik
function bacaSurat(no = 0, arah = 1) {
  const foto = (n) => `<img class="pola" src="foto${n}.jpg" alt="foto${n}.jpg">`;
  const LEMBAR = [
    `${foto(3)}<h2>Happy Birthday</h2><p class="miring">${NAMA}</p><div class="pita">MATCH DAY: HARI KAMU</div><p class="kutip">happy birthday ya kak🥳🙌🏻‼️ Nggak kerasa ya udah nambah umur lagi aja wkwk. Di umur yang baru ini aku doain semakin lancar dan dimudahkan segala urusannya, semakin banyak juga rezeki dan hal baik yang dateng, terus dikasih kesehatan terus. Apa yang lagi kamu usahain sekarang semoga pelan-pelan tercapai ya kak!✨</p>`,
    `<h2>Prayers for u</h2><p class="kutip">Terima kasih ya udah berjuang keras selama setahun terakhir ini, kamu berhak ngerayain hari bahagiamu. Jangan pernah nyerah buat ngejar apa yang kamu impiin, bikin masa depanmu sebaik mungkin, dan teruslah jadi kebanggaan buat diri kamu sendiri, keluarga, teman-teman di sekitarmu, dan mungkin buat aku juga hehe (canda)👀✌🏻. Semoga dengan tambahnya umur kali ini bawa banyak kebaikan, kesehatan, dan hal-hal indah di hidupmu.</p><div class="jersey"><small>${NAMA.toUpperCase()}</small><b>29</b></div>`,
    `${foto(4)}<p class="kutip">Belum pernah ketemu langsung, tapi dengan obrolan dan main game bikin asik wkwk.</p><div class="pita"> UMUR 1 : 8 ${NAMA.toUpperCase()}</div><p class="kutip">Sebenernya aku ada hal yang ingin aku kasih tau ke kamu, cuma kayaknya bakal susah deh di lakuin sama kamunya wkwk, karena kita nggak lebih dari teman atau adik-kakak👀. Sekali lagi happy birthday ya kak!💙✨</p>`,
  ];
  const STIKER = [
    ["🏀", "⚽", "⭐", "🎮", "🔥", "💙"],
    ["🎮", "🏆", "⚡", "🏀", "👟", "⭐"],
    ["⚽", "🎧", "💙", "⭐", "🏀", "🚀"],
  ][no];
  document.body.classList.add("merah");
  tampil(`<p class="kecil">arsip kiriman dari bumi 🧑‍🚀</p><div id="album">${STIKER.map((s, i) => `<i class="stiker s${i}">${s}</i>`).join("")}<div class="lembaran ${arah < 0 ? "mundur" : ""}">${LEMBAR[no]}</div></div>
    <div class="titik">${LEMBAR.map((_, i) => `<span class="${i === no ? "aktif" : ""}"></span>`).join("")}</div><p class="petunjuk">‹ ketuk kiri · ketuk kanan ›</p><div id="aksi"></div>`);
  const album = document.getElementById("album");
  const pindah = (d) => no + d >= 0 && no + d < LEMBAR.length && bacaSurat(no + d, d);
  let awalX;
  album.onpointerdown = (e) => (awalX = e.clientX);
  album.onpointerup = (e) => {
    const geser = e.clientX - awalX,
      kotak = album.getBoundingClientRect();
    if (Math.abs(geser) > 40) pindah(geser < 0 ? 1 : -1);
    else pindah(e.clientX > kotak.x + kotak.width / 2 ? 1 : -1);
  };
  if (no < LEMBAR.length - 1) return;
  tombol(
    "Udah aku baca 💙",
    () => {
      document.body.classList.remove("merah");
      sudah.add("surat");
      peta();
    },
    document.getElementById("aksi"),
  );
}

// ========== BAGIAN 7: KUE DAN LILIN ==========
// Gunanya: tiup lilin lalu potong kue
function kue() {
  tampil(
    `<h2 class="emas">Kue buat ${NAMA}</h2><p id="info">Tiup lilinnya</p><div id="kue2"><div class="deret">${'<span class="lilin2"><b>🔥</b></span>'.repeat(1)}</div><div style="width:130px"></div><div style="width:200px"></div><div style="width:260px"></div></div>`,
  );
  [...document.querySelectorAll("#kue2 > *")]
    .reverse()
    .forEach((e, i) => (e.style.animationDelay = i * 0.5 + "s"));
  let sisa = 1;
  document.querySelectorAll(".lilin2 b").forEach(
    (api) =>
      (api.onclick = () => {
        api.textContent = "💨";
        api.onclick = null;
        ledakan(api.getBoundingClientRect().x + 15, api.getBoundingClientRect().y);
        if (--sisa) return;
        document.getElementById("info").textContent = "Sekarang potong kuenya";
        tombol("🔪 Potong kue", function () {
          this?.remove?.();
          document.querySelector("#layar > button")?.remove();
          document
            .getElementById("kue2")
            .insertAdjacentHTML(
              "afterend",
              `<div class="surat">Potongan pertama buat kamu sendiri ya hehe. Semoga hari-harimu selalu bahagia, di kelilingi orang baik. 🍰</div>`,
            );
          nanti(3500, () => selesai("kue"));
        });
      }),
  );
}

// ========== BAGIAN 8: GAME BASKET ==========
// Gunanya: ring gerak dan bola masuk
function basket() {
  tampil(
    `<h2 class="emas">Tembak 8 bola</h2><p>Ketuk pas ringnya di atas bola</p><h2 id="skor">0 / 8</h2><div id="lapangan"><div id="ring"><div id="jaring"></div></div><div id="bola">🏀</div></div>`,
  );
  const area = document.getElementById("lapangan"),
    ring = document.getElementById("ring"),
    bola = document.getElementById("bola");
  const geser = ring.animate([{ left: "0%" }, { left: "74%" }], {
    duration: 1500,
    iterations: Infinity,
    direction: "alternate",
  });
  let skor = 0,
    sibuk = false;
  area.onclick = () => {
    if (sibuk || skor === 8) return;
    sibuk = true;
    geser.pause();
    const masuk = Math.abs(ring.offsetLeft + 42 - area.clientWidth / 2) < 45;
    const x = masuk ? ring.offsetLeft + 42 - area.clientWidth / 2 : 0;
    const jalur = masuk
      ? [
          { translate: "0 0" },
          { translate: `${x}px -290px`, offset: 0.4 },
          { translate: `${x}px -215px`, offset: 0.6 },
          { translate: `${x}px 0`, offset: 0.8 },
          { translate: `${x}px -50px`, offset: 0.9 },
          { translate: `${x}px 0` },
        ]
      : [{ translate: "0 0" }, { translate: "0 -300px" }, { translate: "70px 0" }];
    bola.animate(jalur, { duration: 1500, easing: "ease-in-out" }).onfinish = () => {
      sibuk = false;
      if (masuk) {
        document.getElementById("skor").textContent = ++skor + " / 8";
        taburan(20);
      }
      if (skor === 8) return selesai("basket");
      geser.play();
    };
    if (masuk)
      setTimeout(
        () =>
          document
            .getElementById("jaring")
            ?.animate([{ scale: "1 1" }, { scale: ".8 1.5" }, { scale: "1 1" }], 350),
        850,
      );
  };
}

// ========== BAGIAN 9: PESAN SUARA (BACKSOUND + EFEK NGETIK + 2 KERTAS) ==========
// Gunanya: memutar vn dengan musik latar tetap jalan, mengetik per huruf, dan membagi 2 kertas
function suara() {
  tampil(
    `<p class="kecil">pesan suara · bagian 1/2</p><h2 class="emas">Dengerin, ${NAMA}</h2><div id="piringan">♪</div><div id="gelombang">${"<i></i>".repeat(20)}</div><div id="putar"></div><p class="catatan-besar" id="catatanSuara"></p>`,
  );
  const vn = new Audio("suara.mp3");
  vn.volume = 1;
  const h = hal;

  const ctx = audio || new AudioContext();
  audio = ctx;
  const sumberVn = ctx.createMediaElementSource(vn);
  const penguat = ctx.createGain();
  penguat.gain.value = 2;
  sumberVn.connect(penguat).connect(ctx.destination);

  let barisKertas = [];
  let timerKetik = null;
  let gantiKertasSudah = false;

  const ketikBaris = (kalimat, selesaiKetik) => {
    const el = document.getElementById("catatanSuara");
    if (!el || h !== hal) return;
    clearInterval(timerKetik);
    const awalan = barisKertas.length ? barisKertas.join("\n\n") + "\n\n" : "";
    let idx = 0;
    timerKetik = setInterval(() => {
      if (h !== hal || !document.getElementById("catatanSuara")) {
        clearInterval(timerKetik);
        return;
      }
      idx++;
      el.textContent = awalan + kalimat.slice(0, idx);
      if (idx >= kalimat.length) {
        clearInterval(timerKetik);
        barisKertas.push(kalimat);
        if (selesaiKetik) selesaiKetik();
      }
    }, 38);
  };

  const tulis = (i) => {
    if (h !== hal) return;
    if (i === 5 && !gantiKertasSudah) {
      gantiKertasSudah = true;
      barisKertas = [];
      const label = layar.querySelector("p.kecil");
      if (label) label.textContent = "pesan suara · bagian 2/2";
      const el = document.getElementById("catatanSuara");
      if (el) {
        el.textContent = "";
        el.animate([{ opacity: 0.25 }, { opacity: 1 }], 500);
      }
    }
    ketikBaris(SUBTITLE[i][1]);
  };

  const beres = () => {
    if (h === hal) nanti(4000, () => tenang("suara"));
  };
  const atur = (m) =>
    ["piringan", "gelombang"].forEach((id) =>
      document.getElementById(id)?.classList.toggle("main", m),
    );
  const b = tombol(
    "▶ Putar suara",
    () => {
      b.remove();
      if (ctx.state === "suspended") ctx.resume();
      diam = false;
      if (lagu.paused) mulaiLagu();
      atur(true);
      let i = 0;
      vn.ontimeupdate = () => {
        if (h !== hal) return vn.pause();
        while (i < SUBTITLE.length && SUBTITLE[i][0] <= vn.currentTime) tulis(i++);
      };
      vn.onended = () => {
        atur(false);
        beres();
      };
      vn.play().catch(() => {
        SUBTITLE.forEach((s, j) => nanti(s[0] * 1000, () => tulis(j)));
        nanti(SUBTITLE.at(-1)[0] * 1000 + 3500, () => {
          atur(false);
          beres();
        });
      });
    },
    document.getElementById("putar"),
  );
}

// ========== BAGIAN 10: 18 SINYAL JADI LOVE ==========
// Gunanya: tangkap 18 benda
function rasi() {
  tampil(
    `<h2 class="emas">Ada sinyal nih dari semesta</h2><p id="info">Tangkap semuanya: <b id="sisa">0</b>/18</p>`,
  );
  document.body.classList.add("di-rasi");
  const kawanan = document.createElement("div"),
    h = hal;
  kawanan.id = "kawanan";
  document.body.appendChild(kawanan);
  const JENIS = [
    ["🌠", 1.6],
    ["💎", 0.5],
    ["👽", 0],
  ];
  const semua = [];
  let n = 0,
    kumpul = false;
  for (let i = 0; i < 18; i++) {
    const [gambar, laju] = JENIS[i % 3];
    const el = document.createElement("span");
    el.className = "benda18 j" + (i % 3);
    el.textContent = gambar;
    kawanan.appendChild(el);
    const k = {
      el,
      laju,
      x: acak(innerWidth - 50),
      y: acak(innerHeight - 50),
      arah: i % 3 ? acak(6.3) : 2.35,
      kena: false,
    };
    el.onpointerdown = () => {
      if (k.kena) return;
      k.kena = true;
      el.classList.add("mati");
      ledakan(k.x + 25, k.y + 25);
      document.getElementById("sisa").textContent = ++n;
      if (n === 18) bentukLove();
    };
    semua.push(k);
  }
  const loncat = setInterval(() => {
    if (h !== hal || kumpul) return clearInterval(loncat);
    semua.forEach((k) => {
      if (!k.laju) {
        k.x = acak(innerWidth - 50);
        k.y = acak(innerHeight - 50);
      }
    });
  }, 2200);
  function bentukLove() {
    kumpul = true;
    const skala = Math.min(innerWidth, 440) / 40;
    const garis = [];
    for (let i = 0; i < 18; i++) {
      const t = (i / 18) * 6.283;
      const x = innerWidth / 2 + skala * 16 * Math.sin(t) ** 3;
      const y =
        innerHeight * 0.55 -
        skala *
          (13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t));
      garis.push(x + "," + y);
      const el = semua[i].el;
      el.classList.remove("mati");
      el.classList.add("kumpul");
      el.textContent = "⭐";
      el.style.translate = `${x - 25}px ${y - 25}px`;
    }
    nanti(1500, () => {
      kawanan.insertAdjacentHTML(
        "afterbegin",
        `<svg id="garisLove"><polygon points="${garis.join(" ")}"/></svg>`,
      );
      ledakan(innerWidth / 2, innerHeight * 0.55);
    });
    const KATA = [
      "Lho, bentuknya kok gitu????",
      "Kek nya itu error deh makanya jadi gitu wkwk",
      "...oke, gapapa lah ya kayak gitu bentuknya xixi, barangkali aja muncul something wkwk",
      "Selamat 18 tahun ya!!",
    ];
    KATA.forEach((s, j) =>
      nanti(2500 + j * 3500, () => (document.getElementById("info").textContent = s)),
    );
    nanti(2500 + KATA.length * 3500, () => tenang("rasi"));
  }
  (function terbang() {
    if (h !== hal) return;
    if (!kumpul)
      semua.forEach((k) => {
        if (k.laju === 0.5) k.arah += acak(0.1) - 0.05;
        k.x += Math.cos(k.arah) * k.laju;
        k.y += Math.sin(k.arah) * k.laju;
        if (k.laju > 1) {
          if (k.x < -50 || k.y > innerHeight) {
            k.x = acak(innerWidth) + innerWidth * 0.3;
            k.y = -50;
          }
        } else if (k.laju) {
          if (k.x < 0 || k.x > innerWidth - 50) k.arah = Math.PI - k.arah;
          if (k.y < 0 || k.y > innerHeight - 50) k.arah = -k.arah;
        }
        k.el.style.translate = `${k.x}px ${k.y}px`;
      });
    requestAnimationFrame(terbang);
  })();
}

// ========== BAGIAN 11: LENTERA ==========
// Gunanya: 8 doa
function lentera() {
  const DOA = [
    "Sehat terus",
    "Dimudahkan dan dilancarkan segala urusannya",
    "Happy terus",
    "Segala keinginanmu tercapai",
    "Dikelilingi orang baik",
    "Sukses di masa yang akan datang",
    "Tetap semangat",
    "Semoga kita bisa ketemu beneran wkwkwk",
  ];
  tampil(
    `<h2>Delapan lentera, delapan doa</h2><h3 id="doa" style="min-height:56px"></h3><div class="besar">🏮</div>`,
  );
  layar.classList.add("tengah");
  let i = 0;
  const terbang = (x, ukuran) => {
    const l = document.createElement("span");
    l.textContent = "🏮";
    l.style.cssText = `position:fixed;top:100vh;left:${x}vw;font-size:${ukuran}px;pointer-events:none;filter:drop-shadow(0 0 16px orange)`;
    document.body.appendChild(l);
    l.animate(
      { transform: `translate(${acak(100) - 50}px,-125vh)` },
      { duration: 5000 + acak(3000) },
    ).onfinish = () => l.remove();
  };
  const b = tombol("Terbangkan", () => {
    document.getElementById("doa").textContent = DOA[i];
    terbang(10 + acak(70), 56);

    if (++i < DOA.length) return;
    b.remove();
    setTimeout(() => document.getElementById("doa") && selesai("lentera"), 4000);
    for (let j = 0; j < 35; j++)
      setTimeout(() => terbang(acak(92), 16 + acak(34)), 1200 + j * 120);
    setTimeout(() => {
      const d = document.getElementById("doa");
      if (d) d.textContent = "Semua doanya udah terbang ke langit ✨";
    }, 2500);
  });
  kembali();
}

// ---------- bintang merangkai tulisan ----------

// ========== BAGIAN 12: BINTANG MEMBENTUK NAMA ==========
// Gunanya: titik-titik yang jadi tulisan
function rangkai(teks) {
  const o = document.createElement("canvas"),
    x = o.getContext("2d");
  const w = (o.width = innerWidth),
    t = (o.height = innerHeight);
  const ukuran = Math.min(110, (w * 1.4) / Math.max(teks.length, 4));
  x.font = "bold " + ukuran + "px sans-serif";
  x.textAlign = "center";
  x.fillText(teks, w / 2, t * 0.3, w - 20);
  const data = x.getImageData(0, 0, w, t).data;
  const target = [];
  for (let py = 0; py < t; py += 4)
    for (let px = 0; px < w; px += 4)
      if (data[(py * w + px) * 4 + 3] > 128) target.push([px, py]);
  titik = target.map(([tx, ty], i) => ({
    x: titik[i]?.x ?? acak(w),
    y: titik[i]?.y ?? acak(t),
    tx,
    ty,
  }));
}

// ===== lagu, tepuk tangan, selesai, penutup =====
// ========== LAGU DARI YOUTUBE ==========
const LAGU_UTAMA = { id: "fCENI-ZaMQM", mulai: 0, selesai: 0 };
const LAGU_PENUTUP = { id: "CiHb0IKdK1Q", mulai: 0, selesai: 0 };

let player, siap = false, mau = false, dipilih = LAGU_UTAMA;
function putarDari(l) {
  const data = { videoId: l.id, startSeconds: l.mulai };
  if (l.selesai) data.endSeconds = l.selesai;
  player.loadVideoById(data);
}
let sudahDimuat = false;
const lagu = {
  get paused() {
    return !mau;
  },
  play() {
    mau = true;
    if (siap && !sudahDimuat) {
      sudahDimuat = true;
      putarDari(dipilih);
    } else if (siap) player.playVideo();
    return Promise.resolve();
  },
  pause() {
    mau = false;
    if (siap) player.pauseVideo();
  },
  ganti(l) {
    dipilih = l;
    sudahDimuat = false;
    this.play();
  },
};

document.body.insertAdjacentHTML("beforeend", '<div id="kotakLagu"><div id="yt"></div></div>');
window.onYouTubeIframeAPIReady = () => {
  player = new YT.Player("yt", {
    width: 200,
    height: 200,
    videoId: LAGU_UTAMA.id,
    playerVars: { playsinline: 1 },
    events: {
      onError: (e) => console.log("error YouTube:", e.data),
      onReady: () => {
        siap = true;
        if (mau) lagu.play();
      },
      onStateChange: (e) => {
        if (e.data === YT.PlayerState.ENDED && mau) putarDari(dipilih);
      },
    },
  });
};
const api = document.createElement("script");
api.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(api);
let audio,
  melodi,
  diam = false;
function nada(f, t, lama, keras) {
  const o = audio.createOscillator(),
    v = audio.createGain();
  o.type = "triangle";
  o.frequency.value = f;
  v.gain.setValueAtTime(keras, audio.currentTime + t);
  v.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + t + lama);
  o.connect(v).connect(audio.destination);
  o.start(audio.currentTime + t);
  o.stop(audio.currentTime + t + lama);
}

// ========== BAGIAN 13: LAGU LATAR ==========
// Gunanya: lagu dan melodi cadangan
function mulaiLagu() {
  audio = audio || new AudioContext();
  lagu.play().catch(() => {
    let n = 0;
    melodi =
      melodi ||
      setInterval(
        () =>
          diam || nada([523, 659, 784, 988, 880, 784, 659, 587][n++ % 8], 0, 0.9, 0.05),
        420,
      );
  });
}
function bunyi(t, lama, keras, frek, jenis = "bandpass") {
  const n = audio.sampleRate * lama,
    buf = audio.createBuffer(1, n, audio.sampleRate),
    d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 4;
  const s = audio.createBufferSource(),
    f = audio.createBiquadFilter(),
    v = audio.createGain();
  s.buffer = buf;
  f.type = jenis;
  f.frequency.value = frek;
  v.gain.value = keras;
  s.connect(f).connect(v).connect(audio.destination);
  s.start(audio.currentTime + t);
}

// ========== BAGIAN 14: BUNYI DUAR + TEPUK TANGAN ==========
// Gunanya: efek suara (dikosongkan agar tanpa suara)
function tepuk() {}

// ========== BAGIAN 15: SEMBURAN CONFETTI ==========
// Gunanya: confetti dari kiri dan kanan
function semburan() {
  for (let i = 0; i < 160; i++) {
    const s = document.createElement("i"),
      kiri = i % 2;
    s.style.cssText = `position:fixed;z-index:12;pointer-events:none;bottom:0;${kiri ? "left" : "right"}:0;width:${6 + acak(7)}px;height:${10 + acak(10)}px;background:hsl(${acak(360)},90%,62%)`;
    document.body.appendChild(s);
    const x = (kiri ? 1 : -1) * acak(innerWidth),
      y = -(innerHeight * (0.35 + acak(0.6)));
    s.animate(
      [
        { translate: "0 0" },
        { translate: `${x}px ${y}px`, rotate: "540deg", offset: 0.35 },
        { translate: `${x * 1.2}px 40px`, rotate: "1400deg" },
      ],
      {
        duration: 2800 + acak(1200),
        delay: [0, 500, 1100][i % 3],
        fill: "both",
        easing: "ease-out",
      },
    ).onfinish = () => s.remove();
  }
}

// ========== BAGIAN 16: MISI SELESAI ==========
// Gunanya: perayaan setelah misi tanpa menjeda lagu latar
function selesai(nama) {
  sudah.add(nama);
  diam = false;
  if (lagu.paused) mulaiLagu();
  tepuk();
  semburan();
  layar.insertAdjacentHTML(
    "beforeend",
    `<div id="hore"><div>👏🏆👏</div><h1 class="emas">Keren banget Kaka satu ini!</h1><p></p></div>`,
  );
  nanti(3500, () => {
    const ket = document.querySelector("#hore p");
    if (ket) {
      ket.className = "lanjut-misi";
      ket.textContent = "ketuk di mana aja buat lanjut";
    }
    document.onclick = peta;
  });
}

// ========== BAGIAN 17: SELESAI TANPA TEPUK TANGAN ==========
// Gunanya: dipakai suara dan sinyal
function tenang(nama) {
  sudah.add(nama);
  nanti(2000, () => {
    layar.insertAdjacentHTML(
      "beforeend",
      `<p class="petunjuk lanjut-misi">ketuk di mana aja untuk lanjut</p>`,
    );
    document.onclick = peta;
  });
}

// ========== BAGIAN 18: PESAN PENUTUP ==========
// Gunanya: kalimat yang diketuk satu-satu dengan font Harrington
function tamat() {
  const KATA = [
    "Semua misi sudah beres. Kamu memang niat buat nyelesain sampai akhir.",
    "Makasih ya udah buka hadiah kecil-kecil an yang aku bikin.",
    "Walaupun kita jauh jaraknya, tapi aku pengen kamu ngerasa dirayain.",
    "Tapi masih ada satu yang aku simpan...",
  ];
  let n = 0;
  const lanjut = () => {
    if (n === KATA.length) return buka();
    const s = KATA[n++];
    tampil(
      `<div class="mahkota">✨</div><p class="pesan teks-harrington">${s}</p><p class="kecil">ketuk layar</p>`,
    );
    nanti(600, () => (document.onclick = lanjut));
  };
  lanjut();
}
function buka() {
  setTimeout(() => lagu.ganti(LAGU_PENUTUP), 1500);
  tampil(`<div class="mahkota">🎁</div><h2 class="emas">Kejutan terakhir</h2>`);
  tombol("Buka kartunya", akhir);
}

// ========== BAGIAN 19: KEJUTAN TERAKHIR ==========
// Gunanya: tirai dan kartu pemain
function akhir() {
  tampil(`
    <div class="sinar"></div>
    <p class="kecil">dapet kartu eksklusif dari aku</p>
    <p class="kecil">kartu ini spesial buat kamu</p>
    <div id="kartu">
      <div class="mahkota">🏆</div>
      <h1 class="emas nama">${NAMA}</h1>
      <div class="stat-kartu">
        <p>BasketHolic🏀</p>
        <p>Anak The Blues garis keras⚽</p>
        <p>Nyebelin dan Ngeselin BANGET🙄</p>
        <p>Duta slowres & hilang kabar😑</p>
      </div>
    </div>
    <p class="pesan">Edisi terbatas. Cuma ada satu di semesta.</p>
  `);

  tepuk();
  taburan(150);

  let n = 0;
  const jam = setInterval(() => {
    ledakan();
    if (++n === 25) clearInterval(jam);
  }, 350);

  nanti(6000, () =>
    tombol("Kembali ke awal", () => {
      sudah.clear();
      lagu.ganti(LAGU_UTAMA);
      awal();
    }),
  );
}

// meteor jatuh di latar
setInterval(() => {
  const s = document.createElement("span");
  s.className = "jatuh";
  s.style.top = acak(60) + "vh";
  document.body.appendChild(s);
  s.onanimationend = () => s.remove();
  if (acak(1) < 0.25) {
    const m = document.createElement("span");
    m.textContent = "☄️";
    m.style.cssText = `position:fixed;top:-50px;left:${20 + acak(90)}vw;font-size:30px;pointer-events:none;z-index:-1`;
    document.body.appendChild(m);
    m.animate({ transform: "translate(-60vw,110vh)" }, 4000).onfinish = () => m.remove();
  }
}, 1200);
document.body.insertAdjacentHTML("afterbegin", `<div class="aurora"></div>`);

awal();
