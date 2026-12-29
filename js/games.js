// Mỗi trò nhận (từ, xong). "xong" gọi khi hết lượt. Từ làm sai được hỏi lại một lần ở cuối.
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const app = $('#app');
let toastTimer;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 3200); }

function colored(word) {
  const p = parse(word); const flat = [...word];
  return `<span class="on">${esc(flat.slice(0, p.onset.length).join(''))}</span><span class="ri">${esc(flat.slice(p.onset.length).join(''))}</span>`;
}

let leave = () => goHome(); // nút ✕ đưa về đâu: trang chính hoặc trang bài đang học

// Khung chung của một trò
function stage(title, body, at, total, onListen) {
  const pct = Math.round((at / total) * 100);
  app.className = 'play';
  app.innerHTML = `<header class="bar"><button class="round" id="quit" aria-label="Dừng">✕</button>
    <div class="progress" role="progressbar" aria-label="Tiến độ" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
    <button class="round listen" id="listen" aria-label="Nghe lại">🔊</button></header>
    <h1 class="ask">${title}</h1><section class="board">${body}</section><footer class="foot" id="foot"></footer>`;
  $('#quit').onclick = () => { hush(); leave(); };
  $('#listen').onclick = onListen;
}

function runRounds(list, one, done) {
  const queue = list.map((x) => ({ x, retry: false })); let at = 0;
  const next = () => {
    if (at >= queue.length) return done();
    const q = queue[at];
    one(q.x, at, queue.length, (ok) => { if (!ok && !q.retry) queue.push({ x: q.x, retry: true }); at++; next(); });
  };
  next();
}
const nextButton = (label, go) => { $('#foot').innerHTML = `<button class="big" id="go">${label}</button>`; $('#go').onclick = () => { hush(); go(); }; };
const cheer = (el) => { el?.classList.add('cheer'); };
const shake = (el) => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };

// 1. Ghép vần
function gameBlend(words, done) {
  const allOn = [...new Set(LESSONS.flatMap((l) => l.words.map((w) => parse(w[0]).onset)))].filter(Boolean);
  const allRi = [...new Set(LESSONS.flatMap((l) => l.words.map((w) => parse(w[0]).rime)))];
  runRounds(words, (word, at, total, next) => {
    const p = parse(word); let clean = true; let solved = false; const slots = {};
    const upTo = LESSONS.indexOf(lessonOf(word));
    const seen = new Set(LESSONS.slice(0, upTo + 1).flatMap((l) => l.words.flatMap((w) => { const q = parse(w[0]); return [q.onset, q.rime]; })));
    const near = (pool, right) => shuffle([right, ...shuffle(pool.filter((x) => x !== right && seen.has(x))).slice(0, 2)]);
    const parts = p.onset ? ['onset', 'rime', 'tone'] : ['rime', 'tone'];
    const tiles = {
      onset: p.onset ? near(allOn, p.onset) : [],
      rime: near(allRi, p.rime),
      tone: shuffle([p.tone, ...shuffle(Object.keys(TONES).filter((t) => t !== p.tone && !(p.tone !== 'ngang' && t === 'hỏi' && p.tone === 'ngã') && !(t === 'ngã' && p.tone === 'hỏi'))).slice(0, 2)]),
    };
    const label = (part, v) => (part === 'tone' ? `<b class="mark">${v === 'ngang' ? '–' : '◌' + TONES[v]}</b><small>${TONE_LABEL[v]}</small>` : `<b>${v}</b>`);
    const hear = () => say([word]);
    stage(PROMPTS.blend, `<div class="pic">${picture(word)}</div>
      <div class="slots">${parts.map((x) => `<div class="slot ${x}" data-part="${x}"><span>${{ onset: 'âm đầu', rime: 'vần', tone: 'dấu' }[x]}</span></div>`).join('')}</div>
      <div class="tiles">${parts.map((x) => `<div class="group">${tiles[x].map((v) => `<button class="tile ${x}" data-part="${x}" data-v="${v}">${label(x, v)}</button>`).join('')}</div>`).join('')}</div>`, at, total, hear);
    say(at ? word : [PROMPTS.blend, word]);
    const place = (tile) => {
      if (solved) return;
      const { part, v } = tile.dataset; const slot = $(`.slot.${part}`);
      if (slots[part]) slots[part].classList.remove('used');
      slots[part] = tile; tile.classList.add('used'); slot.innerHTML = label(part, v); slot.classList.add('full');
      if (parts.every((x) => slots[x])) check();
    };
    const check = async () => {
      const bad = parts.filter((x) => slots[x].dataset.v !== p[x]);
      if (bad.length) {
        clean = false;
        for (const x of bad) {
          const s = $(`.slot.${x}`); slots[x].classList.remove('used'); delete slots[x]; shake(s); s.classList.remove('full');
          s.innerHTML = `<span>${{ onset: 'âm đầu', rime: 'vần', tone: 'dấu' }[x]}</span>`;
        }
        $('#foot').innerHTML = `<p class="hint">Xem lại ${bad.map((x) => ({ onset: 'âm đầu', rime: 'vần', tone: 'dấu' }[x])).join(' và ')} nhé.</p>`;
        return hear();
      }
      solved = true; mark('blend', word, clean); cheer($('.pic'));
      const steps = spellSteps(word);
      $('.tiles').innerHTML = `<div class="steps">${steps.map((s) => `<button class="step ${s.part}">${s.part === 'onset' ? s.say : s.show}</button>`).join('')}</div><p class="result">${colored(word)}</p>`;
      const light = (i) => $$('.step').forEach((e, j) => e.classList.toggle('lit', i === j));
      $('#listen').onclick = () => say(steps.map((s) => s.say), light);
      $$('.step').forEach((e, i) => { e.onclick = () => { light(i); say(steps[i].say); }; });
      nextButton('Tiếp', () => next(clean));
      say(steps.map((s) => s.say), light);
    };
    $$('.tile').forEach((t) => dragOrTap(t, () => place(t)));
  }, done);
}

// Kéo tới vùng ô trống hoặc chỉ chạm đều được
function dragOrTap(el, drop) {
  let from = null; let moved = false;
  el.onpointerdown = (e) => { from = [e.clientX, e.clientY]; moved = false; el.setPointerCapture(e.pointerId); };
  el.onpointermove = (e) => {
    if (!from) return;
    const dx = e.clientX - from[0]; const dy = e.clientY - from[1];
    if (Math.hypot(dx, dy) > 10) moved = true;
    if (moved) { el.classList.add('drag'); el.style.transform = `translate(${dx}px,${dy}px)`; }
  };
  const reset = () => { from = null; el.style.transform = ''; el.classList.remove('drag'); };
  el.onpointercancel = reset;
  el.onpointerup = (e) => {
    if (!from) return;
    const box = $('.slots')?.getBoundingClientRect(); const m = 50;
    const over = box && e.clientX > box.left - m && e.clientX < box.right + m && e.clientY > box.top - m && e.clientY < box.bottom + m;
    const ok = !moved || over; reset(); if (ok) drop();
  };
  el.onclick = (e) => { if (e.detail === 0) drop(); }; // bàn phím
}

// 2. Nghe chọn hình
function gameListen(words, done) {
  runRounds(words, (word, at, total, next) => {
    const l = LESSONS.indexOf(lessonOf(word)); let clean = true; let solved = false;
    const pool = LESSONS.slice(Math.max(0, l - 1), Math.max(2, l + 1)).flatMap((x) => x.words.map((w) => w[0])).filter((w) => southWord(w) !== southWord(word));
    const opts = shuffle([word, ...shuffle(pool).slice(0, 3)]);
    const hear = () => say(word);
    stage(PROMPTS.listenPick, `<p class="result" id="shown">${canSay(word) ? '' : colored(word)}</p>
      <div class="cards">${opts.map((w) => `<button class="card" data-w="${w}">${picture(w)}</button>`).join('')}</div>`, at, total, hear);
    say(at ? word : [PROMPTS.listenPick, word]);
    $$('.card').forEach((c) => { c.onclick = () => {
      if (solved) return;
      if (c.dataset.w !== word) { clean = false; c.disabled = true; shake(c); hear(); return; }
      solved = true; mark('vocab', word, clean); cheer(c); $('#shown').innerHTML = colored(word); say(word); nextButton('Tiếp', () => next(clean));
    }; });
  }, done);
}

// 3. Nhìn hình, tự nhớ từ
function gameRecall(words, done) {
  runRounds(words, (word, at, total, next) => {
    stage(PROMPTS.recall, `<div class="pic huge">${picture(word)}</div><p class="result" id="shown"></p>`, at, total, () => say(PROMPTS.recall));
    say(PROMPTS.recall);
    $('#foot').innerHTML = '<p class="hint">Con nói to từ này, rồi mở chữ ra xem.</p><button class="big" id="go">Mở chữ</button>';
    $('#go').onclick = () => {
      $('#shown').innerHTML = colored(word); say(word); $('#listen').onclick = () => say(word);
      $('#foot').innerHTML = '<button class="big soft" id="no">Chưa nhớ</button><button class="big" id="yes">Nhớ rồi</button>';
      $('#yes').onclick = () => { mark('vocab', word, true); next(true); };
      $('#no').onclick = () => { mark('vocab', word, false); next(false); };
    };
  }, done);
}

// 4. Lật thẻ
function gameFlip(words, done) {
  const cards = shuffle(words.slice(0, 4).flatMap((w) => [{ w, k: 'pic' }, { w, k: 'txt' }])); let open = []; let found = 0; let busy = false;
  stage(PROMPTS.flip, `<div class="cards flip">${cards.map((c, i) => `<button class="card back" data-i="${i}" aria-label="Thẻ ${i + 1}"></button>`).join('')}</div>`, 0, 1, () => say(PROMPTS.flip));
  say(PROMPTS.flip);
  $$('.card').forEach((el) => { el.onclick = async () => {
    const c = cards[el.dataset.i];
    if (busy || !el.classList.contains('back')) return;
    el.classList.remove('back'); el.innerHTML = c.k === 'pic' ? picture(c.w) : `<span class="word">${colored(c.w)}</span>`; say(c.w);
    open.push({ el, c }); if (open.length < 2) return;
    const [a, b] = open; open = [];
    if (a.c.w === b.c.w) { found++; cheer(a.el); cheer(b.el); if (found === cards.length / 2) nextButton('Xong', done); return; }
    busy = true; await wait(1300);
    for (const x of [a, b]) { x.el.classList.add('back'); x.el.innerHTML = ''; } busy = false;
  }; });
}

// 5. Chọn chữ viết đúng
function gameSpell(words, done) {
  runRounds(words, (word, at, total, next) => {
    const { wrong, why } = spellingChoices(word); let clean = true; let solved = false;
    const hear = () => say(word);
    stage(PROMPTS.spell, `<div class="pic">${picture(word)}</div><div class="options">${shuffle([word, ...wrong]).map((w) => `<button class="option" data-w="${w}">${w}</button>`).join('')}</div>`, at, total, hear);
    say(at ? word : [PROMPTS.spell, word]);
    $$('.option').forEach((o) => { o.onclick = () => {
      if (solved) return;
      if (o.dataset.w !== word) { clean = false; o.disabled = true; shake(o); $('#foot').innerHTML = '<p class="hint">Nhìn kỹ chữ và dấu nhé.</p>'; hear(); return; }
      solved = true; mark('spell', word, clean); cheer(o); say(word);
      nextButton('Tiếp', () => next(clean)); $('#foot').insertAdjacentHTML('afterbegin', `<p class="hint">${why}</p>`);
    }; });
  }, done);
}

// Chữ viết tay trên nền ô ly. min: bề rộng tối thiểu; chart: khung cao đều nhau để mọi chữ cùng tỉ lệ.
function drawing(text, min = 0, chart = false) {
  const w = writing(text); if (chart) { const low = w.bottom > 260; const hoa = text !== text.toLowerCase(); [w.top, w.bottom] = hoa ? (low ? [-65, 385] : [-110, 235]) : low ? [85, 400] : [-80, 235]; } const pad = Math.max(0, min - w.right) / 2; const L = w.left - pad; const W = w.right - w.left + pad * 2; const H = w.bottom - w.top;
  let grid = ''; const long = L + W;
  for (let y = Math.ceil((w.top - 10) / 50) * 50 + 10; y <= w.bottom; y += 50) if (y >= w.top) grid += `<path class="${y === 110 || y === 210 ? 'key' : ''}" d="M${L} ${y}H${long}"/>`;
  for (let x = Math.ceil(L / 50) * 50; x <= long; x += 50) grid += `<path d="M${x} ${w.top}V${w.bottom}"/>`;
  return { strokes: w.strokes, svg: (id = '', label = '') => `<svg ${id ? `id="${id}"` : ''} class="hand${text !== text.toLowerCase() ? ' fine' : ''}" viewBox="${L} ${w.top} ${W} ${H}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}><g class="grid">${grid}</g>${w.strokes.map((s) => `<g transform="translate(${s.x} 0)"><path class="guide" d="${s.d}"/></g>`).join('')}${id ? `${w.strokes.map((s) => `<g transform="translate(${s.x} 0)"><path class="ink" d="${s.d}"/></g>`).join('')}<g id="marks"></g>` : ''}</svg>` };
}

// 6. Tô chữ bằng ngón tay, theo đúng thứ tự nét
function gameTrace(letters, done) {
  runRounds(letters, (letter, at, total, next) => {
    const snd = (LETTER[letter.toLowerCase()] ? readOf(LETTER[letter.toLowerCase()]) : ONSET_SOUND[letter]); const pic = drawing(letter, 330); const strokes = pic.strokes;
    stage(PROMPTS.trace, pic.svg('pad', `Tô chữ ${letter}`), at, total, () => say(snd));
    say(at ? snd : [PROMPTS.trace, snd]);
    const pad = $('#pad'); const inks = $$('.ink', pad); const marks = $('#marks'); let s = 0; let pts; let idx; let down = false; let demo = 0;
    const lens = inks.map((i) => i.getTotalLength());
    const point = (n, d) => { const q = inks[n].getPointAtLength(d); return [q.x + strokes[n].x, q.y]; };
    const fill = (n, part) => { inks[n].style.strokeDasharray = `${lens[n] * part} ${lens[n] + 50}`; inks[n].style.opacity = part ? 1 : 0; };
    // Số thứ tự cạnh đầu nét; nét đang tô có mũi tên chỉ chiều
    const mark = () => {
      const numbers = strokes.map((_, n) => {
        const a = point(n, 0); const b = point(n, Math.min(12, lens[n])); const k = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const dx = (b[0] - a[0]) / k; const dy = (b[1] - a[1]) / k;
        const [x, y] = dy > 0.5 ? [a[0] + 18, a[1] - 2] : dx < 0 ? [a[0] - 16, a[1] + 22] : [a[0] - 14, a[1] - 14 - dx * 4]; // xuống: số bên phải; cong trái: số ở trong
        return `<text class="${n < s ? 'past' : n === s ? 'live' : ''}" x="${x}" y="${y + 6}">${n + 1}</text>`;
      }).join('');
      let arrow = '';
      if (s < strokes.length && lens[s] > 30) {
        const d = Math.min(46, lens[s] * 0.6); const p = point(s, d); const q = point(s, d + 4);
        arrow = `<path class="arrow" d="M-9 -8 L6 0 L-9 8" transform="translate(${p[0]} ${p[1]}) rotate(${(Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI})"/>`;
      }
      marks.innerHTML = `${numbers}${arrow}${s < strokes.length ? '<circle id="dot" r="10"/>' : ''}`;
    };
    const draw = () => { fill(s, idx / (pts.length - 1)); const dot = $('#dot'); dot.setAttribute('cx', pts[idx][0]); dot.setAttribute('cy', pts[idx][1]); $('.arrow', marks)?.toggleAttribute('hidden', idx > 5); };
    const setup = () => { const n = Math.max(2, Math.ceil(lens[s] / 6)); idx = 0; pts = Array.from({ length: n + 1 }, (_, i) => point(s, (lens[s] * i) / n)); mark(); draw(); };
    const restart = () => { demo++; s = 0; down = false; strokes.forEach((_, n) => fill(n, 0)); setup(); };
    restart();
    // Xem viết mẫu: nét tự chạy theo thứ tự, xong thì bé tô
    const show = async () => {
      restart(); const mine = ++demo; marks.innerHTML = '';
      for (let n = 0; n < strokes.length; n++) {
        const t0 = performance.now(); const ms = Math.max(250, lens[n] * 5);
        for (let k = 0; k < 1;) { await new Promise(requestAnimationFrame); if (mine !== demo || !pad.isConnected) return; k = Math.min(1, (performance.now() - t0) / ms); fill(n, k); }
        await wait(200);
      }
      await wait(500); if (mine === demo && pad.isConnected) restart();
    };
    $('#foot').innerHTML = '<button class="big soft" id="show">Xem viết mẫu</button>'; $('#show').onclick = show;
    const move = (e) => {
      if (!down || s >= inks.length) return;
      const m = pad.getScreenCTM().inverse();
      const reach = Math.max(24, 30 * m.a);
      for (const ev of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) {
        const q = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m);
        for (let j = Math.min(idx + 9, pts.length - 1); j >= idx; j--) if (Math.hypot(pts[j][0] - q.x, pts[j][1] - q.y) < reach) { idx = j; break; }
        if (idx >= pts.length - 2) {
          fill(s, 1); s++; down = false;
          if (s < inks.length) return setup();
          mark(); cheer(pad); say([PROMPTS.good, snd]);
          const p = me(); if (!p.traced.includes(letter)) { p.traced.push(letter); save(); }
          nextButton('Tiếp', () => next(true));
          $('#foot').insertAdjacentHTML('afterbegin', '<button class="big soft" id="redo">Tô lại</button>');
          $('#redo').onclick = () => { $('#foot').innerHTML = ''; $('#foot').append(Object.assign(document.createElement('button'), { className: 'big soft', id: 'show', textContent: 'Xem viết mẫu', onclick: show })); restart(); };
          return;
        }
      }
      draw();
    };
    pad.onpointerdown = (e) => { e.preventDefault(); if (s >= inks.length) return; if (marks.innerHTML === '') restart(); down = true; pad.setPointerCapture(e.pointerId); move(e); };
    pad.onpointermove = move; pad.onpointerup = pad.onpointercancel = () => { down = false; };
  }, done);
}

// Bảng chữ cái: nhìn chữ, đọc to, người lớn xác nhận
const marked = (word, letter) => { const i = [...word].findIndex((c) => { let b = c.normalize('NFD'); for (const t of Object.values(TONES)) if (t) b = b.replace(t, ''); return b.normalize('NFC') === letter; }); return [...word].map((c, k) => (k === i ? `<span class="ri">${c}</span>` : esc(c))).join(''); };
function gameLetterRead(letters, done, kind = 'letter') {
  const face = (l) => (kind === 'upper' ? l.toUpperCase() : l);
  runRounds(letters, (x, at, total, next) => {
    const a = LETTER[x]; const hear = () => say([readOf(a), a.word]);
    stage(PROMPTS.letterRead, `<div class="glyphs"><b class="glyph">${face(x)}</b>${drawing(face(x)).svg('', `Chữ ${x} viết tay`)}</div><p class="result" id="shown"></p>`, at, total, hear);
    if (!at) say(PROMPTS.letterRead);
    $('#foot').innerHTML = '<button class="big" id="go">Nghe và xem hình</button>';
    $('#go').onclick = () => {
      $('#shown').innerHTML = `<b>${readOf(a)}</b> ${a.pic} ${marked(a.word, x)}`; hear();
      $('#foot').innerHTML = '<button class="big soft" id="no">Chưa nhớ</button><button class="big" id="yes">Đọc đúng</button>';
      $('#yes').onclick = () => { hush(); mark(kind, x, true); next(true); };
      $('#no').onclick = () => { hush(); mark(kind, x, false); next(false); };
    };
  }, done);
}

// Nghe âm, tìm chữ
function gameLetterFind(letters, done, kind = 'letter') {
  const face = (l) => (kind === 'upper' ? l.toUpperCase() : l);
  runRounds(letters, (x, at, total, next) => {
    const a = LETTER[x]; let clean = true; let solved = false;
    const alike = SOUND_ALIKE.find((s) => s.includes(x)) || '';
    const opts = shuffle([x, ...shuffle(ALPHABET.map((b) => b.letter).filter((l) => l !== x && !alike.includes(l))).slice(0, 3)]);
    const hear = () => say(readOf(a));
    stage(PROMPTS.letterFind, `<p class="result" id="shown">${canSay(readOf(a)) ? '' : `${a.pic} ${esc(readOf(a))}`}</p><div class="cards">${opts.map((l) => `<button class="card letter" data-l="${l}">${face(l)}</button>`).join('')}</div>`, at, total, hear);
    say(at ? readOf(a) : [PROMPTS.letterFind, readOf(a)]);
    $$('.card').forEach((c) => { c.onclick = () => {
      if (solved) return;
      if (c.dataset.l !== x) { clean = false; c.disabled = true; shake(c); hear(); return; }
      solved = true; mark(kind, x, clean); cheer(c); $('#shown').innerHTML = `${a.pic} ${marked(a.word, x)}`; say([readOf(a), a.word]); nextButton('Tiếp', () => next(clean));
    }; });
  }, done);
}

// 7. Đọc cùng người lớn
function gameRead(texts, done) {
  runRounds(texts, (text, at, total, next) => {
    const one = !text.includes(' ');
    stage(PROMPTS.read, `<p class="reading ${one ? 'single' : ''}">${one ? colored(text) : esc(text)}</p><p class="adult">Người lớn: để con tự đọc trước, chờ khoảng 5 giây rồi mới gợi ý đánh vần.</p>`, at, total, () => say(text));
    $('#foot').innerHTML = '<button class="big soft" id="no">Cần luyện thêm</button><button class="big" id="yes">Đọc đúng</button>';
    $('#yes').onclick = () => { hush(); mark('read', text, true); next(true); };
    $('#no').onclick = async () => {
      mark('read', text, false); $('#foot').innerHTML = '<p class="hint">Nghe mẫu rồi cùng đọc lại.</p><button class="big" id="go">Tiếp</button>';
      $('#go').onclick = () => { hush(); next(false); };
      say(one ? spellSteps(text).map((s) => s.say) : text);
    };
  }, done);
}
