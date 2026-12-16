import{a as e,d as t,f as n,i as r,l as i,t as a,u as o}from"./store-uVnKKJzn.js";import{a as s,l as c,n as l,o as u,s as d,u as f}from"./index-C22AmgrW.js";var p=80,m=7,h=/^(тут|сюди|посилання|детальніше|натисніть тут|here|click here|link|more)$/i;function g({meta:e,body:t,offset:n=0,palette:r=[],fileExists:i}){let a=new Set([...r,`#FFFFFF`,`#000000`].map(e=>e.toUpperCase())),o=[],s=(e,t,n,r)=>o.push({level:e,line:t,slide:n,msg:r});return e.title||s(`error`,1,0,`Не вказано назву презентації (WCAG 2.4.2).`),e.lang||s(`error`,1,0,`Не вказано мову презентації, напр. «uk» (WCAG 3.1.1).`),_(t,n).forEach((e,t)=>{let n=t+1,r=e.lines.findIndex(e=>/^Notes?:/i.test(e.text)),o=r>=0?e.lines.slice(0,r):e.lines;if(!o.some(e=>e.text.trim())){s(`warn`,e.start,n,`Слайд ${n} порожній.`);return}let c=!1,l=[],u=0,d=0,f=o.map(e=>e.text).join(`
`);for(let{text:e,lineNo:t}of o){if(/^```/.test(e)){c=!c;continue}if(c)continue;let r=e.match(/^(#{1,6})\s+\S/);r&&l.push({level:r[1].length,lineNo:t});for(let r of e.matchAll(/!\[([^\]]*)\]\(([^)\s]+)/g)){let[,a,o]=r,c=/aria-hidden="true"|role="presentation"/.test(e);!a.trim()&&!c&&s(`error`,t,n,`Слайд ${n}: зображення без опису (альтернативного тексту) (WCAG 1.1.1).`),/^(img\.|image|картинка|зображення|фото|picture|screenshot)/i.test(a.trim())&&s(`warn`,t,n,`Слайд ${n}: опис «${a}» не пояснює, що зображено.`),i&&!/^(https?:|data:|\/|blob:)/.test(o)&&!i(o)&&s(`error`,t,n,`Слайд ${n}: файл зображення не знайдено: ${o}`)}for(let r of e.matchAll(/<img\b[^>]*>/gi))/\balt\s*=/.test(r[0])||s(`error`,t,n,`Слайд ${n}: <img> без атрибута alt (WCAG 1.1.1).`);/<video\b/i.test(e)&&(/<track\b[^>]*kind="(captions|subtitles)"/i.test(f)||s(`error`,t,n,`Слайд ${n}: відео без субтитрів (WCAG 1.2.2).`),/\bautoplay\b/i.test(e)&&!/\bmuted\b/i.test(e)&&s(`warn`,t,n,`Слайд ${n}: відео автоматично відтворюється зі звуком (WCAG 1.4.2).`)),/<(blink|marquee)\b/i.test(e)&&s(`error`,t,n,`Слайд ${n}: блимаючий або рухомий текст (WCAG 2.2.2).`);for(let r of e.matchAll(/(?<!!)\[([^\]]+)\]\(([^)]+)\)/g))h.test(r[1].trim())&&s(`warn`,t,n,`Слайд ${n}: текст посилання «${r[1]}» не пояснює, куди воно веде (WCAG 2.4.4).`);if(/style=|color|background/i.test(e))for(let r of e.matchAll(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi)){let e=r[0].toUpperCase();e.length===4&&(e=`#`+[...e.slice(1)].map(e=>e+e).join(``)),a.has(e)||s(`warn`,t,n,`Слайд ${n}: колір ${r[0]} не з брендбуку.`)}/font-family\s*:/i.test(e)&&s(`warn`,t,n,`Слайд ${n}: власний шрифт замість шрифту брендбуку.`),/^\s*([-*+]|\d+\.)\s+/.test(e)&&d++,/^\s*</.test(e)||(u+=e.replace(/<!--.*?-->/g,``).replace(/!\[[^\]]*\]\([^)]*\)/g,``).split(/\s+/).filter(e=>/[\p{L}\p{N}]/u.test(e)).length)}l.length||s(`warn`,e.start,n,`Слайд ${n}: немає заголовка — людям з екранними читачами важко орієнтуватися (WCAG 2.4.6).`);for(let e=1;e<l.length;e++)l[e].level-l[e-1].level>1&&s(`warn`,l[e].lineNo,n,`Слайд ${n}: пропущено рівень заголовка (WCAG 1.3.1).`);u>p&&s(`warn`,e.start,n,`Слайд ${n}: ${u} слів — забагато тексту для одного слайда (рекомендовано до ${p}).`),d>m&&s(`warn`,e.start,n,`Слайд ${n}: ${d} пунктів списку (рекомендовано до ${m}).`)}),o.sort((e,t)=>e.line-t.line)}function _(e,t=0){let n=[],r={start:t+1,lines:[],vertical:!1},i=!1;return e.split(/\r?\n/).forEach((e,a)=>{let o=t+a+1;/^```/.test(e)&&(i=!i);let s=!i&&e.match(/^(---|--)\s*$/);s?(n.push(r),r={start:o+1,lines:[],vertical:s[1]===`--`}):r.lines.push({text:e,lineNo:o})}),n.push(r),n}var v=[[``,`Автоматично`],[`layout-title`,`Титульний`],[`layout-section`,`Розділ`],[`layout-content`,`Текст`],[`layout-media`,`Текст і зображення`],[`layout-image`,`Зображення`],[`layout-quote`,`Цитата`]],y=/^<!--\s*\.slide:\s*class="(layout-[a-z]+)"\s*-->\s*$/;function ee(e){let{meta:n,body:r}=t(e),i=_(r).map(e=>{let t=e.lines.map(e=>e.text),n=t.findIndex(e=>/^Notes?:/i.test(e)),r=n>=0?t.slice(0,n):t,i=n>=0?[t[n].replace(/^Notes?:\s*/i,``),...t.slice(n+1)].join(`
`):``,a=``,o=r.findIndex(e=>y.test(e.trim()));return o>=0&&(a=r[o].trim().match(y)[1],r.splice(o,1)),{content:r.join(`
`).trim(),notes:i.trim(),layout:a,vertical:e.vertical}});return{meta:n,slides:i.length?i:[{content:``,notes:``,layout:``,vertical:!1}]}}function b({meta:e,slides:t}){let n=[`title`,`author`,`date`,`lang`];return`---\n${[...n.filter(t=>e[t]!==void 0),...Object.keys(e).filter(e=>!n.includes(e))].map(t=>`${t}: ${String(e[t]).replace(/\n/g,` `)}`).join(`
`)}\n---\n\n`+t.map((e,t)=>{let n=[];e.layout&&n.push(`<!-- .slide: class="${e.layout}" -->`),n.push(e.content.trim()),e.notes.trim()&&n.push(`Note:\n${e.notes.trim()}`);let r=n.join(`

`);return t===0?r:`\n\n${e.vertical?`--`:`---`}\n\n${r}`}).join(``)+`
`}function x(e){let t=e.content.match(/^#{1,6}\s+(.+)$/m);return t?t[1].replace(/[*_`]/g,``).trim():e.content.replace(/<!--.*?-->/g,``).replace(/!\[([^\]]*)\]\([^)]*\)/g,`🖼 $1`).replace(/[#>*_`-]/g,``).trim().split(`
`)[0].slice(0,40)||`Порожній слайд`}var te=Object.values(n.palette.brand),S,C,w=0,T={},E={},D=!1;async function O(t){S=await e(t);let n=document.getElementById(`app`);S?(document.body.classList.add(`editor-page`),C=ee(S.markdown),T=await a(S.id),l(),n.innerHTML=k(),E={title:n.querySelector(`#ed-title`),author:n.querySelector(`#ed-author`),status:n.querySelector(`.ed-status`),list:n.querySelector(`.ed-slides ol`),text:n.querySelector(`#ed-text`),notes:n.querySelector(`#ed-notes`),layout:n.querySelector(`#ed-layout`),textLabel:n.querySelector(`#ed-text-label`),frame:n.querySelector(`.ed-preview iframe`),overflow:n.querySelector(`.ed-overflow`),checks:n.querySelector(`.ed-checks-list`),checksSummary:n.querySelector(`.ed-checks-summary`),announcer:n.querySelector(`.ed-announcer`)},E.title.value=C.meta.title||S.title||``,E.author.value=C.meta.author||``,document.title=`${E.title.value||`Без назви`} — редактор`,A(n),j(),P(0,{focus:!1}),Q()):n.innerHTML=`<main class="home-main"><h1>Презентацію не знайдено</h1><p>Можливо, її створено в іншому браузері. <a href="./">До переліку презентацій</a></p></main>`}function k(){return`
  <header class="ed-header">
    <a class="btn btn-ghost" href="./">← Усі презентації</a>
    <div class="ed-meta">
      <label class="ed-field">Назва
        <input id="ed-title" autocomplete="off">
      </label>
      <label class="ed-field">Автор
        <input id="ed-author" autocomplete="off">
      </label>
    </div>
    <span class="ed-status" role="status" aria-live="polite">Збережено</span>
    <div class="ed-header-actions">
      <button type="button" class="btn btn-primary" data-action="show">▶ Показати</button>
      <button type="button" class="btn" data-action="pdf">PDF</button>
      <button type="button" class="btn" data-action="export">Зберегти файл</button>
    </div>
  </header>

  <main class="ed-main" id="main">
    <nav class="ed-slides" aria-label="Слайди">
      <h2 class="ed-panel-title">Слайди</h2>
      <ol></ol>
      <div class="ed-slide-actions">
        <button type="button" class="btn btn-primary" data-action="add">＋ Новий слайд</button>
        <div class="ed-slide-tools" role="group" aria-label="Дії з поточним слайдом">
          <button type="button" class="btn btn-icon" data-action="up" aria-label="Перемістити слайд вище" title="Вище">↑</button>
          <button type="button" class="btn btn-icon" data-action="down" aria-label="Перемістити слайд нижче" title="Нижче">↓</button>
          <button type="button" class="btn btn-icon" data-action="dup" aria-label="Дублювати слайд" title="Дублювати">⧉</button>
          <button type="button" class="btn btn-icon btn-danger-text" data-action="del" aria-label="Видалити слайд" title="Видалити">🗑</button>
        </div>
      </div>
    </nav>

    <section class="ed-edit" aria-labelledby="ed-text-label">
      <div class="ed-edit-top">
        <h2 class="ed-panel-title" id="ed-text-label">Слайд 1</h2>
        <label class="ed-layout">Шаблон
          <select id="ed-layout">${v.map(([e,t])=>`<option value="${e}">${d(t)}</option>`).join(``)}</select>
        </label>
      </div>
      <div class="ed-toolbar" role="toolbar" aria-label="Форматування" aria-controls="ed-text">
        <button type="button" class="btn btn-tool" data-fmt="h2" title="Заголовок слайда">Заголовок</button>
        <button type="button" class="btn btn-tool" data-fmt="h3" title="Підзаголовок">Підзаголовок</button>
        <button type="button" class="btn btn-tool" data-fmt="bold" title="Жирний (Ctrl+B)" aria-keyshortcuts="Control+B"><b>Ж</b></button>
        <button type="button" class="btn btn-tool" data-fmt="italic" title="Курсив (Ctrl+I)" aria-keyshortcuts="Control+I"><i>К</i></button>
        <button type="button" class="btn btn-tool" data-fmt="ul" title="Маркований список">• Список</button>
        <button type="button" class="btn btn-tool" data-fmt="ol" title="Нумерований список">1. Список</button>
        <button type="button" class="btn btn-tool" data-fmt="link" title="Посилання (Ctrl+K)" aria-keyshortcuts="Control+K">Посилання</button>
        <button type="button" class="btn btn-tool" data-fmt="image" title="Вставити зображення">Зображення</button>
        <button type="button" class="btn btn-tool" data-fmt="table" title="Вставити таблицю">Таблиця</button>
        <button type="button" class="btn btn-tool" data-fmt="quote" title="Цитата">Цитата</button>
        <button type="button" class="btn btn-tool" data-fmt="code" title="Блок коду">Код</button>
        <button type="button" class="btn btn-tool" data-fmt="fragment" title="Рядок з'являтиметься по кліку">Поява по кліку</button>
      </div>
      <textarea id="ed-text" class="ed-text" spellcheck="true" lang="uk" aria-labelledby="ed-text-label" aria-describedby="ed-help"></textarea>
      <details class="ed-help" id="ed-help">
        <summary>Підказки з оформлення</summary>
        <ul>
          <li><code>## Заголовок</code> — заголовок слайда, <code># Заголовок</code> — титульний слайд</li>
          <li><code>- пункт</code> — список, <code>**текст**</code> — жирний</li>
          <li>Зображення можна вставити кнопкою, перетягнути у поле або вставити з буфера (Ctrl+V)</li>
          <li>Шаблон слайда обирається автоматично за вмістом; змінити його можна в полі «Шаблон»</li>
        </ul>
      </details>
      <label class="ed-notes-label" for="ed-notes">Нотатки доповідача <small>(видно лише вам у режимі доповідача — клавіша S)</small></label>
      <textarea id="ed-notes" class="ed-notes" rows="3" spellcheck="true" lang="uk"></textarea>
    </section>

    <section class="ed-preview" aria-labelledby="ed-preview-title">
      <h2 class="ed-panel-title" id="ed-preview-title">Попередній перегляд</h2>
      <div class="ed-frame">
        <iframe src="./?preview" title="Попередній перегляд поточного слайда"></iframe>
      </div>
      <p class="ed-overflow" role="status" hidden>⚠ Текст не вміщується на слайд — скоротіть його або розділіть на два слайди.</p>
      <section class="ed-checks" aria-labelledby="ed-checks-title">
        <h2 class="ed-panel-title" id="ed-checks-title">Перевірка доступності <span class="ed-checks-summary"></span></h2>
        <ul class="ed-checks-list"></ul>
      </section>
    </section>
  </main>
  <div class="sr-only ed-announcer" aria-live="assertive"></div>`}function A(e){E.title.addEventListener(`input`,()=>{C.meta.title=E.title.value,document.title=`${E.title.value||`Без назви`} — редактор`,J()}),E.author.addEventListener(`input`,()=>{C.meta.author=E.author.value,J()}),E.text.addEventListener(`input`,()=>{C.slides[w].content=E.text.value,M(w),J()}),E.notes.addEventListener(`input`,()=>{C.slides[w].notes=E.notes.value,J({preview:!1})}),E.layout.addEventListener(`change`,()=>{C.slides[w].layout=E.layout.value,J()}),E.list.addEventListener(`click`,e=>{let t=e.target.closest(`button[data-index]`);t&&P(Number(t.dataset.index),{focus:!1})}),E.list.addEventListener(`keydown`,e=>{let t=e.target.closest(`button[data-index]`);if(!t)return;let n=Number(t.dataset.index);if(e.key===`ArrowDown`||e.key===`ArrowUp`){e.preventDefault();let t=Math.max(0,Math.min(C.slides.length-1,n+(e.key===`ArrowDown`?1:-1)));e.altKey?R(n,t):P(t,{focus:`list`})}}),e.addEventListener(`click`,async e=>{let t=e.target.closest(`button[data-action], button[data-fmt]`);if(!t)return;if(t.dataset.fmt)return U(t.dataset.fmt);let n=t.dataset.action;n===`add`&&F(),n===`dup`&&I(),n===`del`&&L(),n===`up`&&R(w,w-1),n===`down`&&R(w,w+1),n===`show`&&(await X(),window.open(`./?deck=local:${S.id}#/${w}`,`_blank`,`noopener`)),n===`pdf`&&(await X(),window.open(`./?deck=local:${S.id}&print-pdf&autoprint`,`_blank`,`noopener`)),n===`export`&&(await X(),u(`${f(C.meta.title)}.md`,await r(S)),$(`Файл презентації збережено.`))}),E.text.addEventListener(`keydown`,e=>{let t=e.ctrlKey||e.metaKey;t&&e.key.toLowerCase()===`b`&&(e.preventDefault(),U(`bold`)),t&&e.key.toLowerCase()===`i`&&(e.preventDefault(),U(`italic`)),t&&e.key.toLowerCase()===`k`&&(e.preventDefault(),U(`link`))}),E.text.addEventListener(`paste`,e=>{let t=[...e.clipboardData?.files??[]].find(e=>e.type.startsWith(`image/`));t&&(e.preventDefault(),W(t))}),E.text.addEventListener(`dragover`,e=>e.preventDefault()),E.text.addEventListener(`drop`,e=>{let t=[...e.dataTransfer?.files??[]].find(e=>e.type.startsWith(`image/`));t&&(e.preventDefault(),W(t))}),window.addEventListener(`message`,e=>{e.origin===location.origin&&(e.data?.type===`preview-ready`&&(D=!0,Z()),e.data?.type===`rendered`&&e.data.slide===w&&(E.overflow.hidden=!e.data.overflow))}),window.addEventListener(`beforeunload`,()=>Y())}function j(){E.list.innerHTML=C.slides.map((e,t)=>`<li><button type="button" class="ed-slide-btn" data-index="${t}">
        <span class="ed-slide-num" aria-hidden="true">${t+1}</span>
        <span class="ed-slide-name"></span>
      </button></li>`).join(``),C.slides.forEach((e,t)=>M(t)),N()}function M(e){let t=E.list.querySelector(`[data-index="${e}"]`);if(!t)return;let n=x(C.slides[e]);t.querySelector(`.ed-slide-name`).textContent=n,t.setAttribute(`aria-label`,`Слайд ${e+1}: ${n}`)}function N(){E.list.querySelectorAll(`button[data-index]`).forEach(e=>{let t=Number(e.dataset.index)===w;e.classList.toggle(`is-current`,t),t?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)})}function P(e,{focus:t}={}){w=Math.max(0,Math.min(C.slides.length-1,e));let n=C.slides[w];E.text.value=n.content,E.notes.value=n.notes,E.layout.value=n.layout,E.textLabel.textContent=`Слайд ${w+1} з ${C.slides.length}`,E.overflow.hidden=!0,N(),Z(),t===`list`&&E.list.querySelector(`[data-index="${w}"]`)?.focus(),t===`text`&&E.text.focus()}function F(){C.slides.splice(w+1,0,{content:`## Новий слайд

- `,notes:``,layout:``,vertical:!1}),j(),P(w+1),E.text.focus(),E.text.setSelectionRange(3,14),J(),$(`Додано слайд ${w+1}.`)}function I(){C.slides.splice(w+1,0,{...C.slides[w]}),j(),P(w+1,{focus:`list`}),J(),$(`Слайд продубльовано. Тепер це слайд ${w+1}.`)}async function L(){if(C.slides.length===1)return $(`Не можна видалити єдиний слайд.`);let e=x(C.slides[w]);await s(`Видалити слайд?`,`Слайд ${w+1} «${e}» буде видалено.`)&&(C.slides.splice(w,1),w===0&&C.slides[0]&&(C.slides[0].vertical=!1),j(),P(Math.min(w,C.slides.length-1),{focus:`list`}),J(),$(`Слайд «${e}» видалено.`))}function R(e,t){if(t<0||t>=C.slides.length||e===t)return;let[n]=C.slides.splice(e,1);C.slides.splice(t,0,n),C.slides[0].vertical=!1,j(),P(t,{focus:`list`}),J(),$(`Слайд переміщено на позицію ${t+1}.`)}function z(e,t,n){E.text.focus();let r=E.text.selectionStart;document.execCommand?.(`insertText`,!1,e)||(E.text.setRangeText(e,E.text.selectionStart,E.text.selectionEnd,`end`),E.text.dispatchEvent(new Event(`input`))),t!==void 0&&E.text.setSelectionRange(r+t,r+(n??t))}function B(e,t,n){let{selectionStart:r,selectionEnd:i,value:a}=E.text,o=a.slice(r,i)||n;z(e+o+t,e.length,e.length+o.length)}function V(e,t){let{value:n}=E.text,r=n.lastIndexOf(`
`,E.text.selectionStart-1)+1,i=n.indexOf(`
`,E.text.selectionEnd);i===-1&&(i=n.length),E.text.setSelectionRange(r,i),z(n.slice(r,i).split(`
`).map((n,r)=>e(r)+n.replace(t,``)).join(`
`))}function H(e,t,n){let{selectionStart:r,value:i}=E.text,a=r===0||i.slice(0,r).endsWith(`

`)?``:i.slice(0,r).endsWith(`
`)?`
`:`

`;z(a+e+`
`,t===void 0?void 0:a.length+t,n===void 0?void 0:a.length+n)}async function U(e){let t=/^(#{1,6}\s+|[-*+]\s+|\d+\.\s+|>\s?)/;switch(e){case`h2`:return V(()=>`## `,t);case`h3`:return V(()=>`### `,t);case`bold`:return B(`**`,`**`,`жирний текст`);case`italic`:return B(`*`,`*`,`курсив`);case`ul`:return V(()=>`- `,t);case`ol`:return V(e=>`${e+1}. `,t);case`quote`:return V(()=>`> `,t);case`code`:return H("```\nкод\n```",4,7);case`table`:return H(`| Заголовок 1 | Заголовок 2 |
|---|---|
| Значення | Значення |
| Значення | Значення |`,2,13);case`fragment`:{let{value:e}=E.text,t=e.indexOf(`
`,E.text.selectionEnd);return t===-1&&(t=e.length),/\.element: class="fragment"/.test(e.slice(e.lastIndexOf(`
`,t-1)+1,t))?void 0:(E.text.setSelectionRange(t,t),z(` <!-- .element: class="fragment" -->`),$(`Рядок з’являтиметься по кліку під час показу.`))}case`link`:return ne();case`image`:return W()}}async function ne(){let{selectionStart:e,selectionEnd:t,value:n}=E.text,r=n.slice(e,t),i=await c({title:`Вставити посилання`,submitLabel:`Вставити`,body:`
      <label class="field">Текст посилання
        <input name="text" value="${d(r)}" required placeholder="Напр.: Розклад занять на сайті університету">
        <small>Опишіть, куди веде посилання. Уникайте «тут» чи «посилання» — так людям з екранними читачами зрозуміліше.</small>
      </label>
      <label class="field">Адреса (URL)
        <input name="url" type="url" required placeholder="https://">
      </label>`,onSubmit(e){let t=e.get(`text`).trim(),n=e.get(`url`).trim();if(!t)throw Error(`Вкажіть текст посилання.`);if(!/^(https?:\/\/|mailto:)/.test(n))throw Error(`Адреса має починатися з https:// або http://`);if(/^(тут|сюди|посилання|детальніше|натисніть тут)$/i.test(t))throw Error(`Текст «`+t+`» не пояснює, куди веде посилання. Опишіть його.`);return{text:t,url:n}}});E.text.setSelectionRange(e,t),i?z(`[${i.text}](${i.url})`):E.text.focus()}async function W(e){let{selectionStart:t,selectionEnd:n}=E.text,r=await c({title:`Вставити зображення`,submitLabel:`Вставити`,body:`
      ${e?`<p>Файл: <strong>${d(e.name||`зображення з буфера`)}</strong></p>`:`<label class="field">Файл зображення
        <input name="file" type="file" accept="image/*" required>
      </label>`}
      <label class="field">Опис зображення (альтернативний текст)
        <textarea name="alt" rows="3" placeholder="Напр.: Графік: кількість студентів зросла з 800 у 2020 до 1200 у 2024 році"></textarea>
        <small>Його прочитає екранний читач для людей з порушеннями зору. Опишіть, що важливого показано, а не «картинка».</small>
      </label>
      <label class="choice"><input type="checkbox" name="decorative"> <span>Зображення лише декоративне (не несе інформації)</span></label>`,async onSubmit(t){let n=e||t.get(`file`);if(!n||!n.size)throw Error(`Оберіть файл зображення.`);if(!n.type.startsWith(`image/`))throw Error(`Цей файл не є зображенням.`);if(n.size>0xa00000)throw Error(`Файл завеликий (понад 10 МБ). Зменште зображення.`);let r=t.get(`alt`).trim().replace(/[[\]\n]/g,` `),o=t.get(`decorative`)===`on`;if(!r&&!o)throw Error(`Додайте опис зображення або позначте його як декоративне.`);let s=await i(S.id,n);return T=await a(S.id),{path:s,alt:o?``:r,decorative:o}}});if(E.text.setSelectionRange(t,n),!r)return E.text.focus();H(`![${r.alt}](${r.path})${r.decorative?` <!-- .element: aria-hidden="true" -->`:``}`),$(`Зображення вставлено.`)}var G,K,q=!1;function J({preview:e=!0}={}){q=!0,E.status.textContent=`Зберігається…`,clearTimeout(G),G=setTimeout(Y,500),e&&(clearTimeout(K),K=setTimeout(()=>{Z(),Q()},250))}async function Y(){q&&(q=!1,clearTimeout(G),S=await o({...S,title:C.meta.title||`Без назви`,markdown:b(C)}),E.status.textContent=`Збережено`)}async function X(){await Y()}function Z(){D&&E.frame.contentWindow.postMessage({type:`render`,markdown:b(C),assets:T,slide:w},location.origin)}function Q(){let e=b(C),{meta:n,body:r}=t(e),i=g({meta:n,body:r,palette:te,fileExists:e=>e in T}),a=i.filter(e=>e.level===`error`).length;E.checksSummary.textContent=i.length?`— помилок: ${a}, порад: ${i.length-a}`:`— усе гаразд ✓`,E.checks.innerHTML=i.length?i.map(e=>`<li class="ed-check ed-check-${e.level}">
            <span class="ed-check-icon" aria-hidden="true">${e.level===`error`?`✖`:`⚠`}</span>
            <span><span class="sr-only">${e.level===`error`?`Помилка`:`Порада`}: </span>${d(e.msg)}</span>
            ${e.slide?`<button type="button" class="btn btn-small" data-goto="${e.slide-1}">Перейти</button>`:``}
          </li>`).join(``):`<li class="ed-check ed-check-ok">Проблем із доступністю не знайдено.</li>`,E.checks.querySelectorAll(`[data-goto]`).forEach(e=>e.addEventListener(`click`,()=>P(Number(e.dataset.goto),{focus:`text`})))}function $(e){E.announcer.textContent=``,setTimeout(()=>E.announcer.textContent=e,50)}export{O as renderEditor};