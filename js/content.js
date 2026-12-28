// Nội dung bài học. Muốn thêm từ: thêm một dòng [từ, hình] vào "words".
// Từ và câu tự soạn; thứ tự âm vần đi từ âm đơn, chữ ghép, tới vần có âm cuối và vần khó.
const LESSONS = [
  { id: 'l1', title: 'a b c e ê', stage: 'Âm đơn', letters: ['a', 'b', 'c', 'e', 'ê'],
    words: [['ba', '👨'], ['bà', '👵'], ['cá', '🐟'], ['cà', '🍆'], ['bé', '👶']],
    sentences: ['A, bà!', 'Ba bế bé.', 'Bà bế bé.'] },
  { id: 'l2', title: 'o ô ơ', stage: 'Âm đơn', letters: ['o', 'ô', 'ơ'],
    words: [['bò', '🐄'], ['cỏ', '🌿'], ['cô', '👩‍🏫'], ['cờ', '🚩'], ['bơ', '🥑'], ['cọ', '🖌️']],
    sentences: ['Bò có cỏ.', 'Cô có cờ.', 'Bé có bơ.'] },
  { id: 'l3', title: 'd đ h l i u', stage: 'Âm đơn', letters: ['d', 'đ', 'h', 'l', 'i', 'u'],
    words: [['lá', '🍃'], ['đá', '🪨'], ['dê', '🐐'], ['lê', '🍐'], ['dù', '☂️'], ['hổ', '🐅'], ['bí', '🎃'], ['cú', '🦉']],
    sentences: ['Dê có lá.', 'Bà có bí, có lê.', 'Hổ ở hồ đá.'] },
  { id: 'l4', title: 'm n g r s t v x', stage: 'Âm đơn', letters: ['m', 'n', 'g', 'r', 's', 't', 'v', 'x'],
    words: [['mẹ', '👩'], ['nơ', '🎀'], ['xe', '🚗'], ['vẽ', '🖍️'], ['sò', '🐚'], ['tủ', '🗄️'], ['rổ', '🧺'], ['mì', '🍝'], ['gà', '🐓']],
    sentences: ['Mẹ vẽ xe.', 'Bé có nơ đỏ.', 'Gà ở bờ hồ.'] },
  { id: 'l5', title: 'ch gh kh ng nh ph th tr', stage: 'Chữ ghép', letters: ['ch', 'gh', 'kh', 'ng', 'nh', 'ph', 'th', 'tr'],
    words: [['chó', '🐕'], ['ghế', '🪑'], ['khỉ', '🐒'], ['nhà', '🏠'], ['nho', '🍇'], ['phở', '🍜'], ['thỏ', '🐇'], ['tre', '🎋']],
    sentences: ['Khỉ có nho.', 'Thỏ ở nhà tre.', 'Ba mẹ cho bé ghế nhỏ.'] },
  { id: 'l6', title: 'ăn ân on en in', stage: 'Vần có âm cuối', letters: [],
    words: [['khăn', '🧣'], ['cân', '⚖️'], ['nón', '👒'], ['rắn', '🐍'], ['đèn', '💡'], ['pin', '🔋'], ['chân', '🦶'], ['sen', '🪷']],
    sentences: ['Bà có nón và khăn.', 'Con rắn ở sân nhà.', 'Đèn pin ở trên ghế.'] },
  { id: 'l7', title: 'ăng ong ưng ăt oc', stage: 'Vần có âm cuối', letters: [],
    words: [['trăng', '🌙'], ['răng', '🦷'], ['ong', '🐝'], ['trứng', '🥚'], ['mắt', '👁️'], ['vịt', '🦆'], ['ốc', '🐌'], ['sóc', '🐿️']],
    sentences: ['Con ong bé tí.', 'Trăng tròn trên sân nhà.', 'Con sóc nhặt hạt dẻ.'] },
  { id: 'l8', title: 'eo ao ưa oa ươm uyên', stage: 'Vần khó', letters: [],
    words: [['mèo', '🐈'], ['sao', '⭐'], ['dưa', '🍉'], ['hoa', '🌸'], ['sữa', '🥛'], ['chuối', '🍌'], ['bướm', '🦋'], ['thuyền', '⛵']],
    sentences: ['Bé tặng mẹ hoa.', 'Thuyền đi trên sông.', 'Mèo con đi ra hồ.', 'Bướm bay trên hoa.', 'Mèo chạy theo bướm.', 'Mẹ đưa mèo về nhà.'] },
];

// Cách gọi âm khi đánh vần.
const ONSET_SOUND = {
  b: 'bờ', c: 'cờ', ch: 'chờ', d: 'dờ', đ: 'đờ', g: 'gờ', gh: 'gờ', gi: 'giờ', h: 'hờ', k: 'ca', kh: 'khờ',
  l: 'lờ', m: 'mờ', n: 'nờ', ng: 'ngờ', ngh: 'ngờ', nh: 'nhờ', p: 'pờ', ph: 'phờ', qu: 'quờ', r: 'rờ',
  s: 'sờ', t: 'tờ', th: 'thờ', tr: 'trờ', v: 'vờ', x: 'xờ',
};
const TONES = { ngang: '', huyền: '\u0300', sắc: '\u0301', hỏi: '\u0309', ngã: '\u0303', nặng: '\u0323' };
const TONE_LABEL = { ngang: 'không dấu', huyền: 'huyền', sắc: 'sắc', hỏi: 'hỏi', ngã: 'ngã', nặng: 'nặng' };

const ONSETS = Object.keys(ONSET_SOUND).sort((a, b) => b.length - a.length);
const HATTED = 'ăâêôơư';
const isVowel = (ch) => 'aeiouy'.includes(ch.normalize('NFD')[0]);

// "bướm" -> { onset: 'b', rime: 'ươm', tone: 'sắc' }
function parse(word) {
  let tone = 'ngang';
  let bare = word.toLowerCase().normalize('NFD');
  for (const [name, mark] of Object.entries(TONES)) {
    if (mark && bare.includes(mark)) { tone = name; bare = bare.replace(mark, ''); }
  }
  bare = bare.normalize('NFC');
  const onset = ONSETS.find((o) => bare.startsWith(o) && bare.length > o.length) || '';
  return { onset, rime: bare.slice(onset.length), tone };
}

// Ghép lại thành tiếng, đặt dấu đúng chỗ.
function compose(onset, rime, tone) {
  const mark = TONES[tone];
  if (!mark) return onset + rime;
  const chars = [...rime];
  const vowels = chars.map((c, i) => (isVowel(c) ? i : -1)).filter((i) => i >= 0);
  const hatted = vowels.filter((i) => HATTED.includes(chars[i]));
  let at;
  if (hatted.length) at = hatted[hatted.length - 1];
  else if (vowels.length === 1 || vowels[vowels.length - 1] < chars.length - 1) at = vowels[vowels.length - 1];
  else at = vowels[vowels.length - 2];
  chars[at] = (chars[at] + mark).normalize('NFC');
  return onset + chars.join('');
}

// Vần kết thúc bằng c, t, p, ch chỉ đọc được với thanh sắc hoặc nặng: "ôc" đọc là "ốc".
function sayable(text) {
  const p = parse(text);
  return p.tone === 'ngang' && /(c|t|p|ch)$/.test(p.rime) ? compose(p.onset, p.rime, 'sắc') : text;
}

// Các bước đánh vần: bờ - a - ba - huyền - bà
function spellSteps(word) {
  const p = parse(word);
  const flat = p.onset + p.rime;
  const steps = [];
  if (p.onset) steps.push({ show: p.onset, say: ONSET_SOUND[p.onset], part: 'onset' });
  steps.push({ show: p.rime, say: sayable(p.rime), part: 'rime' });
  if (p.onset) steps.push({ show: flat, say: sayable(flat), part: 'all' });
  if (p.tone !== 'ngang') {
    steps.push({ show: TONE_LABEL[p.tone], say: p.tone, part: 'tone' });
    steps.push({ show: word, say: word, part: 'all' });
  }
  return steps;
}

// Các cặp giọng Nam hay đọc giống nhau, nên phải nhớ mặt chữ.
function spellingChoices(word) {
  const p = parse(word);
  const make = (o, r, t) => compose(o, r, t);
  const out = [];
  let why = '';
  if (p.tone === 'hỏi' || p.tone === 'ngã') {
    out.push(make(p.onset, p.rime, p.tone === 'hỏi' ? 'ngã' : 'hỏi'));
    why = `"${word}" viết dấu ${p.tone}. Dấu hỏi và dấu ngã nghe gần giống nhau, nên mình nhớ mặt chữ.`;
  }
  const coda = [[/(ă|â|a|u|ư)ng$/, '$1n', 'ng'], [/(ă|â|a|u|ư)n$/, '$1ng', 'n'], [/(ă|â|a|o|ô|u|ư)t$/, '$1c', 't'], [/(ă|â|a|o|ô|u|ư)c$/, '$1t', 'c']];
  for (const [re, to, end] of coda) {
    if (re.test(p.rime)) {
      out.push(make(p.onset, p.rime.replace(re, to), p.tone));
      why = why || `"${word}" có chữ ${end} ở cuối. Chỗ này nghe dễ nhầm, nên mình nhớ mặt chữ.`;
      break;
    }
  }
  const swap = { s: 'x', x: 's', tr: 'ch', ch: 'tr' }[p.onset];
  if (swap) {
    out.push(make(swap, p.rime, p.tone));
    why = why || `"${word}" viết bằng chữ ${p.onset}.`;
  }
  if (!out.length || out.length < 2) {
    const stop = /(c|t|p|ch)$/.test(p.rime);
    const pool = (stop ? ['sắc', 'nặng'] : ['ngang', 'huyền', 'sắc', 'nặng']).filter((t) => t !== p.tone);
    out.push(make(p.onset, p.rime, pool[word.length % pool.length]));
    why = why || (p.tone === 'ngang' ? `"${word}" không có dấu.` : `"${word}" có dấu ${p.tone}.`);
  }
  return { wrong: [...new Set(out)].filter((w) => w !== word).slice(0, 2), why };
}

const PROMPTS = {
  listenPick: 'Nghe rồi chọn hình.', blend: 'Ghép lại thành tiếng.', recall: 'Đây là gì?',
  spell: 'Chọn chữ viết đúng.', trace: 'Tô theo nét chữ.', read: 'Con đọc to nhé.', flip: 'Tìm hình và chữ đi với nhau.',
  good: 'Giỏi lắm!', again: 'Mình thử lại nhé.', done: 'Con học xong rồi!',
};

// Mọi âm thanh ứng dụng cần, chia nhóm cho màn hình thu âm và cho công cụ tạo giọng.
function soundGroups() {
  const words = LESSONS.flatMap((l) => l.words.map((w) => w[0]));
  const uniq = (a) => [...new Set(a)];
  const parts = words.map(parse);
  const letters = LESSONS.flatMap((l) => l.letters);
  const sounds = uniq([...letters.map((x) => ONSET_SOUND[x] || x), ...parts.filter((p) => p.onset).map((p) => ONSET_SOUND[p.onset])]);
  const rimes = uniq(parts.map((p) => sayable(p.rime))).filter((r) => !sounds.includes(r));
  const tones = ['huyền', 'sắc', 'hỏi', 'ngã', 'nặng'];
  const seen = new Set([...sounds, ...rimes, ...tones]);
  const w = uniq(words).filter((x) => !seen.has(x)); w.forEach((x) => seen.add(x));
  const mid = uniq(words.flatMap((x) => spellSteps(x).map((s) => s.say))).filter((x) => !seen.has(x));
  return [
    { name: 'Âm', core: true, items: sounds },
    { name: 'Vần', core: true, items: rimes },
    { name: 'Tên dấu', core: true, items: tones },
    { name: 'Từ', items: w },
    { name: 'Tiếng chưa có dấu', items: mid },
    { name: 'Câu', items: LESSONS.flatMap((l) => l.sentences) },
    { name: 'Lời dẫn', items: Object.values(PROMPTS) },
  ];
}

// Nét chữ để tô, vẽ trong khung 200 x 300: dòng kẻ trên y=110, dòng kẻ dưới y=210.
const O = 'M100 110 C65 110 50 135 50 160 C50 185 65 210 100 210 C135 210 150 185 150 160 C150 135 135 110 100 110';
const HAT = 'M75 88 L100 65 L125 88';
const STROKES = {
  a: [O, 'M150 110 L150 190 C150 205 158 210 170 206'],
  b: ['M60 30 L60 210', 'M60 150 C70 105 150 100 150 160 C150 220 70 215 60 170'],
  c: ['M145 130 C125 100 55 100 55 160 C55 220 125 220 145 190'],
  d: [O, 'M150 30 L150 210'],
  đ: [O, 'M150 30 L150 210', 'M120 60 L180 60'],
  e: ['M55 160 L145 160 C145 95 55 95 55 160 C55 220 125 220 145 190'],
  ê: ['M55 160 L145 160 C145 95 55 95 55 160 C55 220 125 220 145 190', HAT],
  g: [O, 'M150 110 L150 250 C150 290 80 295 60 265'],
  h: ['M60 30 L60 210', 'M60 150 C75 100 145 95 145 150 L145 210'],
  i: ['M100 110 L100 210', 'M100 66 L100 76'],
  k: ['M60 30 L60 210', 'M140 110 L62 165', 'M85 150 L145 210'],
  l: ['M95 30 L95 185 C95 206 108 211 124 206'],
  m: ['M40 110 L40 210', 'M40 145 C50 105 100 100 100 145 L100 210', 'M100 145 C110 105 160 100 160 145 L160 210'],
  n: ['M60 110 L60 210', 'M60 150 C75 100 145 95 145 150 L145 210'],
  o: [O], ô: [O, HAT], ơ: [O, 'M140 124 C165 122 170 104 160 90'],
  p: ['M60 110 L60 290', 'M60 150 C70 105 150 100 150 160 C150 220 70 215 60 170'],
  r: ['M70 110 L70 210', 'M70 150 C80 115 110 105 135 118'],
  s: ['M140 130 C120 100 60 105 65 135 C70 165 145 155 145 185 C145 218 75 220 55 190'],
  t: ['M95 60 L95 185 C95 208 115 212 132 204', 'M65 110 L130 110'],
  u: ['M60 110 L60 165 C60 225 140 220 140 165', 'M140 110 L140 210'],
  v: ['M55 110 L100 210 L145 110'],
  x: ['M60 110 L140 210', 'M140 110 L60 210'],
};

if (typeof module !== 'undefined') module.exports = { LESSONS, STROKES, ONSET_SOUND, parse, compose, sayable, spellSteps, spellingChoices, soundGroups, PROMPTS };
