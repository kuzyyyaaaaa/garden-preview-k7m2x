(() => {
const PHONE = '66825297894';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const body = document.body, mobile = matchMedia('(max-width:820px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- texts ---------- */
const T = {
en: {
  navStay:'Bungalows', navPlace:'Location', book:'Book', skip:'Skip intro', replay:'Watch the flight again',
  h1:'Your own bungalow in the garden', hint:'Choose a roof to look inside and book', hintM:'Swipe the garden, tap a number to look inside',
  wH:'A house of your own, with a veranda', wP:'Twelve separate bungalows stand around the pool under old trees and coconut palms. Each has a living room, a bedroom and a wide veranda where mornings start with birds and the odd squirrel.',
  s1n:'9.3', s1:'on Booking, 117 reviews', s2n:'4.9', s2:'on Google, 99 reviews', s3:'in every bungalow',
  tH:'Three kinds of bungalow', priceNote:'Guide prices from Booking for 12–14 January 2027. The exact price depends on your dates, ask us on WhatsApp.',
  hH:'Mr. Singh looks after you', hP:'Guests mention him by name again and again. He is friendly and happy to help with whatever comes up.',
  said:['Quiet and green, made for real rest','Very clean, and better than the photos','Bungalows are big, verandas are huge'], saidNote:'What guests mention most in Booking reviews, in our words.',
  pH:'Close to everything, away from the noise', map:'Open in Google Maps',
  near:[['8–11 min walk','Kamala Beach'],['7 min walk','Phuket FantaSea'],['14 min walk','Big C Market'],['40–45 min drive','Phuket Airport']],
  cH:'Tell us your dates, we will find you a bungalow', cP:'Write on WhatsApp or call. You talk to the people who run the garden, not to a booking centre.',
  foot:'Design concept, not the official website. The garden view and the flight were created from photos of the property, bungalow numbers and types on the view are sample placement.',
  in:'Check-in', out:'Check-out', guests:'Guests', call:'Call us', wa:'Message us on WhatsApp', waBook:'Book on WhatsApp',
  cardNote:'Check-in from 14:00, check-out until 11:00. Sample number and type for this concept.',
  bung:'Bungalow', upto:n=>`up to ${n} guests`, from:'from', night:'per night', look:'Look inside', photo:'Photo',
  close:'Close', prev:'Previous photo', next:'Next photo',
  altGarden:'View over the garden, the pool and twelve bungalows', altVeranda:'Bungalow veranda with white columns', altPool:'Swimming pool in the garden', altPalms:'Coconut palms in the garden',
  chips:['Garden and hill view','Air conditioning','Veranda with loungers','Fast free Wi-Fi','Smart TV','Fridge and kettle','Shower, hairdryer','Safe'],
  hello:'Hello! I would like to book', d1:'check-in', d2:'check-out', g:'guests', hello0:'Hello! I would like to stay at Kamala Garden Bungalows. Is anything available?'
},
ru: {
  navStay:'Бунгало', navPlace:'Где мы', book:'Бронь', skip:'Пропустить', replay:'Посмотреть пролёт ещё раз',
  h1:'Ваше бунгало в тропическом саду', hint:'Выберите домик, чтобы заглянуть внутрь и забронировать', hintM:'Листайте сад и нажмите на номер домика',
  wH:'Свой домик с верандой', wP:'Двенадцать отдельных бунгало стоят вокруг бассейна, в тени деревьев и кокосовых пальм. В каждом гостиная, спальня и широкая веранда, где утро начинается с птиц, а иногда и с белки.',
  s1n:'9,3', s1:'на Booking, 117 отзывов', s2n:'4,9', s2:'в Google, 99 отзывов', s3:'в каждом бунгало',
  tH:'Три вида бунгало', priceNote:'Ориентировочные цены с Booking на 12–14 января 2027. Точная цена зависит от дат, спросите в WhatsApp.',
  hH:'О вас позаботится Mr. Singh', hP:'Гости снова и снова вспоминают его по имени. Он приветливый и помогает с любыми вопросами.',
  said:['Тихо и зелено, здесь правда отдыхаешь','Очень чисто и лучше, чем на фото','Бунгало большие, а веранды огромные'], saidNote:'О чём гости чаще всего пишут на Booking, нашими словами.',
  pH:'Всё рядом, но без шума', map:'Открыть в Google Maps',
  near:[['8–11 мин пешком','Пляж Камала'],['7 мин пешком','Phuket FantaSea'],['14 мин пешком','Big C Market'],['40–45 мин на машине','Аэропорт Пхукета']],
  cH:'Напишите даты, и мы подберём вам бунгало', cP:'Пишите в WhatsApp или звоните. Вам ответят те, кто сам ухаживает за этим садом, а не колл-центр.',
  foot:'Концепт дизайна, не официальный сайт. Вид на сад и пролёт созданы по фотографиям отеля, номера и типы домиков на виде расставлены для примера.',
  in:'Заезд', out:'Выезд', guests:'Гости', call:'Позвонить', wa:'Написать в WhatsApp', waBook:'Забронировать в WhatsApp',
  cardNote:'Заезд с 14:00, выезд до 11:00. Номер и тип домика указаны для примера.',
  bung:'Бунгало', upto:n=>`до ${n} гостей`, from:'от', night:'за ночь', look:'Заглянуть внутрь', photo:'Фото',
  close:'Закрыть', prev:'Предыдущее фото', next:'Следующее фото',
  altGarden:'Вид на сад, бассейн и двенадцать бунгало', altVeranda:'Веранда бунгало с белыми колоннами', altPool:'Бассейн в саду', altPalms:'Кокосовые пальмы в саду',
  chips:['Вид на сад и холмы','Кондиционер','Веранда с лежаками','Быстрый Wi-Fi','Смарт-ТВ','Холодильник и чайник','Душ и фен','Сейф'],
  hello:'Здравствуйте! Хочу забронировать', d1:'заезд', d2:'выезд', g:'гостей', hello0:'Здравствуйте! Хочу остановиться в Kamala Garden Bungalows. Есть свободные бунгало?'
}};

/* ---------- bungalows ---------- */
const TYPES = {
  garden:{ max:4, price:8900, pics:[51,28,59,52,27,50,65],
    en:['Garden','One double bed and a futon','For two, or a family with a small child. Wicker chairs, a cool bedroom and the pool a few steps from the veranda.'],
    ru:['Garden','Двуспальная кровать и футон','Для двоих или семьи с малышом. Плетёные кресла, прохладная спальня и бассейн в нескольких шагах от веранды.'] },
  deluxe:{ max:6, price:9300, pics:[88,95,81,94,87,83,65],
    en:['Deluxe','One double bed and two sofa beds','A bright living room with wide windows onto the palms, and two sofa beds for friends or children.'],
    ru:['Deluxe','Двуспальная кровать и два дивана-кровати','Светлая гостиная с большими окнами на пальмы и два дивана-кровати для друзей или детей.'] },
  family:{ max:9, price:9800, pics:[107,99,66,105,108,102,110],
    en:['Family','One double bed and four sofa beds','Room for the whole family: a long living room, four sofa beds and a veranda where everyone fits.'],
    ru:['Family','Двуспальная кровать и четыре дивана-кровати','Место для всей семьи: длинная гостиная, четыре дивана-кровати и веранда, где поместятся все.'] }
};
// roof outlines on the 1600×900 garden view, pin position
const HOUSES = [
  ['garden','508,362 578,325 712,331 652,366 628,372',600,348],
  ['garden','358,408 436,366 460,366 543,400 506,430',450,398],
  ['deluxe','252,470 372,413 392,413 492,452 436,492',382,452],
  ['garden','98,552 232,477 262,477 414,515 326,586',258,530],
  ['family','62,744 298,592 488,618 396,750',290,680],
  ['deluxe','450,744 636,592 790,616 782,750',640,680],
  ['deluxe','840,616 988,594 1112,615 1184,750 868,748',1000,680],
  ['family','1145,616 1335,594 1440,632 1582,752 1238,752',1345,684],
  ['garden','1150,515 1300,482 1335,482 1478,574 1218,593',1310,536],
  ['deluxe','1085,448 1205,415 1330,480 1132,498',1208,458],
  ['family','1035,397 1125,365 1155,365 1245,424 1068,430',1140,398],
  ['garden','912,330 970,372 905,374',932,358]
];

let lang = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (T[q]) return q;
  try { const s = localStorage.getItem('kgb-lang'); if (T[s]) return s; } catch {}
  return /^(ru|kk|uz|be|uk)/i.test(navigator.language) ? 'ru' : 'en';
})();
let current = null;

const money = n => '฿' + n.toLocaleString('en-US');
const wa = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

/* ---------- garden view ---------- */
const scene = $('.scene'), stage = $('.stage'), pan = $('.pan'), video = $('.flight'), roofs = $('.roofs'), pins = $('.pins');
const NS = 'http://www.w3.org/2000/svg';
const light = (i, on) => { roofs.children[i].classList.toggle('on', on); pins.children[i].classList.toggle('on', on); };
HOUSES.forEach(([, pts, x, y], i) => {
  const p = document.createElementNS(NS, 'polygon'); p.setAttribute('points', pts); roofs.append(p);
  const b = document.createElement('button'); b.type = 'button'; b.className = 'pin';
  b.style.left = x / 16 + '%'; b.style.top = y / 9 + '%'; pins.append(b);
  for (const el of [p, b]) {
    el.addEventListener('pointerenter', () => light(i, true));
    el.addEventListener('pointerleave', () => current !== i && light(i, false));
    el.addEventListener('click', () => openCard(i));
  }
  b.addEventListener('focus', () => light(i, true));
  b.addEventListener('blur', () => current !== i && light(i, false));
});

function zoomTo(i) {
  const [, , x, y] = HOUSES[i], w = scene.offsetWidth, h = scene.offsetHeight;
  if (mobile.matches) { pan.scrollTo({ left: w * x / 1600 - innerWidth / 2, behavior: 'smooth' }); return; }
  const W = stage.offsetWidth, H = stage.offsetHeight, free = W - 500, s = 1.7;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const left = clamp(free / 2 - s * w * x / 1600, free - s * w, 0), top = clamp(H * .55 - s * h * y / 900, H - s * h, 0);
  scene.style.transform = `translate(${left - W / 2}px,${top - H / 2}px) scale(${s})`;
}

/* ---------- intro flight ---------- */
let timer;
function endIntro() {
  if (!body.classList.contains('intro')) return;
  clearTimeout(timer);
  body.classList.remove('intro');
  setTimeout(() => video.pause(), 900);
  if (!calm.matches) HOUSES.forEach((_, i) => {
    setTimeout(() => light(i, true), 900 + i * 90);
    setTimeout(() => current !== i && light(i, false), 1500 + i * 90);
  });
}
function centre() { if (mobile.matches && current === null) pan.scrollLeft = (scene.offsetWidth - pan.clientWidth) / 2; }
function playIntro() {
  body.classList.add('intro'); scrollTo({ top: 0, behavior: 'instant' }); centre();
  video.currentTime = 0;
  clearTimeout(timer); timer = setTimeout(() => { if (video.currentTime < .1) endIntro(); }, 9000);
  Promise.resolve(video.play()).catch(endIntro);
}
video.addEventListener('ended', endIntro);
video.addEventListener('error', endIntro);
$('.skip').addEventListener('click', endIntro);
$('.replay').addEventListener('click', playIntro);
addEventListener('keydown', e => { if (e.key === 'Escape') endIntro(); });
addEventListener('wheel', e => { if (e.deltaY > 20) endIntro(); }, { passive: true });
new ResizeObserver(centre).observe(scene);

/* ---------- card ---------- */
const card = $('.card'), track = $('.gal-track'), form = $('.dates'), waBtn = $('#card-wa');
const iso = d => new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const addDay = s => { const d = new Date(s + 'T12:00'); d.setDate(d.getDate() + 1); return iso(d); };
const nice = s => s.split('-').reverse().join('.');

function openCard(i) {
  if (current !== null) light(current, false);
  current = i; fillCard(); body.classList.add('zoomed');
  light(i, true);
  if (!card.open) card.showModal();
  zoomTo(i);
  track.scrollLeft = 0; card.scrollTop = 0; count();
}
function fillCard() {
  const t = T[lang], key = HOUSES[current][0], y = TYPES[key], [name, beds, desc] = y[lang];
  $('#card-title').textContent = `${t.bung} ${current + 1}`;
  $('.card-type').textContent = `${name}, 50 m², ${t.upto(y.max)}`;
  $('.card-desc').textContent = `${desc} ${beds}.`;
  $('.chips').replaceChildren(...t.chips.map(c => Object.assign(document.createElement('li'), { textContent: c })));
  $('.price').innerHTML = `${t.from} ${money(y.price)} <small>${t.night}</small>`;
  if (track.dataset.key !== key) {
    track.replaceChildren(...y.pics.map((p, n) => Object.assign(new Image(), { src: `img/p${p}.webp`, loading: n > 1 ? 'lazy' : 'eager' })));
    track.dataset.key = key;
  }
  [...track.children].forEach((im, n) => im.alt = `${name}, ${t.photo} ${n + 1}`);
  const sel = form.n, was = Math.min(+sel.value || 2, y.max);
  sel.replaceChildren(...Array.from({ length: y.max }, (_, n) => new Option(n + 1, n + 1)));
  sel.value = was;
  message();
}
function message() {
  const t = T[lang], name = TYPES[HOUSES[current][0]][lang][0], today = iso(new Date());
  form.in.min = today; form.out.min = addDay(form.in.value || today);
  if (form.in.value && form.out.value && form.out.value <= form.in.value) form.out.value = addDay(form.in.value);
  let m = `${t.hello} ${t.bung.toLowerCase()} ${current + 1} (${name})`;
  if (form.in.value) m += `, ${t.d1} ${nice(form.in.value)}`;
  if (form.out.value) m += `, ${t.d2} ${nice(form.out.value)}`;
  waBtn.href = wa(`${m}, ${t.g}: ${form.n.value}.`);
}
form.addEventListener('input', message);
form.addEventListener('submit', e => e.preventDefault());
const at = () => Math.round(track.scrollLeft / track.clientWidth);
const count = () => $('.gal-count').textContent = `${at() + 1} / ${track.children.length}`;
const step = d => track.scrollTo({ left: ((at() + d + track.children.length) % track.children.length) * track.clientWidth, behavior: calm.matches ? 'auto' : 'smooth' });
track.addEventListener('scroll', count, { passive: true });
track.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); step(d); } });
$('.prev').addEventListener('click', () => step(-1));
$('.next').addEventListener('click', () => step(1));
$('.close').addEventListener('click', () => card.close());
card.addEventListener('click', e => { if (e.target === card) card.close(); });
card.addEventListener('close', () => {
  if (card.open || current === null) return;
  light(current, false); current = null;
  body.classList.remove('zoomed'); scene.style.transform = '';
});

/* ---------- language ---------- */
function render() {
  const t = T[lang];
  document.documentElement.lang = lang;
  $$('[data-i]').forEach(e => e.textContent = t[e.dataset.i]);
  $('.hero-copy p').textContent = mobile.matches ? t.hintM : t.hint;
  $$('[data-alt]').forEach(e => e.alt = t[e.dataset.alt]);
  $$('[data-aria]').forEach(e => e.setAttribute('aria-label', t[e.dataset.aria]));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $$('[data-wa]').forEach(a => { a.textContent = t.wa; a.href = wa(t.hello0); });
  waBtn.textContent = t.waBook;
  $('[data-list=said]').replaceChildren(...t.said.map(s => Object.assign(document.createElement('li'), { textContent: s })));
  $('[data-list=near]').innerHTML = t.near.map(([v, k]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  [...pins.children].forEach((b, i) => {
    const y = TYPES[HOUSES[i][0]], label = `${y[lang][0]}, ${t.from} ${money(y.price)}`;
    b.innerHTML = `<span>${i + 1}</span><span class="more">${label}</span>`;
    b.setAttribute('aria-label', `${t.bung} ${i + 1}, ${label}`);
  });
  $('.types').replaceChildren(...Object.entries(TYPES).map(([key, y]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'type';
    b.innerHTML = `<img src="img/p${y.pics[0]}.webp" alt="" loading="lazy"><h3>${y[lang][0]}</h3><span class="meta">${y[lang][1]}, ${t.upto(y.max)}</span><span class="from">${t.from} ${money(y.price)} ${t.night}</span><span class="go">${t.look}</span>`;
    b.addEventListener('click', () => openCard(HOUSES.findIndex(h => h[0] === key)));
    return b;
  }));
  if (current !== null) fillCard();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => {
  lang = b.dataset.lang; try { localStorage.setItem('kgb-lang', lang); } catch {}
  render();
}));
mobile.addEventListener('change', () => { render(); centre(); });
render();

/* ---------- start ---------- */
video.src = mobile.matches ? 'img/flight-m.mp4' : 'img/flight.mp4';
if (calm.matches || location.hash.length > 1) endIntro(); else playIntro();
})();
