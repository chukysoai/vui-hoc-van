// Các màn hình: chọn bé, xếp mức, trang chính, buổi học, người lớn, thu âm.
const APP_VERSION = 'v9'; // giống VERSION trong sw.js
const lessonNow = () => LESSONS.find((l) => l.id === me().lesson) || LESSONS[0];
function screen(cls, html) { hush(); app.className = cls; app.innerHTML = html; scrollTo(0, 0); }

// Có bản mới thì tự mở lại, nhưng chỉ khi bé đang ở trang chọn bé hoặc trang chính.
let newer = false;
function freshen() { if (newer && ['pick', 'home'].includes(app.className)) { newer = false; location.reload(); } }

function goPick() {
  screen('pick', `<h1>Hôm nay ai học?</h1><div class="kids">
    ${state.profiles.map((p) => `<button class="kid" data-id="${p.id}">${petSVG(p.pet, p.fed)}<b>${esc(p.name)}</b></button>`).join('')}
    <button class="kid add" id="add"><span class="plus">+</span><b>Thêm bé</b></button></div><p class="version">Phiên bản ${APP_VERSION.slice(1)}</p>`);
  freshen();
  $$('.kid[data-id]').forEach((b) => { b.onclick = () => { state.current = b.dataset.id; save(); me().placed ? goHome() : goPlacement(); }; });
  $('#add').onclick = goNew;
}

function goNew() {
  let pet = 'meo';
  screen('new', `<form id="f"><h1>Bé mới</h1><label for="name">Tên gọi ở nhà</label><input id="name" maxlength="16" autocomplete="off" required>
    <p>Chọn bạn đồng hành</p><div class="kids">${Object.entries(PETS).map(([k, v]) => `<button type="button" class="kid" data-k="${k}">${petSVG(k, 0)}<b>${v.name}</b></button>`).join('')}</div>
    <div class="foot">${state.profiles.length ? '<button type="button" class="big soft" id="back">Quay lại</button>' : ''}<button class="big">Tiếp tục</button></div></form>`);
  const pick = () => $$('.kid').forEach((b) => b.classList.toggle('sel', b.dataset.k === pet)); pick();
  $$('.kid').forEach((b) => { b.onclick = () => { pet = b.dataset.k; pick(); }; });
  if ($('#back')) $('#back').onclick = goPick;
  $('#f').onsubmit = (e) => { e.preventDefault(); const n = $('#name').value.trim(); if (!n) return; addProfile(n, pet); navigator.storage?.persist?.(); goPlacement(); };
}

// Xếp mức: người lớn nghe bé đọc rồi chạm những ô bé đọc được
const PLACEMENT = [
  { ask: 'Bé đọc tên âm của các chữ này', items: ['a', 'b', 'c', 'o', 'ê'], fail: 'l1' },
  { ask: 'Bé đọc các tiếng này', items: ['bé', 'cỏ', 'lá', 'gà', 'thỏ'], fail: 'l2' },
  { ask: 'Bé đọc các tiếng có vần', items: ['khăn', 'nón', 'đèn', 'cân', 'pin'], fail: 'l6' },
  { ask: 'Bé đọc các tiếng khó hơn', items: ['trăng', 'bánh', 'mắt', 'sách', 'hộp'], fail: 'l7' },
  { ask: 'Bé đọc các tiếng khó nhất', items: ['chuông', 'viết', 'hươu', 'khoai', 'tuyết'], fail: 'd1' },
];
function goPlacement(at = 0) {
  const s = PLACEMENT[at];
  const finishAt = (id) => {
    const p = me(); p.lesson = id; p.placed = true; save(); const l = lessonNow();
    screen('new', `<div class="center">${petSVG(p.pet, p.fed)}<h1>${esc(p.name)} bắt đầu từ bài "${l.title}"</h1><p>${l.stage}. Người lớn có thể đổi bài bất cứ lúc nào.</p><div class="foot"><button class="big" id="go">Vào học</button></div></div>`);
    $('#go').onclick = goHome;
  };
  if (!s) return finishAt('k1');
  screen('new', `<div class="center"><p class="adult">Dành cho người lớn, phần ${at + 1} trên ${PLACEMENT.length}</p><h1>${s.ask}</h1><p>Chạm vào ô bé đọc được. Không gợi ý trước.</p>
    <div class="options">${s.items.map((x) => `<button class="option" aria-pressed="false">${x}</button>`).join('')}</div>
    <div class="foot"><button class="big soft" id="skip">Bỏ qua, học từ đầu</button><button class="big" id="go">Xong phần này</button></div></div>`);
  $$('.option').forEach((o) => { o.onclick = () => o.setAttribute('aria-pressed', o.getAttribute('aria-pressed') !== 'true'); });
  $('#skip').onclick = () => finishAt('l1');
  $('#go').onclick = () => ($$('.option[aria-pressed=true]').length >= 4 ? goPlacement(at + 1) : finishAt(s.fail));
}

const FREE = [['abc', 'Bảng chữ cái', '🔤'], ['blend', 'Ghép vần', '🧩'], ['listen', 'Nghe chọn hình', '👂'], ['flip', 'Lật thẻ', '🃏'], ['recall', 'Nhớ từ', '💭'], ['spell', 'Chọn chữ đúng', '✏️'], ['trace', 'Tô chữ', '☝️'], ['read', 'Đọc cùng nhau', '📖']];
const STORIES = [['river', 'Qua sông về tổ', 'Nghe từ, chọn hòn đá đúng'], ['train', 'Tàu chở vần', 'Nghe từ, chọn toa đúng'], ['wind', 'Gió thổi chữ', 'Xếp các từ thành câu']];
const STORY_ART = {
  river: '<svg viewBox="0 0 160 84" aria-hidden="true"><rect width="160" height="84" fill="#9fdcf0"/><path d="M0 0H30Q42 42 26 84H0Z M160 0H132Q120 42 136 84H160Z" fill="#8fd08a"/><g fill="#8b93a7"><ellipse cx="54" cy="50" rx="14" ry="8"/><ellipse cx="82" cy="34" rx="14" ry="8"/><ellipse cx="108" cy="52" rx="14" ry="8"/></g><ellipse cx="146" cy="38" rx="7" ry="10" fill="#fffaf0"/></svg>',
  train: '<svg viewBox="0 0 160 84" aria-hidden="true"><rect width="160" height="84" fill="#ffe3b0"/><path d="M8 70H152" stroke="#2b1d4f" stroke-width="4"/><path d="M14 34h20v-12h16v40H14z" fill="#c92f3c"/><rect x="58" y="36" width="40" height="26" rx="4" fill="#1b62c4"/><rect x="106" y="36" width="40" height="26" rx="4" fill="#0b7568"/><g fill="#2b1d4f"><circle cx="24" cy="64" r="7"/><circle cx="42" cy="64" r="7"/><circle cx="68" cy="64" r="7"/><circle cx="88" cy="64" r="7"/><circle cx="116" cy="64" r="7"/><circle cx="136" cy="64" r="7"/></g></svg>',
  wind: '<svg viewBox="0 0 160 84" aria-hidden="true"><rect width="160" height="84" fill="#d9efc4"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M10 28h64q16 0 14-12t-14-6"/><path d="M20 48h100q18 0 16 14t-16 6"/></g><g fill="#4d9b45"><path d="M40 60q14-20 32 0q-16 16-32 0z"/><path d="M96 34q14-20 32 0q-16 16-32 0z"/></g></svg>',
};

let part = null; // phần đang mở ở Đường học
function goHome() {
  leave = goHome;
  const p = me(); if (!p) return goPick(); const now = lessonNow(); const today = p.minutes[day()] || 0; if (part === null) part = now.part;
  const dots = (l) => `<span class="dots" aria-hidden="true">${STEPS.map((s) => `<i class="v${stepLevel(p, l, s.k)}"></i>`).join('')}</span>`;
  const shown = LESSONS.filter((l) => l.part === part);
  screen('home', `<header class="top"><button class="who" id="who">${esc(p.name)}</button><button class="who" id="adult">Người lớn</button></header>
    <section class="room"><div class="sun"></div><button id="pet" aria-label="Cho ${PETS[p.pet].name} ăn">${petSVG(p.pet, p.fed)}</button>
      <div class="hello"><h1>${today >= 15 ? 'Hôm nay con học đủ rồi!' : `${PETS[p.pet].name} đang chờ ${esc(p.name)}`}</h1>
      <button class="big start" id="start">${today >= 15 ? 'Học thêm' : 'Học hôm nay'}<small>Bài ${LESSONS.indexOf(now) + 1}: ${now.title}</small></button>
      <p class="food" id="food"></p><button class="nestbtn" id="album">${p.album.length < FRIENDS.length ? eggSVG(p.warm) : ''}<span><b>Bạn của con: ${p.album.length} trên ${FRIENDS.length}</b>${p.album.length < FRIENDS.length ? `Còn ${WARM - p.warm} phần nữa thì trứng nở` : 'Con đã gặp đủ các bạn!'}</span></button></div></section>
    <section class="map"><h2>Đường học</h2><div class="parts" role="group" aria-label="Chọn phần">${PARTS.map((x, i) => { const ls = LESSONS.filter((l) => l.part === i); return `<button data-i="${i}" aria-pressed="${i === part}">${x.name}<small>${ls.filter((l) => lessonDone(p, l)).length}/${ls.length} bài</small></button>`; }).join('')}</div>
    <div class="path">${shown.map((l) => `<button class="spot ${l.id === p.lesson ? 'now' : ''} ${lessonDone(p, l) ? 'ok' : ''}" data-id="${l.id}"><b>${lessonDone(p, l) ? '⭐' : LESSONS.indexOf(l) + 1}</b><span>${l.title}</span>${dots(l)}</button>`).join('')}</div>
    <h2>Chuyện của ${PETS[p.pet].name.toLowerCase()}</h2><div class="tales">${STORIES.map(([k, n, d]) => `<button class="tale" data-k="${k}">${STORY_ART[k]}<b>${n}</b><small>${d}</small></button>`).join('')}</div>
    <h2>Chơi tự do</h2><div class="free">${FREE.map(([k, n, e]) => `<button class="toy" data-k="${k}"><span>${e}</span>${n}</button>`).join('')}</div></section>`);
  freshen();
  const food = () => { $('#food').textContent = p.food ? `Con có ${p.food} ${PETS[p.pet].food}. Chạm vào ${PETS[p.pet].name.toLowerCase()} để cho ăn.` : `Học xong một phần thì có ${PETS[p.pet].food} cho ${PETS[p.pet].name.toLowerCase()}.`; };
  food();
  soundReady.then(() => setTimeout(() => { if (!canSay('bà')) toast('iPad chưa có giọng đọc tiếng Việt. Người lớn xem mục Giọng đọc.'); }, 800));
  $('#who').onclick = () => { part = null; goPick(); }; $('#adult').onclick = goGate; $('#start').onclick = goSession; $('#album').onclick = goAlbum;
  $('#pet').onclick = () => {
    const b = $('#pet'); shake(b);
    if (p.food) { const s = petStage(p.fed); p.food--; p.fed++; save(); b.innerHTML = petSVG(p.pet, p.fed); if (petStage(p.fed) > s) toast(`${PETS[p.pet].name} lớn thêm rồi!`); }
    food();
  };
  $$('.parts button').forEach((b) => { b.onclick = () => { part = Number(b.dataset.i); const y = scrollY; goHome(); scrollTo(0, y); }; });
  $$('.spot').forEach((b) => { b.onclick = () => goLesson(b.dataset.id); });
  $$('.toy,.tale').forEach((b) => { const k = b.dataset.k; const go = () => play(k, () => reward('Con chơi giỏi lắm!', [['Về trang chính', goHome, true], ['Chơi lại', go]])); b.onclick = () => (k === 'abc' ? goAlphabet() : go()); });
}

// Trang một bài: âm vần của bài, bốn bước, hướng dẫn cho người lớn
function goLesson(id) {
  const p = me(); const l = LESSONS.find((x) => x.id === id); leave = () => goLesson(id); const next = nextStep(p, l); const n = STEPS.filter((s) => stepLevel(p, l, s.k) === 2).length;
  screen('abc lesson', `<header class="top"><button class="who" id="back">Quay lại</button><button class="who" id="teach">Dạy con bài này</button></header>
    <p class="crumb">Bài ${LESSONS.indexOf(l) + 1}, ${l.stage}</p><h1>${l.title}</h1><p>${n ? `Con đã giỏi ${n} trên ${STEPS.length} bước.` : 'Con học lần lượt bốn bước nhé.'}</p>
    <div class="steps4">${STEPS.map((s, i) => { const v = stepLevel(p, l, s.k); return `<button class="stepcard v${v} ${s === next ? 'next' : ''}" data-k="${s.k}">${s === next ? '<em>Học tiếp</em>' : ''}<span class="pic">${s.pic}</span><b>${i + 1}. ${s.name(l)}</b><small>${['Chưa học', 'Cần ôn thêm', '⭐ Đã giỏi'][v]}</small></button>`; }).join('')}</div>
    <h2>Từ trong bài</h2><div class="wordrow">${l.words.map(([w, e]) => `<button class="wordchip" data-w="${w}"><span>${e}</span>${colored(w)}</button>`).join('')}</div>
    <div class="foot"><button class="big" id="go">${next ? 'Học bài này' : 'Học lại cả bài'}</button></div>
    <dialog id="tip" aria-labelledby="tiph"><h2 id="tiph">Dạy con bài: ${l.title}</h2><h3>Con cần đạt</h3><p>${l.tip.goal}</p><h3>Chơi ở nhà</h3><p>${l.tip.home}</p><h3>Chỗ con hay vướng</h3><p>${l.tip.hard}</p><button class="big" id="shut">Đóng</button></dialog>`);
  $('#back').onclick = goHome; $('#go').onclick = () => runSteps(l, next ? STEPS.filter((s) => stepLevel(p, l, s.k) < 2) : STEPS);
  $('#teach').onclick = () => $('#tip').showModal(); $('#shut').onclick = () => $('#tip').close();
  $$('.wordchip').forEach((b) => { b.onclick = () => say(b.dataset.w); });
  $$('.stepcard').forEach((b) => { b.onclick = () => runSteps(l, [STEPS.find((s) => s.k === b.dataset.k)]); });
}

function play(kind, done, l = lessonNow()) {
  const p = me(); const ready = shuffle(l.sentences);
  if (kind === 'unit') return gameUnit(l, done);
  if (kind === 'river') return gameRiver(pickWords('find', l, 5), l, done);
  if (kind === 'train') return gameTrain(l, done);
  if (kind === 'wind') return gameWind([...ready, ...shuffle(upTo(l).slice(-4, -1).flatMap((x) => x.sentences))].filter((s) => s.split(' ').length > 2).slice(0, 3), done);
  if (kind === 'blend') return gameBlend(pickWords('blend', l, 5), done);
  if (kind === 'listen') return gameListen(pickWords('vocab', l, 4), done);
  if (kind === 'recall') return gameRecall(pickWords('vocab', l, 3, 1), done);
  if (kind === 'flip') return gameFlip(pickWords('vocab', l, 4, 0), done);
  if (kind === 'spell') return gameSpell(pickWords('spell', l, 4), done);
  if (kind === 'read') return gameRead([...pickWords('read', l, 5, 1), ...ready.sort((a, b) => (item('read', a)?.box || 0) - (item('read', b)?.box || 0)).slice(0, 2)], done);
  const pool = l.letters.length ? l.letters : LESSONS.flatMap((x) => x.letters);
  const fresh = pool.filter((x) => !p.traced.includes(x));
  return gameTrace([...fresh, ...shuffle(pool.filter((x) => p.traced.includes(x)))].slice(0, l.letters.length ? 4 : 3), done);
}

// Bảng chữ cái: chọn cách đọc, chọn chữ thường hay chữ hoa; xem, nghe, đọc và tô từng chữ
const pickBar = (id, label, opts, now) => `<div class="pickbar" id="${id}" role="group" aria-label="${label}">${opts.map(([v, t, s]) => `<button data-v="${v}" aria-pressed="${v === now}">${t}<small>${s}</small></button>`).join('')}</div>`;
const readBar = () => pickBar('readas', 'Cách đọc', [['am', 'Đọc âm', 'a, bờ, cờ'], ['ten', 'Đọc tên chữ', 'a, bê, xê']], me().readAs || 'am');
const onPick = (id, fn) => $$(`#${id} button`).forEach((b) => { b.onclick = () => { fn(b.dataset.v); save(); }; });
function goAlphabet() {
  const p = me(); const kind = p.hoa ? 'upper' : 'letter'; const face = (l) => (p.hoa ? l.toUpperCase() : l);
  const n = ALPHABET.filter((a) => knows(p, a.letter, kind)).length;
  screen('abc', `<header class="top"><button class="who" id="back">Quay lại</button><b class="count">Đã nhớ ${n} trên ${ALPHABET.length} ${p.hoa ? 'chữ hoa' : 'chữ thường'}</b></header><h1>Bảng chữ cái</h1>
    <div class="bars">${pickBar('case', 'Kiểu chữ', [['', 'Chữ thường', 'a b c'], ['1', 'Chữ hoa', 'A B C']], p.hoa ? '1' : '')}${readBar()}</div>
    <div class="acts"><button class="big" id="read">Con đọc chữ</button><button class="big soft" id="find">Nghe tìm chữ</button><button class="big soft" id="draw">Tô chữ</button><button class="big soft" id="all">Nghe cả bảng</button></div>
    <div class="abcgrid">${ALPHABET.map((a) => `<button class="cell ${knows(p, a.letter, kind) ? 'known' : ''}" data-l="${a.letter}" aria-label="Chữ ${a.letter}, đọc là ${readOf(a)}"><span><b>${face(a.letter)}</b><small>${readOf(a)}</small></span>${drawing(face(a.letter), 200, true).svg()}</button>`).join('')}</div>`);
  leave = goAlphabet; const won = () => reward('Con giỏi lắm!', [['Bảng chữ cái', goAlphabet]]);
  $('#back').onclick = goHome; $('#read').onclick = () => gameLetterRead(pickLetters(5, kind), won, kind); $('#find').onclick = () => gameLetterFind(pickLetters(5, kind), won, kind);
  $('#draw').onclick = () => { const all = ALPHABET.map((a) => face(a.letter)); const fresh = all.filter((x) => !p.traced.includes(x)); gameTrace((fresh.length ? fresh : shuffle(all)).slice(0, 3), won); };
  onPick('case', (v) => { p.hoa = Boolean(v); goAlphabet(); }); onPick('readas', (v) => { p.readAs = v; goAlphabet(); });
  const cells = $$('.cell'); cells.forEach((c) => { c.onclick = () => goLetter(c.dataset.l); });
  $('#all').onclick = async () => {
    const light = (i) => { cells.forEach((c, j) => c.classList.toggle('lit', i === j)); cells[i]?.scrollIntoView({ block: 'nearest' }); };
    if (cells.some((c) => c.classList.contains('lit'))) { hush(); return light(-1); }
    if (await say(ALPHABET.map(readOf), light)) light(-1);
  };
}
function goLetter(x) {
  leave = () => goLetter(x); const i = ALPHABET.findIndex((a) => a.letter === x); const a = ALPHABET[i]; const X = x.toUpperCase();
  const pair = (l, t) => `<div class="pair"><b class="glyph">${l}</b>${drawing(l).svg('', `${t} ${x} viết tay`)}<button class="big soft" data-t="${l}">Tô ${t}</button></div>`;
  screen('abc one', `<header class="top"><button class="who" id="back">Bảng chữ cái</button></header>
    <div class="glyphs">${pair(X, 'chữ hoa')}${pair(x, 'chữ thường')}</div>
    <div class="foot">${a.sound === a.name ? `<button class="big" id="snd">Đọc: ${a.sound}</button>` : `<button class="big ${readOf(a) === a.sound ? '' : 'soft'}" id="snd">Âm: ${a.sound}</button><button class="big ${readOf(a) === a.name ? '' : 'soft'}" id="nm">Tên chữ: ${a.name}</button>`}<button class="example" id="word"><span class="pic">${a.pic}</span><span class="word">${marked(a.word, x)}</span></button></div>
    <div class="foot"><button class="big soft" id="prev">Chữ trước</button><button class="big soft" id="nxt">Chữ sau</button></div>`);
  const go = (d) => goLetter(ALPHABET[(i + d + ALPHABET.length) % ALPHABET.length].letter);
  $('#back').onclick = goAlphabet; $('#prev').onclick = () => go(-1); $('#nxt').onclick = () => go(1);
  $('#snd').onclick = () => say(a.sound); if ($('#nm')) $('#nm').onclick = () => say(a.name); $('#word').onclick = () => say(a.word);
  $$('[data-t]').forEach((b) => { b.onclick = () => gameTrace([b.dataset.t], () => reward('Con tô đẹp lắm!', [['Quay lại', () => goLetter(x)]])); });
  say([readOf(a), a.word]);
}

// Một buổi học: các bước chưa giỏi của bài đang học, nghỉ được sau mỗi bước
function goSession() {
  const p = me(); const l = lessonNow(); const todo = STEPS.filter((s) => stepLevel(p, l, s.k) < 2);
  runSteps(l, todo.length ? todo : STEPS);
}
function runSteps(l, steps) {
  const p = me(); p.lesson = l.id; part = l.part; save(); leave = () => goLesson(l.id);
  const step = (i) => {
    const s = steps[i]; const plays = s.plays(l); tally = { seen: new Set(), ok: 0 };
    const go = (j) => (j < plays.length ? play(plays[j], () => go(j + 1), l) : finish());
    const finish = () => {
      const good = tally.ok >= tally.seen.size * 0.8; const was = lessonDone(p, l);
      if (!p.steps[l.id]) p.steps[l.id] = Object.fromEntries(STEPS.map((x) => [x.k, stepLevel(p, l, x.k)]));
      p.steps[l.id][s.k] = Math.max(p.steps[l.id][s.k], good ? 2 : 1);
      if (i + 1 === steps.length) p.sessions[l.id] = (p.sessions[l.id] || 0) + 1;
      const up = !was && lessonDone(p, l) ? LESSONS[LESSONS.indexOf(l) + 1] : null; if (up) { p.lesson = up.id; part = up.part; }
      const title = up ? `Con giỏi cả bài "${l.title}" rồi!` : good ? `Con giỏi phần ${s.name(l).toLowerCase()}!` : 'Con học xong một phần!';
      if (up) return reward(title, [['Nghỉ', goHome, true], ['Xem bài mới', () => goLesson(up.id)]]);
      if (i + 1 < steps.length) return reward(title, [['Nghỉ', goHome, true], [`Tiếp: ${steps[i + 1].name(l)}`, () => step(i + 1)]]);
      reward(title, [['Về trang chính', goHome, true], ['Xem bài', () => goLesson(l.id)]]);
    };
    go(0);
  };
  step(0);
}

// Khu người lớn
function goGate() {
  const a = 6 + Math.floor(Math.random() * 4); const b = 6 + Math.floor(Math.random() * 4);
  const opts = shuffle([...new Set([a * b, a * b + 3, a * b - 4, a * b + 10])]);
  screen('new', `<div class="center"><h1>${a} × ${b} = ?</h1><p>Phần này dành cho người lớn.</p><div class="options">${opts.map((o) => `<button class="option">${o}</button>`).join('')}</div><div class="foot"><button class="big soft" id="back">Quay lại</button></div></div>`);
  $('#back').onclick = goHome;
  $$('.option').forEach((o) => { o.onclick = () => (Number(o.textContent) === a * b ? goAdult() : goHome()); });
}

const TIPS = {
  letter: ['Chữ cái', 'Mỗi ngày chọn 2 hoặc 3 chữ, cùng con tìm chữ đó trên sách, biển hiệu, hộp sữa.'],
  upper: ['Chữ hoa', 'Đặt chữ hoa cạnh chữ thường, cho con nối từng cặp. Tên của con là chữ hoa dễ nhớ nhất.'],
  blend: ['Ghép vần', 'Đánh vần chậm cùng con, chỉ tay vào từng phần rồi nối nhanh dần.'],
  vocab: ['Từ vựng', 'Chỉ vật thật trong nhà và hỏi "Đây là gì?", rồi cùng đặt một câu.'],
  rime: ['Âm và vần', 'Viết vần ra giấy, con đọc rồi tìm vần đó trong một trang sách.'],
  find: ['Nhận mặt chữ', 'Bày 3 thẻ chữ, người lớn đọc một từ, con nhặt đúng thẻ.'],
  spell: ['Chính tả', 'Cho con nhìn chữ, che lại, viết ra giấy, rồi mở ra so.'],
  read: ['Đọc', 'Con đọc trước, người lớn đọc lại cho trơn, rồi con đọc lần nữa.'],
};
function goAdult() {
  const p = me(); const week = Array.from({ length: 7 }, (_, i) => day(i - 6)); const max = Math.max(15, ...week.map((d) => p.minutes[d] || 0));
  const weak = Object.keys(TIPS).map((k) => [k, Object.entries(p.items).filter(([id, it]) => id.startsWith(k + ':') && !it.last).map(([id]) => id.slice(k.length + 1))]).filter((x) => x[1].length);
  screen('adultpage', `<header class="top"><button class="who" id="back">Về trang của bé</button></header><h1>Tiến bộ của ${esc(p.name)}</h1>
    <section><h2>Cần luyện</h2>${weak.length ? weak.map(([k, ws]) => `<div class="need"><h3>${TIPS[k][0]}</h3><p class="chips">${ws.slice(0, 12).map((w) => `<span>${esc(w)}</span>`).join('')}</p><p>${TIPS[k][1]}</p></div>`).join('') : `<p>${Object.keys(p.items).length ? 'Lần gần nhất con làm đúng hết.' : 'Con chưa học buổi nào. Học xong buổi đầu, những chỗ cần luyện sẽ hiện ở đây.'}</p>`}</section>
    <section><h2>Số phút học 7 ngày qua</h2><div class="week">${week.map((d) => { const m = Math.round(p.minutes[d] || 0); return `<div><b>${m || ''}</b><i style="height:${Math.round((m / max) * 90) + 3}px"></i><span>${Number(d.slice(8))}/${Number(d.slice(5, 7))}</span></div>`; }).join('')}</div></section>
    <section><h2>Các bài</h2>${PARTS.map((x, i) => `<details ${i === lessonNow().part ? 'open' : ''}><summary>${x.name}</summary><table><tbody>${LESSONS.filter((l) => l.part === i).map((l) => { const ok = l.words.filter(([w]) => p.items['read:' + w]?.last).length; return `<tr class="${l.id === p.lesson ? 'cur' : ''}"><td>${LESSONS.indexOf(l) + 1}. ${l.title}</td><td>giỏi ${STEPS.filter((s) => stepLevel(p, l, s.k) === 2).length} trên ${STEPS.length} bước</td><td>đọc đúng ${ok} trên ${l.words.length} từ</td></tr>`; }).join('')}</tbody></table></details>`).join('')}</section>
    <section><h2>Giọng đọc và dữ liệu</h2><p>Trang web không tự gửi tiến độ hay bản thu đi đâu; tất cả nằm trên iPad này. Nên tải bản sao lưu mỗi tháng.</p>
      <div class="acts"><button class="big" id="rec">Thu giọng người nhà</button><button class="big soft" id="place">Xếp mức lại</button><button class="big soft" id="exp">Tải bản sao lưu</button><label class="big soft" for="imp">Mở bản sao lưu</label><input id="imp" type="file" accept="application/json,.json" hidden><button class="big warn" id="del">Xóa hồ sơ ${esc(p.name)}</button></div></section>`);
  $('#back').onclick = goHome; $('#rec').onclick = () => goRecord(); $('#place').onclick = () => goPlacement();
  $('#exp').onclick = async () => {
    const all = await recAll().catch(() => ({}));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: KEY, state, recordings: all })], { type: 'application/json' }));
    a.download = `vui-hoc-van-${day()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  };
  $('#imp').onchange = async (e) => {
    try {
      const d = JSON.parse(await e.target.files[0].text());
      if (d.app !== KEY || !Array.isArray(d.state?.profiles)) throw 0;
      if (!confirm(`Thay dữ liệu trên iPad này bằng bản sao lưu có ${d.state.profiles.length} bé?`)) return;
      state = d.state; state.profiles.forEach(upgrade); save();
      for (const [k, v] of Object.entries(d.recordings || {})) if (String(v).startsWith('data:audio/')) await recPut(k, v);
      recorded = await recAll(); goPick(); toast('Đã mở bản sao lưu.');
    } catch { toast('Tệp này không phải bản sao lưu của ứng dụng.'); }
  };
  $('#del').onclick = () => { if (confirm(`Xóa toàn bộ tiến độ của ${p.name}? Không lấy lại được nếu chưa sao lưu.`)) { state.profiles = state.profiles.filter((x) => x !== p); state.current = null; save(); state.profiles.length ? goPick() : goNew(); } };
}

// Thu âm giọng người nhà
let mic = null;
const stopMic = () => { mic?.getTracks().forEach((t) => t.stop()); mic = null; };
function goRecord(g = 0) {
  const groups = soundGroups(); const grp = groups[g]; let recorder = null;
  screen('adultpage', `<header class="top"><button class="who" id="back">Xong</button></header><h1>Thu giọng người nhà</h1>
    <p>Chạm "Thu", đọc rõ một lần, rồi chạm "Dừng". Nên thu trước các nhóm Âm, Vần, Tên dấu và Bảng chữ cái. Bản thu của bạn được dùng thay giọng máy.</p>
    <div class="tabs">${groups.map((x, i) => `<button class="who ${i === g ? 'sel' : ''}" data-i="${i}">${x.name} ${x.items.filter((t) => recorded[t]).length}/${x.items.length}</button>`).join('')}</div>
    <div class="recs">${grp.items.map((t, i) => `<div class="recrow ${recorded[t] ? 'has' : ''}" data-i="${i}"><b>${esc(t)}</b><button class="small r">Thu</button><button class="small p">Nghe</button><button class="small d" ${recorded[t] ? '' : 'hidden'}>Xóa</button></div>`).join('')}</div>`);
  $('#back').onclick = () => { if (recorder?.state === 'recording') recorder.stop(); stopMic(); goAdult(); };
  $$('.tabs button').forEach((b) => { b.onclick = () => { if (recorder?.state === 'recording') recorder.stop(); goRecord(Number(b.dataset.i)); }; });
  $$('.recrow').forEach((row) => {
    const t = grp.items[row.dataset.i]; const r = $('.r', row);
    $('.p', row).onclick = () => (canSay(t) ? say(t) : toast('Chưa có giọng đọc cho mục này.'));
    $('.d', row).onclick = async () => { await recDelete(t); delete recorded[t]; row.classList.remove('has'); $('.d', row).hidden = true; };
    r.onclick = async () => {
      if (recorder?.state === 'recording') { const same = r.classList.contains('live'); recorder.stop(); if (same) return; await wait(250); }
      hush();
      try { mic = mic?.active ? mic : await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return toast('Chưa dùng được micro. Hãy cho phép micro và mở trang bằng địa chỉ https.'); }
      const parts = []; const rc = recorder = new MediaRecorder(mic);
      rc.ondataavailable = (e) => parts.push(e.data);
      rc.onstop = () => {
        r.textContent = 'Thu'; r.classList.remove('live');
        const f = new FileReader();
        f.onload = async () => { try { await recPut(t, f.result); recorded[t] = f.result; row.classList.add('has'); $('.d', row).hidden = false; if (row.isConnected) say(t); } catch { toast('Chưa lưu được bản thu, có thể iPad đã đầy.'); } };
        f.readAsDataURL(new Blob(parts, { type: (rc.mimeType || 'audio/mp4').split(';')[0] }));
      };
      rc.start(); r.textContent = 'Dừng'; r.classList.add('live'); setTimeout(() => rc.state === 'recording' && rc.stop(), 8000);
    };
  });
}

if ('speechSynthesis' in window) speechSynthesis.getVoices();
if ('serviceWorker' in navigator) {
  let running = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (running) { newer = true; freshen(); } running = true; });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
}
state.profiles.length ? goPick() : goNew();
