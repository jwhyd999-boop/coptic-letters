/* الحروف القبطية — app logic (static, offline-first) */
'use strict';

const I18N = {
  ar: {
    'home.title':'الحروف القبطية','home.sub':'٣٢ حرف · نطق بحيري','home.kicker':'ابدأ من الأول',
    'home.cta':'افتح الحرف','home.all':'كل الحروف','home.next':'اللي جاي',
    'home.lessons':'٨ دروس','home.games':'٤ ألعاب',
    'common.soon':'قريب','common.draft':'مسودة',
    'foot.draft':'نسخة أولى للمراجعة — الحرف الأول بس',
    'letter.back':'رجوع','letter.count':'الحرف {n} من ٣٢','letter.upper':'الكبير','letter.lower':'الصغير',
    'letter.nameTitle':'اسم الحرف','letter.soundTitle':'صوته','letter.wordsTitle':'كلمات تبدأ بيه',
    'letter.listenName':'اسمع الاسم','letter.listenSound':'اسمع الصوت','letter.audioSoon':'الصوت قريب',
    'letter.draftNote':'المحتوى ده مسودة محتاجة موافقة معلم. الأصوات مولّدة بالـAI من الترانسليتريشن العربي، وكل عنصر مسجّل بمصدره في ملف المحتوى.',
    'letter.soonBody':'الحرف ده لسه مش جاهز.',
    'review.title':'مراجعة المحتوى','review.sub':'كل عنصر بمصدره — وافق عليه أو سيبه مسودة',
    'review.count':'{a} من {b} معتمد','review.items':'عنصر','review.approve':'موافقة','review.approved':'معتمد',
    'review.undo':'رجوع لمسودة','review.source':'المصدر','review.play':'اسمع',
    'review.export':'نزّل letters.json','review.reset':'مسح الموافقات',
    'review.note':'الموافقة بتتسجل على الجهاز ده. نزّل letters.json وحُطّه مكان الملف في المشروع عشان تبقى دائمة.',
    'review.empty':'مفيش عناصر للمراجعة.',
    'f.coptic':'بالقبطي','f.ar':'عربي','f.en':'إنجليزي','f.translitLatin':'ترانسليتريشن',
    'f.translitAr':'ترانسليتريشن عربي','f.meaningAr':'المعنى','f.meaningEn':'المعنى إنجليزي',
    'f.ipa':'النطق','f.rule':'القاعدة',
    'kind.name':'اسم الحرف','kind.sound':'الصوت','kind.word':'كلمة',
    'record.title':'تسجيل الصوت','record.sub':'اسمع اللي موجود، وسجّل بديل لو النطق غلط',
    'record.text':'النص اللي بيتقرأ','record.record':'سجّل','record.stop':'وقّف',
    'record.download':'نزّل','record.play':'اسمع الموجود','record.missing':'مفيش ملف',
    'record.note':'الصوت الحالي مولّد بالـAI من الترانسليتريشن العربي. نزّل التسجيل بنفس الاسم بالظبط وحُطّه في نفس المسار.',
    'record.recording':'بيسجل…','record.ready':'جاهز للنزول',
    'record.nosupport':'المتصفح ده مش بيدعم التسجيل. جرّب من الكمبيوتر.'
  },
  en: {
    'home.title':'Coptic Letters','home.sub':'32 letters · Bohairic','home.kicker':'Start at the beginning',
    'home.cta':'Open the letter','home.all':'All letters','home.next':'Coming next',
    'home.lessons':'8 lessons','home.games':'4 games',
    'common.soon':'Soon','common.draft':'Draft',
    'foot.draft':'First preview — one letter only',
    'letter.back':'Back','letter.count':'Letter {n} of 32','letter.upper':'Capital','letter.lower':'Small',
    'letter.nameTitle':'Its name','letter.soundTitle':'Its sound','letter.wordsTitle':'Words that start with it',
    'letter.listenName':'Hear the name','letter.listenSound':'Hear the sound','letter.audioSoon':'Audio soon',
    'letter.draftNote':'This content is a draft waiting for a teacher. The audio is AI, generated from the Arabic transliteration, and every item records its source in the content file.',
    'letter.soonBody':'This letter is not ready yet.',
    'review.title':'Content review','review.sub':'Every item with its source — approve it or leave it as a draft',
    'review.count':'{a} of {b} approved','review.items':'items','review.approve':'Approve','review.approved':'Approved',
    'review.undo':'Back to draft','review.source':'Source','review.play':'Listen',
    'review.export':'Download letters.json','review.reset':'Clear approvals',
    'review.note':'Approvals are saved on this device. Download letters.json and put it back in the project to make them permanent.',
    'review.empty':'Nothing to review yet.',
    'f.coptic':'Coptic','f.ar':'Arabic','f.en':'English','f.translitLatin':'Transliteration',
    'f.translitAr':'Arabic translit.','f.meaningAr':'Meaning','f.meaningEn':'Meaning (EN)',
    'f.ipa':'Pronunciation','f.rule':'Rule',
    'kind.name':'Letter name','kind.sound':'Sound','kind.word':'Word',
    'record.title':'Record audio','record.sub':'Listen to what is there, record a replacement if a sound is wrong',
    'record.text':'Text to read','record.record':'Record','record.stop':'Stop',
    'record.download':'Download','record.play':'Play current','record.missing':'No file',
    'record.note':'The current audio is AI, generated from the Arabic transliteration. Download the recording with exactly the same name and put it in the same path.',
    'record.recording':'Recording…','record.ready':'Ready to download',
    'record.nosupport':'This browser cannot record. Try a desktop browser.'
  }
};

const ICON = {
  speaker:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6.5 9H3v6h3.5L11 19z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m14 6-6 6 6 6"/></svg>',
  child:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.5" r="3.2"/><path d="M5.8 20v-2.4a6.2 6.2 0 0 1 12.4 0V20"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.2S4.6 15.6 4.6 10.6A4.2 4.2 0 0 1 12 7.9a4.2 4.2 0 0 1 7.4 2.7c0 5-7.4 9.6-7.4 9.6z"/></svg>',
  father:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="7" r="3"/><path d="M2.8 20v-2a5.7 5.7 0 0 1 11.4 0v2"/><circle cx="17.6" cy="13.2" r="2.2"/><path d="M14 20v-1.4a3.6 3.6 0 0 1 7.2 0V20"/></svg>',
  word:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6h14M5 12h14M5 18h9"/></svg>'
};

const state = {
  lang: localStorage.getItem('coptic.lang') || 'ar',
  data: null,
  audioOK: {},
  approvals: JSON.parse(localStorage.getItem('coptic.review.v1') || '{}')
};

const root = document.getElementById('root');
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';

function num(n){ return state.lang === 'ar' ? String(n).replace(/\d/g, d => AR_DIGITS[+d]) : String(n); }
function t(key, vars){
  let s = (I18N[state.lang] && I18N[state.lang][key]) || (I18N.ar[key] || key);
  if (vars) for (const k in vars) s = s.replace('{' + k + '}', vars[k]);
  return s;
}
function langLabel(){ return state.lang === 'ar' ? 'EN' : 'عربي'; }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }

let toastTimer = null;
function toast(msg){
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

let player = null;
async function audioReady(url){
  if (url in state.audioOK) return state.audioOK[url];
  let ok = false;
  try { const r = await fetch(url, {method:'HEAD'}); ok = r.ok; } catch(e){ ok = false; }
  state.audioOK[url] = ok;
  return ok;
}
function playAudio(url, btn){
  try {
    if (player) { player.pause(); player = null; }
    player = new Audio(url);
    player.play().catch(() => { if (btn) btn.classList.add('is-soon'); toast(t('letter.audioSoon')); });
    if (btn) { btn.classList.add('is-playing'); setTimeout(() => btn.classList.remove('is-playing'), 380); }
  } catch(e){ toast(t('letter.audioSoon')); }
}

async function markAudio(scope){
  const nodes = [...(scope || root).querySelectorAll('[data-audio]')];
  for (const n of nodes){
    const ok = await audioReady(n.dataset.audio);
    if (!ok){
      n.classList.add('is-soon');
      const lbl = n.querySelector('[data-label]');
      if (lbl) lbl.textContent = t('letter.audioSoon');
      n.setAttribute('aria-label', t('letter.audioSoon'));
    }
  }
}

/* ---------- shared bits ---------- */
function topbarHome(){
  return `<header class="topbar">
    <div class="topbar-row">
      <h1 class="page-title">${esc(t('home.title'))}</h1>
      <button class="lang-toggle" data-lang>${langLabel()}</button>
    </div>
    <p class="page-sub">${esc(t('home.sub'))}</p>
  </header>`;
}
function topbarSub(title, sub, tools){
  return `<header class="topbar">
    <div class="topbar-row">
      <h1 class="page-title">${esc(title)}</h1>
      ${tools || ''}
      <button class="lang-toggle" data-lang>${langLabel()}</button>
    </div>
    ${sub ? `<p class="page-sub">${esc(sub)}</p>` : ''}
  </header>`;
}
function bindCommon(){
  root.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(state.lang === 'ar' ? 'en' : 'ar')));
}
function setLang(l){
  state.lang = l;
  localStorage.setItem('coptic.lang', l);
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  render();
}

/* ---------- home ---------- */
function renderHome(){
  const letters = state.data.letters;
  const a = letters.find(l => l.available) || letters[0];
  root.innerHTML = `
  ${topbarHome()}
  <main>
    <a class="hero" href="letter.html?l=${a.id}">
      <span class="hero-kicker">${esc(t('home.kicker'))}</span>
      <span class="hero-glyph" dir="ltr">${a.glyph.upper}</span>
      <span class="hero-name">${esc(state.lang === 'ar' ? a.name.ar : a.name.en)}</span>
      <span class="hero-cta">${esc(t('home.cta'))}</span>
    </a>
    <h2 class="section-title">${esc(t('home.all'))}</h2>
    <div class="strip" role="list">
      ${letters.map(l => `<button class="tile ${l.available ? 'is-live' : 'is-locked'}" role="listitem" data-letter="${l.id}" aria-label="${esc(l.glyph.upper)} ${esc(l.name.ar || '')}">
        <span class="g" dir="ltr">${l.glyph.upper}</span><span class="n">${num(l.order)}</span>
      </button>`).join('')}
    </div>
    <h2 class="section-title">${esc(t('home.next'))}</h2>
    <div class="soon-row">
      <div class="soon-card"><span class="t">${esc(t('home.lessons'))}</span><span class="pill pill-soon">${esc(t('common.soon'))}</span></div>
      <div class="soon-card"><span class="t">${esc(t('home.games'))}</span><span class="pill pill-soon">${esc(t('common.soon'))}</span></div>
    </div>
    <p class="foot">${esc(t('foot.draft'))}</p>
  </main>`;
  bindCommon();
  root.querySelectorAll('[data-letter]').forEach(b => b.addEventListener('click', () => {
    const l = letters.find(x => x.id === b.dataset.letter);
    if (l && l.available) location.href = 'letter.html?l=' + l.id;
    else toast(t('letter.soonBody'));
  }));
}

/* ---------- letter ---------- */
function renderLetter(){
  const id = new URLSearchParams(location.search).get('l') || 'alpha';
  const L = state.data.letters.find(x => x.id === id);
  if (!L || !L.available){
    root.innerHTML = `${topbarSub(t('letter.back'), '')}
      <main><p class="empty">${esc(t('letter.soonBody'))}</p>
      <a class="btn" href="index.html">${esc(t('letter.back'))}</a></main>`;
    bindCommon(); return;
  }
  const soundText = state.lang === 'ar' ? L.sound.ar : L.sound.en;
  const ruleText  = state.lang === 'ar' ? L.sound.ruleAr : L.sound.ruleEn;
  const words = L.words.map((w, i) => `
    <li class="word">
      <span class="word-art">${ICON[w.illustration] || ICON.word}</span>
      <span class="word-main">
        <span class="word-cop" dir="ltr" lang="cop">${w.coptic}</span>
        <span class="word-tr">${esc(state.lang === 'ar' ? w.translitAr : w.translitLatin)}</span>
        <span class="word-mean">${esc(state.lang === 'ar' ? w.meaningAr : w.meaningEn)}${state.lang === 'ar' ? ` <span class="en">· ${esc(w.meaningEn)}</span>` : ` <span class="en">· ${esc(w.meaningAr)}</span>`}</span>
      </span>
      <button class="word-play" data-audio="audio-${L.id}-word-${i + 1}.m4a" aria-label="${esc(t('review.play'))}">${ICON.speaker}</button>
    </li>`).join('');

  root.innerHTML = `
  <header class="topbar">
    <div class="nav">
      <a class="nav-back" href="index.html" aria-label="${esc(t('letter.back'))}">${ICON.chev}</a>
      <span class="nav-count">${esc(t('letter.count', {n: num(L.order)}))}</span>
      <div class="nav-tools">
        <span class="pill pill-draft">${esc(t('common.draft'))}</span>
        <button class="lang-toggle" data-lang>${langLabel()}</button>
      </div>
    </div>
  </header>
  <main>
    <section class="glyph-card">
      <div class="glyph-pair" dir="ltr">
        <div class="glyph-col"><span class="glyph-big" lang="cop">${L.glyph.upper}</span><span class="glyph-label">${esc(t('letter.upper'))}</span></div>
        <div class="glyph-col"><span class="glyph-small" lang="cop">${L.glyph.lower}</span><span class="glyph-label">${esc(t('letter.lower'))}</span></div>
      </div>
      <div class="name-line">
        <span class="name-ar">${esc(state.lang === 'ar' ? L.name.ar : L.name.en)}</span>
        <span class="name-cop" dir="ltr" lang="cop">${L.name.coptic || ''}</span>
        <span class="name-en">${esc(state.lang === 'ar' ? L.name.en : L.name.ar)}</span>
      </div>
    </section>

    <section class="card">
      <div class="card-h"><h2>${esc(t('letter.soundTitle'))}</h2></div>
      <p class="sound-text">${esc(soundText)}</p>
      <p class="sound-rule">${esc(ruleText)}</p>
      <p class="ipa" dir="ltr">${esc(L.sound.ipa)}</p>
      <div class="play-row">
        <button class="play-big" data-audio="audio-${L.id}-name.m4a">${ICON.speaker}<span data-label>${esc(t('letter.listenName'))}</span></button>
        <button class="play-ghost" data-audio="audio-${L.id}-sound.m4a">${ICON.speaker}<span data-label>${esc(t('letter.listenSound'))}</span></button>
      </div>
    </section>

    <h2 class="section-title">${esc(t('letter.wordsTitle'))}</h2>
    <ul class="words">${words}</ul>

    <div class="draft-strip"><span class="pill pill-draft">${esc(t('common.draft'))}</span>${esc(t('letter.draftNote'))}</div>
  </main>`;
  bindCommon();
  markAudio();
}

/* ---------- review ---------- */
function reviewItems(){
  const out = [];
  for (const L of state.data.letters){
    if (!L.available) continue;
    out.push({
      id: L.id + '.name', kind: 'name', letter: L, audio: `audio-${L.id}-name.m4a`,
      title: (L.name.ar || '') + ' · ' + (L.name.en || ''), src: L.name.source, reviewed: L.name.reviewed,
      rows: [['coptic', L.name.coptic], ['translitLatin', L.name.translitLatin]]
    });
    out.push({
      id: L.id + '.sound', kind: 'sound', letter: L, audio: `audio-${L.id}-sound.m4a`,
      title: L.glyph.upper, src: L.sound.source, reviewed: L.sound.reviewed,
      rows: [['ar', L.sound.ar], ['en', L.sound.en], ['rule', L.sound.ruleAr], ['ipa', L.sound.ipa]]
    });
    L.words.forEach((w, i) => out.push({
      id: `${L.id}.words.${w.id}`, kind: 'word', letter: L, audio: `audio-${L.id}-word-${i + 1}.m4a`,
      title: w.coptic, src: w.source, reviewed: w.reviewed,
      rows: [['translitAr', w.translitAr], ['translitLatin', w.translitLatin], ['meaningAr', w.meaningAr], ['meaningEn', w.meaningEn]]
    }));
  }
  return out;
}
function isApproved(it){ return state.approvals[it.id] === true || (state.approvals[it.id] === undefined && it.reviewed); }
function renderReview(){
  const items = reviewItems();
  const approved = items.filter(isApproved).length;
  root.innerHTML = `
  ${topbarSub(t('review.title'), t('review.sub'))}
  <main>
    <div class="rev-summary">
      <div><div class="big">${num(approved)} / ${num(items.length)}</div><div class="lbl">${esc(t('review.approved'))} · ${num(items.length)} ${esc(t('review.items'))}</div></div>
      <span class="pill ${approved === items.length && items.length ? 'pill-ok' : 'pill-draft'}">${esc(approved === items.length && items.length ? t('review.approved') : t('common.draft'))}</span>
    </div>
    <div class="rev-list" id="revList">
      ${items.map(it => `
        <article class="rev-item ${isApproved(it) ? 'is-approved' : ''}" data-item="${it.id}">
          <div class="rev-head">
            <span class="rev-kind">${esc(t('kind.' + it.kind))}</span>
            <span class="pill ${isApproved(it) ? 'pill-ok' : 'pill-draft'}">${esc(isApproved(it) ? t('review.approved') : t('common.draft'))}</span>
          </div>
          <p class="rev-title ${it.kind === 'word' || it.kind === 'sound' ? 'is-coptic' : ''}" dir="${it.kind === 'word' || it.kind === 'sound' ? 'ltr' : 'auto'}">${esc(it.title)}</p>
          <dl class="rev-fields">
            ${it.rows.filter(r => r[1]).map(([k, v]) => `<dt>${esc(t('f.' + k))}</dt><dd class="${k === 'coptic' ? 'rev-cop' : ''}" ${(k === 'coptic' || k === 'ipa' || k === 'translitLatin') ? 'dir="ltr"' : ''}>${esc(v)}</dd>`).join('')}
          </dl>
          <a class="rev-src" href="${esc(it.src)}" target="_blank" rel="noopener">${esc(t('review.source'))}: ${esc(it.src)}</a>
          <div class="rev-actions">
            <button class="btn btn-sm" data-audio="${it.audio}">${ICON.speaker}<span data-label>${esc(t('review.play'))}</span></button>
            <button class="btn btn-sm ${isApproved(it) ? 'btn-ok is-on' : 'btn-ok'}" data-approve="${it.id}">${esc(isApproved(it) ? t('review.undo') : t('review.approve'))}</button>
          </div>
        </article>`).join('') || `<p class="empty">${esc(t('review.empty'))}</p>`}
    </div>
    <p class="hint" style="margin-top:16px">${esc(t('review.note'))}</p>
    <div class="rev-actions" style="margin-top:14px">
      <button class="btn btn-accent" id="exportBtn">${esc(t('review.export'))}</button>
      <button class="btn" id="resetBtn">${esc(t('review.reset'))}</button>
    </div>
  </main>`;
  bindCommon();
  markAudio();
  root.querySelectorAll('[data-approve]').forEach(b => b.addEventListener('click', () => {
    const id = b.dataset.approve;
    const it = items.find(x => x.id === id);
    state.approvals[id] = !isApproved(it);
    localStorage.setItem('coptic.review.v1', JSON.stringify(state.approvals));
    renderReview();
  }));
  document.getElementById('exportBtn').addEventListener('click', exportJSON);
  document.getElementById('resetBtn').addEventListener('click', () => {
    state.approvals = {};
    localStorage.removeItem('coptic.review.v1');
    renderReview();
    toast(t('review.reset'));
  });
}
function exportJSON(){
  const data = JSON.parse(JSON.stringify(state.data));
  for (const L of data.letters){
    if (!L.available) continue;
    const map = { [L.id + '.name']: L.name, [L.id + '.sound']: L.sound };
    L.words.forEach((w, i) => { map[`${L.id}.words.${w.id}`] = w; });
    for (const id in map){
      const v = state.approvals[id];
      if (v === true) map[id].reviewed = true;
      else if (v === false) map[id].reviewed = false;
    }
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'letters.json';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  toast(t('review.export'));
}

/* ---------- record ---------- */
function recordItems(){
  const out = [];
  for (const L of state.data.letters){
    if (!L.available) continue;
    out.push({key: L.id + '/name', label: (state.lang === 'ar' ? L.name.ar : L.name.en), file: `audio-${L.id}-name.m4a`, text: L.name.ar});
    out.push({key: L.id + '/sound', label: L.glyph.upper, file: `audio-${L.id}-sound.m4a`, text: L.sound.ar});
    L.words.forEach((w, i) => out.push({key: `${L.id}/word-${i + 1}`, label: w.coptic, file: `audio-${L.id}-word-${i + 1}.m4a`, text: w.translitAr}));
  }
  return out;
}
function renderRecord(){
  const items = recordItems();
  root.innerHTML = `
  ${topbarSub(t('record.title'), t('record.sub'))}
  <main>
    <p class="hint">${esc(t('record.note'))}</p>
    ${items.map(it => `
      <div class="rec-item" data-rec="${it.key}">
        <p class="rec-name" dir="auto">${esc(it.label)}</p>
        <p class="rec-file">${esc(it.file)}</p>
        <p class="rec-text" dir="rtl">${esc(t('record.text'))}: ${esc(it.text)}</p>
        <div class="rec-actions">
          <button class="btn btn-sm" data-audio="${it.file}">${ICON.speaker}<span data-label>${esc(t('record.play'))}</span></button>
          <button class="btn btn-sm btn-accent" data-record>${esc(t('record.record'))}</button>
          <button class="btn btn-sm" data-stop hidden>${esc(t('record.stop'))}</button>
          <a class="btn btn-sm" data-dl hidden download="${it.file.split('/').pop()}">${esc(t('record.download'))}</a>
          <span class="rec-status" data-status></span>
        </div>
      </div>`).join('')}
  </main>`;
  bindCommon();
  markAudio();

  let rec = null, chunks = [], current = null;
  root.querySelectorAll('[data-record]').forEach(btn => btn.addEventListener('click', async () => {
    const box = btn.closest('.rec-item');
    const status = box.querySelector('[data-status]');
    if (rec && rec.state === 'recording') return;
    if (!navigator.mediaDevices || !window.MediaRecorder){ toast(t('record.nosupport')); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio: true});
      chunks = []; current = box;
      rec = new MediaRecorder(stream);
      rec.ondataavailable = e => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach(tr => tr.stop());
        const type = rec.mimeType || 'audio/mp4';
        const ext = type.includes('mp4') ? 'm4a' : (type.includes('ogg') ? 'ogg' : 'webm');
        const blob = new Blob(chunks, {type});
        const name = box.querySelector('.rec-file').textContent.split('/').pop().replace(/\.m4a$/, '.' + ext);
        const url = URL.createObjectURL(blob);
        const dl = box.querySelector('[data-dl]');
        dl.href = url; dl.download = name; dl.hidden = false;
        status.textContent = t('record.ready') + ' · ' + name;
        box.querySelector('[data-record]').disabled = false;
      };
      rec.start();
      btn.disabled = true;
      box.querySelector('[data-stop]').hidden = false;
      status.textContent = t('record.recording');
    } catch(e){ toast(t('record.nosupport')); }
  }));
  root.querySelectorAll('[data-stop]').forEach(btn => btn.addEventListener('click', () => {
    if (rec && rec.state === 'recording') rec.stop();
    btn.hidden = true;
  }));
}

/* ---------- boot ---------- */
function render(){
  if (!state.data) return;
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  const page = document.body.dataset.page;
  if (page === 'home') renderHome();
  else if (page === 'letter') renderLetter();
  else if (page === 'review') renderReview();
  else if (page === 'record') renderRecord();
}

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-audio]');
  if (!btn) return;
  e.preventDefault();
  if (btn.classList.contains('is-soon')) { toast(t('letter.audioSoon')); return; }
  playAudio(btn.dataset.audio, btn);
});

(async function init(){
  const qp = new URLSearchParams(location.search).get('lang');
  if (qp === 'ar' || qp === 'en'){ state.lang = qp; localStorage.setItem('coptic.lang', qp); }
  try {
    const res = await fetch('letters.json', {cache: 'no-cache'});
    state.data = await res.json();
  } catch (e) {
    root.innerHTML = '<p class="empty">letters.json</p>';
    return;
  }
  render();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
