// Học âm/vần mới, ba trò chơi có cốt truyện, trứng nở và bộ sưu tập.

// Giọng Nam đọc giống nhau (an/ang, at/ac, d/gi/v, s/x, hỏi/ngã...), nên không bắt bé phân biệt bằng tai.
const southRime = (r) => r.replace(/(ng|nh|n)$/, 'N').replace(/(ch|c|t)$/, 'T').replace(/^y(?!ê)/, 'i');
const SAME_ONSET = { gi: 'd', v: 'd', x: 's', tr: 'ch', gh: 'g', ngh: 'ng', k: 'c', q: 'qu' };
const southWord = (w) => { const p = parse(w); return [SAME_ONSET[p.onset] || p.onset, southRime(p.rime), p.tone === 'ngã' ? 'hỏi' : p.tone].join('|'); };
const southUnit = (u) => southRime(SAME_ONSET[u] || u);
const unitsOf = (l) => (l.letters.length ? l.letters : l.rimes);
const unitSay = (u) => (LETTER[u] ? LETTER[u].sound : ONSET_SOUND[u] || sayable(u));
const unitWord = (u, l) => l.words.find(([w]) => { const p = parse(w); return p.rime === u || p.onset === u; })?.[0];
const upTo = (l) => LESSONS.slice(0, LESSONS.indexOf(l) + 1);

// 8. Nghe âm hoặc vần, chọn mặt chữ. Bắt đầu bằng phần giới thiệu.
function gameUnit(l, done) {
  const units = unitsOf(l); const kindOf = (u) => (LETTER[u] ? 'letter' : 'rime');
  const quiz = () => runRounds(shuffle(units).slice(0, 6), (u, at, total, next) => {
    let clean = true; let solved = false; const used = new Set([southUnit(u)]); const wrong = [];
    for (const x of [...shuffle(units), ...shuffle(upTo(l).filter((y) => Boolean(y.letters.length) === Boolean(l.letters.length)).flatMap(unitsOf)), ...(l.letters.length ? shuffle(['a', 'b', 'o', 'e']) : [])]) {
      if (wrong.length === 2) break;
      if (!used.has(southUnit(x))) { used.add(southUnit(x)); wrong.push(x); }
    }
    const hear = () => say(unitSay(u));
    stage(l.letters.length ? PROMPTS.letterFind : PROMPTS.rime, `<p class="result" id="shown">${canSay(unitSay(u)) ? '' : esc(u)}</p><div class="cards three">${shuffle([u, ...wrong]).map((x) => `<button class="card letter" data-u="${x}">${x}</button>`).join('')}</div>`, at, total, hear);
    say(at ? unitSay(u) : [l.letters.length ? PROMPTS.letterFind : PROMPTS.rime, unitSay(u)]);
    $$('.card').forEach((c) => { c.onclick = () => {
      if (solved) return;
      if (c.dataset.u !== u) { clean = false; c.disabled = true; shake(c); hear(); return; }
      solved = true; mark(kindOf(u), u, clean); cheer(c); const w = unitWord(u, l);
      if (w) $('#shown').innerHTML = `${picture(w)} ${colored(w)}`;
      say(w ? [unitSay(u), w] : unitSay(u)); nextButton('Tiếp', () => next(clean));
    }; });
  }, done);
  stage(l.letters.length ? 'Chữ mới hôm nay' : 'Vần mới hôm nay', `<div class="units">${units.map((u) => { const w = unitWord(u, l); return `<button class="unit" data-u="${u}"><b>${u}</b>${w ? `<span>${picture(w)} ${colored(w)}</span>` : ''}</button>`; }).join('')}</div>`, 0, 1, () => all());
  const boxes = $$('.unit'); const light = (i) => boxes.forEach((b, j) => b.classList.toggle('lit', i === j));
  const all = async () => { if (await say(units.map(unitSay), light)) light(-1); };
  boxes.forEach((b, i) => { b.onclick = () => { light(i); const w = unitWord(b.dataset.u, l); say(w ? [unitSay(b.dataset.u), w] : unitSay(b.dataset.u)); }; });
  nextButton('Con sẵn sàng rồi', quiz); all();
}

// 9. Qua sông: nghe từ, chọn hòn đá có chữ đúng, thú cưng nhảy từng bước về tổ trứng
function gameRiver(words, l, done) {
  const p = me(); const n = words.length; let at = 0; const pool = upTo(l).slice(-3).flatMap((x) => x.words.map((w) => w[0]));
  const x = (i) => 6 + (i * 80) / n; // vị trí ngang, phần trăm
  const round = () => {
    const word = words[at]; let clean = true; let solved = false; const used = new Set([southWord(word)]); const opts = [word];
    for (const w of [...shuffle(pool), ...shuffle(LESSONS[0].words.map((y) => y[0]))]) if (opts.length < 3 && !used.has(southWord(w))) { used.add(southWord(w)); opts.push(w); }
    const hear = () => say(word);
    stage(PROMPTS.river, `<div class="river"><div class="bank l"></div><div class="bank r"><span class="nest">🥚</span></div>
      ${words.slice(0, -1).map((_, i) => `<i class="rock ${i < at ? 'past' : ''}" style="left:${x(i + 1)}%"></i>`).join('')}<div class="hopper" style="left:${x(at)}%">${petSVG(p.pet, p.fed)}</div></div>
      <p class="result small" id="shown">${canSay(word) ? '' : picture(word)}</p>
      <div class="stones">${shuffle(opts).map((w) => `<button class="stone" data-w="${w}">${w}</button>`).join('')}</div>`, at, n, hear);
    say(at ? word : [PROMPTS.river, word]);
    $$('.stone').forEach((s) => { s.onclick = async () => {
      if (solved) return;
      if (s.dataset.w !== word) { clean = false; s.disabled = true; shake(s); hear(); return; }
      solved = true; mark('find', word, clean); s.classList.add('good'); $('#shown').innerHTML = `${picture(word)} ${colored(word)}`;
      const h = $('.hopper'); h.classList.add('hop'); h.style.left = `${x(at + 1)}%`; at++; say(word);
      nextButton(at < n ? 'Nhảy tiếp' : 'Về tới tổ', () => (at < n ? round() : done()));
    }; });
  };
  round();
}

// 10. Tàu chở vần: nghe từ, đưa lên toa có vần (hoặc âm đầu) đúng
function trainLoad(l) {
  const part = l.letters.length ? 'onset' : 'rime'; const sound = (k) => (part === 'onset' ? SAME_ONSET[k] || k : southRime(k));
  const by = {}; const near = upTo(l).filter((x) => Boolean(x.letters.length) === (part === 'onset')).reverse();
  for (const x of near) for (const [w] of x.words) { const k = parse(w)[part]; if (k) (by[k] ||= []).push(w); }
  const own = shuffle(Object.keys(by).filter((k) => l.words.some(([w]) => parse(w)[part] === k))).sort((a, b) => Math.min(by[b].length, 3) - Math.min(by[a].length, 3));
  const a = own[0]; const rest = [...own.slice(1), ...shuffle(Object.keys(by).filter((k) => !own.includes(k)))].filter((k) => sound(k) !== sound(a));
  const b = rest.sort((m, n) => Math.min(by[n].length, 2) - Math.min(by[m].length, 2))[0];
  return { part, keys: shuffle([a, b]), words: shuffle([...shuffle(by[a]).slice(0, 3), ...shuffle(by[b]).slice(0, 3)]) };
}
function gameTrain(l, done) {
  const p = me(); const { part, keys, words } = trainLoad(l); const load = { [keys[0]]: [], [keys[1]]: [] }; let at = 0;
  const round = () => {
    const word = words[at]; let clean = true; let solved = false; const right = parse(word)[part];
    const hear = () => say(word);
    stage(PROMPTS.train, `<div class="train"><div class="engine"><svg viewBox="0 0 220 190" aria-hidden="true"><path d="M30 44h26v34H30z" fill="#2b1d4f"/><path d="M24 34h38v14H24z" fill="#ffc53d"/><rect x="14" y="78" width="110" height="78" rx="26" fill="#c92f3c"/><path d="M96 8h118v14H96z" fill="#8f1f2a"/><path d="M104 22h102v134H104z" fill="#c92f3c"/><rect x="116" y="34" width="78" height="76" rx="12" fill="#ffe9c2"/><path d="M6 156h206v10H6z" fill="#2b1d4f"/><g fill="#2b1d4f" stroke="#ffc53d" stroke-width="6"><circle cx="46" cy="168" r="17"/><circle cx="96" cy="168" r="17"/><circle cx="168" cy="164" r="21"/></g></svg><div class="cab">${petSVG(p.pet, p.fed)}</div></div>${keys.map((k) => `<button class="wagon" data-k="${k}" aria-label="Toa ${k}"><span class="load">${load[k].map(picture).join('')}</span><b>${part === 'onset' ? `${k}…` : `…${k}`}</b></button>`).join('')}</div><div class="rail"></div>
      <div class="cargo"><span class="pic">${picture(word)}</span><span class="result small" id="shown">${canSay(word) ? '' : esc(word)}</span></div>`, at, words.length, hear);
    say(at ? word : [PROMPTS.train, word]);
    $$('.wagon').forEach((g) => { g.onclick = () => {
      if (solved) return;
      if (g.dataset.k !== right) { clean = false; shake(g); say([unitSay(right), word]); return; }
      solved = true; mark('find', word, clean); load[right].push(word); at++; $('.load', g).innerHTML = load[right].map(picture).join(''); cheer(g);
      $('.cargo .pic').remove(); $('#shown').innerHTML = colored(word); say(word);
      nextButton(at < words.length ? 'Tiếp' : 'Tàu chạy', async () => {
        if (at < words.length) return round();
        $('#foot').innerHTML = ''; $('.train').classList.add('go'); await wait(matchMedia('(prefers-reduced-motion:reduce)').matches ? 100 : 1500); if ($('.train')) done();
      });
    }; });
  };
  round();
}

// 11. Gió thổi chữ: các từ trong câu bay lộn xộn, bé xếp lại theo thứ tự
function gameWind(list, done) {
  runRounds(list, (text, at, total, next) => {
    const words = text.split(' '); let i = 0; let clean = true; const hear = () => say(text); const p = me();
    let mixed = shuffle(words); for (let k = 0; k < 9 && mixed.join() === words.join(); k++) mixed = shuffle(words);
    stage(PROMPTS.wind, `<div class="windpet">${petSVG(p.pet, p.fed)}</div><p class="line">${words.map((w) => `<span class="gap" style="min-width:${Math.max(2, w.length) * 0.62}em"></span>`).join('')}</p>
      <div class="leaves">${mixed.map((w, k) => `<button class="leaf" style="rotate:${[-5, 4, -2, 6, -4, 3][k % 6]}deg" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>`, at, total, hear);
    say(at ? text : [PROMPTS.wind, text]);
    $$('.leaf').forEach((f) => { f.onclick = () => {
      if (f.classList.contains('used') || i >= words.length) return;
      if (f.dataset.w !== words[i]) { clean = false; shake(f); $('#foot').innerHTML = '<p class="hint">Nghe lại câu rồi tìm từ tiếp theo nhé.</p>'; hear(); return; }
      f.classList.add('used'); const g = $$('.gap')[i]; g.textContent = words[i]; g.classList.add('full'); i++; $('#foot').innerHTML = '';
      if (i === words.length) { cheer($('.line')); say(text); nextButton('Tiếp', () => next(clean)); $('#foot').insertAdjacentHTML('afterbegin', '<p class="hint">Con đọc lại cả câu cho người lớn nghe nhé.</p>'); }
    }; });
  }, done);
}

// Trứng và bộ sưu tập: học hay chơi xong 3 phần thì một trứng nở. Mỗi con vật là một từ trong bài học.
const FRIENDS = 'gà vịt thỏ mèo chó heo bò dê trâu ngựa cừu cá tôm cua rùa ếch ốc mực ong bướm kiến chuột sóc khỉ voi hổ báo gấu nai hươu rắn chim cú vẹt hạc dơi'.split(' ');
const WARM = 3;
const eggSVG = (n = 0) => `<svg class="egg" viewBox="0 0 120 150" aria-hidden="true"><path d="M60 8 C92 8 112 58 112 92 C112 124 90 142 60 142 C30 142 8 124 8 92 C8 58 28 8 60 8Z" fill="#fffaf0" stroke="#e0b64e" stroke-width="5"/><circle cx="42" cy="56" r="9" fill="#ff9f45"/><circle cx="80" cy="74" r="12" fill="#12a594"/><circle cx="46" cy="106" r="11" fill="#7a35b8" opacity=".75"/>${n > 0 ? '<path d="M60 10 L52 30 L66 42 L56 58" fill="none" stroke="#2b1d4f" stroke-width="4" stroke-linejoin="round"/>' : ''}${n > 1 ? '<path d="M10 90 L30 82 L40 94 L60 84 L76 96 L92 86 L111 94" fill="none" stroke="#2b1d4f" stroke-width="4" stroke-linejoin="round"/>' : ''}</svg>`;

// Màn hình sau mỗi phần: thức ăn cho thú cưng và trứng nứt dần hoặc nở
function reward(title, buttons) {
  const p = me(); p.food++; const left = FRIENDS.filter((f) => !p.album.includes(f)); let born = null;
  if (left.length && ++p.warm >= WARM) { p.warm = 0; [born] = shuffle(left); p.album.push(born); }
  save();
  const acts = `<div class="foot">${buttons.map(([t, , soft], i) => `<button class="big ${soft ? 'soft' : ''}" data-i="${i}">${t}</button>`).join('')}</div>`;
  const need = WARM - p.warm;
  screen('new reward', born
    ? `<div class="center"><h1>Trứng nở rồi!</h1><button class="born" id="born"><span class="pic">${picture(born)}</span><span class="result">${colored(born)}</span></button><p>Bạn mới của ${esc(p.name)}. Con đã có ${p.album.length} trên ${FRIENDS.length} bạn.</p>${acts}</div>`
    : `<div class="center"><h1>${title}</h1><div class="gift">${petSVG(p.pet, p.fed)}${left.length ? eggSVG(p.warm) : ''}</div><p>Con được một ${PETS[p.pet].food}.${left.length ? ` Còn ${need} phần nữa thì trứng nở.` : ''}</p>${acts}</div>`);
  say(born ? [PROMPTS.egg, born] : PROMPTS.good);
  if (born) $('#born').onclick = () => say(born);
  $$('.foot button').forEach((b) => { b.onclick = () => { hush(); buttons[b.dataset.i][1](); }; });
}

function goAlbum() {
  const p = me();
  screen('abc album', `<header class="top"><button class="who" id="back">Quay lại</button><b class="count">${p.album.length} trên ${FRIENDS.length} bạn</b></header><h1>Bạn của ${esc(p.name)}</h1>
    <p>${p.album.length === FRIENDS.length ? 'Con đã gặp đủ các bạn!' : `Học hoặc chơi xong ${WARM - p.warm} phần nữa thì có thêm một bạn. Chạm vào bạn để nghe tên.`}</p>
    <div class="friends">${FRIENDS.map((f) => (p.album.includes(f) ? `<button class="friend" data-w="${f}"><span>${picture(f)}</span><b>${colored(f)}</b></button>` : `<div class="friend wait">${eggSVG()}</div>`)).join('')}</div>`);
  $('#back').onclick = goHome; $$('button.friend').forEach((b) => { b.onclick = () => { shake(b); say(b.dataset.w); }; });
}
