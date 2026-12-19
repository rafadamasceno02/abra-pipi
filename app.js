(function () {
"use strict";
var $ = function (s) { return document.querySelector(s); };
var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- TEXTOS ---------- */
var LETTER = [
"Meu amor, eu tenho muita dificuldade pra conseguir colocar em palavras o tanto que eu te amo, me parece impossível conseguir com a exata magnitude do quão grande é o meu amor por pipizinha.",
"Entretanto, eu quero aproveitar esse final de ano para simplesmente agradecer. Você é a parte mais importante e linda dos meus dias, meses, anos e da minha vida. É por você que eu agradeço pelos dias que passaram e pelos anos que virão. É por você que eu levanto todos os dias e busco uma maneira de melhorar em todos os sentidos da vida. Minha princesa, eu quero que todos os dias da sua vida, você se sinta tão amada e especial quanto você de fato é, minha princesa.",
"Eu amo imaginar como será a partir do próximo ano, quando começaremos a morar juntinhos, e isso me deixa tão animado, motivado e ansioso no melhor dos sentidos. Você é o presente mais lindo que já recebi na vida, não existe a menor possibilidade de não agradecer todos os dias à Deus por ter me dado a benção mais linda que Ele já fez.",
"E falando um pouco sobre o presente, meu amor, essas flores são apenas para te lembrar que você é a flor mais linda de todo esse mundo.",
"Eu to morrendo de saudade da minha princesinha, ao mesmo tempo que estou extremamente ansioso pelo que vem nos próximos anos. Saber que esse é o último natal que passaremos sem estarmos juntos, e sem termos decorado a nossa casinha é o que me da energia e me faz chorar de felicidade imaginando no que virá.",
"Eu te amo mais do que tudo no planeta, meu amor.\nFique com Deus minha princesa!\nVocê é o presente mais lindo de todos.\nEu to morrendo de saudade de meu amor!\nEstou ansioso pelo próximo natal!!!"
];

var CITIES = [
 { name: "Dublin", img: "image1.jpg", text: "Neste ano fizemos a nossa primeira viagem internacional juntos. E começou do jeito mais bonito: a minha princesa me mostrando o habitat dela, Dublin. Ver você na sua cidade, caminhando como quem conhece cada rua, foi conhecer uma parte sua que eu ainda não tinha visto de perto." },
 { name: "Paris", img: "image2.jpg", text: "Depois fomos conhecer Paris. A cidade é linda, a torre brilha, o Sena reflete tudo. Mesmo assim eu pude comprovar o que eu já sabia: a minha princesa brilha infinitamente mais do que a Torre Eiffel." },
 { name: "Milão", img: "image3.jpg", text: "Depois de Paris, conhecemos Milão. Foi incrível. Comemos comidas maravilhosas, rimos muito e ainda conhecemos um castelo. Coisa à altura de uma princesa igual a minha." },
 { name: "Verona", img: "image4.jpg", text: "Também fomos até Verona, a cidade de Romeu e Julieta, e realizamos um sonho que o meu amor sempre teve. Foi lindo estar ali com você. Tudo foi incrível. Menos o Flixbus." }
];

function fillLetter(el) {
  el.innerHTML = "";
  LETTER.forEach(function (t) { var p = document.createElement("p"); p.textContent = t; el.appendChild(p); });
}
fillLetter($("#letterText1"));
fillLetter($("#letterText2"));

/* ---------- ARMAZENAMENTO ---------- */
var K_DONE = "pipi-aberto", K_PAISES = "pipi-paises";
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

/* ---------- VIEWS ---------- */
var active = "";
function show(id) {
  document.querySelectorAll(".view").forEach(function (v) { v.hidden = v.id !== id; });
  if (active === "story" && id !== "story") stopStory();
  active = id;
  window.scrollTo(0, 0);
}

/* ---------- ENVELOPE ---------- */
function setupEnv(root, label, next) {
  root.innerHTML = '<button class="env" type="button" aria-label="' + label + '"><span class="back"></span><span class="sheet"></span><span class="front"></span><span class="flap"></span><span class="seal">P</span></button><p class="envtxt">' + label + "</p>";
  var b = root.querySelector(".env");
  b.addEventListener("click", function () {
    if (b.classList.contains("open")) return;
    b.classList.add("open");
    setTimeout(next, reduce.matches ? 150 : 1200);
  });
  setTimeout(function () { b.focus(); }, 50);
}

/* ---------- PERGUNTA ---------- */
$("#yes").addEventListener("click", function () {
  show("env1");
  setupEnv($("#env1"), "Uma cartinha pra você", function () { startStory(); });
});
$("#no").addEventListener("click", function () { show("wait"); });
$("#back").addEventListener("click", function () { show("gate"); });

/* ---------- STORY ---------- */
var DUR = 9000, idx = 0, elapsed = 0, paused = false, raf = 0, last = 0, bars = [];
var stage = $("#story"), slide = $("#slide"), barsEl = $("#bars");

function startStory() {
  show("story");
  barsEl.innerHTML = ""; bars = [];
  for (var i = 0; i < 5; i++) { var s = document.createElement("i"), b = document.createElement("b"); s.appendChild(b); barsEl.appendChild(s); bars.push(b); }
  go(0);
  cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick);
}
function stopStory() { cancelAnimationFrame(raf); raf = 0; paused = false; stage.classList.remove("paused"); }

function go(n) {
  idx = Math.max(0, Math.min(4, n)); elapsed = 0;
  bars.forEach(function (b, i) { b.style.width = i < idx ? "100%" : "0"; });
  slide.innerHTML = "";
  if (idx < 4) {
    var c = CITIES[idx];
    var bg = document.createElement("div"); bg.className = "bg";
    var fb = document.createElement("span"); fb.className = "fb"; fb.textContent = c.name; bg.appendChild(fb);
    var im = new Image(); im.alt = c.name; im.onerror = function () { im.remove(); }; im.src = c.img; bg.appendChild(im);
    var veil = document.createElement("div"); veil.className = "veil";
    var cap = document.createElement("div"); cap.className = "cap";
    var h = document.createElement("p"); h.className = "city"; h.textContent = c.name;
    var t = document.createElement("p"); t.className = "txt"; t.textContent = c.text;
    cap.appendChild(h); cap.appendChild(t);
    slide.appendChild(bg); slide.appendChild(veil); slide.appendChild(cap);
  } else {
    var e = document.createElement("div"); e.className = "end";
    e.innerHTML = '<h2>E essa foi só a primeira de muitas.</h2><button class="btn gold" type="button" id="openLetter">Abrir a carta</button>';
    slide.appendChild(e);
    e.querySelector("#openLetter").addEventListener("click", function () {
      show("env2");
      setupEnv($("#env2"), "Abrir a carta", function () { show("letter"); });
    });
  }
}
function tick(now) {
  var dt = now - last; last = now;
  if (active === "story" && idx < 4 && !paused) {
    elapsed += dt;
    bars[idx].style.width = Math.min(100, elapsed / DUR * 100) + "%";
    if (elapsed >= DUR) go(idx + 1);
  } else if (idx === 4) bars[4].style.width = "100%";
  raf = requestAnimationFrame(tick);
}
var holdT = 0, held = false, down = false;
stage.addEventListener("pointerdown", function (e) {
  if (e.target.closest("button")) return;
  down = true; held = false;
  holdT = setTimeout(function () { held = true; paused = true; stage.classList.add("paused"); }, 220);
});
function release(e, cancel) {
  if (!down) return; down = false; clearTimeout(holdT);
  if (held) { paused = false; stage.classList.remove("paused"); return; }
  if (cancel) return;
  var r = stage.getBoundingClientRect();
  if (e.clientX - r.left < r.width * 0.33) go(idx - 1); else if (idx < 4) go(idx + 1);
}
stage.addEventListener("pointerup", function (e) { release(e, false); });
stage.addEventListener("pointercancel", function (e) { release(e, true); });
stage.addEventListener("contextmenu", function (e) { e.preventDefault(); });
document.addEventListener("keydown", function (e) {
  if (active !== "story") return;
  if (e.key === "ArrowRight") { if (idx < 4) go(idx + 1); }
  else if (e.key === "ArrowLeft") go(idx - 1);
  else if (e.key === "Escape") closeStory();
});
function closeStory() { if (lsGet(K_DONE) === "1") goHome(); else show("gate"); }
$("#storyClose").addEventListener("click", closeStory);

/* ---------- CARTA -> CASINHA ---------- */
$("#toHome").addEventListener("click", function () { lsSet(K_DONE, "1"); goHome(); });
$("#replay").addEventListener("click", function () { startStory(); });
var forgetT = 0;
$("#forget").addEventListener("click", function () {
  var b = $("#forget");
  if (!forgetT) {
    b.textContent = "Tem certeza? Toque de novo para apagar";
    forgetT = setTimeout(function () { forgetT = 0; b.textContent = "Fechar e esquecer neste aparelho"; }, 4000);
    return;
  }
  try { localStorage.removeItem(K_DONE); localStorage.removeItem(K_PAISES); } catch (e) {}
  var go = function () { location.reload(); };
  dbp = null;
  var done = false, fin = function () { if (!done) { done = true; go(); } };
  if (db) { try { db.close(); } catch (e) {} }
  try { var r = indexedDB.deleteDatabase("pipi-db"); r.onsuccess = r.onerror = r.onblocked = fin; setTimeout(fin, 1500); } catch (e) { fin(); }
});

/* ---------- ABAS ---------- */
var tabs = document.querySelectorAll(".tabs button");
function openTab(name) {
  tabs.forEach(function (b) { b.setAttribute("aria-selected", b.dataset.tab === name ? "true" : "false"); });
  ["carta", "galeria", "viagens"].forEach(function (n) { $("#p-" + n).hidden = n !== name; });
  window.scrollTo(0, 0);
  if (name === "galeria") renderGallery();
  if (name === "viagens") setTimeout(initGlobe, 30);
}
tabs.forEach(function (b) { b.addEventListener("click", function () { openTab(b.dataset.tab); }); });
function goHome() { show("home"); openTab("carta"); renderList(); }

/* ---------- INDEXEDDB / GALERIA ---------- */
var db = null, dbp = null, urls = [];
function openDB() {
  if (dbp) return dbp;
  dbp = new Promise(function (res, rej) {
    var r = indexedDB.open("pipi-db", 1);
    r.onupgradeneeded = function () { r.result.createObjectStore("fotos", { keyPath: "id", autoIncrement: true }); };
    r.onsuccess = function () { db = r.result; res(db); };
    r.onerror = function () { rej(r.error); };
  });
  return dbp;
}
function tx(mode, fn) {
  return openDB().then(function (d) {
    return new Promise(function (res, rej) {
      var t = d.transaction("fotos", mode), s = t.objectStore("fotos"), out = fn(s);
      t.oncomplete = function () { res(out && out.result); };
      t.onerror = t.onabort = function () { rej(t.error); };
    });
  });
}
function galMsg(t) { $("#galMsg").textContent = t || ""; }

function renderGallery() {
  var grid = $("#grid");
  urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = [];
  grid.innerHTML = "";
  CITIES.forEach(function (c) {
    var f = document.createElement("figure");
    var ph = document.createElement("div"); ph.className = "ph"; ph.textContent = c.name;
    var im = new Image(); im.alt = c.name; im.loading = "lazy";
    im.onload = function () { ph.textContent = ""; ph.appendChild(im); };
    im.src = c.img;
    var cp = document.createElement("figcaption"); cp.textContent = c.name;
    f.appendChild(ph); f.appendChild(cp); grid.appendChild(f);
  });
  tx("readonly", function (s) { return s.getAll(); }).then(function (all) {
    (all || []).forEach(function (rec) {
      var u = URL.createObjectURL(rec.blob); urls.push(u);
      var f = document.createElement("figure");
      var ph = document.createElement("div"); ph.className = "ph";
      var im = new Image(); im.alt = "Foto acrescentada"; im.src = u; ph.appendChild(im);
      var cp = document.createElement("figcaption");
      var sp = document.createElement("span"); sp.textContent = "Nossa lembrança";
      var bt = document.createElement("button"); bt.type = "button"; bt.textContent = "Remover";
      bt.addEventListener("click", function () {
        tx("readwrite", function (s) { return s.delete(rec.id); }).then(renderGallery, function () { galMsg("Não consegui remover a foto."); });
      });
      cp.appendChild(sp); cp.appendChild(bt); f.appendChild(ph); f.appendChild(cp); grid.appendChild(f);
    });
  }, function () { galMsg("Este navegador não deixou guardar fotos acrescentadas."); });
}
function toBlob(file) {
  return new Promise(function (res, rej) {
    function draw(src, w, h) {
      var k = Math.min(1, 1600 / Math.max(w, h)), cw = Math.round(w * k), ch = Math.round(h * k);
      var c = document.createElement("canvas"); c.width = cw; c.height = ch;
      c.getContext("2d").drawImage(src, 0, 0, cw, ch);
      c.toBlob(function (b) { b ? res(b) : rej(new Error("blob")); }, "image/jpeg", 0.88);
    }
    function viaImg() {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { draw(im, im.naturalWidth, im.naturalHeight); URL.revokeObjectURL(u); };
      im.onerror = function () { rej(new Error("img")); };
      im.src = u;
    }
    if (window.createImageBitmap) createImageBitmap(file).then(function (b) { draw(b, b.width, b.height); }, viaImg);
    else viaImg();
  });
}
$("#addPhoto").addEventListener("click", function () { $("#file").click(); });
$("#file").addEventListener("change", function (e) {
  var f = e.target.files && e.target.files[0]; e.target.value = "";
  if (!f) return;
  galMsg("Guardando…");
  toBlob(f).then(function (blob) {
    return tx("readwrite", function (s) { return s.add({ blob: blob, t: Date.now() }); });
  }).then(function () { galMsg(""); renderGallery(); }, function () { galMsg("Não consegui guardar essa foto."); });
});

/* ---------- PAÍSES ---------- */
var BAD = { EU: 1, UN: 1, EZ: 1, XA: 1, XB: 1, QO: 1, ZZ: 1, AC: 1, CP: 1, DG: 1, EA: 1, IC: 1, TA: 1, XK: 0 };
function norm(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim(); }
var dnPt = null, dnEn = null;
try { dnPt = new Intl.DisplayNames(["pt-BR"], { type: "region" }); dnEn = new Intl.DisplayNames(["en"], { type: "region" }); } catch (e) {}
function ptName(c) { try { var n = dnPt.of(c); return n && n !== c ? n : c; } catch (e) { return c; } }
var INDEX = {};
(function () {
  var A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (dnPt) for (var i = 0; i < 26; i++) for (var j = 0; j < 26; j++) {
    var c = A[i] + A[j]; if (BAD[c]) continue;
    try {
      var p = dnPt.of(c), n = dnEn.of(c);
      if (p && p !== c) INDEX[norm(p)] = c;
      if (n && n !== c) INDEX[norm(n)] = c;
    } catch (e) {}
  }
  var AL = { "eua": "US", "usa": "US", "estados unidos": "US", "united states": "US", "us": "US",
    "reino unido": "GB", "inglaterra": "GB", "uk": "GB", "england": "GB", "united kingdom": "GB",
    "holanda": "NL", "paises baixos": "NL", "netherlands": "NL", "holland": "NL",
    "republica tcheca": "CZ", "tchequia": "CZ", "czech republic": "CZ", "czechia": "CZ",
    "coreia do sul": "KR", "south korea": "KR", "emirados arabes": "AE", "emirados": "AE", "uae": "AE" };
  for (var k in AL) INDEX[k] = AL[k];
})();

var paises = [];
try { var raw = JSON.parse(lsGet(K_PAISES) || "[]"); if (Array.isArray(raw)) paises = raw.filter(function (c) { return /^[A-Z]{2}$/.test(c); }); } catch (e) {}
function save() { lsSet(K_PAISES, JSON.stringify(paises)); }
function cMsg(t) { $("#cMsg").textContent = t || ""; }

function renderList() {
  var n = paises.length;
  $("#count").textContent = n + (n === 1 ? " país junto" : " países juntos");
  var ul = $("#list"); ul.innerHTML = "";
  paises.forEach(function (c) {
    var li = document.createElement("li");
    var im = new Image(); im.width = 36; im.alt = ""; im.onerror = function () { im.style.visibility = "hidden"; };
    im.src = "https://flagcdn.com/w40/" + c.toLowerCase() + ".png";
    var sp = document.createElement("span"); sp.textContent = ptName(c);
    var bt = document.createElement("button"); bt.type = "button"; bt.textContent = "Remover"; bt.setAttribute("aria-label", "Remover " + ptName(c));
    bt.addEventListener("click", function () { paises = paises.filter(function (x) { return x !== c; }); save(); renderList(); paintGlobe(); cMsg(""); });
    li.appendChild(im); li.appendChild(sp); li.appendChild(bt); ul.appendChild(li);
  });
}
$("#country").addEventListener("keydown", function (e) {
  if (e.key !== "Enter") return;
  e.preventDefault();
  var inp = e.target, q = norm(inp.value);
  if (!q) return;
  var c = INDEX[q];
  if (!c) { cMsg("Não encontrei esse país. Tente em português ou em inglês."); return; }
  if (paises.indexOf(c) !== -1) { cMsg(ptName(c) + " já está na lista."); inp.value = ""; return; }
  paises.push(c); save(); inp.value = ""; cMsg(ptName(c) + " adicionado.");
  renderList(); paintGlobe();
});

/* ---------- GLOBO ---------- */
var globe = null, feats = [], loading = false;
var FIX = { "France": "FR", "Norway": "NO", "Kosovo": "XK", "N. Cyprus": "CY", "Somaliland": "SO" };
function isoOf(f) {
  var p = f.properties || {}, c = p.ISO_A2;
  if (!c || c === "-99") c = p.ISO_A2_EH;
  if (!c || c === "-99") c = p["ISO3166-1-Alpha-2"];
  if (!c || c === "-99") c = FIX[p.ADMIN] || FIX[p.NAME] || FIX[p.name];
  return c && c !== "-99" ? c : null;
}
function vis(f) { var c = isoOf(f); return c && paises.indexOf(c) !== -1; }
function paintGlobe() {
  if (!globe) return;
  globe.polygonCapColor(function (f) { return vis(f) ? "#2f6b4f" : "rgba(244,239,228,0.17)"; })
       .polygonAltitude(function (f) { return vis(f) ? 0.025 : 0.006; });
}
function sizeGlobe() { if (!globe) return; var el = $("#globe"); if (el.clientWidth) globe.width(el.clientWidth).height(el.clientHeight); }
function initGlobe() {
  var msg = $("#mapMsg");
  if (globe) { sizeGlobe(); return; }
  if (typeof window.Globe !== "function") { msg.textContent = "Não consegui carregar o globo. Confira a internet e atualize a página."; return; }
  var el = $("#globe");
  globe = window.Globe()(el)
    .backgroundColor("rgba(0,0,0,0)")
    .showAtmosphere(true).atmosphereColor("#b08948").atmosphereAltitude(0.12)
    .polygonsData([])
    .polygonSideColor(function () { return "rgba(0,0,0,0)"; })
    .polygonStrokeColor(function () { return "rgba(244,239,228,0.4)"; })
    .polygonsTransitionDuration(300)
    .width(el.clientWidth).height(el.clientHeight);
  try { globe.globeMaterial().color.set("#0f2a22"); } catch (e) {}
  try { var ct = globe.controls(); ct.autoRotate = !reduce.matches; ct.autoRotateSpeed = 0.5; ct.enableZoom = false; } catch (e) {}
  paintGlobe();
  loadGeo();
}
var GEO = [
  "https://cdn.jsdelivr.net/gh/vasturiano/globe.gl/example/datasets/ne_110m_admin_0_countries.geojson",
  "https://cdn.jsdelivr.net/gh/datasets/geo-countries@master/data/countries.geojson"
];
function loadGeo(i) {
  i = i || 0;
  var msg = $("#mapMsg");
  if (i >= GEO.length) { msg.textContent = "Não consegui carregar o mapa dos países. Confira a internet e atualize a página."; return; }
  fetch(GEO[i]).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (g) {
    feats = g.features || [];
    if (!feats.length) throw 0;
    globe.polygonsData(feats); paintGlobe(); msg.textContent = "";
  }).catch(function () { loadGeo(i + 1); });
}
window.addEventListener("resize", sizeGlobe);

/* ---------- NEVE ---------- */
(function () {
  var cv = $("#snow"), cx = cv.getContext("2d"), fl = [], w = 0, h = 0, run = false;
  function size() { w = cv.width = innerWidth; h = cv.height = innerHeight; }
  function init() { size(); fl = []; var n = Math.round(Math.min(70, w / 16)); for (var i = 0; i < n; i++) fl.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + 0.6, v: Math.random() * 0.5 + 0.25, d: Math.random() * 6 }); }
  function frame() {
    if (!run) return;
    cx.clearRect(0, 0, w, h); cx.fillStyle = "rgba(244,239,228,0.4)";
    fl.forEach(function (f) {
      f.y += f.v; f.d += 0.01; f.x += Math.sin(f.d) * 0.3;
      if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
      cx.beginPath(); cx.arc(f.x, f.y, f.r, 0, 6.283); cx.fill();
    });
    requestAnimationFrame(frame);
  }
  function sync() {
    if (reduce.matches) { run = false; cx.clearRect(0, 0, w, h); return; }
    if (!run) { run = true; init(); frame(); }
  }
  window.addEventListener("resize", function () { if (run) init(); });
  if (reduce.addEventListener) reduce.addEventListener("change", sync);
  sync();
})();

/* ---------- INÍCIO ---------- */
if (lsGet(K_DONE) === "1") goHome(); else show("gate");
})();
