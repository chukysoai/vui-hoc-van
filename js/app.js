// Các màn hình: chọn bé, xếp mức, trang chính, buổi học, người lớn, thu âm.
const APP_VERSION = 'v8'; // giống VERSION trong sw.js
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
  { ask: 'Bé đọc các tiếng khó hơn', items: ['trăng', 'mắt', 'sữa', 'chuối', 'thuyền'], fail: 'l7' },
];
function goPlacement(at = 0) {
  const s = PLACEMENT[at];
  const finishAt = (id) => {
    const p = me(); p.lesson = id; p.placed = true; save(); const l = lessonNow();
    screen('new', `<div class="center">${petSVG(p.pet, p.fed)}<h1>${esc(p.name)} bắt đầu từ bài "${l.title}"</h1><p>${l.stage}. Người lớn có thể đổi bài bất cứ lúc nào.</p><div class="foot"><button class="big" id="go">Vào học</button></div></div>`);
    $('#go').onclick = goHome;
  };
  if (!s) return finishAt('l8');
  screen('new', `<div class="center"><p class="adult">Dành cho người lớn, phần ${at + 1} trên ${PLACEMENT.length}</p><h1>${s.ask}</h1><p>Chạm vào ô bé đọc được. Không gợi ý trước.</p>
    <div class="options">${s.items.map((x) => `<button class="option" aria-pressed="false">${x}</button>`).join('')}</div>
    <div class="foot"><button class="big soft" id="skip">Bỏ qua, học từ đầu</button><button class="big" id="go">Xong phần này</button></div></div>`);
  $$('.option').forEach((o) => { o.onclick = () => o.setAttribute('aria-pressed', o.getAttribute('aria-pressed') !== 'true'); });
  $('#skip').onclick = () => finishAt('l1');
  $('#go').onclick = () => ($$('.option[aria-pressed=true]').length >= 4 ? goPlacement(at + 1) : finishAt(s.fail));
}

const FREE = [['abc', 'Bảng chữ cái', '🔤'], ['blend', 'Ghép vần', '🧩'], ['listen', 'Nghe chọn hình', '👂'], ['flip', 'Lật thẻ', '🃏'], ['recall', 'Nhớ từ', '💭'], ['spell', 'Chọn chữ đúng', '✏️'], ['trace', 'Tô chữ', '☝️'], ['read', 'Đọc cùng nhau', '📖']];

function goHome() {
  const p = me(); if (!p) return goPick(); const now = lessonNow(); const today = p.minutes[day()] || 0;
  screen('home', `<header class="top"><button class="who" id="who">${esc(p.name)}</button><button class="who" id="adult">Người lớn</button></header>
    <section class="room"><div class="sun"></div><button id="pet" aria-label="Cho ${PETS[p.pet].name} ăn">${petSVG(p.pet, p.fed)}</button>
      <div class="hello"><h1>${today >= 15 ? 'Hôm nay con học đủ rồi!' : `${PETS[p.pet].name} đang chờ ${esc(p.name)}`}</h1>
      <button class="big start" id="start">${today >= 15 ? 'Học thêm' : 'Học hôm nay'}<small>${now.title}</small></button>
      <p class="food" id="food"></p></div></section>
    <section class="map"><h2>Đường học</h2><div class="path">${LESSONS.map((l) => `<button class="spot ${l.id === p.lesson ? 'now' : ''} ${mastered(p, l) ? 'ok' : ''}" data-id="${l.id}"><b>${mastered(p, l) ? '⭐' : LESSONS.indexOf(l) + 1}</b><span>${l.title}</span></button>`).join('')}</div>
    <h2>Chơi tự do</h2><div class="free">${FREE.map(([k, n, e]) => `<button class="toy" data-k="${k}"><span>${e}</span>${n}</button>`).join('')}</div></section>`);
  freshen();
  const food = () => { $('#food').textContent = p.food ? `Con có ${p.food} ${PETS[p.pet].food}. Chạm vào ${PETS[p.pet].name.toLowerCase()} để cho ăn.` : `Học xong một phần thì có ${PETS[p.pet].food} cho ${PETS[p.pet].name.toLowerCase()}.`; };
  food();
  soundReady.then(() => setTimeout(() => { if (!canSay('bà')) toast('iPad chưa có giọng đọc tiếng Việt. Người lớn xem mục Giọng đọc.'); }, 800));
  $('#who').onclick = goPick; $('#adult').onclick = goGate; $('#start').onclick = goSession;
  $('#pet').onclick = () => {
    const b = $('#pet'); shake(b);
    if (p.food) { const s = petStage(p.fed); p.food--; p.fed++; save(); b.innerHTML = petSVG(p.pet, p.fed); if (petStage(p.fed) > s) toast(`${PETS[p.pet].name} lớn thêm rồi!`); }
    food();
  };
  $$('.spot').forEach((b) => { b.onclick = () => { p.lesson = b.dataset.id; save(); const y = scrollY; goHome(); scrollTo(0, y); }; });
  $$('.toy').forEach((b) => { b.onclick = () => (b.dataset.k === 'abc' ? goAlphabet() : play(b.dataset.k, () => { p.food++; save(); goHome(); })); });
}

function play(kind, done) {
  const l = lessonNow(); const p = me();
  if (kind === 'letters') return gameLetterFind(pickLetters(4), done);
  if (kind === 'blend') return gameBlend(pickWords('blend', l, 5), done);
  if (kind === 'listen') return gameListen(pickWords('vocab', l, 4), done);
  if (kind === 'recall') return gameRecall(pickWords('vocab', l, 3, 1), done);
  if (kind === 'flip') return gameFlip(pickWords('vocab', l, 4, 0), done);
  if (kind === 'spell') return gameSpell(pickWords('spell', l, 4), done);
  if (kind === 'read') return gameRead([...pickWords('read', l, 5, 1), ...shuffle(l.sentences).sort((a, b) => (item('read', a)?.box || 0) - (item('read', b)?.box || 0)).slice(0, 2)], done);
  const pool = l.letters.length ? l.letters : LESSONS.flatMap((x) => x.letters);
  const fresh = pool.filter((x) => !p.traced.includes(x));
  return gameTrace([...fresh, ...shuffle(pool.filter((x) => p.traced.includes(x)))].slice(0, 3), done);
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
  const won = () => { p.food++; save(); goAlphabet(); };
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
  const i = ALPHABET.findIndex((a) => a.letter === x); const a = ALPHABET[i]; const X = x.toUpperCase();
  const pair = (l, t) => `<div class="pair"><b class="glyph">${l}</b>${drawing(l).svg('', `${t} ${x} viết tay`)}<button class="big soft" data-t="${l}">Tô ${t}</button></div>`;
  screen('abc one', `<header class="top"><button class="who" id="back">Bảng chữ cái</button></header>
    <div class="glyphs">${pair(X, 'chữ hoa')}${pair(x, 'chữ thường')}</div>
    <div class="foot">${a.sound === a.name ? `<button class="big" id="snd">Đọc: ${a.sound}</button>` : `<button class="big ${readOf(a) === a.sound ? '' : 'soft'}" id="snd">Âm: ${a.sound}</button><button class="big ${readOf(a) === a.name ? '' : 'soft'}" id="nm">Tên chữ: ${a.name}</button>`}<button class="example" id="word"><span class="pic">${a.pic}</span><span class="word">${marked(a.word, x)}</span></button></div>
    <div class="foot"><button class="big soft" id="prev">Chữ trước</button><button class="big soft" id="nxt">Chữ sau</button></div>`);
  const go = (d) => goLetter(ALPHABET[(i + d + ALPHABET.length) % ALPHABET.length].letter);
  $('#back').onclick = goAlphabet; $('#prev').onclick = () => go(-1); $('#nxt').onclick = () => go(1);
  $('#snd').onclick = () => say(a.sound); if ($('#nm')) $('#nm').onclick = () => say(a.name); $('#word').onclick = () => say(a.word);
  $$('[data-t]').forEach((b) => { b.onclick = () => gameTrace([b.dataset.t], () => { me().food++; save(); goLetter(x); }); });
  say([readOf(a), a.word]);
}

// Một buổi học: tô chữ mới, ghép vần, từ vựng, chọn chữ, đọc cùng người lớn
function goSession() {
  const p = me(); const l = lessonNow(); const started = l.id;
  const plan = [...(l.letters.some((x) => !p.traced.includes(x)) ? ['trace'] : []), ...(l.letters.length ? ['letters'] : []), 'blend', 'listen', 'recall', 'spell', 'read'];
  const go = (i) => {
    if (i < plan.length) return play(plan[i], () => { p.food++; save(); i + 1 < plan.length ? rest(i + 1) : go(i + 1); });
    p.sessions[started] = (p.sessions[started] || 0) + 1;
    const at = LESSONS.indexOf(l); let up = null;
    if (mastered(p, l) && LESSONS[at + 1]) { up = LESSONS[at + 1]; p.lesson = up.id; }
    save();
    screen('new', `<div class="center">${petSVG(p.pet, p.fed)}<h1>${esc(p.name)} học xong rồi!</h1><p>${up ? `Lần tới mình sang bài "${up.title}".` : `Lần tới mình ôn tiếp bài "${l.title}".`}</p><div class="foot"><button class="big" id="go">Cho ${PETS[p.pet].name.toLowerCase()} ăn</button></div></div>`);
    say(PROMPTS.done); $('#go').onclick = goHome;
  };
  const rest = (i) => {
    screen('new', `<div class="center">${petSVG(p.pet, p.fed)}<h1>Con được một ${PETS[p.pet].food}</h1><p>Còn ${plan.length - i} phần nữa.</p><div class="foot"><button class="big soft" id="stop">Nghỉ</button><button class="big" id="go">Tiếp tục</button></div></div>`);
    $('#stop').onclick = goHome; $('#go').onclick = () => go(i);
  };
  go(0);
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
  spell: ['Chính tả', 'Cho con nhìn chữ, che lại, viết ra giấy, rồi mở ra so.'],
  read: ['Đọc', 'Con đọc trước, người lớn đọc lại cho trơn, rồi con đọc lần nữa.'],
};
function goAdult() {
  const p = me(); const week = Array.from({ length: 7 }, (_, i) => day(i - 6)); const max = Math.max(15, ...week.map((d) => p.minutes[d] || 0));
  const weak = Object.keys(TIPS).map((k) => [k, Object.entries(p.items).filter(([id, it]) => id.startsWith(k + ':') && !it.last).map(([id]) => id.slice(k.length + 1))]).filter((x) => x[1].length);
  screen('adultpage', `<header class="top"><button class="who" id="back">Về trang của bé</button></header><h1>Tiến bộ của ${esc(p.name)}</h1>
    <section><h2>Cần luyện</h2>${weak.length ? weak.map(([k, ws]) => `<div class="need"><h3>${TIPS[k][0]}</h3><p class="chips">${ws.slice(0, 12).map((w) => `<span>${esc(w)}</span>`).join('')}</p><p>${TIPS[k][1]}</p></div>`).join('') : `<p>${Object.keys(p.items).length ? 'Lần gần nhất con làm đúng hết.' : 'Con chưa học buổi nào. Học xong buổi đầu, những chỗ cần luyện sẽ hiện ở đây.'}</p>`}</section>
    <section><h2>Số phút học 7 ngày qua</h2><div class="week">${week.map((d) => { const m = Math.round(p.minutes[d] || 0); return `<div><b>${m || ''}</b><i style="height:${Math.round((m / max) * 90) + 3}px"></i><span>${Number(d.slice(8))}/${Number(d.slice(5, 7))}</span></div>`; }).join('')}</div></section>
    <section><h2>Các bài</h2><table><tbody>${LESSONS.map((l) => { const ok = l.words.filter(([w]) => p.items['read:' + w]?.last).length; return `<tr class="${l.id === p.lesson ? 'cur' : ''}"><td>${l.title}</td><td>đọc đúng ${ok} trên ${l.words.length}</td><td>${l.id === p.lesson ? 'đang học' : ''}</td></tr>`; }).join('')}</tbody></table></section>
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
