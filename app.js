// Rozana: daily Hindi and Gujarati. Plain script, no build step.
{
const C = window.BH;
const app = document.getElementById('app');
const DAY = 864e5;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const use = n => (window.claude && window.claude.use) ? window.claude.use(n).catch(() => null) : Promise.resolve(null);
const pad2 = n => String(n).padStart(2, '0');
const dayKey = (t = new Date()) => t.getFullYear() + '-' + pad2(t.getMonth() + 1) + '-' + pad2(t.getDate());
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const LANG = {hi: {name: 'Hindi', word: 'हिन्दी', code: 'hi'}, gu: {name: 'Gujarati', word: 'ગુજરાતી', code: 'gu'}};
const other = l => l === 'hi' ? 'gu' : 'hi';

function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.append(t); setTimeout(() => t.remove(), 3200);
}

// ---------- content registry ----------
const ITEMS = {};
const UNITS = {};
function buildRegistry() {
  for (const lang of ['hi', 'gu']) C[lang].units.forEach((u, ui) => registerUnit(lang, u, ui, false));
  C.hi.writing.forEach((w, i) => { ITEMS['hi-w' + i] = {id: 'hi-w' + i, lang: 'hi', t: w[0], tr: w[1], en: w[2], focus: w[3], kind: 'write'}; });
  C.gu.script.forEach((L, li) => {
    L.items = L.letters.map((r, i) => ({id: 'gu-s' + li + '-' + i, lang: 'gu', t: r[0], dev: r[1], sound: r[2], ex: r[3], extr: r[4], exen: r[5], kind: 'letter', lesson: li}));
    for (const x of L.items) ITEMS[x.id] = x;
  });
  buildPatterns();
  buildAlphabet();
  buildAddons();
  C.gu.words.forEach((w, i) => { ITEMS['gu-k' + i] = {id: 'gu-k' + i, lang: 'gu', t: w[0], tr: w[1], en: w[3], get note() { return myLangs().includes('hi') && ((S.profile.level || {}).hi ?? 0) >= 0 ? 'Hindi twin: ' + w[2] : ''; }, kind: 'word'}; });
}
// Hand-written units are hi-u1, hi-u2…; units Claude drafts from the syllabus are hi-d11, hi-d12….
// Beginner units added in front later are hi-a1, hi-a2… (C.hi.early of them), so older ids and saved progress still fit.
const early = lang => C[lang].early || 0;
const draftKey = (lang, idx) => lang + '_' + (idx - early(lang));
function registerUnit(lang, u, ui, drafted) {
  if (drafted) { u = JSON.parse(JSON.stringify(u)); C[lang].units[ui] = u; }
  u.id = ui < early(lang) ? lang + '-a' + (ui + 1) : lang + (drafted ? '-d' : '-u') + (ui + 1 - early(lang)); u.lang = lang; u.index = ui;
  u.lines = u.dialogue.map((l, i) => ({id: u.id + '-d' + i, lang, who: l[0], t: l[1], tr: l[2], en: l[3], kind: 'line', unit: u.id}));
  u.cards = u.phrases.map((p, i) => ({id: u.id + '-c' + i, lang, t: p[0], tr: p[1], en: p[2], reg: p[3], note: p[4] || '', kind: 'phrase', unit: u.id}));
  for (const x of [...u.lines, ...u.cards]) ITEMS[x.id] = x;
  UNITS[u.id] = u;
  if (drafted && u.pattern) addPattern(lang, {...u.pattern, id: u.id + '-p', unit: u.id, drafted: true});
}
function registerDrafts() {
  // Someone placed partway through the course has drafts with gaps before them, so this list can have holes.
  for (const key of Object.keys(S.drafts)) {
    const [lang, k] = key.split('_'), i = +k + (C[lang] ? early(lang) : 0);
    if (C[lang] && i < C[lang].syllabus.length && !C[lang].units[i]) registerUnit(lang, S.drafts[key], i, true);
  }
}

// ---------- state + storage ----------
const S = {profile: null, cards: {}, reviews: {}, drafts: {}, stories: {}, mode: 'local', uid: null};
const defProfile = () => ({v: 2, setup: false, langs: ['hi', 'gu'], likes: [], want: null, mins: 10, startAt: {hi: 0, gu: 0}, placed: {hi: false, gu: false}, known: [], pos: {hi: {u: 0, c: 0}, gu: {u: 0, c: 0}}, script: 0, writeNext: 0, lastLang: null, days: [], rate: 0.9, engine: 'claude', sessions: {hi: 0, gu: 0}, abc: {hi: 0, gu: 0}, lis: {hi: {lvl: 3, min: 0}, gu: {lvl: 1, min: 0}, log: []}});
const LKEY = 'rozana:v1';
// Version 2 put beginner units in front of the Hindi course, so saved Hindi positions move along by that many.
function migrate() {
  const p = S.profile;
  if (p.v >= 2) return;
  if (p.placed.hi || p.pos.hi.u > 0) { p.pos = {...p.pos, hi: {...p.pos.hi, u: p.pos.hi.u + early('hi')}}; p.startAt = {...p.startAt, hi: early('hi')}; }
  if (p.placed.hi || p.placed.gu || p.days.length) p.setup = true;
  p.v = 2;
}
const myLangs = () => S.profile.langs && S.profile.langs.length ? S.profile.langs : ['hi', 'gu'];
// The language for the next day: the other one, or the same one for people learning only one.
const nextLang = l => myLangs().length > 1 ? other(l) : myLangs()[0];
const wants = k => !S.profile.want || S.profile.want.includes(k);
const canRead = l => !(S.profile.reads && S.profile.reads[l] === false);
// Help under a line for people who can't read its script yet: the other script if they read that one, and English letters.
const readHelp = (t, tr, lang) => canRead(lang) ? '' : `${lang === 'hi' && S.profile.reads.gu ? `<div class="gu mute" lang="gu" style="font-size:22px">${esc(toGu(t))}</div>` : ''}${tr ? `<div class="tr">${esc(tr)}</div>` : ''}`;
const langTabs = (lang, name = l => LANG[l].name) => myLangs().length < 2 ? '' : `<div class="tabs" role="group" aria-label="Language">${myLangs().map(l => `<button data-l="${l}" aria-pressed="${l === lang}">${name(l)}</button>`).join('')}</div>`;

const store = {
  db: null, col: null, pending: new Map(), busy: false,
  async init() {
    const [db, user] = await Promise.all([use('db'), use('user')]);
    let uid = null;
    try { uid = user ? await user.id() : null; } catch {}
    if (db && uid) {
      this.db = db; S.uid = uid;
      this.col = db.collection('data/users/' + uid);
      try {
        const snap = await Promise.race([this.col.get(), sleep(10000).then(() => { throw {code: 'timeout'}; })]);
        for (const d of snap.docs) {
          if (!d.exists) continue;
          const v = d.data();
          if (d.id === 'profile') S.profile = {...defProfile(), v: 1, ...JSON.parse(JSON.stringify(v))};
          else if (d.id.startsWith('c_')) S.cards[d.id.slice(2)] = {...v};
          else if (d.id.startsWith('s_')) { try { S.stories[d.id.slice(2)] = JSON.parse(v.json); } catch {} }
          else if (d.id.startsWith('u_')) { try { S.drafts[d.id.slice(2)] = JSON.parse(v.json); } catch {} }
        }
        S.mode = 'sync';
      } catch (e) {
        console.warn('db read failed', e);
        this.col = null; S.mode = 'offline';
      }
      this.watchReviews();
    }
    if (S.mode !== 'sync') {
      try {
        const raw = JSON.parse(localStorage.getItem(LKEY) || 'null');
        if (raw) { S.profile = {...defProfile(), v: 1, ...raw.profile}; S.cards = raw.cards || {}; S.drafts = raw.drafts || {}; S.stories = raw.stories || {}; }
      } catch {}
      if (!this.db) this.loadLocalReviews();
    }
    if (!S.profile) S.profile = defProfile();
    migrate();
  },
  saveLocal() {
    if (S.mode === 'sync') return;
    try { localStorage.setItem(LKEY, JSON.stringify({profile: S.profile, cards: S.cards, drafts: S.drafts, stories: S.stories})); } catch {}
  },
  put(docId, data) {
    if (S.mode !== 'sync') { this.saveLocal(); return; }
    this.pending.set(docId, data); this.flush();
  },
  saveProfile() { this.put('profile', JSON.parse(JSON.stringify(S.profile))); },
  saveCard(id) { this.put('c_' + id, S.cards[id]); },
  saveStory(id) { this.put('s_' + id, {json: JSON.stringify(S.stories[id])}); },
  saveDraft(key) { this.put('u_' + key, {json: JSON.stringify(S.drafts[key])}); },
  async flush() {
    if (this.busy) return; this.busy = true;
    while (this.pending.size) {
      const [k, v] = this.pending.entries().next().value; this.pending.delete(k);
      for (let tries = 0; tries < 2; tries++) {
        try { await this.col.doc(k).set(v); break; }
        catch (e) {
          if (e && e.code === 'unavailable' && tries === 0) { await sleep(700 + Math.random() * 900); continue; }
          console.warn('save failed', k, e);
          if (e && e.code === 'quota_exceeded') toast('Storage is full: progress could not be saved.');
          break;
        }
      }
    }
    this.busy = false;
  },
  watchReviews() {
    try {
      this.db.collection('reviews').onSnapshot(snap => {
        const m = {};
        for (const d of snap.docs) if (d.exists) m[d.id] = d.data();
        S.reviews = m;
        if (route() === 'family') refreshFamilyBadges();
      }, e => console.warn('reviews', e));
    } catch (e) { console.warn(e); }
  },
  loadLocalReviews() {
    try { S.reviews = JSON.parse(localStorage.getItem('rozana:fam') || '{}'); } catch { S.reviews = {}; }
  },
  async saveReview(id, r) {
    S.reviews[id] = r;
    if (this.db) {
      try { await this.db.collection('reviews').doc(id).set(r); return true; }
      catch (e) { console.warn(e); toast(e && e.code === 'invalid_argument' ? 'You need edit access to save feedback. Use Copy below instead.' : 'Could not save. Try again.'); return false; }
    }
    try { localStorage.setItem('rozana:fam', JSON.stringify(S.reviews)); } catch {}
    return true;
  }
};

// ---------- scheduler (FSRS-4.5) ----------
const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5, FACTOR = 19 / 81;
const clampD = d => Math.min(10, Math.max(1, d));
const D0 = g => clampD(W[4] - (g - 3) * W[5]);
function schedule(c, g, now = Date.now()) {
  let s, d, reps, lapses;
  if (!c || !c.s) { s = W[g - 1]; d = D0(g); reps = 1; lapses = g === 1 ? 1 : 0; }
  else {
    const t = Math.max(0, (now - c.last) / DAY);
    const R = Math.pow(1 + FACTOR * t / c.s, DECAY);
    d = clampD(W[7] * D0(3) + (1 - W[7]) * (c.d - W[6] * (g - 3)));
    if (g === 1) { s = Math.min(c.s, W[11] * Math.pow(c.d, -W[12]) * (Math.pow(c.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R))); lapses = (c.lapses || 0) + 1; }
    else { s = c.s * (1 + Math.exp(W[8]) * (11 - c.d) * Math.pow(c.s, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1)); lapses = c.lapses || 0; }
    reps = (c.reps || 0) + 1;
  }
  s = Math.max(0.1, s);
  let days = g === 1 ? 0 : Math.min(365, Math.max(1, Math.round(s)));
  // Learning steps: a card seen once comes back tomorrow (Easy: in 3 days), and after the second
  // success within 4 days (Easy: 7), before the normal growing gaps take over.
  if (reps === 1 && g > 1) days = Math.min(days, g === 4 ? 3 : 1);
  else if (reps === 2 && g > 1) days = Math.min(days, g === 4 ? 7 : g === 2 ? 2 : 4);
  return {s: +s.toFixed(3), d: +d.toFixed(3), reps, lapses, last: now, due: g === 1 ? now + 10 * 60e3 : now + days * DAY};
}
const fmtIv = ms => ms < 3600e3 ? Math.round(ms / 60e3) + ' min' : ms < 1.5 * DAY ? '1 day' : ms < 45 * DAY ? Math.round(ms / DAY) + ' days' : Math.round(ms / (30 * DAY)) + ' mo';
function grade(id, g) {
  S.cards[id] = schedule(S.cards[id], g);
  store.saveCard(id);
}
function seedKnown(ids) {
  const now = Date.now();
  for (const id of ids) {
    if (S.cards[id]) continue;
    S.cards[id] = {s: +(6 + Math.random() * 10).toFixed(3), d: 5, reps: 1, lapses: 0, last: now, due: now + Math.round(2 + Math.random() * 12) * DAY};
    store.saveCard(id);
  }
}

// ---------- speech ----------
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const SAY = [];
const sayBtn = (text, lang, label = '') => { SAY.push({text, lang}); return `<button class="say" data-say="${SAY.length - 1}" aria-label="Play ${esc(label || 'audio')}">${ICON}${label ? esc(label) : ''}</button>`; };
const speech = {
  t: null, warnedGu: false,
  async init() { this.t = await use('tts'); },
  async say(text, lang) {
    const rate = S.profile.rate || 0.9;
    if (S.profile.engine === 'claude' && this.t) {
      try { await this.t.speak(text, {language: lang, rate}); return; }
      catch (e) {
        if (e && e.code === 'not_granted') this.t = null;
        if (e && (e.code === 'busy' || e.code === 'rate_limited')) { toast('Voice is busy, try again in a moment.'); return; }
      }
    }
    this.device(text, lang, rate);
  },
  device(text, lang, rate) {
    const ss = window.speechSynthesis;
    if (!ss) { toast('No voice is available on this device.'); return; }
    ss.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'hi' ? 'hi-IN' : 'gu-IN';
    const v = ss.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(lang));
    if (v) u.voice = v;
    else if (lang === 'gu' && !this.warnedGu) { this.warnedGu = true; toast('This device has no Gujarati voice. Try the Claude voice in Settings.'); }
    u.rate = rate; ss.speak(u);
  },
  async sayLines(lines, lang) {
    const rate = S.profile.rate || 0.9;
    if (S.profile.engine === 'claude' && this.t) {
      try { await this.t.speak(lines.map(l => ({text: l, language: lang})), {rate}); return; } catch {}
    }
    for (const l of lines) { this.device(l, lang, rate); await new Promise(r => { const iv = setInterval(() => { if (!speechSynthesis.speaking) { clearInterval(iv); r(); } }, 200); }); }
  }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (!b) return;
  const s = SAY[+b.dataset.say]; if (!s) return;
  b.classList.add('on'); speech.say(s.text, s.lang).finally(() => b.classList.remove('on'));
});

// ---------- Claude ----------
const ai = {s: null, img: false, async init() { this.s = await use('sample'); try { this.img = !!(this.s && (await this.s.limits()).images); } catch { this.img = false; } }};
async function askJSON(prompt) {
  const v = await ai.s.json(prompt);
  return typeof v === 'string' ? JSON.parse(v) : v;
}
async function moreExamples(item, out, btn) {
  if (!ai.s) return;
  btn.disabled = true; out.hidden = false; out.textContent = 'Generating examples…';
  const L = LANG[item.lang].name;
  const prompt = `You are a native ${L} speaker helping a learner sound natural, not textbook-formal. The phrase: "${item.t}" (${item.tr}), meaning "${item.en}", register: ${item.reg}. ${item.note ? 'Teacher note: ' + item.note : ''}
Give 3 short example sentences that people actually say in everyday spoken ${L}, using this phrase or its pattern. Match the register. Mix in English words only where natives normally do. Write ${L} in ${item.lang === 'hi' ? 'Devanagari' : 'Gujarati'} script.
Return only JSON: {"examples":[{"t":"sentence in script","tr":"simple romanization","en":"natural English"}]}`;
  try {
    const r = await askJSON(prompt);
    const ex = (r && r.examples || []).slice(0, 3);
    out.innerHTML = ex.map(x => `<div class="line">${sayBtn(String(x.t || ''), item.lang)}<div class="t">${esc(x.t)}</div><div class="tr">${esc(x.tr)}</div><div class="en">${esc(x.en)}</div></div>`).join('') + '<p class="small mute">Written by Claude: double-check with family.</p>';
    out.classList.add('lines');
  } catch (e) {
    out.textContent = e && e.code === 'rate_limited' ? 'Busy right now. Try again later.' : 'Could not get examples right now.';
  }
  btn.disabled = false;
}
async function checkWriting(item, pad, out, btn) {
  if (!ai.s || !ai.img) return;
  if (pad.empty()) { toast('Write something first.'); return; }
  btn.disabled = true; out.hidden = false; out.textContent = 'Checking…';
  const L = LANG[item.lang].name;
  const target = item.t;
  const prompt = `A learner practising ${L} handwriting with a finger or mouse on a touchscreen was asked to write "${target}"${item.tr ? ` (${item.tr})` : ''}${item.en ? `, meaning "${item.en}"` : ''}. The image shows their writing, cropped and redrawn with thick even lines.
Your job is to encourage. Finger writing is always shaky, so assume they meant to write "${target}" and ask one question: if a native reader were told which word this is meant to be, would they agree these are the right letters in the right order? If yes, the verdict is CORRECT, even when lines wobble, letters are uneven or oddly sized, curves are too big or small, letters touch or have gaps, or ${item.lang === 'gu' ? 'a stray top line appears' : 'the top line (shirorekha) is missing, broken or crooked'}.
Say CLOSE only for a real script mistake: one letter clearly replaced by a DIFFERENT letter, a letter, vowel sign or half letter missing, or a vowel sign on the wrong side. Say NOT YET only if most of the word is missing or unreadable. When unsure, choose the kinder verdict.
Reply in two lines. Line 1: just CORRECT, CLOSE or NOT YET. Line 2: for CLOSE or NOT YET, name the one letter to fix and how (for example "The ि sign goes before the letter, on the left"). For CORRECT, one short friendly tip about how a letter is built or the order of its strokes, starting with "Tip:". Never mention neatness, straightness, size or proportions.`;
  try {
    const blob = await pad.blob();
    const r = await ai.s(prompt, {images: [blob]});
    const t = String(r.text || '').trim(), m = t.match(/^\W*(CORRECT|CLOSE|NOT YET)\W*/i);
    const v = m ? m[1].toUpperCase() : '';
    const [label, cls] = v === 'CORRECT' ? ['Looks right ✓', 'ok'] : v === 'CLOSE' ? ['Nearly there', 'mid'] : v ? ['Not yet', 'bad'] : ['', ''];
    out.innerHTML = `${label ? `<b class="verdict ${cls}">${label}</b> ` : ''}${esc(m ? t.slice(m[0].length) : t)}`;
  } catch (e) {
    out.textContent = e && e.code === 'rate_limited' ? 'Busy right now. Try again later.' : 'Could not check right now.';
  }
  btn.disabled = false;
}
async function explainWriting(item, out, btn) {
  if (!ai.s) return;
  btn.disabled = true; out.hidden = false; out.textContent = 'Breaking it down…';
  const L = LANG[item.lang].name;
  try {
    const r = await askJSON(`Explain to a learner how to write "${item.t}" in ${scriptName(item.lang)}${item.lang === 'gu' ? ' (they already read Devanagari, so compare each Gujarati character with its Devanagari twin)' : ''}. Focus on which characters it is made of, how and why they combine, and stroke order. Keep every step short.
Return only JSON: {"parts":[{"c":"one character, half letter or vowel sign","name":"its name and sound, e.g. क (ka)","strokes":"stroke order in 2-4 short steps"}],"combine":"how the parts join: half letters or conjuncts, where vowel signs go, ${item.lang === 'gu' ? 'no top line' : 'the top line drawn last across the word'}","trick":"one memory trick or pattern"}`);
    const parts = Array.isArray(r && r.parts) ? r.parts.slice(0, 8) : [];
    out.innerHTML = `${parts.map(x => `<div class="row" style="align-items:flex-start;flex-wrap:nowrap"><span class="big" lang="${item.lang}" style="font-size:34px;min-width:52px">${esc(x.c)}</span><div><b>${esc(x.name)}</b><div class="small">${esc(x.strokes)}</div></div></div>`).join('')}
      ${r.combine ? `<p class="small"><b>Putting it together:</b> ${esc(r.combine)}</p>` : ''}${r.trick ? `<p class="small"><b>Trick:</b> ${esc(r.trick)}</p>` : ''}<p class="small mute">Explained by Claude.</p>`;
  } catch (e) { out.textContent = e && e.code === 'rate_limited' ? 'Busy right now. Try again later.' : 'Could not explain right now.'; }
  btn.disabled = false;
}

// ---------- speaking or typing answers ----------
const dict = {
  d: null, target: null, base: '', btn: null, noLang: new Set(),
  async init() {
    this.d = await use('dictation');
    if (!this.d) return;
    this.d.onPartial(({text}) => { if (this.target) this.target.value = (this.base + text).trimStart(); });
    this.d.onFinal(({text}) => { if (!this.target) return; this.base = (this.base + text).trimStart(); this.target.value = this.base; });
    this.d.onState(({state, reason}) => {
      const on = state !== 'idle';
      if (this.btn && this.btn.isConnected) { this.btn.classList.toggle('on', on); this.btn.textContent = on ? 'Stop' : 'Speak'; }
      if (!on && reason === 'not_granted') { this.d = null; if (this.btn) this.btn.hidden = true; }
      if (!on && reason === 'rate_limited') toast('Speech is busy. Try again in a moment.');
    });
  },
  stop() { if (this.d && this.d.active()) this.d.stop().catch(() => {}); this.target = null; }
};
function bindMic(btn, input, lang) {
  if (!dict.d) { btn.hidden = true; return; }
  btn.hidden = false;
  btn.onclick = () => {
    if (dict.d.active()) { dict.d.stop().catch(() => {}); return; }
    dict.target = input; dict.btn = btn; dict.base = input.value ? input.value + ' ' : '';
    const opts = lang && !dict.noLang.has(lang) ? {language: lang} : {};
    dict.d.start(opts).catch(e => {
      const c = e && e.code;
      if (c === 'not_granted') btn.hidden = true;
      else if (c === 'unavailable' && opts.language) { dict.noLang.add(lang); toast(`Speaking in ${LANG[lang].name} isn't available here. Tap Speak again to dictate in English letters.`); }
      else if (c === 'rate_limited') toast('Speech is busy. Try again in a moment.');
    });
  };
}
function answerBox(placeholder) {
  return `<div class="answer">
    <div class="ansrow"><input type="text" id="ansIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder)}" aria-label="Your answer"><button class="btn ghost" id="mic" hidden>Speak</button></div>
    <div class="row" id="ansBtns"><button class="btn big" id="check">Check</button><button class="btn ghost" id="easier">Give me choices</button><button class="btn ghost" id="show">Just show me</button></div>
    <div id="choices" class="opts" hidden></div></div>
    <div id="judge" class="ai" hidden></div>`;
}
const STOP = new Set(['the', 'an', 'is', 'it', 'to', 'of', 'you', 'me', 'my', 'and', 'or', 'do', 'be', 'are', 'am', 'so', 'just', 'some']);
function localJudge(answer, target) {
  const norm = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
  const a = new Set(norm(answer)), t = norm(target);
  if (!t.length) return 'close';
  const hit = t.filter(w => a.has(w)).length / t.length;
  return hit >= 0.6 ? 'correct' : hit >= 0.3 ? 'close' : 'wrong';
}
const scriptName = l => l === 'hi' ? 'Devanagari' : 'Gujarati script';
async function judgeAnswer(kind, it, answer, shown) {
  const L = LANG[it.lang].name;
  if (ai.s) {
    const prompt = kind === 'meaning'
      ? `You are checking a ${L} learner's understanding. They ${shown.heard ? 'heard' : 'read'}: "${shown.t}" (${shown.tr}). It means: "${shown.en}". Their answer, typed or dictated, possibly loose or casual: "${answer}".
Verdict: "correct" if they clearly understood (any wording counts), "close" if they got the gist but missed or changed a meaningful part, "wrong" otherwise. Feedback: one short, kind, specific sentence; name the nuance they missed, if any. Return only JSON: {"verdict":"correct|close|wrong","feedback":"..."}`
      : `You are checking a ${L} learner's speaking. They had to say, in natural everyday ${L}: "${it.en}"${it.reg ? ` (register: ${it.reg})` : ''}. One model answer: "${it.t}" (${it.tr}). Their answer, typed in ${scriptName(it.lang)} or English letters, or from speech recognition with spelling mistakes: "${answer}".
Judge it like a friendly native speaker. "correct" if a native would accept it as a natural way to say this (other wordings are fine; ignore spelling and romanization differences), "close" if understandable but with a grammar slip or unnatural wording, "wrong" if the meaning is off. Feedback: one or two short sentences. If close or wrong, give the most natural fix of THEIR sentence. Return only JSON: {"verdict":"correct|close|wrong","feedback":"...","fix":{"t":"in ${scriptName(it.lang)}","tr":"romanization"}}`;
    try { const r = await askJSON(prompt); if (r && r.verdict) return r; }
    catch (e) { if (e && e.code === 'rate_limited') toast('Busy right now, so this was checked more simply.'); }
  }
  const v = localJudge(answer, kind === 'meaning' ? shown.en : it.tr);
  return {verdict: v, feedback: v === 'correct' ? 'Looks right.' : 'Compare with the answer below.'};
}
// Wrong choices that are hard to rule out at a glance: about the same length as the right answer,
// and with Claude, the same sentence with one key detail changed (who, when, negation, object).
function localDistractors(it, meaning, right, n = 3) {
  const val = x => meaning ? x.en : x.t;
  const seen = new Set([right.toLowerCase()]);
  const pool = Object.values(ITEMS).filter(x => x.lang === it.lang && (it.kind === 'word' ? x.kind === 'word' : x.kind === 'phrase' || x.kind === 'line') && x.id !== it.id && val(x));
  const L = right.length;
  const scored = pool.map(x => ({v: val(x), s: Math.abs(val(x).length - L) / L + Math.random() * 0.25 - (x.unit === it.unit ? 0.1 : 0)})).sort((a, b) => a.s - b.s);
  const out = [];
  for (const x of scored) { const k = x.v.toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(x.v); } if (out.length >= n) break; }
  return out;
}
async function makeChoices(it, shown, meaning, right, v) {
  if (v && Array.isArray(v.wrong) && v.wrong.length >= 2) return v.wrong.slice(0, 3);
  if (ai.s && it.kind !== 'word') {
    const L = LANG[it.lang].name;
    const prompt = meaning
      ? `A ${L} learner sees "${shown.t}" (${shown.tr}), which means "${right}". Write 3 WRONG English meanings for a multiple-choice question. Each must be about the same length and style as "${right}", look just as plausible, and differ from it in exactly one important detail (a different person, time, place, object, or a negation), so the learner has to really understand the ${L} to choose. Return only JSON: {"wrong":["...","...","..."]}`
      : `A ${L} learner must pick the natural ${L} for "${it.en}". The right answer is "${right}". Write 3 WRONG answers in ${scriptName(it.lang)} for a multiple-choice question: each about the same length as the right one and built from similar words, but with one real mistake or a changed meaning (wrong verb ending or gender, wrong person, wrong tense, wrong little word like को / से / ने, or a different meaning). Return only JSON: {"wrong":["...","...","..."]}`;
    try {
      const r = await Promise.race([askJSON(prompt), sleep(8000).then(() => null)]);
      const w = r && Array.isArray(r.wrong) ? r.wrong.map(String).filter(x => x.trim() && x.trim() !== right.trim()) : [];
      if (w.length >= 2) return [...new Set(w)].slice(0, 3);
    } catch {}
  }
  return localDistractors(it, meaning, right);
}
async function makeVariation(it) {
  const L = LANG[it.lang].name;
  const r = await askJSON(`Write one new, short sentence in everyday spoken ${L} that uses this phrase or its pattern: "${it.t}" (${it.tr}) = "${it.en}". Put it in a different situation from the original: the kind of thing people really say to family or friends. Under 12 words, natural, English loanwords only where natives use them. Script: ${scriptName(it.lang)}. Also give 3 wrong English meanings for a multiple-choice option: each the same length and style as the real meaning, but with one important detail changed (person, time, place, object or negation). Return only JSON: {"t":"sentence","tr":"simple romanization","en":"natural English meaning","wrong":["...","...","..."]}`);
  if (!r || !r.t || !r.en) throw new Error('bad');
  return {t: String(r.t), tr: String(r.tr || ''), en: String(r.en), wrong: Array.isArray(r.wrong) ? r.wrong.map(String).filter(x => x.trim() && x !== r.en) : []};
}
const VERDICT = {correct: ['Right!', 'ok', 3], close: ['Almost', 'mid', 2], wrong: ['Not quite', 'bad', 1]};
function suggestGrade(g) {
  app.querySelectorAll('[data-g]').forEach(b => b.classList.toggle('sug', +b.dataset.g === g));
  const h = document.getElementById('grSug');
  if (h) h.textContent = g ? `Suggested: ${['Forgot', 'Hard', 'Got it', 'Easy'][g - 1]}. You can pick another.` : '';
}
function renderRecall(st, it, L) {
  const m = st.mode;
  const v = m === 'variation' ? st.v : null;
  const shown = v ? {...v, heard: false} : {t: it.t, tr: it.tr, en: it.en, heard: m === 'listen'};
  const meaning = m !== 'produce';
  const noMic = !dict.d;
  let front = '', prompt = '';
  if (m === 'recognize') { front = `<div class="big" lang="${it.lang}">${esc(it.t)}</div>${readHelp(it.t, it.tr, it.lang)}`; prompt = 'What does this mean? Say or type it in English.'; }
  else if (m === 'listen') { front = `<div>${sayBtn(it.t, it.lang, 'Play')}</div>`; prompt = 'Listen. What does it mean? Say or type it in English.'; }
  else if (m === 'variation') { front = `<div class="row">${sayBtn(v.t, it.lang)}</div><div class="big" lang="${it.lang}">${esc(v.t)}</div>${readHelp(v.t, v.tr, it.lang)}`; prompt = `A new sentence using “${esc(it.t)}”. What does it mean?`; }
  else { front = `<div class="en" style="font-size:26px">${esc(it.en)}</div><div>${regTag(it.reg)}</div>`; prompt = `Say it in ${L.name}. Speak, or type in ${scriptName(it.lang)} or English letters.`; }
  const ph = meaning ? (noMic ? "Type the meaning (or use your keyboard's mic)" : 'Type the meaning, or tap Speak') : (noMic ? `Type it in ${L.name} (or use your keyboard's mic)` : `Type it in ${L.name}, or tap Speak`);
  const back = `${v ? `<div class="row">${sayBtn(v.t, it.lang)}<span class="big" lang="${it.lang}" style="font-size:28px">${esc(v.t)}</span></div><div class="tr">${esc(v.tr)}</div><div class="en">${esc(v.en)}</div><p class="small mute">Built on the phrase you learned:</p>` : ''}
    ${m !== 'recognize' || v ? `<div class="big" lang="${it.lang}" ${v ? 'style="font-size:26px"' : ''}>${esc(it.t)}</div>` : ''}<div class="row">${sayBtn(it.t, it.lang)}${regTag(it.reg)}</div><div class="tr">${esc(it.tr)}</div><div class="en">${esc(it.en)}</div>${it.note ? `<div class="note small">${esc(it.note)}</div>` : ''}${famHTML(it.id)}
    ${ai.s ? '<div><button class="btn ghost" id="more">More examples</button></div><div class="ai" id="moreOut" hidden></div>' : ''}`;
  const html = `<div class="kicker">${st.first ? 'Quick check' : v ? 'Review · new sentence' : 'Review'}</div>${front}<p class="mute">${prompt}</p>
    <div id="ansWrap">${answerBox(ph)}</div>
    <div id="back" hidden>${back}</div>
    <div id="gr" hidden>${gradeRow(it.id)}</div>`;
  const bind = () => {
    const input = document.getElementById('ansIn');
    bindMic(document.getElementById('mic'), input, meaning ? null : it.lang);
    const reveal = g => {
      dict.stop();
      document.getElementById('ansBtns').hidden = true;
      document.getElementById('back').hidden = false; document.getElementById('gr').hidden = false;
      input.disabled = true; document.getElementById('mic').hidden = true;
      suggestGrade(g);
      if (!meaning) speech.say(it.t, it.lang);
    };
    const check = async () => {
      const ans = input.value.trim();
      if (!ans) { toast('Say or type an answer first, or tap "Give me choices".'); input.focus(); return; }
      const cb = document.getElementById('check'); cb.disabled = true; cb.textContent = 'Checking…';
      const r = await judgeAnswer(meaning ? 'meaning' : 'produce', it, ans, shown);
      const [label, cls, g] = VERDICT[r.verdict] || VERDICT.close;
      const j = document.getElementById('judge'); j.hidden = false;
      const fix = r.fix && r.fix.t && r.verdict !== 'correct' ? `<div class="row">${sayBtn(String(r.fix.t), it.lang)}<span class="big" lang="${it.lang}" style="font-size:24px">${esc(r.fix.t)}</span><span class="tr">${esc(r.fix.tr || '')}</span></div>` : '';
      j.innerHTML = `<b class="verdict ${cls}">${label}</b> ${esc(r.feedback || '')}${fix}`;
      reveal(g);
    };
    document.getElementById('check').onclick = check;
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    document.getElementById('show').onclick = () => reveal(0);
    document.getElementById('easier').onclick = async () => {
      dict.stop();
      const box = document.getElementById('choices');
      const right = meaning ? shown.en : it.t;
      box.hidden = false; document.getElementById('ansBtns').hidden = true;
      box.innerHTML = '<p class="small mute">Making choices…</p>';
      const wrong = await makeChoices(it, shown, meaning, right, v);
      const opts = shuffle([right, ...wrong]);
      box.innerHTML = opts.map((o, i) => `<button data-c="${i}" ${meaning ? '' : `lang="${it.lang}" style="font-size:24px"`}>${esc(o)}</button>`).join('');
      box.hidden = false; document.getElementById('ansBtns').hidden = true;
      box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
        const ok = opts[+b.dataset.c] === right;
        box.querySelectorAll('[data-c]').forEach(x => { x.disabled = true; if (opts[+x.dataset.c] === right) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        reveal(ok ? 2 : 1);
      });
    };
    const mb = document.getElementById('more');
    if (mb) mb.onclick = () => moreExamples(it, document.getElementById('moreOut'), mb);
    bindGrades(it.id, st.first);
    if (m === 'listen') speech.say(it.t, it.lang);
  };
  return {html, bind};
}

// ---------- make your own sentences ----------
function learnedPhrases(lang) { return Object.keys(S.cards).filter(id => ITEMS[id] && ITEMS[id].lang === lang && ITEMS[id].kind === 'phrase').map(id => ITEMS[id]); }
async function makeChallenge(lang) {
  const L = LANG[lang].name;
  let pool = shuffle(learnedPhrases(lang)).slice(0, 8);
  if (pool.length < 4) pool = C[lang].units[0].cards.concat(C[lang].units[1] ? C[lang].units[1].cards : []).slice(0, 8);
  const seed = ['family dinner', 'a friend\'s birthday', 'school or homework', 'cricket', 'a phone call', 'shopping', 'travel or a trip', 'a cousin visiting', 'food', 'weekend plans', 'something that went wrong', 'giving advice'][Math.floor(Math.random() * 12)];
  const r = await askJSON(`You design speaking practice for a teenager learning natural, everyday ${L}. Their goal is real conversations with family and friends, not textbook sentences. Phrases and patterns they have learned:
${pool.map(p => `- ${p.t} (${p.tr}) = ${p.en}`).join('\n')}
Create ONE short real-life situation about ${seed} that makes them build their OWN sentence (one or two sentences) combining at least two of these patterns, plus a new detail they have to express. Don't give the ${L} answer. Return only JSON: {"situation":"1-2 sentences in English addressed to the learner, ending with what they should say","to":"who they are talking to, e.g. friend, Nani, shopkeeper","hints":["2 or 3 short pattern hints, each in ${scriptName(lang)} with romanization in brackets"]}`);
  if (!r || !r.situation) throw new Error('bad');
  return {situation: String(r.situation), to: String(r.to || ''), hints: (Array.isArray(r.hints) ? r.hints : []).slice(0, 3).map(String)};
}
async function judgeSentence(lang, ch, answer) {
  const L = LANG[lang].name;
  return askJSON(`A teenager learning natural spoken ${L} was given this situation: "${ch.situation}" (talking to: ${ch.to || 'someone'}). They answered, typed in ${scriptName(lang)} or English letters, or dictated (ignore spelling and romanization differences): "${answer}".
Reply as a warm native speaker. verdict: "great" if natural (a native might say exactly this), "good" if understandable with small slips, "try again" if the meaning is unclear or wrong. feedback: at most 2 short English sentences naming the specific fix. natural: how a native would most naturally say what THEY meant, keeping their idea, in the right register for who they are talking to. also: one other common way people say it. Return only JSON: {"verdict":"great|good|try again","feedback":"...","natural":{"t":"in ${scriptName(lang)}","tr":"romanization","en":"English"},"also":{"t":"in ${scriptName(lang)}","tr":"romanization"}}`);
}
function challengeHTML(lang, ch, nextLabel) {
  return `<div class="kicker">Make your own sentence</div>
    <p class="en" style="font-size:22px">${esc(ch.situation)}</p>
    ${ch.to ? `<p class="small mute">Talking to: ${esc(ch.to)}</p>` : ''}
    ${ch.hints.length ? `<details><summary class="small">Hints</summary><ul>${ch.hints.map(h => `<li class="${lang}" lang="${lang}">${esc(h)}</li>`).join('')}</ul></details>` : ''}
    <div class="ansrow"><input type="text" id="ansIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${dict.d ? `Tap Speak, or type in ${LANG[lang].name}` : `Type in ${LANG[lang].name} (or use your keyboard's mic)`}" aria-label="Your sentence"><button class="btn ghost" id="mic" hidden>Speak</button></div>
    <p class="small mute">${scriptName(lang)} or English letters are both fine.</p>
    <div class="row"><button class="btn big" id="check">Check my sentence</button><button class="btn ghost" id="nx">${esc(nextLabel)}</button></div>
    <div id="judge" class="ai" hidden></div>`;
}
function bindChallenge(lang, ch, onNext) {
  const input = document.getElementById('ansIn');
  bindMic(document.getElementById('mic'), input, lang);
  document.getElementById('nx').onclick = () => { dict.stop(); onNext(); };
  const check = async () => {
    const ans = input.value.trim();
    if (!ans) { toast('Say or type your sentence first.'); input.focus(); return; }
    dict.stop();
    const cb = document.getElementById('check'); cb.disabled = true; cb.textContent = 'Checking…';
    const j = document.getElementById('judge');
    try {
      const r = await judgeSentence(lang, ch, ans);
      const cls = r.verdict === 'great' ? 'ok' : r.verdict === 'good' ? 'mid' : 'bad';
      const n = r.natural || {}, a = r.also || {};
      j.innerHTML = `<b class="verdict ${cls}">${esc(r.verdict === 'great' ? 'Great!' : r.verdict === 'good' ? 'Good' : 'Try again')}</b> ${esc(r.feedback || '')}
        ${n.t ? `<p class="small mute" style="margin-bottom:0">A native would say:</p><div class="row">${sayBtn(String(n.t), lang)}<span class="big" lang="${lang}" style="font-size:26px">${esc(n.t)}</span></div><div class="tr">${esc(n.tr || '')}</div><div>${esc(n.en || '')}</div>` : ''}
        ${a.t ? `<p class="small mute" style="margin-bottom:0">Also common:</p><div class="row">${sayBtn(String(a.t), lang)}<span lang="${lang}" style="font-size:20px">${esc(a.t)}</span><span class="tr">${esc(a.tr || '')}</span></div>` : ''}
        <p class="small mute">Corrections by Claude. Ask family if something sounds off.</p>`;
    } catch (e) {
      j.textContent = e && e.code === 'rate_limited' ? 'Busy right now. Try again in a minute.' : 'Could not check right now.';
    }
    j.hidden = false; cb.disabled = false; cb.textContent = 'Check again';
  };
  document.getElementById('check').onclick = check;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
}
// ---------- sentence ladder: word order → translate → free situations ----------
const splitWords = t => String(t).replace(/[।.!?,…]/g, ' ').split(/\s+/).filter(Boolean);
function sentenceLevel(lang) {
  const n = learnedPhrases(lang).length;
  // People who already speak some start higher up the ladder.
  return n < 6 ? 0 : Math.max((S.profile.talk || {})[lang] || 0, n < 30 ? 1 : n < 70 ? 2 : 3);
}
function tileCandidates(lang) {
  let c = learnedPhrases(lang).filter(p => splitWords(p.t).length >= 3);
  if (c.length < 3) c = C[lang].units.slice(0, 2).flatMap(u => u.cards).filter(p => splitWords(p.t).length >= 3);
  return c;
}
const ORDER_TIP = {
  hi: 'Pattern: Hindi usually goes who → when/where → what → verb, and the verb comes last. Little words like को, में, से, ने come right after the word they belong to (घर में = in the house).',
  gu: 'Pattern: Gujarati also puts the verb last, with છે / છું / છો at the very end. Endings like માં (in) and ને (to) join onto the word (ઘરમાં = in the house).'
};
function tilesHTML(it) {
  return `<div class="kicker">Build the sentence</div>
    <p class="en" style="font-size:22px">${esc(it.en)}</p><div>${regTag(it.reg)}</div>
    <p class="small mute">Tap the words in the right order. Tap a word in your sentence to take it back.</p>
    <div class="tiles ans" id="tAns"></div>
    <div class="tiles" id="tBank"></div>
    <div class="row" id="tBtns"><button class="btn big" id="tCheck">Check</button><button class="btn ghost" id="tClear">Clear</button></div>
    <div id="tOut" class="ai" hidden></div>
    <div class="row"><button class="btn big" id="tNext" hidden>Next</button></div>`;
}
function bindTiles(it, onNext) {
  const words = splitWords(it.t), trw = splitWords(it.tr), showTr = trw.length === words.length;
  const extra = [];
  for (const x of shuffle(Object.values(ITEMS).filter(x => x.lang === it.lang && x.kind === 'phrase' && x.id !== it.id))) {
    const w = splitWords(x.t), r = splitWords(x.tr);
    for (let i = 0; i < w.length && extra.length < 2; i++) if (!words.includes(w[i]) && !extra.some(e => e.w === w[i])) extra.push({w: w[i], tr: r.length === w.length ? r[i] : ''});
    if (extra.length >= 2) break;
  }
  const tiles = shuffle([...words.map((w, i) => ({w, tr: showTr ? trw[i] : ''})), ...extra]).map((t, k) => ({...t, k}));
  const ans = document.getElementById('tAns'), bank = document.getElementById('tBank');
  let chosen = [], done = false;
  const btn = t => `<button class="tile" data-k="${t.k}"><span lang="${it.lang}">${esc(t.w)}</span>${t.tr ? `<small>${esc(t.tr)}</small>` : ''}</button>`;
  const draw = () => {
    ans.innerHTML = chosen.map(k => btn(tiles[k])).join('') || '<span class="small mute">Your sentence goes here</span>';
    bank.innerHTML = tiles.filter(t => !chosen.includes(t.k)).map(btn).join('');
  };
  ans.onclick = e => { const b = e.target.closest('[data-k]'); if (!b || done) return; chosen = chosen.filter(k => k !== +b.dataset.k); draw(); };
  bank.onclick = e => { const b = e.target.closest('[data-k]'); if (!b || done) return; chosen.push(+b.dataset.k); draw(); };
  document.getElementById('tClear').onclick = () => { if (!done) { chosen = []; draw(); } };
  document.getElementById('tCheck').onclick = () => {
    if (!chosen.length) { toast('Tap some words first.'); return; }
    done = true;
    const ok = chosen.map(k => tiles[k].w).join(' ') === words.join(' ');
    const out = document.getElementById('tOut'); out.hidden = false;
    out.innerHTML = `<b class="verdict ${ok ? 'ok' : 'bad'}">${ok ? 'Right!' : 'Not quite.'}</b> ${ok ? '' : 'The natural order is:'}
      <div class="row">${sayBtn(it.t, it.lang)}<span class="big" lang="${it.lang}" style="font-size:26px">${esc(it.t)}</span></div><div class="tr">${esc(it.tr)}</div>
      ${it.note ? `<div class="note small">${esc(it.note)}</div>` : ''}${ok ? '' : `<div class="note small">${esc(ORDER_TIP[it.lang])}</div>`}`;
    speech.say(it.t, it.lang);
    if (!ok) {
      const c = S.cards[it.id]; if (c) { S.cards[it.id] = {...c, due: Math.min(c.due, Date.now() + DAY)}; store.saveCard(it.id); }
      document.getElementById('tBtns').innerHTML = '<button class="btn ghost" id="tRetry">Try again</button>';
      document.getElementById('tRetry').onclick = () => { done = false; chosen = []; out.hidden = true; document.getElementById('tBtns').innerHTML = '<button class="btn big" id="tCheck2">Check</button>'; draw(); bindTilesRecheck(); };
    } else document.getElementById('tBtns').hidden = true;
    const nx = document.getElementById('tNext'); nx.hidden = false; nx.onclick = onNext;
  };
  const bindTilesRecheck = () => {
    document.getElementById('tCheck2').onclick = () => {
      if (!chosen.length) { toast('Tap some words first.'); return; }
      const ok = chosen.map(k => tiles[k].w).join(' ') === words.join(' ');
      done = true;
      const out = document.getElementById('tOut'); out.hidden = false;
      out.innerHTML = `<b class="verdict ${ok ? 'ok' : 'bad'}">${ok ? 'Right this time!' : 'Still not quite.'}</b><div class="row">${sayBtn(it.t, it.lang)}<span class="big" lang="${it.lang}" style="font-size:26px">${esc(it.t)}</span></div><div class="tr">${esc(it.tr)}</div>`;
      document.getElementById('tBtns').hidden = true;
    };
  };
  draw();
}
async function makeTranslate(lang) {
  const L = LANG[lang].name;
  let pool = learnedPhrases(lang).filter(p => splitWords(p.t).length >= 2);
  if (pool.length < 3) pool = C[lang].units[0].cards;
  const base = pool[Math.floor(Math.random() * pool.length)];
  const r = await askJSON(`A learner of natural, everyday spoken ${L} knows this phrase: "${base.t}" (${base.tr}) = "${base.en}". Make ONE short English sentence (8 words at most) for them to translate into ${L}. Change exactly ONE thing about the phrase: the person (I → she, you → they), the object, the time, or make it negative. Use only the phrase's grammar plus that one change, and keep it natural, the way people really talk. Return only JSON: {"en":"English sentence","t":"answer in ${scriptName(lang)}","tr":"romanization","change":"what changed, in a few words","tip":"one short grammar pattern for that change, e.g. how the verb ending changes for a woman"}`);
  if (!r || !r.en || !r.t) throw new Error('bad');
  return {base: base.id, en: String(r.en), t: String(r.t), tr: String(r.tr || ''), change: String(r.change || ''), tip: String(r.tip || ''), reg: base.reg, lang, kind: 'gen'};
}
function translateHTML(x) {
  const b = ITEMS[x.base];
  return `<div class="kicker">Translate</div>
    <p class="small mute" style="margin-bottom:0">You know:</p>
    <div class="row">${sayBtn(b.t, b.lang)}<span lang="${b.lang}" style="font-size:24px">${esc(b.t)}</span><span class="tr">${esc(b.tr)} · ${esc(b.en)}</span></div>
    <p class="small mute" style="margin-bottom:0">Now say:</p>
    <p class="en" style="font-size:24px;margin-top:0">${esc(x.en)}</p>
    ${x.change ? `<p class="small">What changed: ${esc(x.change)}</p>` : ''}
    <div class="ansrow"><input type="text" id="ansIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${dict.d ? 'Speak or type' : 'Type'} in ${LANG[x.lang].name}" aria-label="Your translation"><button class="btn ghost" id="mic" hidden>Speak</button></div>
    <p class="small mute">${scriptName(x.lang)} or English letters are both fine.</p>
    <div class="row" id="xBtns"><button class="btn big" id="check">Check</button><button class="btn ghost" id="xTip">Show the pattern</button><button class="btn ghost" id="show">Just show me</button></div>
    <div id="xTipOut" class="note small" hidden>${esc(x.tip)}</div>
    <div id="judge" class="ai" hidden></div>
    <div id="back" hidden><div class="row">${sayBtn(x.t, x.lang)}<span class="big" lang="${x.lang}" style="font-size:28px">${esc(x.t)}</span></div><div class="tr">${esc(x.tr)}</div></div>
    <div class="row"><button class="btn big" id="xNext" hidden>Next</button></div>`;
}
function bindTranslate(x, onNext) {
  const input = document.getElementById('ansIn');
  bindMic(document.getElementById('mic'), input, x.lang);
  const finish = () => {
    dict.stop();
    document.getElementById('xBtns').hidden = true; document.getElementById('back').hidden = false;
    document.getElementById('xTipOut').hidden = !x.tip; input.disabled = true; document.getElementById('mic').hidden = true;
    const nx = document.getElementById('xNext'); nx.hidden = false; nx.onclick = onNext;
    speech.say(x.t, x.lang);
  };
  const check = async () => {
    const a = input.value.trim();
    if (!a) { toast('Say or type your translation first.'); input.focus(); return; }
    const cb = document.getElementById('check'); cb.disabled = true; cb.textContent = 'Checking…';
    const r = await judgeAnswer('produce', x, a);
    const [label, cls] = VERDICT[r.verdict] || VERDICT.close;
    const j = document.getElementById('judge'); j.hidden = false;
    const fix = r.fix && r.fix.t && r.verdict !== 'correct' ? `<div class="row">${sayBtn(String(r.fix.t), x.lang)}<span lang="${x.lang}" style="font-size:22px">${esc(r.fix.t)}</span><span class="tr">${esc(r.fix.tr || '')}</span></div>` : '';
    j.innerHTML = `<b class="verdict ${cls}">${label}</b> ${esc(r.feedback || '')}${fix}`;
    finish();
  };
  document.getElementById('check').onclick = check;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  document.getElementById('xTip').onclick = () => { document.getElementById('xTipOut').hidden = false; };
  document.getElementById('show').onclick = finish;
}

let sp = {lang: null, mode: null, item: null, loading: false};
const SP_MODES = [['tiles', '1. Word order'], ['translate', '2. Translate'], ['free', '3. Free situations']];
function renderSpeak() {
  const lang = sp.lang || override || todayLang().lang;
  document.body.dataset.lang = lang;
  SAY.length = 0;
  const lvl = Math.max(1, sentenceLevel(lang));
  const rec = SP_MODES[Math.min(lvl, 3) - 1][0];
  const mode = sp.mode || rec;
  const head = `<h1>Sentences</h1><p>Build up step by step: first put words in order, then translate small changes to phrases you know, then make your own sentences.</p>
    ${langTabs(lang)}
    <div class="tabs" role="group" aria-label="Level">${SP_MODES.map(([m, l]) => `<button data-m="${m}" aria-pressed="${m === mode}">${l}${m === rec ? ' · for you now' : ''}</button>`).join('')}</div>`;
  const bindHead = () => {
    app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { sp.lang = b.dataset.l; sp.item = null; sp.mode = null; renderSpeak(); });
    app.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { sp.mode = b.dataset.m; sp.item = null; renderSpeak(); });
  };
  const again = () => { sp.item = null; renderSpeak(); window.scrollTo(0, 0); };
  if (mode === 'tiles') {
    if (!sp.item || sp.item.m !== 'tiles' || sp.item.lang !== lang) { const c = tileCandidates(lang); sp.item = {m: 'tiles', lang, id: c[Math.floor(Math.random() * c.length)].id}; }
    app.innerHTML = head + `<section class="stage" style="min-height:0">${tilesHTML(ITEMS[sp.item.id])}</section>`;
    bindHead(); bindTiles(ITEMS[sp.item.id], again); document.getElementById('tNext').textContent = 'Another one';
    return;
  }
  if (!ai.s) { app.innerHTML = head + '<p class="banner">This level needs Claude, which only works when you open Rozana on claude.ai while signed in. Word order works anywhere.</p>'; bindHead(); return; }
  if (!sp.item || sp.item.m !== mode || sp.item.lang !== lang) {
    app.innerHTML = head + '<p class="mute">Generating one…</p>'; bindHead();
    if (!sp.loading) {
      sp.loading = true;
      (mode === 'translate' ? makeTranslate(lang) : makeChallenge(lang)).then(v => { sp.item = {m: mode, lang, v}; }).catch(() => { sp.err = true; })
        .finally(() => { sp.loading = false; if (route() === 'speak') { if (sp.err) { sp.err = false; app.innerHTML = head + '<p class="banner">Could not generate one just now. Try again in a moment.</p>'; bindHead(); } else renderSpeak(); } });
    }
    return;
  }
  if (mode === 'translate') {
    app.innerHTML = head + `<section class="stage" style="min-height:0">${translateHTML(sp.item.v)}</section>`;
    bindHead(); bindTranslate(sp.item.v, again); document.getElementById('xNext').textContent = 'Another one';
  } else {
    app.innerHTML = head + `<section class="stage" style="min-height:0">${challengeHTML(lang, sp.item.v, 'New situation')}</section>`;
    bindHead(); bindChallenge(lang, sp.item.v, again);
  }
}

// ---------- grammar patterns: rule + trick + drills ----------
const PATTERNS = {hi: [], gu: []};
function buildPatterns() {
  for (const lang of ['hi', 'gu']) for (const p of (C[lang].patterns || [])) addPattern(lang, p);
}
function addPattern(lang, p) {
  const it = {...p, lang, kind: 'pattern', t: p.title, en: p.rule, examples: p.examples || [],
    drills: p.drills.map(d => ({instr: d[0], given: d[1], a: d[2], tr: d[3], en: d[4], wrong: d[5] || [], gtr: d[6] || ''}))};
  ITEMS[p.id] = it; PATTERNS[lang].push(it);
}
const learnedPatterns = lang => PATTERNS[lang].filter(p => S.cards[p.id]);
const unitNo = p => p.unit && UNITS[p.unit] ? UNITS[p.unit].index + 1 : 0;
// The next pattern to teach: the first in course order that isn't learned yet and whose unit has been reached.
function nextPattern(lang, reachedIndex) {
  // Patterns of units skipped at placement aren't taught, nor the core ones for people at B1 and up; they stay on the Rules page.
  const from = (S.profile.startAt || {})[lang] || 0;
  return PATTERNS[lang].find(p => !S.cards[p.id] && (!p.unit ? ((S.profile.level || {})[lang] ?? 0) < 2 : (UNITS[p.unit].index >= from && UNITS[p.unit].index <= reachedIndex) || S.profile.known.includes(p.unit)));
}
function patternCard(p, {full = true} = {}) {
  const cmp = p.compare && myLangs().length > 1 ? `<div class="cmp" data-l="${p.compare.lang}"><b>In ${LANG[p.compare.lang].name}:</b> ${esc(p.compare.text)}</div>` : '';
  return `<div class="rule"><span class="kicker">The rule</span><p>${esc(p.rule)}</p></div>
    <div class="trick"><span class="kicker">Trick</span><p>${esc(p.trick)}</p></div>
    ${full ? `<div class="lines">${p.examples.map(e => `<div class="line">${sayBtn(e[0], p.lang)}<div class="t" lang="${p.lang}">${esc(e[0])}</div><div class="tr">${esc(e[1])}</div><div class="en">${esc(e[2])}</div></div>`).join('')}</div>${cmp}` : ''}`;
}
async function makeDrill(p) {
  const L = LANG[p.lang].name;
  const ex = p.drills.map(d => `${d.instr}: "${d.given}" → "${d.a}"`).join('; ');
  const r = await askJSON(`Make ONE new practice drill for a learner of natural, everyday spoken ${L}. The grammar pattern: "${p.title}". Rule: ${p.rule}
Example drills (make a different one, with different words): ${ex}.
The learner changes a short starting sentence by applying the rule. Use common, natural words. Script: ${scriptName(p.lang)}. Give 2 wrong answers that a learner who misapplies THIS rule would write.
Return only JSON: {"instr":"short instruction, e.g. Make it past","given":"starting sentence","a":"answer","tr":"romanization of answer","en":"English meaning of answer","wrong":["...","..."],"gtr":"romanization of the starting sentence"}`);
  if (!r || !r.given || !r.a || !r.instr) throw new Error('bad');
  return {instr: String(r.instr), given: String(r.given), a: String(r.a), tr: String(r.tr || ''), en: String(r.en || ''), wrong: (Array.isArray(r.wrong) ? r.wrong : []).map(String).filter(w => w !== r.a).slice(0, 3), gtr: String(r.gtr || ''), gen: true};
}
const normScript = s => String(s).normalize('NFC').replace(/[\s।.!?,…'"’]/g, '');
const normRoman = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
async function judgeDrill(p, d, ans) {
  if (normScript(ans) === normScript(d.a) || (d.tr && normRoman(ans) === normRoman(d.tr))) return {verdict: 'correct', feedback: 'Exactly right.'};
  if (d.wrong.some(w => normScript(w) === normScript(ans))) return {verdict: 'wrong', feedback: 'That is the classic slip this rule is about. Look at the answer and the rule below.'};
  if (ai.s) {
    try {
      const r = await askJSON(`A ${LANG[p.lang].name} learner is practising the grammar pattern "${p.title}". Rule: ${p.rule}
Task: ${d.instr}. Starting sentence: "${d.given}". Model answer: "${d.a}" (${d.tr}). Their answer, typed in ${scriptName(p.lang)} or English letters, or dictated, with possible spelling slips: "${ans}".
"correct" if it applies the rule correctly and sounds natural (other correct wordings count; ignore spelling and romanization differences), "close" if the rule is applied right but there's another small slip, "wrong" if the rule is applied wrongly or not at all. Feedback: one or two short, kind sentences that point back to the rule, naming the exact word that shows it. Return only JSON: {"verdict":"correct|close|wrong","feedback":"..."}`);
      if (r && r.verdict) return r;
    } catch (e) { if (e && e.code === 'rate_limited') toast('Busy right now, so this was checked more simply.'); }
  }
  const v = localJudge(ans, d.tr || d.a);
  return {verdict: v === 'correct' ? 'close' : v, feedback: 'Compare with the answer below.'};
}
// A drill screen. graded: show the review buttons for the pattern; otherwise a Next button.
function drillHTML(p, d, {label = 'Pattern drill', graded = false, nextLabel = 'Next'} = {}) {
  return `<div class="kicker">${esc(label)} · ${esc(p.title)}</div>
    <p class="en" style="font-size:22px;margin-bottom:4px">${esc(d.instr)}</p>
    <div class="row">${sayBtn(d.given, p.lang)}<span class="big" lang="${p.lang}" style="font-size:30px">${esc(d.given)}</span></div>
    ${canRead(p.lang) ? (d.gtr && p.lang === 'gu' ? `<div class="tr">${esc(d.gtr)}</div>` : '') : readHelp(d.given, d.gtr, p.lang)}
    <div id="ansWrap">${answerBox(dict.d ? `Speak or type in ${LANG[p.lang].name}` : `Type in ${LANG[p.lang].name}`)}</div>
    <p class="small mute">${scriptName(p.lang)} or English letters are both fine. Stuck? <button class="linkish" id="dRule">Show the rule</button></p>
    <div id="dRuleOut" hidden>${patternCard(p, {full: false})}</div>
    <div id="back" hidden><div class="row">${sayBtn(d.a, p.lang)}<span class="big" lang="${p.lang}" style="font-size:30px">${esc(d.a)}</span></div><div class="tr">${esc(d.tr)}</div><div class="en">${esc(d.en)}</div>
      <div class="note small"><b>Rule:</b> ${esc(p.rule)}</div>${d.gen ? '<p class="small mute">Drill made by Claude.</p>' : ''}</div>
    ${graded ? `<div id="gr" hidden>${gradeRow(p.id)}</div>` : `<div class="row"><button class="btn big" id="dNext" hidden>${esc(nextLabel)}</button></div>`}`;
}
function bindDrill(p, d, {graded = false, first = false, onNext = next} = {}) {
  const input = document.getElementById('ansIn');
  bindMic(document.getElementById('mic'), input, p.lang);
  document.getElementById('dRule').onclick = () => { document.getElementById('dRuleOut').hidden = false; };
  const reveal = g => {
    dict.stop();
    document.getElementById('ansBtns').hidden = true; document.getElementById('back').hidden = false;
    input.disabled = true; document.getElementById('mic').hidden = true;
    if (graded) { document.getElementById('gr').hidden = false; suggestGrade(g); }
    else { const nx = document.getElementById('dNext'); nx.hidden = false; nx.onclick = onNext; }
    speech.say(d.a, p.lang);
  };
  const check = async () => {
    const ans = input.value.trim();
    if (!ans) { toast('Say or type an answer first, or tap "Give me choices".'); input.focus(); return; }
    const cb = document.getElementById('check'); cb.disabled = true; cb.textContent = 'Checking…';
    const r = await judgeDrill(p, d, ans);
    const [label, cls, g] = VERDICT[r.verdict] || VERDICT.close;
    const j = document.getElementById('judge'); j.hidden = false;
    j.innerHTML = `<b class="verdict ${cls}">${label}</b> ${esc(r.feedback || '')}`;
    reveal(g);
  };
  document.getElementById('check').onclick = check;
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
  document.getElementById('show').onclick = () => reveal(0);
  document.getElementById('easier').onclick = () => {
    dict.stop();
    const box = document.getElementById('choices');
    const opts = shuffle([d.a, ...d.wrong.slice(0, 3)]);
    box.innerHTML = opts.map((o, i) => `<button data-c="${i}" lang="${p.lang}" style="font-size:24px">${esc(o)}</button>`).join('');
    box.hidden = false; document.getElementById('ansBtns').hidden = true;
    box.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const ok = opts[+b.dataset.c] === d.a;
      box.querySelectorAll('[data-c]').forEach(x => { x.disabled = true; if (opts[+x.dataset.c] === d.a) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      reveal(ok ? 2 : 1);
    });
  };
  if (graded) bindGrades(p.id, first);
}
// "Which rule is this?": show a drill's before → after and pick the pattern behind it.
function whichRuleStep(lang) {
  const ps = shuffle(learnedPatterns(lang));
  if (ps.length < 3) return null;
  const p = ps[0], d = p.drills[Math.floor(Math.random() * p.drills.length)];
  return {type: 'whichRule', id: p.id, d: p.drills.indexOf(d), opts: shuffle(ps.slice(0, 4).map(x => x.id))};
}
function whichRuleHTML(st) {
  const p = ITEMS[st.id], d = p.drills[st.d];
  return `<div class="kicker">Which rule is this?</div>
    <p class="mute">What changed, and which pattern explains it?</p>
    <div class="row">${sayBtn(d.given, p.lang)}<span lang="${p.lang}" style="font-size:24px">${esc(d.given)}</span></div>
    <div class="mute" style="font-size:22px">↓</div>
    <div class="row">${sayBtn(d.a, p.lang)}<span lang="${p.lang}" style="font-size:24px">${esc(d.a)}</span></div><div class="tr">${esc(d.tr)} · ${esc(d.en)}</div>
    <div class="opts" id="wr">${st.opts.map(id => `<button data-p="${id}">${esc(ITEMS[id].title)}</button>`).join('')}</div>
    <div id="wrOut" hidden><div class="note small"><b>${esc(p.title)}:</b> ${esc(p.rule)}</div></div>
    <div class="row"><button class="btn big" id="nx" hidden>Next</button></div>`;
}
function bindWhichRule(st, onNext = next) {
  document.getElementById('wr').querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
    const ok = b.dataset.p === st.id;
    document.querySelectorAll('#wr [data-p]').forEach(x => { x.disabled = true; if (x.dataset.p === st.id) x.classList.add('right'); });
    if (!ok) { b.classList.add('wrong'); const c = S.cards[st.id]; if (c) { S.cards[st.id] = {...c, due: Math.min(c.due, Date.now() + DAY)}; store.saveCard(st.id); } }
    document.getElementById('wrOut').hidden = false;
    const nx = document.getElementById('nx'); nx.hidden = false; nx.onclick = onNext;
  });
}
// The Rules page: every pattern, a cheat sheet, with practice.
let rp = {lang: null, open: null, k: 0, d: null, loading: false};
function renderRules() {
  const lang = rp.lang || override || todayLang().lang;
  document.body.dataset.lang = lang;
  SAY.length = 0;
  const ps = PATTERNS[lang];
  const n = learnedPatterns(lang).length;
  const tabs = `${langTabs(lang)}`;
  const pat = p => {
    const learned = !!S.cards[p.id], open = rp.open === p.id;
    const st = learned ? '<span class="st done">Learned</span>' : p.unit ? `<span class="st">Unit ${unitNo(p)}</span>` : '<span class="st">Core</span>';
    let practice = '';
    if (open) {
      if (rp.loading) practice = '<p class="mute">Generating a new drill…</p>';
      else if (rp.d) practice = `<section class="stage" style="min-height:0">${drillHTML(p, rp.d, {label: 'Practice', nextLabel: 'Another drill'})}</section>`;
      else practice = `<div class="row"><button class="btn" id="rpGo">Practise this rule</button></div>`;
    }
    return `<details class="unit" data-pid="${p.id}" ${open ? 'open' : ''}><summary><b>${esc(p.title)}</b>${st}</summary><div class="body">${open ? patternCard(p) + practice : ''}</div></details>`;
  };
  app.innerHTML = `<h1>Rules</h1><p>Your grammar cheat sheet. Each rule comes with a trick to remember it and drills to practise it. Rules are taught in your daily sessions, one at a time, and you can open any of them here early.</p>${tabs}
    <p class="small mute">${n} of ${ps.length} ${LANG[lang].name} rules learned.</p><div class="units">${ps.map(pat).join('')}</div>`;
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { rp = {lang: b.dataset.l, open: null, k: 0, d: null}; renderRules(); });
  app.querySelectorAll('details[data-pid]').forEach(el => el.querySelector('summary').onclick = e => {
    e.preventDefault();
    const id = el.dataset.pid;
    rp.open = rp.open === id ? null : id; rp.d = null; rp.k = 0;
    renderRules();
  });
  const p = rp.open && ITEMS[rp.open];
  if (!p) return;
  const go = () => {
    // Written drills first, then fresh ones from Claude.
    if (rp.k < p.drills.length || !ai.s) { rp.d = p.drills[rp.k % p.drills.length]; rp.k++; renderRules(); return; }
    rp.loading = true; rp.d = null; renderRules();
    makeDrill(p).then(d => { rp.d = d; }).catch(() => { rp.d = p.drills[rp.k % p.drills.length]; toast('Could not generate a drill, so here is a written one.'); })
      .finally(() => { rp.loading = false; rp.k++; if (route() === 'rules') renderRules(); });
  };
  const gb = document.getElementById('rpGo'); if (gb) gb.onclick = go;
  if (rp.d && !rp.loading) bindDrill(p, rp.d, {onNext: go});
}

// ---------- writing pad ----------
function makePad(el, lang, guideText) {
  el.innerHTML = '<canvas class="g"></canvas><canvas class="d"></canvas>';
  const g = el.querySelector('.g'), d = el.querySelector('.d');
  let strokes = [], cur = null, showGuide = false, W2 = 0, H2 = 0;
  const font = lang === 'gu' ? '"Mukta Vaani"' : '"Mukta"';
  function size() {
    const r = el.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    W2 = r.width; H2 = r.height;
    for (const c of [g, d]) { c.width = Math.round(W2 * dpr); c.height = Math.round(H2 * dpr); c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); }
    drawGuide(); redraw();
  }
  function drawGuide() {
    const ctx = g.getContext('2d'); ctx.clearRect(0, 0, W2, H2);
    if (!showGuide || !guideText) return;
    let fs = H2 * 0.66;
    ctx.font = `600 ${fs}px ${font}`;
    while (ctx.measureText(guideText).width > W2 * 0.88 && fs > 20) { fs *= 0.92; ctx.font = `600 ${fs}px ${font}`; }
    ctx.fillStyle = 'rgba(29,25,21,.14)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(guideText, W2 / 2, H2 * 0.52);
  }
  const lw = () => Math.max(3, H2 * 0.032);
  function seg(ctx, s) {
    ctx.lineWidth = lw(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1d1915';
    ctx.beginPath(); ctx.moveTo(s[0][0], s[0][1]);
    for (const p of s) ctx.lineTo(p[0], p[1]);
    if (s.length === 1) ctx.lineTo(s[0][0] + 0.1, s[0][1]);
    ctx.stroke();
  }
  function redraw() { const ctx = d.getContext('2d'); ctx.clearRect(0, 0, W2, H2); for (const s of strokes) seg(ctx, s); }
  const pt = e => { const r = d.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  d.addEventListener('pointerdown', e => { e.preventDefault(); d.setPointerCapture(e.pointerId); cur = [pt(e)]; strokes.push(cur); redraw(); });
  d.addEventListener('pointermove', e => { if (!cur) return; e.preventDefault(); cur.push(pt(e)); const ctx = d.getContext('2d'); seg(ctx, cur.slice(-2)); });
  const end = () => { cur = null; };
  d.addEventListener('pointerup', end); d.addEventListener('pointercancel', end);
  const padRO = new ResizeObserver(size); padRO.observe(el);
  if (document.fonts && guideText) document.fonts.load(`600 40px ${font}`, guideText).then(drawGuide).catch(() => {});
  return {
    clear() { strokes = []; redraw(); }, undo() { strokes.pop(); redraw(); },
    guide(on) { showGuide = on; drawGuide(); }, guideOn: () => showGuide,
    empty: () => !strokes.length,
    // Exported for Claude: cropped to the writing, scaled to a fixed size, with even, thick strokes.
    blob() {
      const all = strokes.flat();
      let x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0])), y0 = Math.min(...all.map(p => p[1])), y1 = Math.max(...all.map(p => p[1]));
      const m = Math.max(x1 - x0, y1 - y0) * 0.12 + 10; x0 -= m; y0 -= m; x1 += m; y1 += m;
      const k = 360 / Math.max(80, y1 - y0);
      const c = document.createElement('canvas'); c.width = Math.round(Math.min(1400, (x1 - x0) * k)); c.height = Math.round((y1 - y0) * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      x.setTransform(k, 0, 0, k, -x0 * k, -y0 * k);
      for (const s of strokes) { seg(x, s); }
      return new Promise(r => c.toBlob(r, 'image/png'));
    },
    stop() { padRO.disconnect(); }
  };
}
function padBlock(item, {guide = false} = {}) {
  return `<div class="pad" id="pad"></div>
  <div class="pad-tools">
    <button class="btn ghost" id="padUndo">Undo</button>
    <button class="btn ghost" id="padClear">Clear</button>
    <button class="btn ghost" id="padGuide" aria-pressed="${guide}">${guide ? 'Hide guide' : 'Show guide'}</button>
    ${ai.s ? '<button class="btn ghost" id="padHow">How do I write this?</button>' : ''}
    ${ai.s && ai.img ? '<button class="btn ghost" id="padAI">Check</button>' : ''}
  </div>
  <div class="ai" id="padHowOut" hidden></div>
  <div class="ai" id="padOut" hidden></div>
  <p class="small mute">Lines don't need to be neat. What matters: the right letters, how they join, and the order you draw them.</p>`;
}
let activePad = null;
function bindPad(item, guide) {
  if (activePad) activePad.stop();
  const pad = activePad = makePad(document.getElementById('pad'), item.lang, item.t);
  pad.guide(guide);
  document.getElementById('padUndo').onclick = () => pad.undo();
  document.getElementById('padClear').onclick = () => pad.clear();
  const gb = document.getElementById('padGuide');
  gb.onclick = () => { const on = !pad.guideOn(); pad.guide(on); gb.textContent = on ? 'Hide guide' : 'Show guide'; gb.setAttribute('aria-pressed', on); };
  const ab = document.getElementById('padAI');
  if (ab) ab.onclick = () => checkWriting(item, pad, document.getElementById('padOut'), ab);
  const hw = document.getElementById('padHow');
  if (hw) hw.onclick = () => explainWriting(item, document.getElementById('padHowOut'), hw);
  return pad;
}

// ---------- family feedback, shown to the learner ----------
function famHTML(id) {
  const r = S.reviews[id];
  if (!r || !r.verdict) return '';
  const it = ITEMS[id];
  if (r.verdict === 'ok') return '<span class="pill">Family-checked ✓</span>';
  return `<div class="fam"><b>Family says:</b> ${r.verdict === 'wrong' ? 'people don\'t say it like this.' : 'this sounds a bit off.'}
    ${r.better ? `<div class="row" style="margin-top:6px">${sayBtn(String(r.better), it ? it.lang : 'hi')}<span class="big" style="font-size:26px">${esc(r.better)}</span></div>` : ''}
    ${r.note ? `<div class="small">${esc(r.note)}</div>` : ''}</div>`;
}
const regTag = r => r ? `<span class="tag ${esc(r)}">${esc(r)}</span>` : '';

// ---------- session ----------
let run = null;
// Streak: days with a finished session, either language. Rest days cover missed days: you start with one,
// earn one per 7 days and hold at most 2.
const MILESTONES = [3, 7, 14, 30, 50, 100, 200, 365, 500, 1000];
const dayNum = k => { const [y, m, d] = k.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / DAY); };
function streakStep(s, day) {
  const missed = s.last ? dayNum(day) - dayNum(s.last) - 1 : 0;
  if (s.last && missed < 0) return s;  // already counted (or the clock went back)
  const alive = s.n > 0 && missed <= s.rest;
  const n = alive ? s.n + 1 : 1;
  let rest = alive ? s.rest - missed : 1;
  if (n % 7 === 0) rest = Math.min(2, rest + 1);
  return {n, rest, last: day, best: Math.max(s.best, n)};
}
// What a Gujarati letter is compared with: its Devanagari twin, or its sound for people who don't read Devanagari.
const twin = x => canRead('hi') ? x.dev : x.sound;
// The first time, the streak is worked out from the practice days already saved.
function getStreak() {
  const p = S.profile;
  if (!p.streak) p.streak = [...new Set(p.days.map(x => x.d))].sort().reduce(streakStep, {n: 0, rest: 1, last: null, best: 0});
  return p.streak;
}
function streakNow() {
  const s = getStreak(), missed = s.last ? Math.max(0, dayNum(dayKey()) - dayNum(s.last) - 1) : 0;
  return {...s, missed, n: missed > s.rest ? 0 : s.n, done: s.last === dayKey()};
}
const nDays = n => `${n} day${n === 1 ? '' : 's'}`;
function streakPanel() {
  const s = streakNow();
  const week = [6, 5, 4, 3, 2, 1, 0].map(i => { const d = new Date(); d.setDate(d.getDate() - i); const e = S.profile.days.filter(x => x.d === dayKey(d)).pop(); return `<span class="${e ? e.l : ''}${i ? '' : ' now'}"><i aria-hidden="true">${e ? '✓' : ''}</i>${d.toLocaleDateString('en', {weekday: 'short'})}<b class="sr">${e ? ', practised' : ', no practice'}</b></span>`; }).join('');
  const msg = s.done ? 'Today is done. See you tomorrow.'
    : !s.n ? (s.best ? `Start a new one today. Everything you learned is still here. Your best is ${nDays(s.best)}.` : 'Finish a session to start your streak.')
    : s.missed ? `You missed ${s.missed === 1 ? 'a day' : nDays(s.missed)}, and your rest ${s.missed === 1 ? 'day covers it' : 'days cover them'}. Practise today to keep going.`
    : `Finish today's session to make it ${s.n + 1}.`;
  return `<div class="panel streak"><div class="snum"><b>${s.n}</b><span>day streak</span></div><div><div class="week">${week}</div><p class="small" style="margin:8px 0 0">${msg}</p>
    ${s.n ? `<p class="small mute" style="margin:2px 0 0">Rest days left: ${s.rest - s.missed} · best: ${nDays(s.best)}</p>` : ''}</div></div>`;
}
function todayLang() {
  const t = dayKey();
  const done = S.profile.days.filter(x => x.d === t && myLangs().includes(x.l));
  if (done.length) return {lang: done[done.length - 1].l, done: true};
  const last = S.profile.lastLang, mine = myLangs();
  return {lang: mine.length < 2 ? mine[0] : last ? other(last) : mine[0], done: false};
}
let override = null;
function dueIds(lang, cutoff, limit) {
  return Object.entries(S.cards)
    .filter(([id, c]) => ITEMS[id] && ITEMS[id].lang === lang && c.due <= cutoff)
    .sort((a, b) => a[1].due - b[1].due).slice(0, limit).map(([id]) => id);
}
function reviewStep(id) {
  const it = ITEMS[id], c = S.cards[id] || {reps: 0};
  if (it.kind === 'write') return {type: 'write', id, grade: true};
  if (it.kind === 'addon') return {type: 'addonQ', id, q: addonQ(it)};
  if (it.kind === 'pattern') {
    const r = c.reps || 0;
    return (r >= it.drills.length && ai.s && r % 2 === 0) ? {type: 'drill', id, gen: true} : {type: 'drill', id, k: r % it.drills.length};
  }
  if (it.kind === 'letter') return c.reps % 2 === 1 ? {type: 'write', id, grade: true} : {type: 'recall', id, mode: 'letter'};
  const r = c.reps || 0;
  // Once a phrase is familiar, reviews switch to fresh Claude-made sentences and to producing it yourself.
  if (r >= 3 && ai.s) return {type: 'recall', id, mode: ['variation', 'produce', 'listen', 'variation'][r % 4]};
  return {type: 'recall', id, mode: ['recognize', 'listen', 'produce'][r % 3]};
}
function nextUnitChunk(lang, steps, n) {
  const units = C[lang].units;
  const p = {...S.profile.pos[lang]};
  while (units[p.u] && p.c === 0 && S.profile.known.includes(units[p.u].id)) p.u++;
  if (!units[p.u]) return null;
  const u = units[p.u];
  if (p.c === 0) { steps.push({type: 'dialogue', unit: u.id}); if (u.notes && u.notes.length) steps.push({type: 'notes', unit: u.id}); }
  const chunk = u.cards.slice(p.c, p.c + n);
  const fresh = shuffle(chunk.filter(c => !S.cards[c.id]));
  fresh.forEach(c => steps.push({type: 'learn', id: c.id}));
  fresh.forEach(c => steps.push({type: 'recall', id: c.id, mode: 'recognize', first: true}));
  const nc = p.c + n;
  return nc >= u.cards.length ? {u: p.u + 1, c: 0} : {u: p.u, c: nc};
}
// First checks of everything new today (words and phrases together) come after all of it has been taught,
// in random order, and never starting with the one seen last. Otherwise the order gives the answers away.
function mixChecks(steps) {
  const isCheck = s => s.type === 'recall' && s.first;
  const learned = steps.filter(s => s.type === 'learn');
  let checks = shuffle(steps.filter(isCheck));
  if (checks.length < 2) return;
  if (checks[0].id === learned[learned.length - 1].id) checks.push(checks.shift());
  const rest = steps.filter(s => !isCheck(s));
  rest.splice(rest.findLastIndex(s => s.type === 'learn') + 1, 0, ...checks);
  steps.splice(0, steps.length, ...rest);
}
function buildSession(lang) {
  const now = Date.now(), steps = [], adv = {};
  const mins = S.profile.mins || 10;
  const rev = dueIds(lang, now + DAY, {5: 10, 15: 20}[mins] || 15);
  const od = myLangs().length > 1 ? dueIds(other(lang), now, 4) : [];
  const size = n => Math.max(2, n + ({5: -1, 15: 2}[mins] || 0));
  for (const id of shuffle([...rev, ...od])) steps.push(reviewStep(id));
  const inSession = new Set(steps.map(s => s.id));
  const ar = S.profile.abc[lang] || 0;
  const scriptReady = lang === 'hi' || S.profile.script >= C.gu.script.length;
  const nextAddon = scriptReady ? ADDONS[lang].find(a => !S.cards[a.id]) : null;
  // People who tested as good readers aren't drilled on the alphabet unless they start it themselves.
  const fluentReader = ar === 0 && (S.profile.reads || {})[lang] === true && (S.profile.level || {})[lang] >= 2;
  const abcLeft = scriptReady && ar < ABC[lang].length && !fluentReader;
  const doAddon = nextAddon && (!abcLeft || (S.profile.sessions[lang] || 0) % 2 === 1);
  if (doAddon) steps.push({type: 'addon', id: nextAddon.id}, {type: 'addonQ', id: nextAddon.id, q: addonQ(nextAddon), first: true});
  if (abcLeft && !doAddon) {
    steps.push({type: 'abc', row: ar}, {type: 'abcOrder', row: ar});
    if (ar > 0) steps.push({type: 'abcNext', q: abcNextQ(lang, ar + 1)});
    adv.abc = ar + 1;
  }
  if (lang === 'hi') {
    const busy = rev.length >= 10;
    adv.pos = nextUnitChunk('hi', steps, size(busy ? 3 : 4));
    let k = S.profile.writeNext, added = 0;
    while (k < C.hi.writing.length && added < (busy || mins === 5 || !wants('write') ? 1 : 2)) { const id = 'hi-w' + k; if (!S.cards[id]) { steps.push({type: 'write', id, grade: true, fresh: true}); added++; } k++; }
    adv.writeNext = k;
  } else {
    const L = S.profile.script;
    if (L < C.gu.script.length) {
      const lesson = C.gu.script[L];
      steps.push({type: 'letters', lesson: L});
      for (const it of shuffle(lesson.items)) if (!S.cards[it.id]) steps.push({type: 'quiz', id: it.id});
      for (const it of shuffle(lesson.items).slice(0, 2)) steps.push({type: 'write', id: it.id, grade: false, fresh: true});
      adv.script = L + 1;
    }
    // A few core words each time, and correspondingly fewer phrases, so the total stays small.
    // People who already follow simple Gujarati (A2 and up) skip them.
    const nw = ((S.profile.level || {}).gu ?? -1) >= 1 ? [] : shuffle(C.gu.words.map((w, i) => 'gu-k' + i).filter(id => !S.cards[id]).slice(0, rev.length >= 10 ? 2 : 3));
    nw.forEach(id => steps.push({type: 'learn', id}));
    nw.forEach(id => steps.push({type: 'recall', id, mode: 'recognize', first: true}));
    adv.pos = nextUnitChunk('gu', steps, size(nw.length ? 2 : L < C.gu.script.length ? 3 : 4));
  }
  mixChecks(steps);
  const reached = Math.max(-1, ...steps.filter(s => s.unit || (s.id && ITEMS[s.id] && ITEMS[s.id].unit)).map(s => UNITS[s.unit || ITEMS[s.id].unit].index), S.profile.pos[lang].u - 1);
  const np = wants('patterns') || (S.profile.sessions[lang] || 0) % 2 === 0 ? nextPattern(lang, reached) : null;
  if (np) {
    const ps = [{type: 'pattern', id: np.id}, {type: 'drill', id: np.id, k: 0}, {type: 'drill', id: np.id, k: 1, graded: true, first: true}];
    let at = steps.findIndex(s => s.type === 'notes' && s.unit === np.unit);
    if (at < 0) at = steps.findIndex(s => s.type === 'dialogue' && s.unit === np.unit);
    if (at < 0) at = steps.length - 1;  // core patterns come after today's new material
    steps.splice(at + 1, 0, ...ps);
  }
  const wq = wants('patterns') ? whichRuleStep(lang) : null;
  if (wq) steps.push(wq);
  const lvl = sentenceLevel(lang);
  if (lvl >= 1) {
    const tc = shuffle(tileCandidates(lang).filter(p => !inSession.has(p.id)));
    if (lvl === 1) tc.slice(0, 2).forEach(p => steps.push({type: 'tiles', id: p.id}));
    if (lvl === 2) { if (tc[0]) steps.push({type: 'tiles', id: tc[0].id}); if (ai.s) steps.push({type: 'translate'}); }
    if (lvl === 3 && ai.s) { steps.push({type: 'translate'}); steps.push({type: 'build'}); }
    if (S.profile.want && wants('speak')) { if (lvl > 1 && ai.s) steps.push({type: 'translate'}); else if (tc[2]) steps.push({type: 'tiles', id: tc[2].id}); }
  }
  const known = Object.keys(S.cards).filter(id => ITEMS[id] && ITEMS[id].lang === lang && ITEMS[id].kind === 'phrase' && !inSession.has(id));
  const today = steps.filter(s => s.type === 'learn').map(s => s.id);
  const last = [...shuffle(today), ...shuffle(known)].slice(0, Math.max(2, Math.min(3, today.length)) + (S.profile.want && wants('listen') ? 2 : 0)).map(id => ({type: 'listen', id}));
  // Today's new letters come back once more, asked the other way round and mixed in with the listening.
  const newLetters = steps.filter(s => s.type === 'quiz').map(s => s.id);
  steps.push(...shuffle([...last, ...shuffle(newLetters).slice(0, 3).map(id => ({type: 'quiz', id, back: true}))]));
  steps.push({type: 'done'});
  return {v: 2, lang, steps, i: 0, adv, stats: {rev: rev.length + od.length, nw: 0, start: Date.now()}, again: []};
}
function startSession(lang) {
  if (!S.profile.placed[lang]) { startPlacement(lang); return; }
  const go = () => { run = buildSession(lang); location.hash = 'session'; render(); };
  const u = S.profile.pos[lang].u;
  if (C[lang].units[u] || u >= C[lang].syllabus.length || !ai.s) return go();
  // This unit isn't written yet (someone was placed here, or the last draft failed): write it first.
  app.innerHTML = `<div class="kicker">${LANG[lang].name}</div><h1>Generating your next unit…</h1><p class="en">${esc(C[lang].syllabus[u].title)}</p><p class="mute">This can take a minute the first time. After this, units are prepared ahead.</p>`;
  const here = route();
  draftUnit(lang, true).then(() => {
    if (route() !== here || run) return;
    if (!C[lang].units[u]) toast('Could not generate the unit just now, so today is practice and review.');
    go();
  });
}
function finishSession() {
  const p = S.profile, a = run.adv;
  if (a.pos) p.pos[run.lang] = a.pos;
  if (a.writeNext != null) p.writeNext = a.writeNext;
  if (a.script != null) p.script = Math.max(p.script, a.script);
  if (a.abc != null) p.abc[run.lang] = Math.max(p.abc[run.lang] || 0, a.abc);
  const t = dayKey(), before = getStreak();
  p.streak = streakStep(before, t);
  run.streak = p.streak === before ? null : {...p.streak, back: p.streak.n === 1 && before.n > 1};
  if (!p.days.some(x => x.d === t && x.l === run.lang)) p.days.push({d: t, l: run.lang});
  p.days = p.days.slice(-180);
  p.lastLang = run.lang;
  p.sessions[run.lang] = (p.sessions[run.lang] || 0) + 1;
  store.saveProfile();
  ensureDrafts();
}
function next() { dict.stop(); run.i++; render(); window.scrollTo(0, 0); }
function gradeRow(id) {
  const now = Date.now(), c = S.cards[id];
  const labels = [['Forgot', "Didn't know it"], ['Hard', 'Got it, with effort'], ['Got it', 'Knew it'], ['Easy', 'Too easy']];
  return `<p class="small mute" style="margin:0">How well did you know it? This decides when you'll see it again. <button class="linkish" id="grHelp" aria-expanded="false">What do these mean?</button></p>
  <p class="small" id="grSug" style="margin:0"></p>
  <div class="note small" id="grInfo" hidden>Each button schedules this card's next review, and the time under it says when it comes back. <b>Forgot</b> brings it back in 10 minutes. <b>Hard</b> means you got there slowly. <b>Got it</b> means you knew it. <b>Easy</b> means it was too easy, so it goes far into the future. Each time you remember, the gap grows, so phrases you know well show up rarely and your time goes to the ones you don't. Be honest: rating too easily means you'll forget things, and rating too hard means you'll see the same cards over and over.</div>
  <div class="grades">${labels.map(([l, t], i) => `<button data-g="${i + 1}" title="${t}">${l}<small>again in ${fmtIv(schedule(c, i + 1, now).due - now)}</small></button>`).join('')}</div>`;
}
function bindGrades(id, first) {
  const hb = document.getElementById('grHelp');
  if (hb) hb.onclick = () => { const i = document.getElementById('grInfo'); i.hidden = !i.hidden; hb.setAttribute('aria-expanded', !i.hidden); };
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
    const g = +b.dataset.g;
    grade(id, g);
    if (first) run.stats.nw++;
    if (g === 1 && !run.again.includes(id)) {
      run.again.push(id);
      const st = reviewStep(id);
      run.steps.splice(Math.min(run.i + 4, run.steps.length - 1), 0, st);
    }
    next();
  });
}
function sessionFrame(inner) {
  const pct = Math.round(run.i / Math.max(1, run.steps.length - 1) * 100);
  return `<div class="prog"><button id="quit" aria-label="Leave session">✕ Leave</button><div class="bar"><i style="width:${pct}%"></i></div><span class="small mute">${run.i + 1}/${run.steps.length}</span></div><section class="stage">${inner}</section>`;
}
function renderSession() {
  if (!run) { location.hash = ''; return; }
  document.body.dataset.lang = run.lang;
  SAY.length = 0;
  const st = run.steps[run.i];
  const L = LANG[run.lang];
  let html = '', bind = () => {};
  const it = st.id ? ITEMS[st.id] : null;
  if (st.type === 'dialogue') {
    const u = UNITS[st.unit];
    html = `<div class="kicker">New unit · ${esc(u.level)}</div><h1>${esc(u.title)}</h1><p class="mute">${esc(u.scene)}</p>
      <div class="row"><button class="btn ghost" id="all">${ICON} Play whole dialogue</button><button class="btn ghost" id="tog" aria-pressed="false">Show English</button></div>
      <p class="small mute">Listen and read first. Try to understand before you turn on the English.</p>
      <div class="lines reveal-en" id="dl">${u.lines.map(l => `<div class="line">${sayBtn(l.t, u.lang)}<div class="who">${esc(l.who)}</div><div class="t">${esc(l.t)}</div><div class="tr">${esc(l.tr)}</div><div class="en">${esc(l.en)}</div>${famHTML(l.id)}</div>`).join('')}</div>
      <div class="row"><button class="btn big" id="nx">Continue</button></div>`;
    bind = () => {
      document.getElementById('all').onclick = () => speech.sayLines(u.lines.map(l => (S.reviews[l.id] && S.reviews[l.id].better) || l.t), u.lang);
      const tg = document.getElementById('tog');
      tg.onclick = () => { const on = document.getElementById('dl').classList.toggle('reveal-en'); tg.textContent = on ? 'Show English' : 'Hide English'; tg.setAttribute('aria-pressed', !on); };
      document.getElementById('nx').onclick = next;
    };
  } else if (st.type === 'notes') {
    const u = UNITS[st.unit];
    html = `<div class="kicker">How it works</div><h1>${esc(u.title)}</h1>${u.notes.map(n => `<div class="note"><h3>${esc(n[0])}</h3><p>${esc(n[1])}</p></div>`).join('')}<div class="row"><button class="btn big" id="nx">Continue</button></div>`;
    bind = () => document.getElementById('nx').onclick = next;
  } else if (st.type === 'learn') {
    html = `<div class="kicker">${it.kind === 'word' ? 'Core word' : 'New phrase'}</div>
      <div class="row">${sayBtn(it.t, it.lang)}${regTag(it.reg)}</div>
      <div class="big" lang="${it.lang}">${esc(it.t)}</div><div class="tr">${esc(it.tr)}</div><div class="en">${esc(it.en)}</div>
      ${it.note ? `<div class="note">${esc(it.note)}</div>` : ''}${famHTML(it.id)}
      <div class="row" style="margin-top:auto"><button class="btn big" id="nx">Got it</button></div>`;
    bind = () => { document.getElementById('nx').onclick = next; autoplay(it); };
  } else if (st.type === 'recall' && st.mode === 'letter') {
    html = `<div class="kicker">Review</div><div class="huge gu" lang="gu">${esc(it.t)}</div><p class="mute">${canRead('hi') ? 'Which Devanagari letter is this, and how does it sound?' : 'How does this letter sound?'}</p>
      <div id="back" hidden><div class="big">${canRead('hi') ? esc(it.dev) : ''} <span class="tr">${esc(it.sound)}</span></div><div class="row">${sayBtn(it.ex, 'gu')}<span class="gu" lang="gu" style="font-size:28px">${esc(it.ex)}</span><span class="tr">${esc(it.extr)}, ${esc(it.exen)}</span></div></div>
      <div class="row" id="showRow" style="margin-top:auto"><button class="btn big" id="show">Show answer</button></div>
      <div id="gr" hidden>${gradeRow(it.id)}</div>`;
    bind = () => {
      document.getElementById('show').onclick = () => { document.getElementById('back').hidden = false; document.getElementById('gr').hidden = false; document.getElementById('showRow').hidden = true; };
      bindGrades(it.id, st.first);
    };
  } else if (st.type === 'recall' && st.mode === 'variation' && !st.v) {
    html = `<div class="kicker">New sentence</div><p class="mute">Generating a new sentence with “${esc(it.t)}”…</p>`;
    bind = () => {
      const step = st;
      makeVariation(it).then(v => { step.v = v; }).catch(() => { step.mode = 'recognize'; })
        .finally(() => { if (run && run.steps[run.i] === step) renderSession(); });
    };
  } else if (st.type === 'recall') {
    const r = renderRecall(st, it, L); html = r.html; bind = r.bind;
  } else if (st.type === 'abc') {
    const R = ABC[run.lang][st.row];
    html = `<div class="kicker">Alphabet · row ${st.row + 1} of ${ABC[run.lang].length}</div><h1>${esc(R.title)}</h1>
      ${st.row === 0 ? `<div class="trick"><span class="kicker">The pattern</span><p>${esc(ABC_INTRO)}</p></div>` : ''}
      <div class="rule"><span class="kicker">This row</span><p lang="${run.lang}" style="font-size:30px;letter-spacing:4px">${R.letters.map(l => esc(l.t)).join(' ')}</p><p class="small">${esc(R.trick)}</p></div>
      <p class="small mute">Tap each letter to hear it. Rows you haven't reached yet are faded.</p>${abcGrid(run.lang, {upto: st.row + 1, hl: st.row})}
      <div class="row"><button class="btn ghost" id="abcPlay">${ICON} Play row</button><button class="btn big" id="nx">Continue</button></div>`;
    bind = () => { bindAbcGrid(run.lang); document.getElementById('nx').onclick = next; document.getElementById('abcPlay').onclick = () => speech.say(R.letters.map(l => l.t).join(', '), run.lang).catch(() => {}); };
  } else if (st.type === 'abcOrder') {
    html = abcOrderHTML(run.lang, st.row);
    bind = () => bindAbcOrder(run.lang, st.row, next);
  } else if (st.type === 'abcNext') {
    html = abcNextHTML(run.lang, st.q);
    bind = () => bindAbcNext(run.lang, st.q, next);
  } else if (st.type === 'addon') {
    html = `<div class="kicker">Letter add-on</div><h1 lang="${it.lang}">${esc(it.m)}</h1><h2 style="margin-top:0">${esc(it.name)}</h2>${addonCard(it)}
      <p class="small mute">All the add-ons are on the <a href="#abc">Alphabet</a> page.</p><div class="row"><button class="btn big" id="nx">Try it</button></div>`;
    bind = () => document.getElementById('nx').onclick = next;
  } else if (st.type === 'addonQ') {
    if (!st.q) st.q = addonQ(it);
    html = addonQHTML(it, st.q, !st.first);
    bind = () => bindAddonQ(it, st.q, st.first);
  } else if (st.type === 'pattern') {
    const p = it;
    html = `<div class="kicker">New grammar pattern${p.unit ? ` · unit ${unitNo(p)}` : ''}</div><h1>${esc(p.title)}</h1>${patternCard(p)}
      <p class="small mute">It goes on your <a href="#rules">Rules</a> page too.</p>
      <div class="row"><button class="btn big" id="nx">Try it</button></div>`;
    bind = () => document.getElementById('nx').onclick = next;
  } else if (st.type === 'drill') {
    const p = it;
    const graded = st.graded || st.k == null || !!S.cards[p.id];
    if (st.gen && !st.d) {
      html = `<div class="kicker">Pattern drill · ${esc(p.title)}</div><p class="mute">Generating a fresh drill…</p>`;
      bind = () => {
        const step = st;
        makeDrill(p).then(d => { step.d = d; }).catch(() => { step.gen = false; step.k = (S.cards[p.id].reps || 0) % p.drills.length; })
          .finally(() => { if (run && run.steps[run.i] === step) renderSession(); });
      };
    } else {
      const d = st.d || p.drills[st.k % p.drills.length];
      html = drillHTML(p, d, {label: st.first || !S.cards[p.id] ? 'Try the pattern' : 'Pattern review', graded});
      // Gujarati is the newer language, so a pattern's very first drill is recognition: the choices are already open.
      bind = () => { bindDrill(p, d, {graded, first: st.first}); if (run.lang === 'gu' && !S.cards[p.id] && st.k === 0) document.getElementById('easier').click(); };
    }
  } else if (st.type === 'whichRule') {
    html = whichRuleHTML(st);
    bind = () => bindWhichRule(st);
  } else if (st.type === 'tiles') {
    html = tilesHTML(it);
    bind = () => bindTiles(it, next);
  } else if (st.type === 'translate') {
    if (!st.x) {
      html = `<div class="kicker">Translate</div><p class="mute">Generating a sentence from a phrase you know…</p>`;
      bind = () => {
        const step = st;
        makeTranslate(run.lang).then(x => { step.x = x; }).catch(() => { step.skip = true; })
          .finally(() => { if (run && run.steps[run.i] === step) { if (step.skip) next(); else renderSession(); } });
      };
    } else { html = translateHTML(st.x); bind = () => bindTranslate(st.x, next); }
  } else if (st.type === 'build') {
    if (!st.ch) {
      html = `<div class="kicker">Make your own sentence</div><p class="mute">Generating a situation from what you've learned…</p>`;
      bind = () => {
        const step = st;
        makeChallenge(run.lang).then(ch => { step.ch = ch; }).catch(() => { step.skip = true; })
          .finally(() => { if (run && run.steps[run.i] === step) { if (step.skip) next(); else renderSession(); } });
      };
    } else {
      html = challengeHTML(run.lang, st.ch, 'Next');
      bind = () => bindChallenge(run.lang, st.ch, next);
    }
  } else if (st.type === 'write') {
    const isLetter = it.kind === 'letter';
    const fresh = !!st.fresh;
    const promptTxt = isLetter
      ? (fresh ? `Trace the Gujarati letter for ${esc(it.dev)} (${esc(it.sound)}). Gujarati has no top line.` : `Write the Gujarati letter for <b>${esc(it.dev)}</b> (${esc(it.sound)}) from memory.`)
      : (fresh ? `Copy this word. Trace over the guide, then try once without it.` : `Write this in Devanagari from memory.`);
    html = `<div class="kicker">${fresh ? 'Writing · new' : 'Writing · review'}</div>
      ${!isLetter ? `<div class="row">${sayBtn(it.t, it.lang)}<span class="en">${esc(it.en)}</span><span class="tr">${esc(it.tr)}</span></div>${it.focus ? `<div class="small mute">Focus: ${esc(it.focus)}</div>` : ''}` : ''}
      <p>${promptTxt}</p>${padBlock(it, {guide: fresh})}
      <div id="back" hidden><div class="big" lang="${it.lang}" style="font-size:64px">${esc(it.t)}</div></div>
      <div class="row" id="showRow"><button class="btn big" id="show">${st.grade ? 'Check' : 'Done'}</button></div>
      <div id="gr" hidden>${st.grade ? gradeRow(it.id) : ''}</div>`;
    bind = () => {
      bindPad(it, fresh);
      document.getElementById('show').onclick = () => {
        if (!st.grade) { next(); return; }
        document.getElementById('back').hidden = false; document.getElementById('gr').hidden = false; document.getElementById('showRow').hidden = true;
      };
      if (st.grade) bindGrades(it.id, fresh);
    };
  } else if (st.type === 'letters') {
    const lesson = C.gu.script[st.lesson];
    html = `<div class="kicker">Gujarati script · lesson ${st.lesson + 1} of ${C.gu.script.length}</div><h1>${esc(lesson.title)}</h1><p>${canRead('hi') ? esc(lesson.note) : 'Learn each letter from its sound and its example word.'}</p>
      <div class="letters">${(st.order = st.order || shuffle(lesson.items)).map(x => `<button class="letter" data-ex="${esc(x.id)}"><span class="g gu" lang="gu">${esc(x.t)}</span><span class="d">= ${canRead('hi') ? `${esc(x.dev)} <span class="mute">${esc(x.sound)}</span>` : esc(x.sound)}</span><span class="gu" lang="gu">${esc(x.ex)}</span><span class="small mute">${esc(x.extr)}, ${esc(x.exen)}</span></button>`).join('')}</div>
      <p class="small mute">Tap a letter to hear its example word.</p>
      <div class="row"><button class="btn big" id="nx">I've looked at them all</button></div>`;
    bind = () => {
      app.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => speech.say(ITEMS[b.dataset.ex].ex, 'gu'));
      document.getElementById('nx').onclick = next;
    };
  } else if (st.type === 'quiz') {
    const lesson = C.gu.script[it.lesson];
    const pool = shuffle(lesson.items.filter(x => x.id !== it.id)).slice(0, 3);
    const opts = shuffle([it, ...pool]);
    html = `<div class="kicker">${st.back ? 'Letter check · again' : 'Letter check'}</div><div class="huge${st.back ? '' : ' gu'}" lang="${st.back ? 'hi' : 'gu'}">${esc(st.back ? twin(it) : it.t)}</div><p class="mute">${st.back ? 'Which Gujarati letter is this?' : canRead('hi') ? 'Which Devanagari letter is this?' : 'How does this letter sound?'}</p>
      <div class="opts">${opts.map(o => `<button data-o="${esc(o.id)}" style="font-size:28px" lang="${st.back ? 'gu' : 'hi'}">${esc(st.back ? o.t : twin(o))}</button>`).join('')}</div>
      <div id="fb"></div><div class="row"><button class="btn big" id="nx" hidden>Next</button></div>`;
    bind = () => {
      app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        const ok = b.dataset.o === it.id;
        app.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (x.dataset.o === it.id) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        // The second check only counts when it's missed, so a letter isn't promoted twice in one day.
        if (!st.back) { grade(it.id, ok ? 3 : 1); run.stats.nw++; } else if (!ok) grade(it.id, 1);
        document.getElementById('fb').innerHTML = `<div class="row">${sayBtn(it.ex, 'gu')}<span class="gu" lang="gu" style="font-size:28px">${esc(it.ex)}</span><span class="tr">${esc(it.sound)} · ${esc(it.extr)}, ${esc(it.exen)}</span></div>`;
        const nx = document.getElementById('nx'); nx.hidden = false; nx.onclick = next; nx.focus();
      });
    };
  } else if (st.type === 'listen') {
    if (!st.opts) st.opts = shuffle([it.en, ...localDistractors(it, true, it.en)]);
    const opts = st.opts;
    html = `<div class="kicker">Listening</div><div>${sayBtn(it.t, it.lang, 'Play again')}</div><p class="mute">What did you hear?</p>
      <div class="opts">${opts.map((o, i) => `<button data-o="${o === it.en ? it.id : 'x' + i}">${esc(o)}</button>`).join('')}</div>
      <div id="fb"></div><div class="row"><button class="btn big" id="nx" hidden>Next</button></div>`;
    bind = () => {
      speech.say(it.t, it.lang);
      app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
        const ok = b.dataset.o === it.id;
        app.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (x.dataset.o === it.id) x.classList.add('right'); });
        if (!ok) { b.classList.add('wrong'); const c = S.cards[it.id]; if (c) { S.cards[it.id] = {...c, due: Math.min(c.due, Date.now() + DAY)}; store.saveCard(it.id); } }
        document.getElementById('fb').innerHTML = `<div class="big" lang="${it.lang}" style="font-size:30px">${esc(it.t)}</div><div class="tr">${esc(it.tr)}</div>`;
        const nx = document.getElementById('nx'); nx.hidden = false; nx.onclick = next; nx.focus();
      });
    };
  } else if (st.type === 'done') {
    if (!run.finished) { finishSession(); run.finished = true; }
    const mins = Math.max(1, Math.round((Date.now() - run.stats.start) / 60e3));
    const nextL = LANG[nextLang(run.lang)];
    const courseDone = run.steps.length <= 2 && !run.stats.rev;
    html = `<div class="kicker">Done for today</div><h1>शाबाश! ${run.lang === 'gu' ? '<span class="gu">સરસ!</span>' : ''}</h1>
      <p class="en">${run.stats.rev} reviewed · ${run.stats.nw} new · about ${mins} min</p>
      ${courseDone ? `<p>You've finished every ${L.name} unit in this version. More units are coming in the next phase.</p>` : ''}
      ${run.streak ? `<div class="trick"><p><b>${nDays(run.streak.n)} in your streak.</b> ${MILESTONES.includes(run.streak.n) ? `That's a milestone: ${nDays(run.streak.n)} of ${myLangs().map(l => LANG[l].name).join(' and ')}.` : run.streak.back ? 'Good to have you back. Nothing you learned was lost.' : (m => m ? `Next milestone: ${nDays(m)}.` : '')(MILESTONES.find(x => x > run.streak.n))}${run.streak.n % 7 === 0 ? ` Rest days ready: ${run.streak.rest}.` : ''}</p></div>` : ''}
      <p>Tomorrow is ${nextL.name}: <span lang="${nextL.code}" class="${nextL.code}">${esc(nextL.word)}</span>.</p>
      <div class="panel">${listenMeter(run.lang)}<p class="small">Got five more minutes? Listening is what turns these phrases into conversation.</p><a class="btn big" href="#listen">Listen to a ${L.name} story</a></div>
      <div class="row"><a class="btn ghost" href="#">Back to today</a></div>`;
    bind = () => {};
  }
  app.innerHTML = sessionFrame(html);
  document.getElementById('quit').onclick = () => { run = null; location.hash = ''; };
  bind();
}
function autoplay(it) { speech.say(it.t, it.lang).catch(() => {}); }

// ---------- start screen: languages, tastes, minutes ----------
const WANTS = [['patterns', 'Grammar patterns and tricks', 'The rule behind things, then drills'], ['speak', 'Making my own sentences', 'Word order, then translating, then free'], ['listen', 'Listening', 'Extra listening each day, plus stories'], ['write', 'Reading and writing the script', 'More handwriting practice']];
const MINS = [[5, '5 minutes', 'A light day'], [10, '10 minutes', 'Steady'], [15, '15 minutes', 'Faster']];
let su = null;
const isNew = () => { const p = S.profile; return !p.setup && !p.placed.hi && !p.placed.gu && !p.days.length && !Object.keys(S.cards).length; };
function renderStart() {
  const p = S.profile;
  if (!su) su = {step: 0, langs: isNew() ? [] : myLangs().slice(), likes: (p.likes || []).slice(), want: p.want ? p.want.slice() : isNew() ? [] : ['patterns', 'speak', 'write'], mins: p.mins || 10};
  document.body.dataset.lang = su.langs.length === 1 ? su.langs[0] : 'hi';
  SAY.length = 0;
  const pick = (on, attr, title, sub) => `<button ${attr} aria-pressed="${on}"><b>${title}</b>${sub ? `<br><span class="small mute">${sub}</span>` : ''}</button>`;
  const head = n => `<div class="prog still"><span class="small mute">Step ${n} of 2</span><div class="bar"><i style="width:${n * 50}%"></i></div></div>`;
  if (su.step === 0) {
    app.innerHTML = `${head(1)}<h1>${isNew() ? 'Welcome to Rozana' : 'Your languages'}</h1><p class="en">Which do you want to learn? You can pick both.</p>
      <div class="opts pick">${['hi', 'gu'].map(l => pick(su.langs.includes(l), `data-lg="${l}"`, `${LANG[l].name} <span class="${l}" lang="${l}">${esc(LANG[l].word)}</span>`, '')).join('')}</div>
      <p class="small mute">With both, you do one language a day and take turns. You can change this later in Settings.</p>
      <div class="row"><button class="btn big" id="suNext" ${su.langs.length ? '' : 'disabled'}>Continue</button></div>`;
    app.querySelectorAll('[data-lg]').forEach(b => b.onclick = () => { const l = b.dataset.lg; su.langs = ['hi', 'gu'].filter(x => x === l ? !su.langs.includes(l) : su.langs.includes(x)); renderStart(); });
    document.getElementById('suNext').onclick = () => { su.step = 1; renderStart(); window.scrollTo(0, 0); };
    return;
  }
  app.innerHTML = `${head(2)}<h1>Make it yours</h1>
    <h2>What would you like more of?</h2><p class="small mute">Pick any. You'll still get a little of everything, because it all helps.</p>
    <div class="opts pick">${WANTS.map(([k, a, b]) => pick(su.want.includes(k), `data-wt="${k}"`, a, b)).join('')}</div>
    <h2>What are you into?</h2><p class="small mute">Used for your listening stories.</p>
    <div class="row chips">${Object.entries(TOPICS).filter(([k]) => k !== 'daily').map(([k, v]) => `<button class="btn ghost" data-lk="${k}" aria-pressed="${su.likes.includes(k)}">${v}</button>`).join('')}</div>
    <h2>How long each day?</h2><div class="opts pick">${MINS.map(([m, a, b]) => pick(su.mins === m, `data-mn="${m}"`, a, b)).join('')}</div>
    <div class="row"><button class="btn big" id="suNext">${su.langs.some(l => !p.placed[l]) ? 'Next: find your level' : 'Save'}</button><button class="btn ghost" id="suBack">Back</button></div>`;
  const tog = (arr, k) => arr.includes(k) ? arr.filter(x => x !== k) : [...arr, k];
  app.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => { su.want = tog(su.want, b.dataset.wt); renderStart(); });
  app.querySelectorAll('[data-lk]').forEach(b => b.onclick = () => { su.likes = tog(su.likes, b.dataset.lk); renderStart(); });
  app.querySelectorAll('[data-mn]').forEach(b => b.onclick = () => { su.mins = +b.dataset.mn; renderStart(); });
  document.getElementById('suBack').onclick = () => { su.step = 0; renderStart(); };
  document.getElementById('suNext').onclick = () => {
    Object.assign(p, {setup: true, langs: su.langs, likes: su.likes, want: su.want, mins: su.mins});
    su = null; override = null; sp.lang = rp.lang = ab.lang = li.lang = courseLang = null;
    store.saveProfile();
    const todo = myLangs().filter(l => !p.placed[l]);
    if (todo.length) startPlacement(todo[0], todo.slice(1)); else { toast('Saved.'); location.hash = ''; render(); }
  };
}

// ---------- level test: understanding, reading and speaking are placed separately ----------
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const KNOW = [['New to me', ''], ['A few words', ''], ['I get the gist when people talk', 'I miss plenty'], ['I follow most everyday talk', ''], ['I understand nearly everything', '']];
const TALK = [['Not really', ''], ['Words and set phrases', ''], ['Simple conversations', ''], ['Most things I want to say', '']];
let pl = null;
function startPlacement(lang, queue = []) { pl = {v: 2, lang, queue, phase: 'know', know: null, talk: null, lv: 0, passed: -1, tried: [], r: 0, w: 0, qs: null, opts: null, read: 0, ri: 0}; if (route() === 'placement') render(); else location.hash = 'placement'; }
const levelName = n => n < 0 ? 'Just starting' : `${LV[n]} · ${LEVELS[LV[n]]}`;
// The first unit of each level in this language's course.
const levelStarts = lang => LV.map(l => ({l, i: C[lang].syllabus.findIndex(s => s.level === l)})).filter(x => x.i >= 0);
function hearLevel(lv) { pl.lv = lv; pl.r = 0; pl.w = 0; pl.qs = shuffle(C[pl.lang].test.hear[LV[lv]]); pl.opts = null; }
// Three right out of four passes a level and moves up; two wrong fails it and moves down.
function hearAnswer(ok) {
  if (ok) pl.r++; else pl.w++;
  pl.opts = null;
  if (pl.r < 3 && pl.w < 2) return;
  const pass = pl.r >= 3; pl.tried.push(pl.lv);
  if (pass) pl.passed = Math.max(pl.passed, pl.lv);
  const nx = pass ? pl.lv + 1 : pl.lv - 1;
  if (nx >= 0 && nx < LV.length && !pl.tried.includes(nx) && nx > pl.passed) hearLevel(nx); else pl.phase = 'read';
}
function renderPlacement() {
  const lang = pl.lang, L = LANG[lang], T = C[lang].test;
  document.body.dataset.lang = lang; SAY.length = 0;
  const again = () => { renderPlacement(); window.scrollTo(0, 0); };
  if (pl.phase === 'know') {
    const block = (title, arr, key) => `<h2>${title}</h2><div class="opts pick">${arr.map(([a, b], i) => `<button data-${key}="${i}" aria-pressed="${pl[key] === i}"><b>${a}</b>${b ? ` <span class="small mute">${b}</span>` : ''}</button>`).join('')}</div>`;
    app.innerHTML = `<div class="kicker">${L.name} · your level</div><h1>How much ${L.name} do you know?</h1><p>This sets where the questions start. Then there are a few quick ones, about 2 to 4 minutes.</p>
      ${block('Understanding', KNOW, 'know')}${block('Speaking', TALK, 'talk')}
      <div class="row"><button class="btn big" id="go" ${pl.know == null || pl.talk == null ? 'disabled' : ''}>Continue</button><button class="btn ghost" id="later">Do this later</button></div>`;
    for (const k of ['know', 'talk']) app.querySelectorAll(`[data-${k}]`).forEach(b => b.onclick = () => { pl[k] = +b.dataset[k]; renderPlacement(); });
    document.getElementById('go').onclick = () => { if (pl.know === 0) pl.phase = 'read'; else { pl.phase = 'hear'; hearLevel(pl.know - 1); } again(); };
    document.getElementById('later').onclick = () => { const q = pl.queue; if (q.length) startPlacement(q[0], q.slice(1)); else { pl = null; location.hash = ''; } };
    return;
  }
  if (pl.phase === 'hear') {
    const q = pl.qs[pl.r + pl.w];
    if (!pl.opts) { pl.opts = shuffle(q.slice(2)); pl.say = true; }
    app.innerHTML = `<div class="kicker">${L.name} · understanding</div><section class="stage"><div>${sayBtn(q[0], lang, 'Play')}</div><div class="big" style="font-size:28px">${esc(q[1])}</div><p class="mute">What does this mean?</p>
      <div class="opts">${pl.opts.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join('')}<button data-i="-1" class="mute">Not sure</button></div>
      <p class="small mute">The questions get harder until you reach your level, so it's normal to miss some. Pick "Not sure" rather than guessing.</p></section>`;
    if (pl.say) { pl.say = false; speech.say(q[0], lang); }
    app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { hearAnswer(pl.opts[+b.dataset.i] === q[2]); again(); });
    return;
  }
  if (pl.phase === 'read') {
    const q = T.read[pl.ri];
    if (!q) { pl.phase = 'result'; return again(); }
    if (!pl.opts) pl.opts = shuffle(q.slice(1));
    app.innerHTML = `<div class="kicker">${L.name} · reading</div><div class="prog still"><span class="small mute">${pl.ri + 1} of ${T.read.length}</span><div class="bar"><i style="width:${pl.ri / T.read.length * 100}%"></i></div></div>
      <section class="stage"><div class="huge ${lang}" lang="${lang}">${esc(q[0])}</div><p class="mute">How do you say this word?</p>
      <div class="opts">${pl.opts.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join('')}<button data-i="-1" class="mute">Not sure</button></div>
      <div class="row"><button class="btn ghost" id="noRead">I can't read this script${pl.ri ? ' well' : ''}</button></div></section>`;
    app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { if (pl.opts[+b.dataset.i] === q[1]) pl.read++; pl.ri++; pl.opts = null; again(); });
    document.getElementById('noRead').onclick = () => { pl.phase = 'result'; again(); };
    return;
  }
  const p = S.profile, starts = levelStarts(lang), cur = p.pos[lang].u, had = p.placed[lang];
  const sug = Math.min(starts.length - 1, Math.max(0, starts.findIndex(x => LV.indexOf(x.l) > pl.passed) < 0 ? starts.length - 1 : starts.findIndex(x => LV.indexOf(x.l) > pl.passed)));
  if (pl.pick == null) pl.pick = sug;
  const s = starts[pl.pick], unit = C[lang].syllabus[s.i], total = T.read.length;
  app.innerHTML = `<div class="kicker">${L.name} · your level</div><h1>Here's where you are</h1>
    <div class="panel lvl"><div><span class="small mute">Understanding</span><b>${pl.passed >= LV.length - 1 ? 'C1 · you passed every level' : levelName(pl.passed)}</b></div>
      <div><span class="small mute">Reading</span><b>${pl.read >= 5 ? 'You read it well' : pl.read >= 3 ? 'Getting there' : pl.read ? 'A few letters' : 'Not yet'}</b></div>
      <div><span class="small mute">Speaking</span><b>${TALK[pl.talk || 0][0]}</b> <span class="small mute">(as you told us)</span></div></div>
    <h2>Your course starts at ${s.l}</h2><div class="panel"><b>${esc(unit.title)}</b><p class="small" style="margin:4px 0 0">You'll learn to: ${esc(unit.can.charAt(0).toLowerCase() + unit.can.slice(1))}.</p></div>
    <div class="row"><button class="btn ghost" id="easier" ${pl.pick ? '' : 'disabled'}>Start easier</button><button class="btn ghost" id="harder" ${pl.pick < starts.length - 1 ? '' : 'disabled'}>Start harder</button></div>
    ${had && cur !== s.i ? `<p class="small">You're now at unit ${cur + 1}. Starting here would move you ${s.i > cur ? 'ahead' : 'back'} to unit ${s.i + 1}. What you've learned stays saved either way.</p>` : ''}
    <div class="row">${had ? `<button class="btn big" id="keep">Keep my place</button><button class="btn ghost" id="ok">Move to ${s.l}</button>` : '<button class="btn big" id="ok">Looks right</button>'}</div>
    <p class="small mute">This is a quick estimate, and family hasn't checked the questions yet. You can retake it in Settings.</p>`;
  document.getElementById('easier').onclick = () => { pl.pick--; renderPlacement(); };
  document.getElementById('harder').onclick = () => { pl.pick++; renderPlacement(); };
  document.getElementById('ok').onclick = () => finishPlacement(s.i);
  const k = document.getElementById('keep'); if (k) k.onclick = () => finishPlacement(null);
}
function finishPlacement(at) {
  const lang = pl.lang, p = S.profile, q = pl.queue;
  p.reads = {...p.reads, [lang]: pl.read >= 4}; p.level = {...p.level, [lang]: pl.passed}; p.talk = {...p.talk, [lang]: pl.talk || 0};
  if (lang === 'gu') {
    const lessons = pl.read >= 5 ? C.gu.script.length : pl.read === 4 ? 7 : pl.read >= 2 ? 4 : 0;
    if (lessons > p.script) { seedKnown(shuffle(C.gu.script.slice(p.script, lessons).flatMap(x => x.items.map(y => y.id))).slice(0, 10)); p.script = lessons; }
  }
  if (at != null) {
    const had = p.placed[lang], old = p.pos[lang].u;
    if (!had || at !== old) { p.pos[lang] = {u: at, c: 0}; p.startAt = {...p.startAt, [lang]: !had || at > old ? at : Math.min((p.startAt || {})[lang] || 0, at)}; }
    // A few phrases from the skipped units go into review, as a check that they really are known.
    if (!had || at > old) seedKnown(shuffle(C[lang].units.filter((u, i) => u && !u.drafted && i < at).slice(-3).flatMap(u => u.cards.map(c => c.id))).slice(0, 12));
    if (!lis(lang).min) lis(lang).lvl = [1, 2, 3, 5, 6, 7][pl.passed + 1];
  }
  p.placed[lang] = true; p.setup = true;
  store.saveProfile(); ensureDrafts();
  if (q.length) { startPlacement(q[0], q.slice(1)); return; }
  pl = null; toast('You\'re set up.'); location.hash = ''; if (route() === '') render();
}

// ---------- home ----------
function stats(lang) {
  const now = Date.now();
  const ids = Object.keys(S.cards).filter(id => ITEMS[id] && ITEMS[id].lang === lang);
  const due = ids.filter(id => S.cards[id].due <= now + DAY).length;
  const units = C[lang].units;
  const p = S.profile.pos[lang];
  const done = Math.min(p.u, C[lang].syllabus.length) + units.filter((u, i) => i >= p.u && S.profile.known.includes(u.id)).length;
  return {learned: ids.length, due, done, total: C[lang].syllabus.length};
}
function renderHome() {
  const tl = todayLang();
  const lang = override || tl.lang;
  document.body.dataset.lang = lang;
  const L = LANG[lang];
  const st = stats(lang);
  const last28 = [];
  for (let i = 27; i >= 0; i--) { const d = dayKey(new Date(Date.now() - i * DAY)); const e = S.profile.days.filter(x => x.d === d); last28.push(e.length ? e[e.length - 1].l : ''); }
  const est = Math.min(10, Math.max(5, Math.round(st.due * 0.25 + 4)));
  const banner = S.mode === 'sync' ? '' : S.mode === 'offline'
    ? '<div class="banner">Couldn\'t reach sync just now. Progress is being saved on this device only. Reload later to sync.</div>'
    : '<div class="banner">You\'re not signed in, so progress is saved on this device only. Open Rozana from claude.ai while signed in to sync your phone and laptop.</div>';
  const doneToday = tl.done && !override;
  app.innerHTML = `${banner}
  <section class="today">
    <div>
      <div class="small" style="opacity:.85">${doneToday ? 'Done for today' : 'Today'}</div>
      <h1 style="color:inherit">${L.name}${doneToday ? ' ✓' : ''}</h1>
      <p>${doneToday ? `Nice work. Tomorrow is ${LANG[nextLang(lang)].name}. You can do an extra round if you like.` : `About ${est} minutes · ${st.due} to review${S.profile.placed[lang] ? '' : ' · starts with a short level check'}`}</p>
      <div class="row"><button class="btn big" id="start">${doneToday ? 'Extra round' : 'Start'}</button>
      ${myLangs().length > 1 ? `<button class="btn ghost" id="swap">Do ${LANG[other(lang)].name} instead</button>` : ''}</div>
    </div>
    <div class="word ${lang}" lang="${lang}" aria-hidden="true">${esc(L.word)}</div>
  </section>
  ${streakPanel()}
  <div class="grid2">
    ${myLangs().map(l => { const s = l === lang ? st : stats(l); const extra = l === 'gu' ? `<p class="small">Script: lesson ${Math.min(S.profile.script, C.gu.script.length)} of ${C.gu.script.length} done</p><div class="bar gu"><i style="width:${S.profile.script / C.gu.script.length * 100}%"></i></div>` : `<p class="small">Writing drills: ${Math.min(S.profile.writeNext, C.hi.writing.length)} of ${C.hi.writing.length}</p><div class="bar hi"><i style="width:${S.profile.writeNext / C.hi.writing.length * 100}%"></i></div>`;
      return `<div class="panel"><h3 style="margin-top:0">${LANG[l].name} <span class="${l} mute" lang="${l}">${esc(LANG[l].word)}</span></h3>
      <p class="small">Units: ${s.done} of ${s.total} · ${s.learned} cards learned · ${s.due} due</p><div class="bar ${l}"><i style="width:${s.done / s.total * 100}%"></i></div>${extra}</div>`; }).join('')}
    <div class="panel"><h3 style="margin-top:0">Last four weeks</h3><div class="log">${last28.map((l, i) => `<span class="${l}" title="${l ? LANG[l].name : 'no practice'}"></span>`).join('')}</div>
      <p class="small mute" style="margin-top:8px"><span style="color:var(--hi)">■</span> Hindi <span style="color:var(--gu)">■</span> Gujarati</p></div>
  </div>
  <h2>Understood listening</h2>
  <div class="panel">${myLangs().map(l => listenMeter(l)).join('<div style="height:12px"></div>')}<div class="row"><a class="btn" href="#listen">Listen to a story</a></div>
    ${replayDue(lang) ? '<p class="small">You have an old story to replay and see how far you\'ve come.</p>' : ''}</div>
  <h2>Also</h2>
  <div class="row"><a class="btn ghost" href="#speak">Make your own sentences</a><a class="btn ghost" href="#write">Free writing practice</a><a class="btn ghost" href="#family">Ask family to check lessons</a><a class="btn ghost" href="#course">See your roadmap</a><a class="btn ghost" href="#abc">Alphabet</a><a class="btn ghost" href="#rules">Grammar rules</a></div>`;
  document.getElementById('start').onclick = () => { override = null; startSession(lang); };
  const sw = document.getElementById('swap'); if (sw) sw.onclick = () => { override = other(lang); renderHome(); };
}

// ---------- letter add-ons: marks that change the sound ----------
const ADDONS = {hi: [], gu: []};
function buildAddons() {
  for (const lang of ['hi', 'gu']) (C.addons[lang] || []).forEach((a, i) => {
    const it = {...a, id: lang + '-a' + i, lang, kind: 'addon', t: a.m, en: a.name, idx: i};
    ITEMS[it.id] = it; ADDONS[lang].push(it);
  });
}
function addonCard(a) {
  return `<div class="rule"><span class="kicker">What it does</span><p>${esc(a.does)}</p></div>
    <div class="trick"><span class="kicker">Trick</span><p>${esc(a.trick)}</p></div>
    <div class="lines">${a.ex.map(e => `<div class="line">${sayBtn(e[0], a.lang)}<div class="t" lang="${a.lang}">${esc(e[0])}</div><div class="tr">${esc(e[1])}</div><div class="en">${esc(e[2])}</div></div>`).join('')}</div>`;
}
// "How is this said?": a word with the mark, and 4 romanizations of about the same length.
function addonQ(a) {
  const e = a.ex[Math.floor(Math.random() * a.ex.length)];
  // Near-misses of the same word: what you'd say if you misread the mark.
  const MUT = [[/n(?=[ḍṭdtgkbp])/, 'm'], [/m(?=[bp])/, 'n'], [/[nmṅ](?=[a-zḍṭ])/, ''], [/[\u0303\u0310]/, 'n'], [/[\u0303\u0310]/, ''], [/z/, 'j'], [/f/, 'ph'], [/ṛ/, 'ḍ'], [/kh/, 'k'],
    [/^([a-zṭḍ]{1,2})y/, '$1ay'], [/([kgcjtdpbs])\1/, '$1a$1'], [/ar([bcdfghjklmnpqstvwxyz])/, 'ra$1'], [/ṭ$/, 'ṭa'], [/ṇ/, 'n'], [/ḷ/, 'l'], [/jh/, 'j'], [/ā/, 'a'], [/ū/, 'u'], [/ī/, 'i'], [/ch/, 'c'], [/^([a-zṭḍ]{1,2})r/, '$1ar'], [/([kgvp])ri/, '$1ari'], [/([kgp])ru/, '$1aru'], [/ô/, 'o'], [/h$/, ''], [/([^aeiou\u0300-\u036f])$/, '$1a']];
  const base = e[1].normalize('NFD'), seen = new Set([e[1]]), wrong = [];
  // Keep only realistic misreadings: same first letter, marks only on vowels, no doubled vowels.
  const ok = w => w[0] === base[0] && !/[^aeiou][\u0300-\u0322\u0324-\u036f]/.test(w) && !/(aa|[\u0300-\u036f]a$)/.test(w);
  for (const [re, to] of shuffle(MUT)) for (const f of [e[1], base]) {
    const d = f.replace(re, to).normalize('NFD'), w = d.normalize('NFC');
    if (wrong.length < 3 && ok(d) && !seen.has(w)) { seen.add(w); wrong.push(w); }
  }
  for (const x of shuffle(ADDONS[a.lang].flatMap(x => x.ex))) { if (wrong.length >= 3) break; if (!seen.has(x[1])) { seen.add(x[1]); wrong.push(x[1]); } }
  return {w: e[0], right: e[1], en: e[2], opts: shuffle([e[1], ...wrong])};
}
function addonQHTML(a, q, graded) {
  return `<div class="kicker">${graded ? 'Review' : 'Try it'} · letter add-ons</div><p class="mute">How is this word said?</p>
    <div class="big" lang="${a.lang}">${esc(q.w)}</div>
    <div class="opts" id="adq">${q.opts.map((o, i) => `<button data-c="${i}">${esc(o)}</button>`).join('')}</div>
    <div id="back" hidden><div class="row">${sayBtn(q.w, a.lang)}<span class="tr">${esc(q.right)} · ${esc(q.en)}</span></div><div class="note small"><b>${esc(a.name)}:</b> ${esc(a.trick)}</div></div>
    <div id="gr" hidden>${gradeRow(a.id)}</div>`;
}
function bindAddonQ(a, q, first) {
  document.querySelectorAll('#adq [data-c]').forEach(b => b.onclick = () => {
    const ok = q.opts[+b.dataset.c] === q.right;
    document.querySelectorAll('#adq [data-c]').forEach(x => { x.disabled = true; if (q.opts[+x.dataset.c] === q.right) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    document.getElementById('back').hidden = false; document.getElementById('gr').hidden = false;
    suggestGrade(ok ? 3 : 1); speech.say(q.w, a.lang).catch(() => {});
  });
  bindGrades(a.id, first);
}

// ---------- the alphabet in order ----------
const toGu = s => [...s].map(ch => { const c = ch.codePointAt(0); return c >= 0x900 && c <= 0x97F ? String.fromCodePoint(c + 0x180) : ch; }).join('');
const ABC = {hi: [], gu: []};
function buildAlphabet() {
  for (const lang of ['hi', 'gu']) ABC[lang] = C.alphabet.map(([title, trick, ls]) => ({
    title: lang === 'gu' ? toGu(title) : title, trick: lang === 'gu' ? toGu(trick) : trick,
    letters: ls.filter(l => !l[2] || l[2] === lang).map(l => ({t: lang === 'gu' ? toGu(l[0]) : l[0], dev: l[0], sound: l[1]}))
  }));
}
const abcSeq = (lang, rows) => ABC[lang].slice(0, rows).flatMap(r => r.letters);
const COLS = ['plain', '+ air', 'voiced', 'voiced + air', 'nasal'];
// The whole alphabet as a grid. upto: rows learned (later rows are faded); hl: a row to highlight.
function abcGrid(lang, {upto = 99, hl = -1} = {}) {
  const R = ABC[lang];
  const cell = l => `<button class="abcL" data-abc="${esc(l.t)}" lang="${lang}"><span>${esc(l.t)}</span><small>${lang === 'gu' ? esc(l.dev) + ' · ' : ''}${esc(l.sound)}</small></button>`;
  const row = (r, i) => `<div class="abcRow ${i === hl ? 'hl' : ''} ${i >= upto ? 'later' : ''}"><div class="abcT">${i + 1}. ${esc(r.title)}</div><div class="abcLs">${r.letters.map(cell).join('')}</div></div>`;
  return `<div class="abc">${row(R[0], 0)}
    <div class="abcCols"><span></span>${COLS.map(c => `<span>${c}</span>`).join('')}</div>
    ${R.slice(1, 6).map((r, k) => row(r, k + 1)).join('')}
    ${R.slice(6).map((r, k) => row(r, k + 6)).join('')}</div>`;
}
function bindAbcGrid(lang) {
  app.querySelectorAll('[data-abc]').forEach(b => b.onclick = () => speech.say(b.dataset.abc, lang).catch(() => {}));
}
// Put a row of letters in order by tapping them.
function abcOrderHTML(lang, row, {label = 'Alphabet order'} = {}) {
  return `<div class="kicker">${esc(label)}</div><h2 style="margin-top:0">${esc(ABC[lang][row].title)}</h2>
    <p class="mute">Tap the letters in alphabet order.</p>
    <div class="tiles ans" id="aAns"></div><div class="tiles" id="aBank"></div>
    <div id="aOut" class="ai" hidden></div>
    <div class="row"><button class="btn ghost" id="aClear">Start again</button><button class="btn big" id="aNext" hidden>Next</button></div>`;
}
function bindAbcOrder(lang, row, onNext) {
  const ls = ABC[lang][row].letters;
  const tiles = shuffle(ls.map((l, k) => ({...l, k})));
  let chosen = [], mistakes = 0;
  const ans = document.getElementById('aAns'), bank = document.getElementById('aBank');
  const btn = t => `<button class="tile" data-k="${t.k}"><span lang="${lang}">${esc(t.t)}</span><small>${esc(t.sound)}</small></button>`;
  const draw = () => { ans.innerHTML = chosen.map(k => btn(ls[k] && {...ls[k], k})).join('') || '<span class="small mute">Tap the first letter</span>'; bank.innerHTML = tiles.filter(t => !chosen.includes(t.k)).map(btn).join(''); };
  bank.onclick = e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = +b.dataset.k;
    if (k !== chosen.length) { mistakes++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 500); toast(`Not yet. What comes after ${chosen.length ? ls[chosen.length - 1].t : 'the start'}?`); return; }
    chosen.push(k); speech.say(ls[k].t, lang).catch(() => {}); draw();
    if (chosen.length === ls.length) {
      const out = document.getElementById('aOut'); out.hidden = false;
      out.innerHTML = `<b class="verdict ${mistakes ? 'mid' : 'ok'}">${mistakes ? `Done, with ${mistakes} slip${mistakes > 1 ? 's' : ''}.` : 'Perfect order!'}</b><div class="note small">${esc(ABC[lang][row].trick)}</div>`;
      const nx = document.getElementById('aNext'); nx.hidden = false; nx.onclick = onNext;
      document.getElementById('aClear').hidden = true;
    }
  };
  document.getElementById('aClear').onclick = () => { chosen = []; draw(); };
  draw();
}
// "What comes after X?"
function abcNextQ(lang, rows) {
  const seq = abcSeq(lang, rows);
  const i = Math.floor(Math.random() * (seq.length - 1));
  const right = seq[i + 1];
  const wrong = shuffle(seq.filter((l, j) => j !== i + 1 && j !== i)).slice(0, 3);
  return {at: seq[i], right, opts: shuffle([right, ...wrong])};
}
function abcNextHTML(lang, q, label = 'Alphabet order') {
  return `<div class="kicker">${esc(label)}</div><p class="mute">Which letter comes next?</p>
    <div class="row" style="align-items:center"><span class="huge" lang="${lang}" style="font-size:64px">${esc(q.at.t)}</span><span class="mute" style="font-size:40px">→ ?</span></div>
    <div class="opts" id="aq">${q.opts.map((o, i) => `<button data-c="${i}" lang="${lang}" style="font-size:30px">${esc(o.t)} <small class="mute" style="font-size:14px">${esc(o.sound)}</small></button>`).join('')}</div>
    <div class="row"><button class="btn big" id="aNext" hidden>Next</button></div>`;
}
function bindAbcNext(lang, q, onNext) {
  document.querySelectorAll('#aq [data-c]').forEach(b => b.onclick = () => {
    const ok = q.opts[+b.dataset.c] === q.right;
    document.querySelectorAll('#aq [data-c]').forEach(x => { x.disabled = true; if (q.opts[+x.dataset.c] === q.right) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    speech.say(q.at.t + ', ' + q.right.t, lang).catch(() => {});
    const nx = document.getElementById('aNext'); nx.hidden = false; nx.onclick = onNext;
  });
}
const ABC_INTRO = 'The pattern: the letters are ordered by where they are made in your mouth, from the throat to the lips. Vowels come first. Then a 5 × 5 grid: each row is one place in the mouth, and every row goes plain → with a puff of air → voiced → voiced with air → nasal (क ख ग घ ङ). Learn one row and you know the shape of all five.';
let ab = {lang: null, mode: null, q: null, row: 0};
function renderAbc() {
  const lang = ab.lang || override || todayLang().lang;
  document.body.dataset.lang = lang;
  SAY.length = 0;
  const learned = S.profile.abc[lang] || 0;
  const tabs = `${langTabs(lang)}`;
  let practice = `<div class="row"><button class="btn" id="abNext">What comes next?</button><button class="btn ghost" id="abRow">Put a row in order</button></div>`;
  if (ab.mode === 'next') practice = `<section class="stage" style="min-height:0">${abcNextHTML(lang, ab.q, 'Practice')}</section>`;
  if (ab.mode === 'row') practice = `<section class="stage" style="min-height:0">${abcOrderHTML(lang, ab.row, {label: 'Practice'})}</section>`;
  app.innerHTML = `<h1>Alphabet</h1>${tabs}
    <div class="trick"><span class="kicker">The trick</span><p>${esc(ABC_INTRO)}</p>${lang === 'gu' ? '<p class="small">Gujarati uses exactly the same order as Hindi. The small Devanagari letter under each one is its twin. ળ comes after હ.</p>' : ''}</div>
    <p class="small mute">${learned >= ABC[lang].length ? 'You have learned every row in your sessions.' : `Learned in your sessions: ${learned} of ${ABC[lang].length} rows.${lang === 'gu' && S.profile.script < C.gu.script.length ? ' Gujarati rows start once you finish the script lessons.' : ''}`} Tap any letter to hear it.</p>
    ${abcGrid(lang)}<h2>Practise</h2>${practice}
    <h2>Letter add-ons</h2><p class="small mute">Marks that change how a letter sounds. Sessions teach one at a time after ${lang === 'gu' ? 'the script lessons' : 'you start the alphabet'}.</p>
    <div class="units">${ADDONS[lang].map(a => `<details class="unit"><summary><b><span lang="${lang}">${esc(a.m)}</span> · ${esc(a.name)}</b>${S.cards[a.id] ? '<span class="st done">Learned</span>' : ''}</summary><div class="body">${addonCard(a)}</div></details>`).join('')}</div>`;
  bindAbcGrid(lang);
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { ab = {lang: b.dataset.l, mode: null}; renderAbc(); });
  const again = m => () => { ab.mode = m; if (m === 'next') ab.q = abcNextQ(lang, ABC[lang].length); else ab.row = Math.floor(Math.random() * ABC[lang].length); renderAbc(); document.querySelector('.stage').scrollIntoView({block: 'center'}); };
  const nb = document.getElementById('abNext'); if (nb) nb.onclick = again('next');
  const rb = document.getElementById('abRow'); if (rb) rb.onclick = again('row');
  if (ab.mode === 'next') { bindAbcNext(lang, ab.q, again('next')); document.getElementById('aNext').textContent = 'Another'; }
  if (ab.mode === 'row') { bindAbcOrder(lang, ab.row, again('row')); document.getElementById('aNext').textContent = 'Another row'; }
}

// ---------- Claude drafts the planned units ----------
const drafting = {};
function learnerLine(lang) {
  const p = S.profile, lv = (p.level || {})[lang];
  if (lv == null) return lang === 'gu' ? 'The learner reads Devanagari, speaks some Hindi and is still getting used to Gujarati script, so keep sentences short.' : 'The learner reads Devanagari and speaks intermediate Hindi.';
  const talk = ['cannot really speak it yet', 'can say words and set phrases', 'can hold simple conversations', 'can say most things they want to'][(p.talk || {})[lang] || 0];
  return `The learner ${lv < 0 ? 'is a beginner' : `understands ${LV[lv]}-level speech`}, ${talk}, and ${canRead(lang) ? 'reads' : "can't yet read"} ${scriptName(lang)}.${myLangs().length > 1 ? ` They are also learning ${LANG[other(lang)].name}.` : ''}`;
}
function unitPrompt(lang, idx) {
  const s = C[lang].syllabus[idx], L = LANG[lang].name, O = LANG[other(lang)].name;
  const u0 = C[lang].units[Math.min(1, C[lang].units.length - 1)];
  const sample = JSON.stringify({dialogue: u0.dialogue.slice(0, 2), phrases: u0.phrases.slice(0, 2)});
  const prev = C[lang].units.filter((u, i) => u && i < idx).slice(-4).map(u => u.title).join('; ');
  return `You are writing unit ${idx + 1} of a ${L} course. The learner wants to sound natural: teach what people really say to family and friends, not textbook-formal language. Label registers honestly. ${learnerLine(lang)}
Unit plan. Title: "${s.title}". Level: ${s.level}. Goal: the learner can ${s.can.charAt(0).toLowerCase() + s.can.slice(1)}. Theme: ${s.theme}. Grammar pattern: ${s.pattern}.
Earlier units: ${prev}. Don't repeat their phrases.
Write:
- scene: one sentence setting the scene.
- dialogue: 8 to 10 lines between named people (Indian names), realistic and natural for the level.
- notes: 2 or 3 short notes on how things work (usage, culture, pronunciation). The grammar pattern is taught separately, so notes cover other things.
- phrases: 8 useful phrases from the dialogue or the theme. Register is one of casual, friendly, polite, formal, filmy, poetic, devotional. The note says when to use it.
- pattern: the grammar pattern, with the rule as a short formula, a memory trick, 3 examples and 4 drills. In each drill the learner changes a starting sentence by applying the rule; give 2 wrong answers that a learner who misapplies the rule would write. compare: the same idea in ${O}, in one sentence (write ${O} words in ${O} script).
Script: ${scriptName(lang)}. Romanize in the same style as these rows from the course: ${sample}
Return only JSON: {"scene":"","dialogue":[["who","script","romanization","English"]],"notes":[["title","body"]],"phrases":[["script","romanization","English","register","note"]],"pattern":{"title":"","rule":"","trick":"","examples":[["script","romanization","English"]],"drills":[["instruction","starting sentence","answer","answer romanization","English meaning of answer",["wrong 1","wrong 2"],"starting sentence romanization"]],"compare":""}}`;
}
function cleanUnit(lang, idx, r) {
  const s = C[lang].syllabus[idx];
  const strs = (a, n) => Array.isArray(a) && a.length >= n && a.slice(0, n).every(x => typeof x === 'string' && x.trim());
  const dialogue = (r.dialogue || []).filter(x => strs(x, 4)).map(x => x.slice(0, 4).map(String));
  const phrases = (r.phrases || []).filter(x => strs(x, 3)).map(x => [x[0], x[1], x[2], String(x[3] || 'friendly'), String(x[4] || '')]);
  if (dialogue.length < 4 || phrases.length < 4) throw new Error('bad unit');
  const unit = {title: s.title, level: s.level, scene: String(r.scene || ''), dialogue, notes: (r.notes || []).filter(x => strs(x, 2)).map(x => [x[0], x[1]]), phrases, drafted: true, at: Date.now()};
  const p = r.pattern;
  if (p && p.rule && Array.isArray(p.drills)) {
    const drills = p.drills.filter(d => strs(d, 5)).map(d => [d[0], d[1], d[2], d[3], d[4], (Array.isArray(d[5]) ? d[5] : []).map(String).filter(w => w && w !== d[2]).slice(0, 3), String(d[6] || '')]);
    if (drills.length >= 2) unit.pattern = {title: String(p.title || s.pattern), rule: String(p.rule), trick: String(p.trick || ''), examples: (p.examples || []).filter(x => strs(x, 3)).map(x => x.slice(0, 3)), drills, compare: p.compare ? {lang: other(lang), text: String(p.compare)} : null};
  }
  return unit;
}
// The next unit to write: the learner's current one if it's missing, otherwise the one after it.
function nextDraft(lang) {
  const u = S.profile.pos[lang].u;
  for (const i of [u, u + 1]) if (i < C[lang].syllabus.length && !C[lang].units[i]) return i;
  return -1;
}
function draftUnit(lang, quiet) {
  if (drafting[lang]) return drafting[lang];
  const idx = nextDraft(lang);
  if (!ai.s || idx < 0) return Promise.resolve();
  drafting[lang] = writeUnit(lang, idx, quiet).finally(() => { drafting[lang] = null; if (route() === 'course') renderCourse(); });
  if (route() === 'course') renderCourse();
  return drafting[lang];
}
async function writeUnit(lang, idx, quiet) {
  await null;
  try {
    let unit = null;
    for (let tries = 0; tries < 2 && !unit; tries++) { try { unit = cleanUnit(lang, idx, await askJSON(unitPrompt(lang, idx))); } catch (e) { if (e && e.code === 'rate_limited') throw e; } }
    if (!unit) throw new Error('bad');
    if (C[lang].units[idx]) return;
    S.drafts[draftKey(lang, idx)] = unit;
    store.saveDraft(draftKey(lang, idx));
    registerUnit(lang, unit, idx, true);
    if (!quiet) toast(`Your next ${LANG[lang].name} unit is ready: ${unit.title}`);
  } catch (e) {
    if (!quiet) toast(e && e.code === 'rate_limited' ? 'Busy right now. The next unit will be generated later.' : 'Could not generate the next unit just now.');
  }
}
// Keep the next unit written ahead of time, so a session never runs out.
function ensureDrafts() {
  for (const lang of myLangs()) if (S.profile.placed[lang] && nextDraft(lang) >= 0) draftUnit(lang, true);
}

// ---------- listening: stories at your level, and the understood-time counter ----------
// Rating options: [stored %, label]. Time counts as "understood" from about a third upwards.
const PCTS = [[15, 'Almost nothing', 'under a third'], [40, 'The gist', 'a third to a half'], [65, 'More than half', 'half to 80%'], [90, 'Nearly everything', 'over 80%']];
const pctLabel = p => (PCTS.find(x => x[0] === p) || PCTS[1])[1].toLowerCase();
const TOPICS = {family: 'Family life', cricket: 'Cricket commentary', festival: 'Festivals and culture', faith: 'Temple and epics', song: 'Songs and films', travel: 'Travel', funny: 'Something funny', daily: 'Everyday life'};
const LIS_LEVELS = ['', '6 very short sentences (3 to 5 words), present tense, with lots of repetition', '8 short sentences (4 to 6 words), simple present, with key words repeated', '10 short sentences, present and simple past, common words only', '12 sentences, past and future mixed, everyday vocabulary', '14 natural sentences with some connected clauses', '16 natural sentences at everyday conversational level, with common idioms', '18 sentences of rich, natural speech with idioms and opinions', '20 sentences as told by a fluent native storyteller, nothing simplified'];
const lis = lang => { const p = S.profile; if (!p.lis) p.lis = defProfile().lis; return p.lis[lang]; };
const REPLAY_AFTER = 21 * DAY;
function logListening(lang, min, pct, src) {
  const L = lis(lang);
  if (pct >= 30) L.min = +((L.min || 0) + min).toFixed(1);
  S.profile.lis.log.push({d: dayKey(), l: lang, m: +min.toFixed(1), p: pct, s: src});
  S.profile.lis.log = S.profile.lis.log.slice(-300);
  store.saveProfile();
}
const fmtMin = m => m < 60 ? `${Math.round(m)} min` : `${(m / 60).toFixed(1)} h`;
const weekMin = lang => { const from = dayKey(new Date(Date.now() - 6 * DAY)); return ((S.profile.lis || {}).log || []).filter(x => x.l === lang && x.d >= from && x.p >= 30).reduce((n, x) => n + x.m, 0); };
function listenMeter(lang) {
  const m = lis(lang).min || 0, goal = [1, 5, 10, 25, 50, 100, 200, 300, 600, 1000].find(h => h * 60 > m) || 2000;
  return `<b>${LANG[lang].name}: ${fmtMin(m)} understood</b> <span class="small mute">· ${fmtMin(weekMin(lang))} in the last 7 days · next milestone ${goal} h</span><div class="bar ${lang}"><i style="width:${Math.min(100, m / (goal * 60) * 100)}%"></i></div>`;
}
const storyList = lang => Object.entries(S.stories).filter(([, s]) => s.lang === lang && s.runs && s.runs.length).sort((a, b) => b[1].at - a[1].at);
// A story worth replaying: first heard 3+ weeks ago, not fully understood then, not replayed lately.
const replayDue = lang => storyList(lang).filter(([, s]) => { const l = s.runs[s.runs.length - 1]; return l.p < 90 && Date.now() - l.at > REPLAY_AFTER; }).pop();
async function makeStory(lang, topic) {
  const L = LANG[lang].name, lvl = lis(lang).lvl;
  const known = shuffle(Object.keys(S.cards).map(id => ITEMS[id]).filter(x => x && x.lang === lang && (x.kind === 'phrase' || x.kind === 'word'))).slice(0, 25).map(x => x.t);
  const recent = storyList(lang).slice(0, 6).map(([, s]) => s.title).join('; ');
  const r = await askJSON(`Write a short listening story in natural spoken ${L}, the way people really talk, for a learner. Topic: ${TOPICS[topic]}.
Difficulty: ${LIS_LEVELS[lvl]}. ${learnerLine(lang)}
The learner should be able to follow roughly half to three quarters of it by ear. Make it interesting, with a small surprise or joke. Reuse new words two or three times so they can be guessed from context.
${known.length ? `Words and phrases they know (use some where they fit): ${known.join(' | ')}.` : ''}${recent ? ` Don't repeat these stories: ${recent}.` : ''}
Write original text: no real song lyrics or quoted film lines. Script: ${scriptName(lang)}. ${lang === 'gu' ? 'Romanize like: kem cho, mane bhūkh lāgī che.' : 'Romanize simply, like: main ja raha hoon.'}
Return only JSON: {"title":"short English title that gives nothing away","lines":[["sentence","romanization","English"]],"key":[["word","romanization","English"]],"questions":[{"q":"question in English about what happened","right":"answer","wrong":["same length, plausible","...","..."]}]}
Give 4 key words that unlock the story and 3 questions about meaning.`);
  const ok3 = a => Array.isArray(a) ? a.filter(x => Array.isArray(x) && x.length >= 3 && x.slice(0, 3).every(y => typeof y === 'string' && y.trim())).map(x => x.slice(0, 3)) : [];
  const lines = ok3(r && r.lines);
  if (lines.length < 4) throw new Error('bad story');
  const qs = (Array.isArray(r.questions) ? r.questions : []).filter(q => q && q.q && q.right && Array.isArray(q.wrong) && q.wrong.length >= 2).slice(0, 3).map(q => ({q: String(q.q), right: String(q.right), opts: shuffle([String(q.right), ...q.wrong.slice(0, 3).map(String)])}));
  return {lang, topic, lvl, title: String(r.title || TOPICS[topic]), lines, key: ok3(r.key).slice(0, 5), qs, at: Date.now(), runs: []};
}
// Without Claude: the dialogue of a unit you've reached.
function unitStory(lang) {
  const us = C[lang].units.slice(0, Math.max(1, S.profile.pos[lang].u + 1)).filter(Boolean);
  const u = us[Math.floor(Math.random() * us.length)];
  return {lang, topic: 'unit', lvl: lis(lang).lvl, title: u.title, lines: u.lines.map(l => [l.t, l.tr, l.en]), key: [], qs: [], at: Date.now(), runs: []};
}
let li = {lang: null, st: null, id: null, busy: false};
let playing = null;
function stopStory() { if (!playing) return; playing.stop = true; if (speech.t && speech.t.stop) { try { speech.t.stop(); } catch {} } if (window.speechSynthesis) speechSynthesis.cancel(); }
// Plays the story and returns the minutes actually heard.
async function playStory(s) {
  const me = playing = {stop: false}, t0 = Date.now(), rate = S.profile.rate || 0.9;
  const est = s.lines.reduce((n, l) => n + splitWords(l[0]).length, 0) / 100 / rate;
  let done = false;
  if (S.profile.engine === 'claude' && speech.t) {
    try { await speech.t.speak(s.lines.map(l => ({text: l[0], language: s.lang})), {rate}); done = true; } catch (e) { if (e && e.code === 'not_granted') speech.t = null; }
  }
  if (!done && !me.stop && window.speechSynthesis) for (const l of s.lines) {
    if (me.stop) break;
    speech.device(l[0], s.lang, rate); await sleep(300);
    while (speechSynthesis.speaking && !me.stop) await sleep(200);
  }
  if (playing === me) playing = null;
  return Math.min((Date.now() - t0) / 60e3, est * 1.8);
}
function renderListen() {
  const lang = li.lang || override || todayLang().lang;
  document.body.dataset.lang = lang; SAY.length = 0;
  if (li.st) return renderStory();
  const rd = replayDue(lang), past = storyList(lang).slice(0, 12);
  app.innerHTML = `<h1>Listen</h1><p>Short stories at your level. Listen first, without reading. You don't need every word: following the story is what counts.</p>
    ${langTabs(lang)}
    <div class="panel">${listenMeter(lang)}<p class="small mute" style="margin-bottom:0">This counts time spent on ${LANG[lang].name} you could mostly follow. It grows as you listen, here or anywhere else.</p></div>
    ${rd ? `<div class="trick"><span class="kicker">Then and now</span><p>On ${new Date(rd[1].runs[0].at).toLocaleDateString()} you followed ${pctLabel(rd[1].runs[0].p)} of “${esc(rd[1].title)}”. How much do you follow now?</p><button class="btn" data-story="${esc(rd[0])}">Listen again</button></div>` : ''}
    <h2>New story</h2>${li.busy ? '<p class="mute">Generating a story at your level…</p>' : ai.s
      ? `<div class="row">${Object.entries(TOPICS).sort((a, b) => (S.profile.likes || []).includes(b[0]) - (S.profile.likes || []).includes(a[0])).map(([k, v]) => `<button class="btn ghost" data-topic="${k}">${v}</button>`).join('')}</div><p class="small mute">Level ${lis(lang).lvl} of 8. It moves up or down with how much you follow.</p>`
      : '<div class="row"><button class="btn" id="unitSt">Listen to a unit dialogue</button></div><p class="small mute">New stories need Claude, which works when you open Rozana on claude.ai while signed in.</p>'}
    <h2>Listened somewhere else?</h2><p class="small mute">Family talk, a show, or match commentary in ${LANG[lang].name} counts too, as long as you were paying attention and not reading English subtitles.</p>
    <div class="row"><label>Minutes <input type="number" id="logMin" min="1" max="600" inputmode="numeric" style="width:90px"></label><label>I followed <select id="logPct">${PCTS.map(([v, a, b]) => `<option value="${v}" ${v === 40 ? 'selected' : ''}>${a} (${b})</option>`).join('')}</select></label><button class="btn ghost" id="logGo">Add</button></div>
    ${past.length ? `<h2>Your stories</h2><div class="units">${past.map(([id, s]) => `<button class="btn ghost" style="justify-content:space-between;text-align:left" data-story="${esc(id)}"><span>${esc(s.title)}</span><span class="small mute">${s.runs.map(r => pctLabel(r.p)).slice(-3).join(' → ')}</span></button>`).join('')}</div>` : ''}`;
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { li.lang = b.dataset.l; renderListen(); });
  const open = (s, id) => { li.st = s; li.id = id; li.heard = 0; li.plays = 0; li.text = false; li.pct = 0; li.ans = {}; if (route() === 'listen') { renderListen(); window.scrollTo(0, 0); } };
  app.querySelectorAll('[data-story]').forEach(b => b.onclick = () => open(S.stories[b.dataset.story], b.dataset.story));
  app.querySelectorAll('[data-topic]').forEach(b => b.onclick = async () => {
    if (li.busy) return; li.busy = true; renderListen();
    let s = null, err = null;
    try { s = await makeStory(lang, b.dataset.topic); } catch (e) { err = e; }
    li.busy = false;
    if (s) open(s, lang + '_' + s.at); else { toast(err && err.code === 'rate_limited' ? 'Busy right now. Try again in a moment.' : 'Could not generate a story just now. Try again.'); if (route() === 'listen') renderListen(); }
  });
  const us = document.getElementById('unitSt'); if (us) us.onclick = () => { const s = unitStory(lang); open(s, lang + '_' + s.at); };
  document.getElementById('logGo').onclick = () => {
    const m = +document.getElementById('logMin').value, p = +document.getElementById('logPct').value;
    if (!(m >= 1 && m <= 600)) { toast('Enter how many minutes, from 1 to 600.'); return; }
    logListening(lang, m, p, 'outside');
    toast(p >= 30 ? `Added ${m} minutes.` : 'Noted, but it doesn\'t count yet: try something easier next time.'); renderListen();
  };
}
function renderStory() {
  const s = li.st, lang = s.lang, rated = li.pct > 0, first = s.runs[0], prev = s.runs.length > (rated ? 1 : 0) ? first : null;
  document.body.dataset.lang = lang;
  app.innerHTML = `<div class="row"><button class="linkish" id="stBack">← All stories</button></div><h1>${esc(s.title)}</h1>
    ${s.key.length && !rated ? `<div class="note small"><b>Words that help:</b> ${s.key.map(k => `<span lang="${lang}">${esc(k[0])}</span> (${esc(k[1])}) ${esc(k[2])}`).join(' · ')}</div>` : ''}
    <div class="row"><button class="btn big" id="stPlay">${ICON} ${playing ? 'Stop' : li.plays ? 'Listen again' : 'Listen'}</button>${rated ? '' : `<button class="btn ghost" id="stText">${li.text ? 'Hide' : 'Show'} the ${LANG[lang].name} text</button>`}</div>
    ${rated ? '' : `<p class="small mute">${li.plays ? 'Once or twice more helps. Read along only after you have tried by ear.' : 'Just listen the first time. Guess from the words you know.'} The English comes at the end.</p>`}
    ${li.text || rated ? `<div class="lines">${s.lines.map(l => `<div class="line">${sayBtn(l[0], lang)}<div class="t" lang="${lang}">${esc(l[0])}</div><div class="tr">${esc(l[1])}</div>${rated ? `<div class="en">${esc(l[2])}</div>` : ''}</div>`).join('')}</div>` : ''}
    ${li.plays && s.qs.length ? `<h2>What happened?</h2>${s.qs.map((q, i) => `<p style="margin-bottom:4px"><b>${esc(q.q)}</b></p><div class="opts">${q.opts.map((o, j) => { const a = li.ans[i]; return `<button data-q="${i}" data-j="${j}" ${a != null ? 'disabled' : ''} class="${a != null && o === q.right ? 'right' : a === j ? 'wrong' : ''}">${esc(o)}</button>`; }).join('')}</div>`).join('')}` : ''}
    ${li.plays && !rated ? `<h2>How much did you follow?</h2><p class="small mute">By ear, before reading. A rough guess is fine: it sets the level of your next story.</p><div class="opts" id="stPct">${PCTS.map(([v, a, b]) => `<button data-pct="${v}"><b>${a}</b> <span class="small mute">${b}</span></button>`).join('')}</div>` : ''}
    ${rated ? `<div class="trick"><p>${prev ? `<b>First time: ${pctLabel(prev.p)}. Now: ${pctLabel(li.pct)}.</b> ` : ''}${li.pct >= 30 ? `${li.credit < 1 ? 'Under a minute' : fmtMin(li.credit)} added to your understood ${LANG[lang].name}.` : 'That one was too hard, so it isn\'t counted. The next story will be easier.'}</p></div>
      <div class="row"><button class="btn big" id="stDone">Another story</button></div>` : ''}`;
  document.getElementById('stBack').onclick = () => { stopStory(); li.st = null; renderListen(); };
  document.getElementById('stPlay').onclick = async () => {
    if (playing) { stopStory(); return; }
    const p = playStory(s); renderStory();
    const m = await p;
    if (li.st !== s) return;
    if (li.pct) { if (li.pct >= 30 && m > 0.05) logListening(lang, m, li.pct, 'story'); } else li.heard += m;
    if (m > 0.05) li.plays++; else toast('No sound played. Check the voice in Settings.');
    if (route() === 'listen') renderStory();
  };
  const tx = document.getElementById('stText'); if (tx) tx.onclick = () => { li.text = !li.text; renderStory(); };
  app.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { li.ans[b.dataset.q] = +b.dataset.j; renderStory(); });
  app.querySelectorAll('[data-pct]').forEach(b => b.onclick = () => {
    const isNew = !s.runs.length;
    li.pct = +b.dataset.pct; li.credit = li.heard;
    s.runs.push({at: Date.now(), p: li.pct}); S.stories[li.id] = s; store.saveStory(li.id);
    const L = lis(lang);
    if (isNew && s.topic !== 'unit') L.lvl = Math.min(8, Math.max(1, L.lvl + (li.pct < 30 ? -1 : li.pct >= 80 ? 1 : 0)));
    logListening(lang, li.heard, li.pct, 'story'); renderStory();
  });
  const dn = document.getElementById('stDone'); if (dn) dn.onclick = () => { stopStory(); li.st = null; renderListen(); window.scrollTo(0, 0); };
}

// ---------- roadmap ----------
const LEVELS = {A1: 'Basics', A2: 'Getting comfortable', B1: 'Everyday conversations', B2: 'Real-world fluency', C1: 'Advanced and nuanced'};
let courseLang = null, openNode = null;
function unitDetail(u, lang) {
  return `<p class="mute">${esc(u.scene)}</p>
    ${u.drafted ? '<p class="small"><span class="pill">Drafted by Claude</span> Not checked by family yet. <a href="#family">Ask family to check it</a>.</p>' : ''}
    <div class="lines">${u.lines.map(l => `<div class="line">${sayBtn(l.t, lang)}<div class="who">${esc(l.who)}</div><div class="t" lang="${lang}">${esc(l.t)}</div><div class="tr">${esc(l.tr)}</div><div class="en">${esc(l.en)}</div>${famHTML(l.id)}</div>`).join('')}</div>
    ${u.notes.map(n => `<div class="note" style="margin-top:10px"><b>${esc(n[0])}.</b> ${esc(n[1])}</div>`).join('')}
    ${PATTERNS[lang].filter(x => x.unit === u.id).map(x => `<p class="small">Grammar pattern: <a href="#rules">${esc(x.title)}</a>${S.cards[x.id] ? ' ✓' : ''}</p>`).join('')}
    <h3>Phrases</h3><div class="lines">${u.cards.map(c => `<div class="line">${sayBtn(c.t, lang)}<div class="t" lang="${lang}">${esc(c.t)} ${regTag(c.reg)}</div><div class="tr">${esc(c.tr)}</div><div class="en">${esc(c.en)}${c.note ? ` <span class="small mute">· ${esc(c.note)}</span>` : ''}</div>${famHTML(c.id)}</div>`).join('')}</div>`;
}
function renderCourse() {
  const lang = courseLang || (override || todayLang().lang);
  document.body.dataset.lang = lang;
  SAY.length = 0;
  const p = S.profile.pos[lang], syl = C[lang].syllabus, units = C[lang].units;
  const tabs = `${langTabs(lang)}`;
  const state = i => (i < p.u || (units[i] && S.profile.known.includes(units[i].id))) ? 'done' : i === p.u ? 'now' : 'later';
  const nodes = [];
  // Script and alphabet come first.
  const abcN = S.profile.abc[lang] || 0, abcT = ABC[lang].length;
  if (lang === 'gu') {
    C.gu.script.forEach((L, i) => nodes.push({key: 's' + i, level: 'A1', sec: 'Script', icon: toGu('क'), title: `Script ${i + 1}: ${L.title}`, can: 'Read and write: ' + L.items.map(x => x.t).join(' '), st: i < S.profile.script ? 'done' : i === S.profile.script ? 'now' : 'later',
      body: `<p>${esc(L.note)}</p><div class="letters">${L.items.map(x => `<button class="letter" data-ex="${esc(x.id)}"><span class="g gu" lang="gu">${esc(x.t)}</span><span class="d">= ${esc(x.dev)} <span class="mute">${esc(x.sound)}</span></span><span class="gu" lang="gu">${esc(x.ex)}</span><span class="small mute">${esc(x.extr)}, ${esc(x.exen)}</span></button>`).join('')}</div>`}));
  }
  nodes.push({key: 'abc', level: 'A1', sec: lang === 'gu' ? 'Script' : null, icon: lang === 'gu' ? 'અ' : 'अ', title: 'The alphabet in order', can: `Say the alphabet in order and know the 5 × 5 grid (${abcN} of ${abcT} rows)`, st: abcN >= abcT ? 'done' : (lang === 'hi' || S.profile.script >= C.gu.script.length) ? 'now' : 'later', body: `<p>One row per session. <a href="#abc">Open the alphabet page</a> to see the whole grid and practise.</p>`});
  syl.forEach((s, i) => {
    const u = units[i], st = state(i);
    let body;
    if (u) body = unitDetail(u, lang);
    else if (drafting[lang] && i === nextDraft(lang)) body = '<p class="mute">Generating this unit…</p>';
    else body = `<p class="mute">Planned. Claude writes this unit from the plan when you get close, and family can check it.</p><p class="small"><b>Grammar pattern:</b> ${esc(s.pattern)} · <b>Theme:</b> ${esc(s.theme)}</p>${ai.s && i === nextDraft(lang) ? '<button class="btn ghost" id="draftNow">Write it now</button>' : ''}`;
    nodes.push({key: 'u' + i, level: s.level, num: i + 1, title: s.title, can: s.can, pattern: s.pattern, st, drafted: u && u.drafted, planned: !u, body});
  });
  const canNow = syl.filter((s, i) => state(i) === 'done'), nowU = syl[p.u], soon = syl.slice(p.u + 1, p.u + 4);
  const summary = `<div class="grid2 rmSum">
    <div class="panel"><h3>You can now</h3>${canNow.length ? `<ul>${canNow.slice(-4).map(s => `<li>${esc(s.can)}</li>`).join('')}</ul>${canNow.length > 4 ? `<p class="small mute">…and ${canNow.length - 4} more</p>` : ''}` : '<p class="small mute">Finish your first unit to start this list.</p>'}</div>
    <div class="panel"><h3>Working on</h3>${nowU ? `<p><b>${esc(nowU.title)}</b></p><p class="small">${esc(nowU.can)}</p>` : '<p>You have finished the course!</p>'}</div>
    <div class="panel"><h3>Coming up</h3><ul>${soon.map(s => `<li>${esc(s.can)}</li>`).join('') || '<li>The end of the course</li>'}</ul></div></div>`;
  const done = syl.filter((s, i) => state(i) === 'done').length;
  let html = '', lastSec = '';
  const SH = [0, 36, 56, 36, 0, -36, -56, -36];
  nodes.forEach((n, k) => {
    const sec = n.sec || n.level;
    if (sec !== lastSec) { lastSec = sec; html += `<h2 class="rmSec">${n.sec ? esc(n.sec) : `${n.level} · ${LEVELS[n.level]}`}</h2>`; }
    const open = openNode === n.key;
    html += `<div class="node ${n.st}${n.planned ? ' planned' : ''}" style="--sh:${SH[k % 8]}px">
      <button class="dot" data-node="${n.key}" aria-expanded="${open}" aria-label="${esc(n.title)}">${n.st === 'done' ? '✓' : n.icon ? `<span lang="${lang}">${esc(n.icon)}</span>` : n.num}</button>
      <div class="nodeT"><b>${esc(n.title)}</b>${n.st === 'now' ? ' <span class="st now">You are here</span>' : ''}${n.drafted ? ' <span class="pill">Claude draft</span>' : ''}<div class="small">${esc(n.can)}</div>${n.pattern ? `<div class="small mute">Pattern: ${esc(n.pattern)}</div>` : ''}</div>
    </div>${open ? `<div class="nodeBody panel">${n.body}</div>` : ''}`;
  });
  app.innerHTML = `<h1>Roadmap</h1>${tabs}
    <p class="small mute">${LANG[lang].name}: ${done} of ${syl.length} units done. Tap any step to see what's in it.</p>
    <div class="bar ${lang}"><i style="width:${done / syl.length * 100}%"></i></div>
    ${summary}<div class="path">${html}</div>`;
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { courseLang = b.dataset.l; openNode = null; renderCourse(); });
  app.querySelectorAll('[data-node]').forEach(b => b.onclick = () => { openNode = openNode === b.dataset.node ? null : b.dataset.node; renderCourse(); });
  app.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => speech.say(ITEMS[b.dataset.ex].ex, 'gu'));
  const dn = document.getElementById('draftNow'); if (dn) dn.onclick = () => draftUnit(lang);
}

// ---------- free writing ----------
let wr = {lang: 'hi', id: null};
function renderWrite() {
  const lang = wr.lang;
  document.body.dataset.lang = lang;
  SAY.length = 0;
  const pool = lang === 'hi' ? Object.values(ITEMS).filter(x => x.kind === 'write') : Object.values(ITEMS).filter(x => x.kind === 'letter');
  if (!wr.id || !ITEMS[wr.id] || ITEMS[wr.id].lang !== lang) wr.id = pool[0].id;
  const it = ITEMS[wr.id];
  const opts = pool.map(x => `<option value="${esc(x.id)}" ${x.id === it.id ? 'selected' : ''}>${esc(x.t)}  ${esc(x.kind === 'letter' ? '= ' + x.dev : x.en)}</option>`).join('');
  app.innerHTML = `<h1>Writing practice</h1>
    ${langTabs(lang, l => l === 'hi' ? 'Hindi words' : 'Gujarati letters')}
    <div class="row"><label for="pick" style="flex:none">Practise</label><select id="pick" style="max-width:360px">${opts}</select><button class="btn ghost" id="rand">Random</button></div>
    <div class="row" style="margin:12px 0">${sayBtn(it.kind === 'letter' ? it.ex : it.t, lang)}<span class="big ${lang}" lang="${lang}" style="font-size:40px">${esc(it.t)}</span><span class="tr">${esc(it.kind === 'letter' ? it.dev + ' · ' + it.sound : it.tr + ' · ' + it.en)}</span></div>
    ${it.focus ? `<p class="small mute">Focus: ${esc(it.focus)}</p>` : ''}
    ${padBlock(it, {guide: true})}
    <p class="small mute">Trace with the guide, then hide it and write from memory.${ai.s && ai.img ? ' "Check" looks at your writing and points out what to fix.' : ''}</p>`;
  bindPad(it, true);
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { wr = {lang: b.dataset.l, id: null}; renderWrite(); });
  document.getElementById('pick').onchange = e => { wr.id = e.target.value; renderWrite(); };
  document.getElementById('rand').onclick = () => { wr.id = pool[Math.floor(Math.random() * pool.length)].id; renderWrite(); };
}

// ---------- family review ----------
let fam = {lang: 'hi', unit: 'hi-u1', onlyNew: false};
function refreshFamilyBadges() {
  for (const el of app.querySelectorAll('.rv[data-id]')) {
    const r = S.reviews[el.dataset.id];
    const b = el.querySelector('.saved');
    if (b) b.textContent = r && r.verdict ? 'Saved: ' + ({ok: 'natural', awkward: 'a bit off', wrong: 'not how people say it'}[r.verdict] || '') : '';
  }
}
function famText() {
  return Object.entries(S.reviews).filter(([id, r]) => ITEMS[id] && r.verdict).map(([id, r]) => {
    const it = ITEMS[id];
    return `${it.t} (${it.en}): ${r.verdict}${r.better ? ' → ' + r.better : ''}${r.note ? ' · ' + r.note : ''}`;
  }).join('\n');
}
function renderFamily() {
  const lang = fam.lang;
  document.body.dataset.lang = lang;
  SAY.length = 0;
  const units = C[lang].units;
  if (!UNITS[fam.unit] || UNITS[fam.unit].lang !== lang) fam.unit = units[0].id;
  const u = UNITS[fam.unit];
  let items = [...u.lines, ...u.cards];
  if (fam.onlyNew) items = items.filter(x => !(S.reviews[x.id] && S.reviews[x.id].verdict));
  const reviewed = Object.keys(S.reviews).filter(id => ITEMS[id] && ITEMS[id].lang === lang && S.reviews[id].verdict).length;
  const total = units.reduce((n, u) => n + u.lines.length + u.cards.length, 0);
  app.innerHTML = `<h1>Family review</h1>
    <p class="en">For a native speaker: please read or listen to each line and say whether it sounds like something people really say.</p>
    <p class="small mute">If a line sounds off, type how you would say it. Your version replaces it in the lessons. ${store.db ? '' : 'Feedback is kept on this device; use Copy to send it.'}</p>
    <div class="tabs" role="group" aria-label="Language">${['hi', 'gu'].map(l => `<button data-l="${l}" aria-pressed="${l === lang}">${LANG[l].name}</button>`).join('')}</div>
    <div class="row"><select id="unit" style="max-width:420px" aria-label="Unit">${units.map((x, i) => `<option value="${x.id}" ${x.id === u.id ? 'selected' : ''}>${i + 1}. ${esc(x.title)}</option>`).join('')}</select>
    <label class="row" style="font-weight:400"><input type="checkbox" id="onlyNew" ${fam.onlyNew ? 'checked' : ''} style="width:22px;height:22px"> Only lines not checked yet</label></div>
    <p class="small mute">${reviewed} of ${total} ${LANG[lang].name} lines checked so far.</p>
    <div class="units">${items.map(x => { const r = S.reviews[x.id] || {};
      return `<div class="rv" data-id="${esc(x.id)}">
        <div class="row">${sayBtn(x.t, lang)}<span class="big ${lang}" lang="${lang}" style="font-size:28px">${esc(x.t)}</span>${x.reg ? regTag(x.reg) : ''}</div>
        <div class="tr">${esc(x.tr)}</div><div>${x.who ? `<b>${esc(x.who)}:</b> ` : ''}${esc(x.en)}</div>
        <div class="verdicts">${[['ok', 'Natural'], ['awkward', 'A bit off'], ['wrong', 'Nobody says this']].map(([v, l]) => `<button data-v="${v}" aria-pressed="${r.verdict === v}">${l}</button>`).join('')}</div>
        <label for="b-${esc(x.id)}">How would you say it? (optional)</label><input type="text" id="b-${esc(x.id)}" class="better ${lang}" lang="${lang}" value="${esc(r.better || '')}" placeholder="Type in ${LANG[lang].name} script or English letters">
        <label for="n-${esc(x.id)}">Note (optional)</label><input type="text" id="n-${esc(x.id)}" class="nt" value="${esc(r.note || '')}" placeholder="e.g. only old people say this, too formal, we say … in our family">
        <div class="row"><button class="btn" data-save>Save</button><span class="saved small mute"></span></div></div>`; }).join('') || '<p>Everything in this unit has been checked. Thank you!</p>'}</div>
    <h2>Send feedback another way</h2><p class="small mute">If saving doesn't work for you, copy everything and send it in a message.</p>
    <button class="btn ghost" id="copy">Copy all feedback</button>`;
  refreshFamilyBadges();
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { fam.lang = b.dataset.l; renderFamily(); });
  document.getElementById('unit').onchange = e => { fam.unit = e.target.value; renderFamily(); };
  document.getElementById('onlyNew').onchange = e => { fam.onlyNew = e.target.checked; renderFamily(); };
  app.querySelectorAll('.rv').forEach(el => {
    el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => el.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b)));
    el.querySelector('[data-save]').onclick = async e => {
      const v = el.querySelector('[data-v][aria-pressed=true]');
      if (!v) { toast('Pick Natural, A bit off, or Nobody says this.'); return; }
      const btn = e.currentTarget; btn.disabled = true;
      const r = {verdict: v.dataset.v, better: el.querySelector('.better').value.trim().slice(0, 300), note: el.querySelector('.nt').value.trim().slice(0, 500), at: Date.now()};
      const ok = await store.saveReview(el.dataset.id, r);
      btn.disabled = false;
      if (ok) refreshFamilyBadges();
    };
  });
  document.getElementById('copy').onclick = async () => {
    const t = famText();
    if (!t) { toast('No feedback yet.'); return; }
    try { await navigator.clipboard.writeText(t); toast('Copied.'); } catch { toast('Copy was blocked by the browser.'); }
  };
}

// ---------- settings ----------
let resetArm = false;
function renderSettings() {
  document.body.dataset.lang = override || todayLang().lang;
  SAY.length = 0;
  const p = S.profile;
  app.innerHTML = `<h1>Settings</h1>
    <div class="panel" style="display:grid;gap:14px">
      <div><label for="rate">Speech speed: <span id="rv">${p.rate.toFixed(2)}</span>×</label><input type="range" id="rate" min="0.7" max="1.2" step="0.05" value="${p.rate}" style="width:100%;max-width:360px;display:block"></div>
      <div><label for="eng">Voice</label><select id="eng" style="max-width:360px;display:block">
        <option value="claude" ${p.engine === 'claude' ? 'selected' : ''}>Claude voice${speech.t ? '' : ' (not available here)'}</option>
        <option value="device" ${p.engine === 'device' ? 'selected' : ''}>This device's voice</option></select>
        <p class="small mute">If one voice sounds unnatural, especially in Gujarati, try the other.</p>
        <div class="row">${sayBtn('क्या हाल है? सब बढ़िया?', 'hi', 'Test Hindi')}${sayBtn('કેમ છો? મજામાં?', 'gu', 'Test Gujarati')}</div></div>
      <div><b>Sync</b><p class="small">${S.mode === 'sync' ? 'On. Your progress follows you between phone and laptop.' : S.mode === 'offline' ? 'Could not reach sync this time. Progress is on this device only until you reload.' : 'Off: not signed in. Progress is on this device only.'}</p></div>
      <div><b>Your plan</b><p class="small">${myLangs().map(l => LANG[l].name).join(' and ')} · ${p.mins || 10} minutes a day</p><div class="row"><a class="btn ghost" href="#start">Change languages and preferences</a></div></div>
      <div><b>Your level</b><p class="small">${myLangs().map(l => `${LANG[l].name}: ${!p.placed[l] ? 'not checked yet' : (p.level || {})[l] == null ? 'checked with the older, shorter test' : levelName(p.level[l])}`).join(' · ')}</p>
        <div class="row">${myLangs().map(l => `<button class="btn ghost" data-pl="${l}">${p.placed[l] ? 'Retake' : 'Take'} the ${LANG[l].name} check</button>`).join('')}</div></div>
      <div><b>Reset</b><p class="small">Clears every card and all progress. Family feedback stays.</p><button class="btn ghost" id="reset">${resetArm ? 'Tap again to erase everything' : 'Reset my progress'}</button></div>
    </div>`;
  const rate = document.getElementById('rate');
  rate.oninput = () => { document.getElementById('rv').textContent = (+rate.value).toFixed(2); };
  rate.onchange = () => { p.rate = +rate.value; store.saveProfile(); };
  document.getElementById('eng').onchange = e => { p.engine = e.target.value; store.saveProfile(); };
  app.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => startPlacement(b.dataset.pl));
  document.getElementById('reset').onclick = async () => {
    if (!resetArm) { resetArm = true; renderSettings(); setTimeout(() => { resetArm = false; if (route() === 'settings') renderSettings(); }, 5000); return; }
    resetArm = false;
    const ids = Object.keys(S.cards);
    S.cards = {}; S.profile = {...defProfile(), rate: p.rate, engine: p.engine};
    if (S.mode === 'sync') { for (const id of ids) { try { await store.col.doc('c_' + id).delete(); } catch {} } }
    store.saveProfile(); store.saveLocal();
    toast('Progress reset.'); location.hash = '';
  };
}

// ---------- router ----------
const route = () => location.hash.replace(/^#/, '');
function render() {
  const r = route();
  document.querySelector('header nav').hidden = ['', 'start', 'placement'].includes(r) && (isNew() || !S.profile.setup || !myLangs().some(l => S.profile.placed[l]) && r === 'placement');
  for (const a of document.querySelectorAll('header nav a')) {
    const navR = ['session', 'placement', 'start'].includes(r) ? '' : r;
    if (a.dataset.r === navR) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  if (activePad && r !== 'session' && r !== 'write') { activePad.stop(); activePad = null; }
  dict.stop();
  if (r !== 'listen') stopStory();
  if (r === 'session') return run ? renderSession() : (location.hash = '');
  if (r === 'placement') return pl ? renderPlacement() : (location.hash = '');
  if (r !== 'start') su = null;
  if (r === 'start') return renderStart();
  if (r === 'course') return renderCourse();
  if (r === 'write') return renderWrite();
  if (r === 'speak') return renderSpeak();
  if (r === 'rules') return renderRules();
  if (r === 'abc') return renderAbc();
  if (r === 'listen') return renderListen();
  if (r === 'family') return renderFamily();
  if (r === 'settings') return renderSettings();
  if (isNew()) { location.hash = 'start'; return; }
  renderHome();
}
addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); });

async function start(saved) {
  buildRegistry();
  await Promise.all([store.init(), speech.init(), ai.init(), dict.init()]);
  registerDrafts();
  ensureDrafts();
  // Sessions and checks started before version 2 use old unit numbers, so they aren't resumed.
  if (saved && saved.run && saved.run.v === 2) run = saved.run;
  if (saved && saved.pl && saved.pl.v === 2) pl = saved.pl;
  const h = window.claude && window.claude.hot;
  if (h) h.snapshot(() => ({run, pl}));
  render();
}
const hot = window.claude && window.claude.hot;
if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
}
