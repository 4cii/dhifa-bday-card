// ===== GANTI DI SINI kalau nama/format file beda =====
const IMG = {
  bg: 'img/bg.png',
  head: 'img/head-env.png',      // penutup amplop
  body: 'img/body-env.png',      // badan amplop
  card1: 'img/card-1.png',       // kartu renda
  card2: 'img/card-2.png',       // isi surat
  stamp: 'img/yellow-stamp.png',
  fly: 'img/yellow-butterfly.png'
};
const INK = '#3B4A6B';          // warna garis & bayangan teks
// kalau .png tidak ketemu, coba format lain
addEventListener('error', e => {
  const el = e.target;
  if (el.tagName !== 'IMG') return;
  const next = ['jpg','jpeg','webp'][el.dataset.n = +(el.dataset.n || -1) + 1];
  if (next) el.src = el.src.replace(/\.\w+$/, '.' + next);
}, true);

const css = `
@font-face{font-family:'Aston';font-weight:700;
  src:local('Aston Script Bold'),local('AstonScript-Bold'),url('fonts/AstonScript-Bold.ttf')}
@import url('https://fonts.googleapis.com/css2?family=Pinyon+Script&display=swap');
`;
const style = `
*{box-sizing:border-box;margin:0;padding:0}
body{overflow:hidden;height:100vh;height:100dvh;background:#3A5F82 url('${IMG.bg}') center top/cover}
html{min-height:100%;min-height:100lvh;background-color:#3A5F82}
body{min-height:100lvh;background-repeat:no-repeat!important}
#stage{position:absolute;left:50%;top:50%;width:1142px;height:808px}
button{border:0;background:none;cursor:pointer;font:inherit}
button:focus-visible{outline:3px dashed #F2EBD9}
.txt{position:absolute;width:100%;text-align:center;font-family:'Aston','Pinyon Script',cursive;
  font-weight:700;color:${INK};opacity:0;animation:fade 1.4s ease forwards;transition:visibility .5s}
.o{position:relative;display:inline-block;z-index:0;padding:0 12px}
.o::before,.o::after{content:attr(data-t);position:absolute;inset:0;padding:inherit;z-index:-1}
.o::before{-webkit-text-stroke:9px ${INK};text-shadow:0 4px 0 ${INK}}
.o::after{-webkit-text-stroke:3.5px #F2EBD9}
#hint .o{color:#F2EBD9}
#hint .o::before{-webkit-text-stroke:6px ${INK};text-shadow:0 3px 0 ${INK}}
#hint .o::after{content:none}
#title{top:160px;font-size:76px;animation-delay:.3s;pointer-events:none}
#hint{top:640px;animation-delay:1.3s}
#hint button{font-size:52px;color:inherit;transition:transform .3s,filter .3s}
#hint button:hover,#hint button:focus-visible{transform:scale(1.12) rotate(-3deg);
  filter:drop-shadow(0 0 12px #F2EBD9)}
#env{position:absolute;left:370px;top:322px;width:400px;height:260px;cursor:pointer;
  perspective:1200px;transform-origin:0 0;opacity:0;
  transform:translate(200px,130px) rotate(-5deg) translate(-200px,-130px);
  animation:fade 1.2s .8s forwards;transition:transform 1.1s cubic-bezier(.6,0,.2,1)}
#env img,#back{position:absolute;left:0;width:100%}
#back{top:0;height:100%;background:#9fb4cc}
#body{top:0;height:100%;z-index:3;pointer-events:none}
#head{top:0;height:62%;z-index:4;transform-origin:top;transition:transform .9s ease}
#card1{position:absolute;left:13px;top:-153px;width:373px;z-index:2;opacity:0;
  transform:translateY(230px) scale(.55) rotate(113deg);transition:transform 1.2s cubic-bezier(.2,.8,.2,1),opacity .6s;
  pointer-events:none}
#card1 img{position:static;display:block}
.big #env{transform:translate(-202px,258px) scale(2.01);cursor:default}
.open #head{transform:rotateX(180deg)}
.behind #head{z-index:1}
.out #card1{opacity:1;transform:rotate(113deg);pointer-events:auto}
.out #card1:hover{transform:translateY(-12px) rotate(110deg)}
.big .txt{visibility:hidden}
.read #env{transform:translate(-202px,330px) scale(2.01)}
.read #card1{opacity:0;transform:translateY(-220px) rotate(90deg);pointer-events:none}
#letter{position:absolute;left:193px;top:143px;width:754px;z-index:5;visibility:hidden;opacity:0;
  transform:translateY(300px) scale(.4) rotate(-8deg);transition:1s cubic-bezier(.2,.9,.2,1)}
#letter>img{width:100%;display:block}
#env #seal{left:155px;top:110px;width:90px;z-index:5;transition:opacity .4s,transform .4s}
.unseal #env #seal{opacity:0;transform:scale(1.5);pointer-events:none}
.read #letter{cursor:pointer;visibility:visible;opacity:1;transform:none;transition-delay:.35s}
.big #fly{width:125px}
#fly{position:absolute;left:0;top:0;width:170px;z-index:7;cursor:pointer;will-change:transform}
#fly img{width:100%;display:block;animation:flap .5s ease-in-out infinite}
@keyframes fade{to{opacity:1}}
@keyframes flap{50%{transform:scaleX(.6)}}
@media (prefers-reduced-motion:reduce){*{transition-duration:.01s!important}#fly img{animation:none}}
`;
for (const t of [css.replace(/(@font-face[\s\S]*?})\s*(@import.*;)/, '$2$1'), style]) {
  const s = document.createElement('style'); s.textContent = t; document.head.append(s);
}

document.body.innerHTML = `
<main id="stage">
  <h1 id="title" class="txt"><span class="o" data-t="What’s inside?">What’s inside?</span></h1>
  <div id="env">
    <div id="back"></div>
    <button id="card1" aria-label="Buka surat"><img src="${IMG.card1}" alt=""></button>
    <img id="body" src="${IMG.body}" alt="">
    <img id="head" src="${IMG.head}" alt="">
    <img id="seal" src="${IMG.stamp}" alt="">
  </div>
  <p id="hint" class="txt"><button><span class="o" data-t="Click it!">Click it!</span></button></p>
  <div id="letter">
    <img src="${IMG.card2}" alt="Kartu ucapan ulang tahun untuk Qulay">
  </div>
  <button id="fly" aria-label="Kupu-kupu"><img src="${IMG.fly}" alt=""></button>
</main>`;

const $ = s => document.querySelector(s);
const stage = $('#stage');
let scale = 1;

function fit() {
  const w = document.documentElement.clientWidth;
  const h = document.documentElement.clientHeight;
  if (!w || !h) return;
  const lebar = w < h ? 820 : 1142;
  scale = Math.min(w / lebar, h / 808);
  stage.style.transform = `translate(-50%,-50%) scale(${scale})`;
}
addEventListener('resize', fit);
addEventListener('load', fit);
new ResizeObserver(fit).observe(document.documentElement);
[100, 400, 1000, 2000].forEach(ms => setTimeout(fit, ms)); // jaga-jaga browser IG
fit();

// ===== Alur: tutup -> membesar -> kebuka -> kartu keluar -> surat =====
const wait = ms => new Promise(r => setTimeout(r, ms));
let opened = false;
async function openEnvelope() {
  if (opened) return;
  opened = true;
  stage.classList.add('unseal'); await wait(400);
  stage.classList.add('big'); newTarget(); restUntil = 0; await wait(1100);
  stage.classList.add('open');   await wait(450);
  stage.classList.add('behind'); await wait(500);
  stage.classList.add('out');
}
$('#env').onclick = openEnvelope;
$('#hint button').onclick = openEnvelope;
$('#card1').onclick = e => {
  if (!stage.classList.contains('out')) return;
  e.stopPropagation();
  stage.classList.add('read'); newTarget(); restUntil = 0;
};
$('#letter').onclick = () => {   // klik surat lagi buat nutup
  stage.classList.remove('read'); newTarget(); restUntil = 0;
};

// ===== Kupu-kupu jalan-jalan =====
const fly = $('#fly');
let x = 290, y = 478, tx = x, ty = y, angle = 0, restUntil = 0;
function newTarget() {
  const min = (1142 - innerWidth / scale) / 2, max = 1142 - min - 150;
  if (opened) {   // surat terbuka: terbang di pinggir saja
    const side = Math.random() < .5 ? Math.random() * 40 : 960 + Math.random() * 60;
    tx = Math.max(min, Math.min(max, side));
  } else tx = Math.max(min, Math.min(max, 20 + Math.random() * 930));
  ty = 110 + Math.random() * 540;
  if (opened && innerWidth < innerHeight) {
    const atas = (808 - innerHeight / scale) / 2 + 200;
    tx = 160 + Math.random() * 650;
    ty = atas + Math.random() * Math.max(0, 20 - atas);
  }
}
addEventListener('pointerdown', e => {   // klik area kosong: kupu nyamperin
  if (opened || (e.target !== stage && e.target !== document.body)) return;
  const r = stage.getBoundingClientRect();
  tx = (e.clientX - r.left) / scale - 85;
  ty = (e.clientY - r.top) / scale - 75;
  restUntil = 0;
});
fly.onclick = () => { newTarget(); restUntil = 0; }; // diklik: kabur
newTarget();
let last = performance.now();
function move(now) {
  const dt = Math.min((now - last) / 1000, .05); last = now;
  if (now > restUntil) {
    const dx = tx - x, dy = ty - y, d = Math.hypot(dx, dy);
    if (d < 8) { restUntil = now + 800 + Math.random() * 1800; newTarget(); }
    else {
      const step = Math.min(d, 160 * dt);
      x += dx / d * step; y += dy / d * step;
      angle += (Math.max(-25, Math.min(25, dx / 8)) - angle) * .05;
    }
  }
  fly.style.transform = `translate(${x}px,${y + Math.sin(now / 220) * 7}px) rotate(${angle}deg)`;
  requestAnimationFrame(move);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(move);
else fly.style.transform = `translate(${x}px,${y}px)`;