// Tách tiếng, ghép vần, đánh vần và danh sách âm thanh. Bài học nằm ở js/lessons.js.
if (typeof require !== 'undefined') { globalThis.ALPHABET = require('./letters.js').ALPHABET; globalThis.LESSONS = require('./lessons.js').LESSONS; } // khi chạy bằng Node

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
    for (let i = 0; i < pool.length && out.length < 2; i++) out.push(make(p.onset, p.rime, pool[(word.length + i) % pool.length]));
    why = why || (p.tone === 'ngang' ? `"${word}" không có dấu.` : `"${word}" có dấu ${p.tone}.`);
  }
  return { wrong: [...new Set(out)].filter((w) => w !== word).slice(0, 2), why };
}

const PROMPTS = {
  listenPick: 'Nghe rồi chọn hình.', blend: 'Ghép lại thành tiếng.', recall: 'Đây là gì?',
  spell: 'Chọn chữ viết đúng.', trace: 'Tô theo nét chữ.', letterRead: 'Con đọc chữ này nhé.', letterFind: 'Nghe rồi tìm chữ.', read: 'Con đọc to nhé.', flip: 'Tìm hình và chữ đi với nhau.',
  rime: 'Nghe vần rồi chọn vần đúng.', river: 'Nghe rồi chọn hòn đá đúng để qua sông.', train: 'Đưa mỗi từ lên đúng toa tàu.', wind: 'Xếp các từ thành câu.', egg: 'Trứng nở rồi!',
  good: 'Giỏi lắm!', again: 'Mình thử lại nhé.', done: 'Con học xong rồi!',
};

// Mọi âm thanh ứng dụng cần, chia nhóm cho màn hình thu âm và cho công cụ tạo giọng.
function soundGroups() {
  const words = LESSONS.flatMap((l) => l.words.map((w) => w[0]));
  const uniq = (a) => [...new Set(a)];
  const parts = words.map(parse);
  const letters = LESSONS.flatMap((l) => l.letters);
  const sounds = uniq([...letters.map((x) => ONSET_SOUND[x] || ALPHABET.find((a) => a.letter === x).sound), ...parts.filter((p) => p.onset).map((p) => ONSET_SOUND[p.onset])]);
  const rimes = uniq([...LESSONS.flatMap((l) => l.rimes), ...parts.map((p) => p.rime)].map(sayable)).filter((r) => !sounds.includes(r));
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
    { name: 'Bảng chữ cái', core: true, items: uniq(ALPHABET.flatMap((a) => [a.sound, a.name, a.word])).filter((x) => !seen.has(x) && !mid.includes(x)) },
    { name: 'Câu', items: LESSONS.flatMap((l) => l.sentences) },
    { name: 'Lời dẫn', items: Object.values(PROMPTS) },
  ];
}

if (typeof module !== 'undefined') module.exports = { LESSONS, ONSET_SOUND, parse, compose, sayable, spellSteps, spellingChoices, soundGroups, PROMPTS };
