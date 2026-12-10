/* ================= ДАННЫЕ О МАШИНАХ ================= */
const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

const CARS = [
  {
    brand: 'Ferrari', model: 'SF90 Stradale', tag: 'Гибрид · V8',
    img: U('photo-1592198084033-aade902d1aae'), color: '#e10600',
    hp: 1000, accel: 2.5, top: 340, torque: 800, price: 'от 52 000 000 ₽',
    desc: 'Первый серийный плагин-гибрид Ferrari. Twin-turbo V8 и три электромотора выдают тысячу сил — и полный привод, который вжимает в кресло как истребитель.'
  },
  {
    brand: 'Lamborghini', model: 'Revuelto', tag: 'V12 · Гибрид',
    img: U('photo-1621135802920-133df287f89c'), color: '#a6e22e',
    hp: 1015, accel: 2.5, top: 350, torque: 725, price: 'от 65 000 000 ₽',
    desc: 'Наследник Aventador. Атмосферный V12 объёмом 6.5 литра плюс три электромотора. Двери-ножницы, углы как у стелс-самолёта и звук, от которого дрожат стёкла.'
  },
  {
    brand: 'Porsche', model: '911 Turbo S', tag: 'Оппозитный 6',
    img: U('photo-1503376780353-7e6692767b70'), color: '#f5b700',
    hp: 650, accel: 2.7, top: 330, torque: 800, price: 'от 32 000 000 ₽',
    desc: 'Икона, которую не нужно представлять. Задний мотор, полный привод и точность швейцарских часов — 911 одинаково хорош на треке и по пути за кофе.'
  },
  {
    brand: 'Lamborghini', model: 'Urus Performante', tag: 'Суперкросс',
    img: U('photo-1780764891468-24010f043f3a'), color: '#ff7a00',
    hp: 666, accel: 3.3, top: 306, torque: 850, price: 'от 38 000 000 ₽',
    desc: 'Суперкар, которому выдали пять дверей и багажник. V8 4.0 с двумя турбинами разгоняет двухтонный кроссовер быстрее большинства спорткаров.'
  },
  {
    brand: 'Toyota', model: 'Land Cruiser 300', tag: 'Легенда бездорожья',
    img: U('photo-1650530579355-7ad9d4766043'), color: '#c9a36a',
    hp: 415, accel: 6.7, top: 210, torque: 650, price: 'от 14 000 000 ₽',
    desc: 'Тот самый «Крузак». Рамная конструкция, V6 twin-turbo и репутация машины, которая доедет туда, откуда другие возвращаются на эвакуаторе.'
  },
  {
    brand: 'Toyota', model: 'Land Cruiser Prado', tag: 'Внедорожник',
    img: U('photo-1709620435533-56483034bdd4'), color: '#5aa9e6',
    hp: 330, accel: 7.5, top: 175, torque: 630, price: 'от 9 500 000 ₽',
    desc: 'Новый Prado — квадратный, брутальный и честный. Гибрид i-FORCE MAX, блокировки и подвеска, которая глотает бездорожье и не замечает его.'
  }
];

const MAX = { hp: 1100, accel: 10, top: 360, torque: 900 };

/* ================= ПРЕЛОАДЕР ================= */
document.body.classList.add('loading');
const loader = document.getElementById('loader');
const loaderCount = document.getElementById('loaderCount');
const loaderBar = document.getElementById('loaderBar');
let lp = 0;
const loadTick = setInterval(() => {
  lp += Math.max(1, Math.round((100 - lp) * 0.08));
  if (lp >= 100) lp = 100;
  loaderCount.textContent = lp;
  loaderBar.style.width = lp + '%';
  if (lp === 100) {
    clearInterval(loadTick);
    setTimeout(() => {
      loader.classList.add('done');
      document.body.classList.remove('loading');
      document.body.classList.add('ready');
      document.querySelectorAll('.hero__meta [data-count]').forEach((el, i) => setTimeout(() => countUp(el), 600 + i * 150));
    }, 300);
  }
}, 40);

/* ================= РАЗБИВКА ЗАГОЛОВКА НА БУКВЫ ================= */
document.querySelectorAll('.split').forEach((el, li) => {
  const text = el.textContent;
  el.innerHTML = '';
  [...text].forEach((c, i) => {
    const s = document.createElement('span');
    s.className = 'ch';
    s.textContent = c === ' ' ? ' ' : c;
    s.style.transitionDelay = (0.2 + li * 0.15 + i * 0.035) + 's';
    el.appendChild(s);
  });
});

/* ================= КУРСОР ================= */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
const cursorText = document.getElementById('cursorText');
let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
addEventListener('mousemove', (e) => {
  mx = e.clientX; my = e.clientY;
  cursor.style.transform = `translate(${mx}px, ${my}px)`;
});
(function loopCursor() {
  rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
  ring.style.transform = `translate(${rx}px, ${ry}px)`;
  requestAnimationFrame(loopCursor);
})();
function bindHover(root = document) {
  root.querySelectorAll('[data-hover], .tab, button').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
  root.querySelectorAll('[data-view]').forEach((el) => {
    el.addEventListener('mouseenter', () => { ring.classList.add('view'); cursorText.textContent = el.dataset.view; });
    el.addEventListener('mouseleave', () => ring.classList.remove('view'));
  });
}

/* ================= МАГНИТНЫЕ КНОПКИ ================= */
function bindMagnetic() {
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1), color .5s';
      el.style.transform = '';
      setTimeout(() => (el.style.transition = ''), 600);
    });
  });
}

/* ================= WARP-ЭФФЕКТ В HERO (линии скорости) ================= */
const cv = document.getElementById('warp');
const ctx = cv.getContext('2d');
let W, H, stars = [];
function resize() {
  const dpr = Math.min(devicePixelRatio, 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function makeStar() {
  return { x: (Math.random() - 0.5) * W * 2, y: (Math.random() - 0.5) * H * 2, z: Math.random() * W, pz: 0, hue: Math.random() < 0.15 ? 'red' : 'gold' };
}
resize();
for (let i = 0; i < 380; i++) stars.push(makeStar());
addEventListener('resize', resize);
let warpSpeed = 6, targetSpeed = 6, heroVisible = true;
document.querySelector('.hero').addEventListener('mouseenter', () => (targetSpeed = 6));
document.querySelectorAll('.hero .btn').forEach((b) => {
  b.addEventListener('mouseenter', () => (targetSpeed = 40));
  b.addEventListener('mouseleave', () => (targetSpeed = 6));
});
function drawWarp() {
  requestAnimationFrame(drawWarp);
  if (!heroVisible) return;
  warpSpeed += (targetSpeed - warpSpeed) * 0.05;
  ctx.fillStyle = 'rgba(7,7,10,0.35)';
  ctx.fillRect(0, 0, W, H);
  // точка схода чуть смещается за мышью — эффект «руля»
  const cx = W * 0.62 + (mx - W / 2) * 0.05;
  const cy = H * 0.5 + (my - H / 2) * 0.05;
  for (const s of stars) {
    s.pz = s.z;
    s.z -= warpSpeed;
    if (s.z < 1) { Object.assign(s, makeStar()); s.z = W; s.pz = W; continue; }
    const sx = (s.x / s.z) * W * 0.5 + cx, sy = (s.y / s.z) * H * 0.5 + cy;
    const px = (s.x / s.pz) * W * 0.5 + cx, py = (s.y / s.pz) * H * 0.5 + cy;
    const a = 1 - s.z / W;
    ctx.strokeStyle = s.hue === 'red' ? `rgba(225,30,10,${a})` : `rgba(243,220,156,${a * 0.9})`;
    ctx.lineWidth = a * 2.2;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(sx, sy); ctx.stroke();
  }
}
drawWarp();

/* ================= СЧЁТЧИКИ ================= */
function countUp(el) {
  if (el.dataset.done) return;
  el.dataset.done = 1;
  const end = parseFloat(el.dataset.count);
  const dec = parseInt(el.dataset.dec || 0);
  const dur = 2000, t0 = performance.now();
  (function step(t) {
    const p = Math.min((t - t0) / dur, 1);
    const e = 1 - Math.pow(1 - p, 4);
    el.textContent = (end * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

/* ================= КАРТОЧКИ КОЛЛЕКЦИИ ================= */
const track = document.getElementById('track');
track.innerHTML = CARS.map((c, i) => `
  <article class="card" data-view="Смотреть" data-idx="${i}" style="--card-bg:linear-gradient(135deg, ${c.color}55, #111)">
    <div class="card__img"><img src="${c.img}" alt="${c.brand} ${c.model}" loading="lazy" onerror="this.remove()"></div>
    <span class="card__num">0${i + 1} / 0${CARS.length}</span>
    <span class="card__tag">${c.tag}</span>
    <div class="card__body">
      <p class="card__brand">${c.brand}</p>
      <h3 class="card__name">${c.model}</h3>
      <div class="card__specs">
        <div><b>${c.hp}</b><small>л.с.</small></div>
        <div><b>${c.accel}с</b><small>0–100</small></div>
        <div><b>${c.top}</b><small>км/ч</small></div>
      </div>
    </div>
  </article>`).join('');
track.querySelectorAll('.card').forEach((card) => {
  card.addEventListener('click', () => {
    selectCar(+card.dataset.idx);
    document.getElementById('showroom').scrollIntoView({ behavior: 'smooth' });
  });
  // лёгкий 3D-наклон
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => (card.style.transform = ''));
});

/* ================= ШОУРУМ ================= */
const tabs = document.getElementById('tabs');
tabs.innerHTML = CARS.map((c, i) => `<button class="tab" data-i="${i}">${c.brand} ${c.model}</button>`).join('');
const showImg = document.getElementById('showImg');
let current = -1;

function selectCar(i) {
  if (i === current) return;
  current = i;
  const c = CARS[i];
  tabs.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', +t.dataset.i === i));
  document.documentElement.style.setProperty('--accent', c.color);
  document.getElementById('bigName').textContent = c.brand.toUpperCase();

  // новая картинка «выезжает» шторкой поверх старой
  const layer = document.createElement('div');
  layer.className = 'layer';
  layer.style.background = `linear-gradient(135deg, ${c.color}66, #111)`;
  layer.innerHTML = `<img src="${c.img}" alt="${c.brand} ${c.model}" onerror="this.remove()">`;
  showImg.appendChild(layer);
  requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('in')));
  setTimeout(() => { while (showImg.children.length > 1) showImg.firstChild.remove(); }, 1300);

  const info = [['showBrand', c.brand], ['showModel', c.model], ['showDesc', c.desc], ['showPrice', c.price]];
  info.forEach(([id, val], k) => {
    const el = document.getElementById(id);
    el.textContent = val;
    el.classList.remove('fade'); void el.offsetWidth;
    el.style.animationDelay = k * 0.08 + 's';
    el.classList.add('fade');
  });

  const specs = [
    ['Мощность', c.hp + ' л.с.', c.hp / MAX.hp],
    ['Разгон 0–100', c.accel + ' с', 1 - c.accel / MAX.accel + 0.15],
    ['Макс. скорость', c.top + ' км/ч', c.top / MAX.top],
    ['Крутящий момент', c.torque + ' Нм', c.torque / MAX.torque]
  ];
  const specsEl = document.getElementById('specs');
  specsEl.innerHTML = specs.map(([n, v]) => `
    <div class="spec"><div class="spec__top"><span>${n}</span><b>${v}</b></div><div class="spec__bar"><i></i></div></div>`).join('');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    specsEl.querySelectorAll('.spec__bar i').forEach((bar, k) => {
      bar.style.transitionDelay = k * 0.1 + 's';
      bar.style.width = Math.min(specs[k][2], 1) * 100 + '%';
    });
  }));
}
tabs.addEventListener('click', (e) => { const t = e.target.closest('.tab'); if (t) selectCar(+t.dataset.i); });
selectCar(0);

/* ================= ФОРМА ================= */
const carSelect = document.getElementById('carSelect');
carSelect.innerHTML += CARS.map((c) => `<option>${c.brand} ${c.model}</option>`).join('');
document.getElementById('driveForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('driveOk').classList.add('show');
});

/* ================= МАНИФЕСТ: слова загораются при скролле ================= */
const manifest = document.getElementById('manifest');
manifest.innerHTML = manifest.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(' ');
const words = manifest.querySelectorAll('.w');

/* ================= ПОЯВЛЕНИЕ ЭЛЕМЕНТОВ ================= */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    en.target.querySelectorAll('[data-count]').forEach(countUp);
    io.unobserve(en.target);
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

new IntersectionObserver(([en]) => (heroVisible = en.isIntersecting)).observe(document.querySelector('.hero'));

/* ================= СКРОЛЛ: прогресс, шапка, горизонталь, параллакс ================= */
const nav = document.getElementById('nav');
const progress = document.getElementById('progress');
const collection = document.getElementById('collection');
const trackBar = document.getElementById('trackBar');
const heroImg = document.querySelector('.hero__bg img');
const quoteBg = document.querySelector('.quote__bg');
const quote = document.querySelector('.quote');

function onScroll() {
  const y = scrollY;
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (y / max) * 100 + '%';
  nav.classList.toggle('scrolled', y > 50);

  // параллакс hero
  if (heroImg && y < innerHeight) heroImg.style.translate = `0 ${y * 0.35}px`;

  // манифест
  const mr = manifest.getBoundingClientRect();
  const mp = Math.min(Math.max((innerHeight * 0.85 - mr.top) / (mr.height + innerHeight * 0.4), 0), 1);
  const lit = Math.floor(mp * words.length);
  words.forEach((w, i) => w.classList.toggle('on', i < lit));

  // горизонтальная коллекция
  const cr = collection.getBoundingClientRect();
  const total = collection.offsetHeight - innerHeight;
  const p = Math.min(Math.max(-cr.top / total, 0), 1);
  const dist = track.scrollWidth - innerWidth;
  track.style.transform = `translateX(${-p * dist}px)`;
  trackBar.style.width = p * 100 + '%';

  // параллакс цитаты
  const qr = quote.getBoundingClientRect();
  if (qr.top < innerHeight && qr.bottom > 0) quoteBg.style.transform = `translateY(${(qr.top / innerHeight) * -80}px)`;
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

bindHover();
bindMagnetic();
