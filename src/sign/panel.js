// Вікно «Жестова мова» на сторінці презентації. Для кожного слайда показує:
//  1) відео перекладача, якщо автор його додав:  <!-- .slide: data-sign-video="img/slide-1.mp4" -->
//  2) інакше — дактилем (по літерах) заголовок слайда або текст автора:
//     <!-- .slide: data-sign-text="Короткий зміст слайда" -->
//  3) на вибір глядача — весь текст слайда.
// Дактиль — це запис слів літерами, а не переклад українською жестовою мовою.

import { ALPHABET, MOVING, letterSrc, toSigns } from './translate.js';

const STORAGE_KEY = 'univer-sign';
const BLINK_MS = 120; // пауза між однаковими літерами поспіль
/** Ширина екрана, до якої презентація показується сторінкою, що прокручується (Reveal scrollActivationWidth). */
export const SCROLL_WIDTH = 600;
const SPEEDS = [
  ['0.8', 'Повільно'],
  ['1.3', 'Звичайно'],
  ['2', 'Швидко'],
];
// Те, що не належить до змісту слайда: фірмові елементи, нотатки, код
const SKIP = 'aside.notes, .brand-header, .brand-footer, .brand-title-head, pre, script, style, svg, [aria-hidden="true"]';
const BLOCKS = 'h1, h2, h3, h4, h5, h6, p, li, td, th, blockquote, div, br';

function loadSettings() {
  const defaults = { speed: '1.3', full: false, large: false, left: false };
  try {
    const saved = { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
    return SPEEDS.some(([v]) => v === saved.speed) ? saved : { ...saved, speed: defaults.speed };
  } catch {
    return defaults;
  }
}

/** Увесь видимий текст слайда. */
export function slideText(section) {
  const copy = section.cloneNode(true);
  copy.querySelectorAll(SKIP).forEach((el) => el.remove());
  // Щоб слова сусідніх пунктів списку чи клітинок таблиці не злипалися
  copy.querySelectorAll(BLOCKS).forEach((el) => el.after(' '));
  return copy.textContent.replace(/\s+/g, ' ').trim();
}

/** Короткий текст: від автора, інакше заголовок, інакше весь слайд. */
export function slideSummary(section) {
  return section.dataset.signText?.trim() || section.querySelector('h1, h2, h3')?.textContent.trim() || slideText(section);
}

export function initSignPanel({ getDeck, onClose }) {
  const settings = loadSettings();
  let enabled = false;
  let signs = [];
  let index = 0;
  let timer = null;
  let playing = false;

  const root = document.createElement('section');
  root.className = 'sign';
  root.hidden = true;
  root.setAttribute('aria-labelledby', 'sign-title');
  root.setAttribute('data-prevent-swipe', '');
  root.innerHTML = `
    <div class="sign-head">
      <h2 id="sign-title">Жестова мова</h2>
      <button type="button" data-sign="side" aria-label="Перемістити вікно на інший бік" title="Перемістити вікно на інший бік">⇄</button>
      <button type="button" data-sign="large" aria-label="Велике вікно" title="Велике вікно">⤢</button>
      <button type="button" data-sign="close" aria-label="Закрити вікно жестової мови" title="Закрити">✕</button>
    </div>
    <video class="sign-video" controls muted playsinline aria-label="Відео перекладача жестової мови" hidden></video>
    <div class="sign-letters">
      <div class="sign-stage"><img class="sign-hand" alt="" hidden><p class="sign-empty" hidden>На цьому слайді немає тексту українською.</p></div>
      <p class="sign-word"></p>
      <p class="sign-status"></p>
      <div class="sign-controls">
        <button type="button" data-sign="play"></button>
        <select aria-label="Швидкість показу">${SPEEDS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>
        <button type="button" data-sign="full">Весь слайд</button>
      </div>
      <p class="sign-credit">Рисунки: <a href="https://commons.wikimedia.org/wiki/File:Ukrainian_manual_alphabet_2003.JPG" target="_blank" rel="noopener">Igor Bondarenko</a>, <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener">CC BY-SA 2.0</a></p>
    </div>`;
  document.body.append(root);

  const $ = (sel) => root.querySelector(sel);
  const button = (name) => $(`[data-sign="${name}"]`);
  const video = $('.sign-video');
  const letters = $('.sign-letters');
  const hand = $('.sign-hand');
  const word = $('.sign-word');
  const status = $('.sign-status');
  const speed = $('select');

  // Слайд звільняє місце для вікна, тож після зміни розміру вікна перераховуємо масштаб слайда
  function relayout() {
    document.documentElement.style.setProperty('--sign-height', `${root.offsetHeight}px`);
    if (getDeck().isReady()) getDeck().layout();
  }
  new ResizeObserver(relayout).observe(root);

  // Reveal вмикає режим прокрутки за шириною самого слайда. Вікно її зменшує, тож слайд міг би
  // нескінченно перемикатися між режимами — орієнтуємося на ширину екрана.
  // Слухач додано до старту Reveal, тому він спрацьовує раніше за перерахунок макета.
  function syncScrollMode() {
    const config = getDeck().getConfig();
    if (config) config.scrollActivationWidth = window.innerWidth <= SCROLL_WIDTH ? SCROLL_WIDTH : 0;
  }
  window.addEventListener('resize', syncScrollMode, true);

  function applySettings() {
    // Класи на <html>: слайд зменшується, щоб вікно його не закривало (sign.css)
    const html = document.documentElement;
    html.classList.toggle('sign-on', enabled);
    html.classList.toggle('sign-large', settings.large);
    html.classList.toggle('sign-left', settings.left);
    relayout();
    button('large').setAttribute('aria-pressed', String(settings.large));
    button('full').setAttribute('aria-pressed', String(settings.full));
    speed.value = settings.speed;
  }
  function change(patch) {
    Object.assign(settings, patch);
    applySettings();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* приватний режим — налаштування просто не збережуться */
    }
  }

  // ---------- Показ по літерах ----------

  function setPlaying(on) {
    playing = on;
    clearTimeout(timer);
    button('play').textContent = on ? 'Пауза' : 'Показати';
  }

  function draw() {
    const { letter, word: text, pos } = signs[index];
    hand.hidden = false;
    hand.src = letterSrc(letter);
    hand.alt = `Літера ${letter}`;
    word.replaceChildren(
      ...[...text].map((ch, i) => {
        const el = document.createElement(i === pos ? 'mark' : 'span');
        el.textContent = ch;
        return el;
      })
    );
    status.textContent = `${index + 1} з ${signs.length}${MOVING.has(letter) ? ' · з рухом' : ''}`;
  }

  function tick() {
    draw();
    const unit = 1000 / Number(settings.speed);
    const next = signs[index + 1];
    const wordEnds = !next || next.pos <= signs[index].pos;
    timer = setTimeout(() => {
      if (!next) return setPlaying(false);
      const same = next.letter === signs[index].letter;
      index++;
      if (!wordEnds && !same) return tick();
      hand.hidden = true; // пауза між словами або однаковими літерами
      timer = setTimeout(tick, wordEnds ? unit / 2 : BLINK_MS);
    }, unit);
  }

  function play() {
    if (!signs.length) return;
    if (index >= signs.length - 1) index = 0;
    setPlaying(true);
    tick();
  }

  function showLetters(section) {
    video.hidden = true;
    letters.hidden = false;
    signs = toSigns(settings.full ? slideText(section) : slideSummary(section));
    index = 0;
    hand.hidden = true;
    word.textContent = '';
    status.textContent = '';
    $('.sign-empty').hidden = signs.length > 0;
    button('play').disabled = !signs.length;
    play();
  }

  // ---------- Слайд ----------

  function showSlide(section) {
    setPlaying(false);
    video.pause();
    video.onerror = null;
    video.removeAttribute('src');
    if (!enabled || !section) return;

    const src = section.dataset.signVideo;
    if (!src) return showLetters(section);
    letters.hidden = true;
    video.hidden = false;
    // Відео недоступне — показуємо дактилем
    video.onerror = () => showLetters(section);
    video.src = src;
    video.play().catch(() => {}); // автозапуск може бути заборонено — є кнопка відтворення
  }

  const current = () => getDeck().getCurrentSlide();

  function setEnabled(on) {
    if (enabled === Boolean(on)) return;
    enabled = Boolean(on);
    syncScrollMode();
    root.hidden = !enabled;
    applySettings();
    // Завантажуємо всі рисунки одразу: показ не блимає і працює офлайн
    if (enabled) [...ALPHABET].forEach((letter) => (new Image().src = letterSrc(letter)));
    showSlide(current());
  }

  // ---------- Керування ----------

  button('play').addEventListener('click', () => (playing ? setPlaying(false) : play()));
  button('full').addEventListener('click', () => {
    change({ full: !settings.full });
    showSlide(current());
  });
  button('large').addEventListener('click', () => change({ large: !settings.large }));
  button('side').addEventListener('click', () => change({ left: !settings.left }));
  button('close').addEventListener('click', () => {
    onClose();
    document.querySelector('.a11y-toggle')?.focus();
  });
  speed.addEventListener('change', () => change({ speed: speed.value }));
  // Пробіл, Enter і стрілки всередині вікна не повинні перемикати слайди
  root.addEventListener('keydown', (e) => {
    if ([' ', 'Enter'].includes(e.key) || e.target.matches('select, video')) e.stopPropagation();
  });

  applySettings();
  setPlaying(false);
  return { setEnabled, showSlide };
}
