const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./deck-view-2KOeGsEw.js","./store-uVnKKJzn.js","./deck-view-qqEN156T.css","./editor-C4rlwJxL.js","./home-C1dPAcVc.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function t(e,t,n=`text/markdown`){let r=URL.createObjectURL(new Blob([t],{type:`${n};charset=utf-8`})),i=Object.assign(document.createElement(`a`),{href:r,download:e});document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}var n=e=>String(e).toLowerCase().replace(/[^a-z0-9а-яіїєґ]+/gi,`-`).replace(/^-+|-+$/g,``).slice(0,60)||`presentation`;function r({title:t,body:n,submitLabel:r=`Гаразд`,cancelLabel:i=`Скасувати`,danger:a=!1,onSubmit:o}){return new Promise(s=>{let c=document.createElement(`dialog`);c.className=`ui-dialog`,c.setAttribute(`aria-labelledby`,`dlg-title`),c.innerHTML=`
      <form method="dialog" novalidate>
        <h2 id="dlg-title">${e(t)}</h2>
        <div class="ui-dialog-body">${n}</div>
        <p class="ui-dialog-error" role="alert" hidden></p>
        <div class="ui-dialog-actions">
          <button type="button" class="btn" value="cancel">${e(i)}</button>
          <button type="submit" class="btn ${a?`btn-danger`:`btn-primary`}" value="ok">${e(r)}</button>
        </div>
      </form>`,document.body.append(c);let l=c.querySelector(`form`),u=c.querySelector(`.ui-dialog-error`),d=null;c.querySelector(`button[value="cancel"]`).addEventListener(`click`,()=>c.close()),l.addEventListener(`submit`,async e=>{e.preventDefault();try{d=!o||await o(new FormData(l),l),c.close()}catch(e){u.textContent=e.message,u.hidden=!1}}),c.addEventListener(`keydown`,e=>e.stopPropagation()),c.addEventListener(`close`,()=>{c.remove(),s(d)}),c.showModal(),c.querySelector(`input:not([type=hidden]), textarea, select`)?.focus()})}var i=(t,n,i=`Видалити`)=>r({title:t,body:`<p>${e(n)}</p>`,submitLabel:i,danger:!0});function a(e){return new Date(e).toLocaleString(`uk-UA`,{day:`numeric`,month:`long`,hour:`2-digit`,minute:`2-digit`})}var o=`univer-a11y`,s=e=>window.matchMedia?.(e).matches??!1,c=()=>({theme:s(`(prefers-contrast: more)`)?`contrast`:`brand`,scale:1,readable:!1,reducedMotion:s(`(prefers-reduced-motion: reduce)`),sign:!1});function l(){try{return{...c(),...JSON.parse(localStorage.getItem(o)||`{}`)}}catch{return c()}}function u(e){try{localStorage.setItem(o,JSON.stringify(e))}catch{}}function d(e){let t=document.documentElement;t.classList.toggle(`theme-dark`,e.theme===`dark`),t.classList.toggle(`theme-contrast`,e.theme===`contrast`),t.classList.toggle(`a11y-readable`,e.readable),t.classList.toggle(`a11y-reduced-motion`,e.reducedMotion),t.style.setProperty(`--a11y-scale`,String(e.scale))}var f=`<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="28" height="28"><circle cx="12" cy="4" r="2" fill="currentColor"/><path d="M4 7.5l8 1.5 8-1.5M12 9v5m0 0l-3.5 7M12 14l3.5 7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;function p(){let e=new URLSearchParams(location.search).get(`view`)===`scroll`,t=new URL(location.href);return e?t.searchParams.delete(`view`):t.searchParams.set(`view`,`scroll`),{href:t.pathname+t.search+t.hash,text:e?`Повернутися до режиму слайдів`:`Текстовий режим: усі слайди однією сторінкою`}}var m=`revealjs-a11y-menu`;function h({getDeck:e,onChange:t}){let n=l(),r=()=>d({...n,scale:1,readable:!1});r();let i=document.createElement(`div`);i.className=`a11y a11y--deck`,i.setAttribute(`data-prevent-swipe`,``),i.innerHTML=`
    <div class="a11y-bar">
      <button type="button" class="a11y-toggle" aria-haspopup="dialog" aria-controls="${m}"
        aria-keyshortcuts="A Alt+A" title="Налаштування доступності (A)">
        ${f}<span class="a11y-toggle-text">Доступність</span>
      </button>
    </div>
    <div class="sr-only" aria-live="polite" data-a11y-status></div>`,document.body.prepend(i);let a=i.querySelector(`[data-a11y-status]`),s=()=>e()?.triggerKey(65);i.querySelector(`.a11y-toggle`).addEventListener(`click`,s),document.addEventListener(`keydown`,e=>{e.altKey&&e.code===`KeyA`&&(e.preventDefault(),e.stopPropagation(),s())},!0);let h=(e,i)=>{n={...n,...e},r(),u(n),i&&(a.textContent=i),t?.(n)},g=()=>{};return{prefs:n,setSign(e){h({sign:e},e?`Жестову мову увімкнено`:`Жестову мову вимкнено`),g()},extendMenu(){let e=document.getElementById(m),t=e?.querySelector(`.revealjs-a11y-menu-body`);if(!t)return;let r=`revealjs-a11y`,i=document.createElement(`fieldset`);i.className=`${r}-menu-group univer-a11y-group`;let a=[[`brand`,`Фірмова`],[`dark`,`Темна`],[`contrast`,`Висока контрастність`]],s=p();i.innerHTML=`
        <legend>Тема та режим</legend>
        <div class="${r}-menu-row univer-a11y-themes" role="radiogroup" aria-labelledby="univer-a11y-theme-label">
          <span class="${r}-menu-label" id="univer-a11y-theme-label">Колірна тема</span>
          ${a.map(([e,t])=>`<label class="univer-a11y-radio"><input type="radio" name="univer-a11y-theme" value="${e}"> ${t}</label>`).join(``)}
        </div>
        <div class="${r}-menu-row">
          <span class="${r}-menu-label" id="univer-a11y-sign-label">Жестова мова</span>
          <button type="button" role="switch" aria-checked="false" aria-labelledby="univer-a11y-sign-label"
            class="${r}-menu-switch" data-univer="sign">
            <span class="${r}-menu-switch-track" aria-hidden="true"><span class="${r}-menu-switch-thumb" aria-hidden="true"></span></span>
          </button>
        </div>
        <div class="${r}-menu-row">
          <span class="${r}-menu-label" id="univer-a11y-motion-label">Вимкнути анімації</span>
          <button type="button" role="switch" aria-checked="false" aria-labelledby="univer-a11y-motion-label"
            class="${r}-menu-switch" data-univer="motion">
            <span class="${r}-menu-switch-track" aria-hidden="true"><span class="${r}-menu-switch-thumb" aria-hidden="true"></span></span>
          </button>
        </div>
        <div class="${r}-menu-row">
          <a class="univer-a11y-textmode" href="${s.href}">${s.text}</a>
        </div>`,t.prepend(i);let l=i.querySelector(`[data-univer="motion"]`),u=i.querySelector(`[data-univer="sign"]`);g=()=>{i.querySelectorAll(`input[name="univer-a11y-theme"]`).forEach(e=>e.checked=e.value===n.theme),l.setAttribute(`aria-checked`,String(n.reducedMotion)),u.setAttribute(`aria-checked`,String(n.sign))},i.addEventListener(`change`,e=>{e.target.name===`univer-a11y-theme`&&h({theme:e.target.value},`Тема: ${e.target.parentElement.textContent.trim()}`)}),u.addEventListener(`click`,()=>this.setSign(!n.sign)),l.addEventListener(`click`,()=>{h({reducedMotion:!n.reducedMotion},n.reducedMotion?`Анімації увімкнено`:`Анімації вимкнено`),g()}),e.querySelector(`.${r}-menu-reset`)?.addEventListener(`click`,()=>{try{localStorage.removeItem(o)}catch{}n=c(),h({}),g()}),e.querySelector(`[data-setting="high-contrast"]`)?.closest(`.${r}-menu-row`)?.remove(),g()}}}function g({onChange:e,deckId:t}={}){let n=l();d(n);let r=new URLSearchParams(location.search).get(`view`)===`scroll`,i=new URL(location.href);r?i.searchParams.delete(`view`):i.searchParams.set(`view`,`scroll`);let a=document.createElement(`div`);a.className=t?`a11y a11y--deck`:`a11y`,a.setAttribute(`data-prevent-swipe`,``),a.innerHTML=`
    <div class="a11y-bar">
      <button type="button" class="a11y-toggle" aria-expanded="false" aria-controls="a11y-panel"
        aria-keyshortcuts="Alt+A" title="Налаштування доступності (Alt+A)">
        ${f}<span class="a11y-toggle-text">Доступність</span>
      </button>
    </div>
    <div class="a11y-panel" id="a11y-panel" role="dialog" aria-labelledby="a11y-title" hidden>
      <div class="a11y-head">
        <h2 id="a11y-title">Доступність</h2>
        <button type="button" class="a11y-close" aria-label="Закрити панель">✕</button>
      </div>
      <fieldset>
        <legend>Колірна тема</legend>
        <label><input type="radio" name="a11y-theme" value="brand"> Фірмова</label>
        <label><input type="radio" name="a11y-theme" value="dark"> Темна</label>
        <label><input type="radio" name="a11y-theme" value="contrast"> Висока контрастність</label>
      </fieldset>
      <fieldset>
        <legend>Розмір тексту</legend>
        <label><input type="radio" name="a11y-scale" value="1"> 100 %</label>
        <label><input type="radio" name="a11y-scale" value="1.25"> 125 %</label>
        <label><input type="radio" name="a11y-scale" value="1.5"> 150 %</label>
      </fieldset>
      <fieldset>
        <legend>Інше</legend>
        <label><input type="checkbox" name="a11y-readable"> Режим легкого читання (інтервали, без курсиву)</label>
        <label><input type="checkbox" name="a11y-motion"> Вимкнути анімації</label>
      </fieldset>
      ${t?`<p><a class="a11y-link" href="${i.pathname+i.search+i.hash}">${r?`Повернутися до режиму слайдів`:`Текстовий режим: усі слайди однією сторінкою`}</a></p>`:``}
      <button type="button" class="a11y-reset">Скинути налаштування</button>
    </div>
    <div class="sr-only" aria-live="polite" data-a11y-status></div>`,document.body.prepend(a);let s=a.querySelector(`.a11y-toggle`),p=a.querySelector(`.a11y-panel`),m=a.querySelector(`[data-a11y-status]`),h=()=>{a.querySelectorAll(`input[name="a11y-theme"]`).forEach(e=>e.checked=e.value===n.theme),a.querySelectorAll(`input[name="a11y-scale"]`).forEach(e=>e.checked=Number(e.value)===n.scale),a.querySelector(`input[name="a11y-readable"]`).checked=n.readable,a.querySelector(`input[name="a11y-motion"]`).checked=n.reducedMotion},g=(t,r)=>{n={...n,...t},d(n),u(n),h(),r&&(m.textContent=r),e?.(n)},_=e=>{p.hidden=!e,s.setAttribute(`aria-expanded`,String(e)),e?p.querySelector(`input:checked, input`)?.focus():s.focus()};return s.addEventListener(`click`,()=>_(p.hidden)),a.querySelector(`.a11y-close`).addEventListener(`click`,()=>_(!1)),a.querySelector(`.a11y-reset`).addEventListener(`click`,()=>{try{localStorage.removeItem(o)}catch{}g(c(),`Налаштування скинуто`)}),p.addEventListener(`change`,e=>{let t=e.target;t.name===`a11y-theme`&&g({theme:t.value},`Тема: ${t.parentElement.textContent.trim()}`),t.name===`a11y-scale`&&g({scale:Number(t.value)},`Розмір тексту ${t.parentElement.textContent.trim()}`),t.name===`a11y-readable`&&g({readable:t.checked}),t.name===`a11y-motion`&&g({reducedMotion:t.checked})}),a.addEventListener(`keydown`,e=>{e.key===`Escape`&&!p.hidden&&(_(!1),e.preventDefault()),e.stopPropagation()}),document.addEventListener(`keydown`,e=>{e.altKey&&e.code===`KeyA`&&(e.preventDefault(),e.stopPropagation(),_(p.hidden))},!0),h(),n}var _=`modulepreload`,v=function(e,t){return new URL(e,t).href},y={},b={},x=function(e){return e.pathname.endsWith(`.css`)},S=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},C=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=v(t,n);let r=s(t),i=x(r);return S(y,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?b[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:_,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete b[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(b[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},w=new URLSearchParams(location.search);function T(t){document.body.classList.add(`home-page`),g(),document.getElementById(`app`).innerHTML=`<main id="main" class="home-main"><h1>Помилка</h1><p>${e(t)}</p><p><a href="./">До переліку презентацій</a></p></main>`}w.has(`preview`)?C(()=>import(`./deck-view-2KOeGsEw.js`).then(e=>e.renderPreview()),__vite__mapDeps([0,1,2]),import.meta.url):w.get(`edit`)?C(()=>import(`./editor-C4rlwJxL.js`).then(e=>e.renderEditor(w.get(`edit`))),__vite__mapDeps([3,1]),import.meta.url):w.get(`deck`)?C(()=>import(`./deck-view-2KOeGsEw.js`).then(e=>e.renderDeck(w.get(`deck`),{onError:T})),__vite__mapDeps([0,1,2]),import.meta.url):C(()=>import(`./home-C1dPAcVc.js`).then(e=>e.renderHome()),__vite__mapDeps([4,1]),import.meta.url),`serviceWorker`in navigator&&!w.has(`preview`)&&window.addEventListener(`load`,()=>navigator.serviceWorker.register(`sw.js`).catch(()=>{}));export{i as a,a as c,l as i,r as l,g as n,t as o,h as r,e as s,d as t,n as u};