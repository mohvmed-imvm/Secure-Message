/* ============ الإعدادات (غيّر الملفات من هنا بس) ============ */
const CONFIG = {
  password: '25122025',          // التاريخ بدون فواصل: يوم شهر سنة
  audio: 'song.mp3',         // ملف الأغنية (جنب index.html)
  photos: null,              // سيبها null = يدور لوحده على photo1 و photo2 و photo3 ... لحد ما الأرقام تخلص
  maxPhotos: 100,            // أقصى عدد صور
  wordsPerLine: 4,           // كام كلمة في كل سطر (جرّب 4 أو 5)
  paragraphGap: true,        // سطر فاضي بين كل فقرة والتانية
  letterTitle: 'حمودي',
  letterSign: 'فريده',
  // اكتب الرسالة هنا: كل فقرة في سطر لوحدها، والموقع هيقسمها لوحده على السطور
  letterText: `بجد مش عارفة إزاي بقيت بحبك بالشكل ده، بس كل اللي أعرفه إنك بقيت جزء كبير من يومي وتفكيري، بحب وجودك وكلامك وضحكتك، وحتى أبسط التفاصيل اللي تخصك بتفرق معايا.. أنا مش محتاجة منك حاجة غير إنك تفضل جنبي، عشان وجودك لوحده بيخليني مبسوطة ومطمنة، وبجد مهما حاولت أوصفلك إنت غالي عندي قد إيه مش هعرف ❤️`,
  audioFallbackSeconds: 41   // مدة الشكل لو الأغنية مش موجودة
};

/* ============ أدوات ============ */
const $ = id => document.getElementById(id);
const HEART = '\u2661\uFE0E'; // ♡ بشكل نص (مش إيموجي ملون)

// خلفية: قلوب ♡ خفيفة
(function () {
  const c = $('particles');
  for (let i = 0; i < 10; i++) {
    const e = document.createElement('span');
    e.className = 'p';
    e.textContent = HEART;
    e.style.left = Math.random() * 100 + 'vw';
    e.style.fontSize = (12 + Math.random() * 12) + 'px';
    e.style.animationDuration = (14 + Math.random() * 12) + 's';
    e.style.animationDelay = (-Math.random() * 20) + 's';
    c.appendChild(e);
  }
})();

function burst() {
  const s = [HEART, HEART, '\u2727\uFE0E', '\u00B7'], n = 12;
  const color = document.body.classList.contains('mauve') ? '#ffdce8' : '#d63384';
  for (let i = 0; i < n; i++) {
    const e = document.createElement('span');
    e.className = 'burst';
    e.textContent = s[Math.floor(Math.random() * s.length)];
    e.style.fontSize = (18 + Math.random() * 14) + 'px';
    e.style.color = color;
    document.body.appendChild(e);
    const a = (Math.PI * 2 * i) / n, d = 70 + Math.random() * 90;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      e.style.transform = `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 30}px) scale(.7)`;
      e.style.opacity = '0';
    }));
    setTimeout(() => e.remove(), 1100);
  }
}

/* ============ الرسالة: بتتقسم لوحدها على سطور الورقة ============ */
function buildLetter() {
  $('l-title').textContent = CONFIG.letterTitle;
  $('l-sign').textContent = CONFIG.letterSign;
  const box = $('letter');
  box.textContent = '';
  const add = t => { const p = document.createElement('p'); p.textContent = t; box.appendChild(p); };
  const paras = CONFIG.letterText.split('\n').map(s => s.trim()).filter(Boolean);
  paras.forEach((para, pi) => {
    const words = para.split(/\s+/);
    for (let i = 0; i < words.length; i += CONFIG.wordsPerLine) {
      add(words.slice(i, i + CONFIG.wordsPerLine).join(' '));
    }
    if (CONFIG.paragraphGap && pi < paras.length - 1) add('\u00A0');
  });
}
buildLetter();

/* ============ التنقل بين الصفحات ============ */
let current = 1, cakeTimer = null, busy = false;

function goTo(n) {
  if (busy || n === current) return;
  busy = true;
  const from = $('page-' + current), to = $('page-' + n);
  from.classList.remove('visible');
  setTimeout(() => {
    from.classList.remove('active');
    to.classList.add('active');
    document.body.classList.toggle('mauve', n === 3);
    window.scrollTo(0, 0);
    requestAnimationFrame(() => requestAnimationFrame(() => to.classList.add('visible')));
    current = n; busy = false;
    if (n === 5) updateGallery();
    if (n === 6) { resetCandles(); clearTimeout(cakeTimer); cakeTimer = setTimeout(blowOut, 2500); }
    if (n !== 5) stopVoice();
  }, 350);
}
document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => goTo(+b.dataset.go)));

/* ============ 1) الباسوورد ============ */
const pw = $('pw'), pwBtn = $('pw-btn'), pwMsg = $('pw-msg');

function normalizeDigits(str) {
  return str
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/\D/g, '');
}
function checkPassword() {
  if (normalizeDigits(pw.value) === CONFIG.password) {
    pwMsg.textContent = 'أشطر كوكي في الدنيا! 🥹♥';
    pwMsg.style.color = '#d63384';
    pwBtn.disabled = true;
    pw.blur();
    burst();
    setTimeout(() => { pwBtn.disabled = false; goTo(2); }, 1100);
  } else {
    pwMsg.textContent = 'انت نسيت اول مره اتكلمنا كانت امتي ولا ايه🤨';
    pwMsg.style.color = '#e63946';
    pw.classList.remove('shake'); void pw.offsetWidth; pw.classList.add('shake');
  }
}
pwBtn.addEventListener('click', checkPassword);
pw.addEventListener('keydown', e => { if (e.key === 'Enter') checkPassword(); });

/* ============ 2) البصمة ============ */
const fpBtn = $('fp-btn'), fpRing = $('fp-ring'), fpStatus = $('fp-status');
const CIRC = 2 * Math.PI * 80, HOLD_MS = 2000;
let fpStart = 0, fpRaf = 0, fpDone = false, fpValue = 0;

function drawRing(v) { fpRing.style.strokeDashoffset = CIRC - v * CIRC; }

function holdTick() {
  fpValue = Math.min(1, (performance.now() - fpStart) / HOLD_MS);
  drawRing(fpValue);
  if (fpValue >= 1) {
    fpDone = true;
    fpBtn.classList.remove('holding');
    fpStatus.textContent = 'اتفتح يا قمر! 🥹';
    burst();
    setTimeout(() => goTo(3), 600);
    return;
  }
  fpRaf = requestAnimationFrame(holdTick);
}
function holdStart(e) {
  if (fpDone) return;
  e.preventDefault();
  cancelAnimationFrame(fpRaf);
  fpStart = performance.now() - fpValue * HOLD_MS;
  fpBtn.classList.add('holding');
  fpStatus.textContent = 'خليك دايس... ♡';
  fpRaf = requestAnimationFrame(holdTick);
}
function holdEnd() {
  if (fpDone) return;
  cancelAnimationFrame(fpRaf);
  fpBtn.classList.remove('holding');
  (function back() {
    fpValue = Math.max(0, fpValue - 0.05);
    drawRing(fpValue);
    if (fpValue > 0 && !fpDone) fpRaf = requestAnimationFrame(back);
    else fpStatus.textContent = 'اضغط وفضل دايس ثانيتين ♡';
  })();
}
fpBtn.addEventListener('pointerdown', holdStart);
['pointerup', 'pointercancel', 'pointerleave'].forEach(t => fpBtn.addEventListener(t, holdEnd));
fpBtn.addEventListener('contextmenu', e => e.preventDefault());

/* ============ 3) الظرف ============ */
const env = $('env'), envHint = $('env-hint');
let envOpened = false;
env.addEventListener('click', () => {
  if (envOpened) return;
  envOpened = true;
  env.classList.add('open');
  envHint.textContent = '♡';
  envHint.classList.remove('pulse');
  setTimeout(burst, 700);
  setTimeout(() => goTo(4), 2300);
});

/* ============ 5) الأغنية ============ */
const audio = $('audio'), voice = $('voice'), vTime = $('v-time'), wave = $('wave');
const heights = [10,16,24,14,28,20,12,26,32,18,14,24,30,22,12,18,28,24,16,12,22,30,26,16,12,20,14,10];
heights.forEach((h, i) => {
  const b = document.createElement('div');
  b.className = 'bar'; b.style.height = h + 'px'; b.style.animationDelay = (i * 0.05) + 's';
  wave.appendChild(b);
});
const bars = wave.querySelectorAll('.bar');

let audioOK = false, playing = false, simT = 0, simTimer = null, totalDur = CONFIG.audioFallbackSeconds;

const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function paint(ratio) { const n = Math.floor(ratio * bars.length); bars.forEach((b, i) => b.classList.toggle('on', ratio > 0 && i <= n)); }
function setPlaying(p) { playing = p; voice.classList.toggle('playing', p); }

audio.src = CONFIG.audio;
audio.addEventListener('loadedmetadata', () => { audioOK = true; totalDur = audio.duration || totalDur; vTime.textContent = fmt(totalDur); });
audio.addEventListener('error', () => { audioOK = false; });
audio.addEventListener('timeupdate', () => {
  if (audio.duration) { vTime.textContent = fmt(audio.currentTime); paint(audio.currentTime / audio.duration); }
});
audio.addEventListener('ended', () => { setPlaying(false); paint(0); vTime.textContent = fmt(totalDur); });

function simStart() {
  clearInterval(simTimer);
  simTimer = setInterval(() => {
    simT += 0.25;
    if (simT >= totalDur) { simT = 0; clearInterval(simTimer); setPlaying(false); paint(0); vTime.textContent = fmt(totalDur); return; }
    vTime.textContent = fmt(simT); paint(simT / totalDur);
  }, 250);
}
function stopVoice() {
  if (!playing) return;
  audio.pause(); clearInterval(simTimer); setPlaying(false);
}
$('v-btn').addEventListener('click', () => {
  if (playing) { stopVoice(); return; }
  setPlaying(true);
  if (audioOK) { audio.play().catch(() => { setPlaying(false); }); }
  else simStart();
});
wave.addEventListener('click', e => {
  if (!audioOK || !audio.duration) return;
  const r = wave.getBoundingClientRect();
  audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration;
});

/* ============ 5) معرض الصور (أي عدد: photo1.jpg, photo2.jpg ...) ============ */
const slides = $('slides'), gallery = $('gallery'), gCount = $('g-count');
const EXTS = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe3ec"/><stop offset="1" stop-color="#e8d5f2"/></linearGradient></defs><rect width="300" height="400" fill="url(#g)"/><text x="150" y="225" font-size="80" text-anchor="middle" fill="#d63384" opacity=".5" font-family="Arial">\u2661</text></svg>'
);

let cards = [], flying = false, drag = null;

function layout(animate = true, instant = null) {
  cards.forEach((c, k) => {
    c.style.transition = (!animate || c === instant) ? 'none' : 'transform .4s cubic-bezier(.22,1,.36,1), opacity .3s';
    c.style.zIndex = cards.length - k;
    c.style.opacity = k < 3 ? 1 : 0;
    c.style.pointerEvents = k === 0 ? 'auto' : 'none';
    const r = k === 0 ? c._rot : c._rot * (1 + k * 0.5);
    c.style.transform = `translateY(${k * 9}px) scale(${1 - k * 0.045}) rotate(${r}deg)`;
  });
  gallery.classList.toggle('multi', cards.length > 1);
  gCount.textContent = cards.length ? (cards[0]._i + 1) + ' / ' + cards.length : '';
}
function updateGallery() { layout(false); }

function addSlide(src) {
  const s = document.createElement('div');
  s.className = 'slide';
  s._i = cards.length;
  s._rot = s._i % 2 ? 1.6 : -1.6;
  s.innerHTML = '<div class="polaroid"><div class="ph"><img alt="" draggable="false" decoding="async"></div><p>بحبك \u2661</p></div>';
  s.querySelector('img').src = src;
  slides.appendChild(s);
  cards.push(s);
  layout(false);
}

function flyOff(dir) {
  if (flying || cards.length < 2) return;
  flying = true;
  const c = cards[0];
  c.style.transition = 'transform .38s ease-in, opacity .38s ease-in';
  c.style.transform = `translate(${dir * 460}px, -20px) rotate(${dir * 28}deg)`;
  c.style.opacity = 0;
  setTimeout(() => {
    cards.push(cards.shift());     // الصورة اللي طارت ترجع ورا الكل
    layout(true, c);
    flying = false;
  }, 380);
}
function bringBack() {
  if (flying || cards.length < 2) return;
  const c = cards.pop();
  cards.unshift(c);
  c.style.transition = 'none';
  c.style.opacity = 0;
  c.style.transform = 'translate(-460px,-20px) rotate(-28deg)';
  void c.offsetWidth;
  layout(true);
}
$('g-next').addEventListener('click', () => flyOff(-1));
$('g-prev').addEventListener('click', bringBack);

/* سحب بالصباع يمين/شمال */
slides.addEventListener('pointerdown', e => {
  if (cards.length < 2 || flying) return;
  drag = { x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, dy: 0 };
  slides.setPointerCapture(e.pointerId);
  cards[0].style.transition = 'none';
});
slides.addEventListener('pointermove', e => {
  if (!drag) return;
  drag.dx = e.clientX - drag.x;
  drag.dy = e.clientY - drag.y;
  const c = cards[0];
  c.style.transform = `translate(${drag.dx}px, ${drag.dy * 0.25}px) rotate(${c._rot + drag.dx * 0.06}deg)`;
});
function endDrag() {
  if (!drag) return;
  const dx = drag.dx, dt = Math.max(1, performance.now() - drag.t);
  const fast = Math.abs(dx) / dt > 0.5 && Math.abs(dx) > 30;
  drag = null;
  if (Math.abs(dx) > 70 || fast) flyOff(dx > 0 ? 1 : -1);
  else layout(true);
}
slides.addEventListener('pointerup', endDrag);
slides.addEventListener('pointercancel', endDrag);

function tryLoad(src) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => res(true);
    im.onerror = () => res(false);
    im.src = src;
  });
}
async function loadPhotos() {
  if (Array.isArray(CONFIG.photos) && CONFIG.photos.length) {
    CONFIG.photos.forEach(addSlide);
    return;
  }
  let found = 0;
  for (let i = 1; i <= CONFIG.maxPhotos; i++) {
    let ok = null;
    for (const ext of EXTS) {
      const src = `photo${i}.${ext}`;
      if (await tryLoad(src)) { ok = src; break; }
    }
    if (!ok) break;
    addSlide(ok);
    found++;
  }
  if (!found) addSlide(PLACEHOLDER);
}
loadPhotos();

/* ============ 6) التورتة الواقعية ============ */
function ey(x, cx, rx, ry, cy) { return cy + ry * Math.sqrt(Math.max(0, 1 - Math.pow((x - cx) / rx, 2))); }

/* دخان الشمعة نفسه بيطلع خيط ويرسم قلب صغير */
function heartSmokePath(s, k) {
  const t = -s, f = n => (+n).toFixed(1);
  return `M0 -2 C-3 ${f(-s * .35)} 3 ${f(-s * .65)} 0 ${f(t)} ` +
    `C${f(-13 * k)} ${f(t - 9 * k)} ${f(-12 * k)} ${f(t - 21 * k)} ${f(-5.5 * k)} ${f(t - 21 * k)} ` +
    `C${f(-2.5 * k)} ${f(t - 21 * k)} ${f(-.5 * k)} ${f(t - 19 * k)} 0 ${f(t - 16.5 * k)} ` +
    `C${f(.5 * k)} ${f(t - 19 * k)} ${f(2.5 * k)} ${f(t - 21 * k)} ${f(5.5 * k)} ${f(t - 21 * k)} ` +
    `C${f(12 * k)} ${f(t - 21 * k)} ${f(13 * k)} ${f(t - 9 * k)} 0 ${f(t)}`;
}
const STEMS = [20, 30, 40, 30, 20];

function buildCake() {
  const svg = $('cake');

  /* --- الشمع --- */
  const cs = [{ x: 106, h: 34 }, { x: 128, h: 40 }, { x: 150, h: 44 }, { x: 172, h: 40 }, { x: 194, h: 34 }];
  let candles = '', flames = '', smokes = '';
  cs.forEach((c, i) => {
    const base = 117, top = base - c.h, wickY = top - 6;
    candles +=
      `<ellipse cx="${c.x}" cy="119" rx="6" ry="1.8" fill="rgba(120,40,70,.28)"/>` +
      `<rect x="${c.x - 3.5}" y="${top}" width="7" height="${c.h + 3}" rx="2" fill="url(#cbody)"/>` +
      `<rect x="${c.x - 3.5}" y="${top}" width="7" height="${c.h + 3}" rx="2" fill="url(#stripes)" opacity=".75"/>` +
      `<rect x="${c.x - 2.3}" y="${top + 2}" width="1.5" height="${c.h - 4}" rx=".75" fill="#fff" opacity=".55"/>` +
      `<ellipse cx="${c.x}" cy="${top}" rx="3.5" ry="1.5" fill="#fff3f6"/>` +
      `<path d="M${c.x} ${top} Q${c.x + 1.3} ${top - 3} ${c.x + .4} ${wickY}" stroke="#3a2a2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`;
    flames +=
      `<g class="fl" transform="translate(${c.x + .4} ${wickY + .5})">` +
        `<circle class="glow" r="19" cy="-10" fill="url(#glow)"/>` +
        `<g class="flame" style="animation-delay:${(i * 0.13).toFixed(2)}s">` +
          `<path d="M0 0 C-5.2 -4.5 -5.8 -11 0 -21.5 C5.8 -11 5.2 -4.5 0 0Z" fill="url(#flameG)"/>` +
          `<path d="M0 -.5 C-2.2 -3.5 -2.3 -7 0 -11.5 C2.3 -7 2.2 -3.5 0 -.5Z" fill="#fffbe6" opacity=".95"/>` +
          `<path d="M0 -.5 C-1.8 -1.5 -2 -3 0 -4.5 C2 -3 1.8 -1.5 0 -.5Z" fill="#7aa8ff" opacity=".55"/>` +
        `</g></g>`;
    smokes +=
      `<g class="sm" style="--d:${(i * 0.2).toFixed(2)}s" transform="translate(${c.x + .4} ${wickY})">` +
        `<path class="w w2" pathLength="100" filter="url(#blur3)" d="${heartSmokePath(STEMS[i], 0.85)}"/>` +
        `<path class="w w1" pathLength="100" filter="url(#soft)" d="${heartSmokePath(STEMS[i], 0.85)}"/>` +
        `<circle class="ember" r="1.6" cy="-.5"/>` +
      `</g>`;
  });

  /* --- طبقة سفلى: كريمة + لآلئ --- */
  let botDrips = '', botDripsSh = '', pearls = '';
  const L = [9, 16, 11, 19, 8, 14, 12];
  for (let x = 58, k = 0; x <= 242; x += 14, k++) {
    const y0 = ey(x, 150, 100, 13, 170);
    botDripsSh += `<line x1="${x}" y1="${y0 - 2}" x2="${x}" y2="${y0 + L[k % 7] + 1}" stroke="#e7b3bd" stroke-width="10.5" stroke-linecap="round"/>`;
    botDrips += `<line x1="${x}" y1="${y0 - 2}" x2="${x}" y2="${y0 + L[k % 7]}" stroke="#fff4f5" stroke-width="9" stroke-linecap="round"/>`;
  }
  for (let x = 58; x <= 242; x += 12) {
    const y = ey(x, 150, 100, 14, 224) - 6;
    pearls += `<circle cx="${x}" cy="${y.toFixed(1)}" r="4.4" fill="url(#pearl)" stroke="#e2bcc4" stroke-width=".6"/>`;
  }

  /* --- طبقة عليا: جلاز وردي بيقطر --- */
  let topDrips = '', topDripsSh = '', rosettes = '';
  const L2 = [13, 24, 11, 28, 15, 21, 10, 26, 14];
  for (let x = 88, k = 0; x <= 212; x += 14, k++) {
    const y0 = ey(x, 150, 70, 10, 118);
    topDripsSh += `<line x1="${x}" y1="${y0 - 2}" x2="${x}" y2="${y0 + L2[k % 9] + 1}" stroke="#c9607f" stroke-width="9.5" stroke-linecap="round"/>`;
    topDrips += `<line x1="${x}" y1="${y0 - 2}" x2="${x}" y2="${y0 + L2[k % 9]}" stroke="url(#glazeV)" stroke-width="8" stroke-linecap="round"/>`;
  }
  for (let x = 92; x <= 208; x += 14) {
    const y = 118 + 7.2 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 150) / 70, 2))) + 1;
    rosettes +=
      `<circle cx="${x}" cy="${y.toFixed(1)}" r="4.6" fill="url(#pearl)" stroke="#efbfcb" stroke-width=".8"/>` +
      `<path d="M${x - 2.4} ${(y + .6).toFixed(1)} q2.4 -3 4.8 0" stroke="#efc3cd" stroke-width=".8" fill="none"/>`;
  }
  const berry = (x, y) =>
    `<g transform="translate(${x} ${y})">` +
      `<ellipse cx="0" cy="10" rx="6" ry="1.6" fill="rgba(110,20,45,.25)"/>` +
      `<path d="M0 -7 C6.5 -7 8.5 -1 5.5 4.5 C3.5 8.5 1.2 10 0 10 C-1.2 10 -3.5 8.5 -5.5 4.5 C-8.5 -1 -6.5 -7 0 -7Z" fill="url(#berry)"/>` +
      `<g fill="#ffe9a8" opacity=".85"><ellipse cx="-2.5" cy="-1" rx=".6" ry=".9"/><ellipse cx="2.5" cy="-1" rx=".6" ry=".9"/><ellipse cx="0" cy="2.5" rx=".6" ry=".9"/><ellipse cx="-2.6" cy="5" rx=".6" ry=".9"/><ellipse cx="2.6" cy="5" rx=".6" ry=".9"/></g>` +
      `<ellipse cx="-2.8" cy="-3" rx="1.4" ry="2.6" transform="rotate(20 -2.8 -3)" fill="#fff" opacity=".35"/>` +
      `<path d="M-4.5 -6.5 L0 -10.5 L4.5 -6.5 L2.2 -5.8 L0 -8.2 L-2.2 -5.8Z" fill="#4f8a3c"/>` +
    `</g>`;

  svg.innerHTML =
  `<defs>
    <linearGradient id="plateG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfc6ca"/><stop offset=".25" stop-color="#fff"/><stop offset=".6" stop-color="#f1ecee"/><stop offset="1" stop-color="#c8bec3"/></linearGradient>
    <linearGradient id="sponge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3aab4"/><stop offset=".16" stop-color="#f6d3d8"/><stop offset=".5" stop-color="#fff0f0"/><stop offset=".84" stop-color="#f3cbd1"/><stop offset="1" stop-color="#d99ca8"/></linearGradient>
    <linearGradient id="topTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fffafa"/><stop offset="1" stop-color="#f9dde1"/></linearGradient>
    <linearGradient id="glazeH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e57c98"/><stop offset=".3" stop-color="#f7b9c9"/><stop offset=".6" stop-color="#f3a2b8"/><stop offset="1" stop-color="#dd7592"/></linearGradient>
    <linearGradient id="glazeV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4a4b9"/><stop offset="1" stop-color="#e98aa4"/></linearGradient>
    <radialGradient id="pearl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#fff2f4"/><stop offset="1" stop-color="#f1cdd5"/></radialGradient>
    <radialGradient id="berry" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#ff6b7d"/><stop offset=".6" stop-color="#d81e3a"/><stop offset="1" stop-color="#9a1228"/></radialGradient>
    <linearGradient id="cbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0c9d2"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#ecbfca"/></linearGradient>
    <pattern id="stripes" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="4" height="9" fill="#e5688c"/></pattern>
    <linearGradient id="flameG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a1f"/><stop offset=".5" stop-color="#ffcb45"/><stop offset="1" stop-color="#ffeaa6"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="rgba(255,196,100,.6)"/><stop offset=".5" stop-color="rgba(255,170,80,.22)"/><stop offset="1" stop-color="rgba(255,170,80,0)"/></radialGradient>
    <filter id="soft" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation=".9"/></filter>
    <filter id="blur3" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="blur6" x="-20%" y="-100%" width="140%" height="300%"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>

  <ellipse cx="150" cy="248" rx="128" ry="14" fill="rgba(60,20,40,.35)" filter="url(#blur6)"/>
  <ellipse cx="150" cy="238" rx="130" ry="21" fill="url(#plateG)" stroke="#d7ced2" stroke-width="1"/>
  <ellipse cx="150" cy="234" rx="114" ry="15" fill="#fbf8f9" stroke="#e6dde1" stroke-width=".8"/>

  <path d="M50 170 V224 A100 14 0 0 0 250 224 V170 Z" fill="url(#sponge)"/>
  <path d="M50 190 A100 14 0 0 0 250 190" stroke="rgba(225,160,172,.55)" stroke-width="1.2" fill="none"/>
  <path d="M50 204 A100 14 0 0 0 250 204" stroke="rgba(225,160,172,.4)" stroke-width="1" fill="none"/>
  <ellipse cx="150" cy="170" rx="100" ry="13" fill="url(#topTop)" stroke="#f1c9d0" stroke-width=".8"/>
  <path d="M50 170 A100 13 0 0 0 250 170" stroke="#e7b3bd" stroke-width="9.5" fill="none" stroke-linecap="round"/>
  ${botDripsSh}
  <path d="M50 170 A100 13 0 0 0 250 170" stroke="#fff4f5" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${botDrips}
  ${pearls}

  <path d="M80 118 V170 A70 10 0 0 0 220 170 V118 Z" fill="url(#sponge)"/>
  <path d="M80 140 A70 10 0 0 0 220 140" stroke="rgba(225,160,172,.5)" stroke-width="1.1" fill="none"/>
  <path d="M80 118 V170 A70 10 0 0 0 100 177 V118Z" fill="rgba(160,80,100,.10)"/>
  <ellipse cx="150" cy="118" rx="70" ry="10" fill="url(#glazeH)"/>
  <ellipse cx="136" cy="115.5" rx="26" ry="3" fill="#fff" opacity=".28"/>
  <path d="M80 118 A70 10 0 0 0 220 118" stroke="#c9607f" stroke-width="9.5" fill="none" stroke-linecap="round"/>
  ${topDripsSh}
  <path d="M80 118 A70 10 0 0 0 220 118" stroke="url(#glazeH)" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${topDrips}

  ${candles}
  ${rosettes}
  ${berry(94, 111)}
  ${berry(206, 111)}

  ${flames}
  ${smokes}`;
}
buildCake();

const flameGs = document.querySelectorAll('.fl'), smokeGs = document.querySelectorAll('.sm'), closing = $('closing');
let out = false;
function blowOut() {
  if (out) return;
  out = true;
  flameGs.forEach(f => f.classList.add('out'));
  smokeGs.forEach(s => s.classList.add('go'));
  closing.classList.add('show');
  burst();
}
function resetCandles() {
  out = false;
  flameGs.forEach(f => f.classList.remove('out'));
  smokeGs.forEach(s => s.classList.remove('go'));
  closing.classList.remove('show');
}
$('cake').addEventListener('click', () => { clearTimeout(cakeTimer); blowOut(); });

$('restart').addEventListener('click', () => {
  pw.value = ''; pwMsg.textContent = '';
  fpDone = false; fpValue = 0; drawRing(0); fpStatus.textContent = 'اضغط وفضل دايس ثانيتين ♡';
  envOpened = false; env.classList.remove('open');
  envHint.textContent = '!open me'; envHint.classList.add('pulse');
  stopVoice(); audio.currentTime = 0; simT = 0; paint(0); vTime.textContent = fmt(totalDur);
  cards.sort((a, b) => a._i - b._i); layout(false);
  goTo(1);
});
