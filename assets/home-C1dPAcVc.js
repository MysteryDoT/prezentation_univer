import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,r as c,s as l,u}from"./store-uVnKKJzn.js";import{a as d,c as f,l as p,n as m,o as h,s as g,u as _}from"./index-C22AmgrW.js";var v=()=>new Date().toISOString().slice(0,10),y=(e,t)=>`---\ntitle: ${e}\nauthor: ${t}\ndate: ${v()}\nlang: uk\n---\n\n`,b=[{id:`blank`,name:`Порожня`,description:`Титульний слайд і один слайд із текстом`,build:(e,t)=>`${y(e,t)}# ${e}

${t}

---

## Заголовок слайда

- Перша теза
- Друга теза
`},{id:`lecture`,name:`Лекція`,description:`План, розділи, підсумки та запитання`,build:(e,t)=>`${y(e,t)}# ${e}

${t}

---

## План лекції

1. Вступ
2. Основні поняття
3. Приклади
4. Підсумки

---

## Вступ

Чому ця тема важлива

---

## Основні поняття

- **Поняття 1** — визначення
- **Поняття 2** — визначення

Note:
Тут можна записати, що сказати на цьому слайді.

---

## Підсумки

- Головна думка 1
- Головна думка 2

---

## Запитання?

Дякую за увагу!
`},{id:`defense`,name:`Захист роботи`,description:`Актуальність, мета, методи, результати, висновки`,build:(e,t)=>`${y(e,t)}# ${e}

${t}

Науковий керівник: ПІБ, посада

---

## Актуальність

Чому проблема важлива саме зараз

---

## Мета і завдання

**Мета:** сформулюйте мету роботи

1. Завдання 1
2. Завдання 2
3. Завдання 3

---

## Методи дослідження

- Метод 1
- Метод 2

---

## Результати

Основні отримані результати

---

## Висновки

1. Висновок 1
2. Висновок 2

---

## Дякую за увагу!

Готовий відповісти на запитання
`}],x=()=>document.getElementById(`app`);async function S(){document.body.classList.add(`home-page`),document.title=`Презентації — ${r.meta.shortName}`,m(),x().innerHTML=`
    <header class="site-header">
      <img src="${r.meta.logo}" alt="${g(r.meta.logoAlt)}" width="56" height="56">
      <p>${g(r.meta.name)}</p>
    </header>
    <main id="main" class="home-main">
      <div class="home-top">
        <h1>Презентації</h1>
        <div class="home-actions">
          <button type="button" class="btn btn-primary btn-lg" data-action="create">＋ Створити презентацію</button>
          <label class="btn btn-lg">
            Відкрити файл…
            <input type="file" accept=".md,.markdown,text/markdown,text/plain" class="sr-only" data-action="import">
          </label>
        </div>
      </div>
      <p class="home-status" role="status" aria-live="polite"></p>
      <section aria-labelledby="mine-title">
        <h2 id="mine-title">Мої презентації</h2>
        <ul class="deck-list" data-list="mine"></ul>
        <p class="home-note">Презентації зберігаються автоматично в цьому браузері. Щоб перенести презентацію на інший комп'ютер, натисніть «Зберегти файл», а там — «Відкрити файл…».</p>
      </section>
      <section aria-labelledby="samples-title">
        <h2 id="samples-title">Зразки</h2>
        <ul class="deck-list" data-list="samples"></ul>
      </section>
    </main>`,x().addEventListener(`click`,E),x().querySelector(`[data-action="import"]`).addEventListener(`change`,O),await Promise.all([w(),T()])}var C=e=>x().querySelector(`.home-status`).textContent=e;async function w(){let e=x().querySelector(`[data-list="mine"]`),t=await l();e.innerHTML=t.length?t.map(e=>`<li class="deck-card">
        <h3><a href="?edit=${e.id}">${g(e.title||`Без назви`)}</a></h3>
        <p class="deck-meta">Змінено ${g(f(e.updatedAt))}</p>
        <div class="deck-buttons" role="group" aria-label="${g(e.title)}: дії">
          <a class="btn btn-primary" href="?edit=${e.id}">Редагувати</a>
          <a class="btn" href="?deck=local:${e.id}" target="_blank" rel="noopener">Показати</a>
          <a class="btn" href="?deck=local:${e.id}&print-pdf&autoprint" target="_blank" rel="noopener">PDF</a>
          <button type="button" class="btn" data-action="export" data-id="${e.id}">Зберегти файл</button>
          <button type="button" class="btn" data-action="duplicate" data-id="${e.id}">Копія</button>
          <button type="button" class="btn btn-danger-text" data-action="delete" data-id="${e.id}">Видалити</button>
        </div>
      </li>`).join(``):`<li class="deck-empty">Тут з'являться ваші презентації. Натисніть «Створити презентацію» або зробіть копію зразка.</li>`}async function T(){let e=x().querySelector(`[data-list="samples"]`),t=[];try{t=await(await fetch(`decks/index.json`)).json()}catch{}e.innerHTML=t.map(e=>`<li class="deck-card deck-card-sample">
        <h3>${g(e.title)}</h3>
        <p class="deck-meta">${[e.author,e.date].filter(Boolean).map(g).join(` · `)}</p>
        <div class="deck-buttons" role="group" aria-label="${g(e.title)}: дії">
          <a class="btn" href="?deck=${encodeURIComponent(e.id)}" target="_blank" rel="noopener">Показати</a>
          <button type="button" class="btn btn-primary" data-action="copy-sample" data-id="${g(e.id)}">Зробити копію для редагування</button>
        </div>
      </li>`).join(``)}async function E(n){let r=n.target.closest(`button[data-action]`);if(!r)return;let{action:a,id:s}=r.dataset;if(a===`create`)return D();if(a===`export`){let t=await e(s);return h(`${_(t.title)}.md`,await i(t)),C(`Файл «${_(t.title)}.md» збережено.`)}if(a===`duplicate`){let n=await e(s),r=await u({...n,id:t(),title:`${n.title} (копія)`,markdown:n.markdown.replace(/^(title:\s*)(.*)$/m,`$1$2 (копія)`)});return await o(s,r.id),await w(),C(`Створено копію «${r.title}».`)}if(a===`delete`){let t=await e(s);await d(`Видалити презентацію?`,`«${t.title}» буде видалено з цього браузера назавжди.`)&&(await c(s),await w(),C(`Презентацію «${t.title}» видалено.`),x().querySelector(`[data-action="create"]`).focus())}else if(a===`copy-sample`){r.disabled=!0;let e=await k(s);location.href=`?edit=${e.id}`}}async function D(){let e=await p({title:`Нова презентація`,submitLabel:`Створити`,body:`
      <label class="field">Назва презентації
        <input name="title" required autocomplete="off" placeholder="Напр.: Вступ до програмування">
      </label>
      <label class="field">Автор
        <input name="author" autocomplete="name" placeholder="Прізвище Ім'я, посада">
      </label>
      <fieldset class="field">
        <legend>Шаблон</legend>
        ${b.map((e,t)=>`<label class="choice"><input type="radio" name="template" value="${e.id}" ${t===0?`checked`:``}>
              <span><strong>${g(e.name)}</strong><br><small>${g(e.description)}</small></span></label>`).join(``)}
      </fieldset>`,async onSubmit(e){let n=e.get(`title`).trim();if(!n)throw Error(`Вкажіть назву презентації.`);let r=e.get(`author`).trim()||`Прізвище Ім'я`,i=b.find(t=>t.id===e.get(`template`))??b[0];return u({id:t(),title:n,markdown:i.build(n,r),createdAt:Date.now()})}});e&&(location.href=`?edit=${e.id}`)}async function O(e){let t=e.target.files[0];if(e.target.value=``,t)try{let e=await s(await t.text(),n);await w(),C(`Презентацію «${e.title}» відкрито з файлу.`)}catch{C(`Не вдалося відкрити файл. Потрібен файл .md, збережений цим редактором.`)}}async function k(e){let r=await(await fetch(`decks/${encodeURIComponent(e)}/slides.md`)).text(),i=t(),o=r,s=new Set([...r.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)].map(e=>e[1]).filter(e=>!/^(https?:|data:|\/)/.test(e)));for(let t of s)try{let n=await(await fetch(`decks/${encodeURIComponent(e)}/${t}`)).blob(),r=await a(i,new File([n],t.split(`/`).pop(),{type:n.type}));o=o.split(`(${t})`).join(`(${r})`)}catch{}let{meta:c}=n(o);return u({id:i,title:c.title||e,markdown:o,createdAt:Date.now()})}export{S as renderHome};