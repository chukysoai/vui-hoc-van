// Lưu hồ sơ và tiến độ trên chính iPad (localStorage), bản thu âm trong IndexedDB.
const KEY = 'vui-hoc-van';
const DAYS = [0, 1, 2, 4, 7, 14]; // số ngày chờ trước khi ôn lại, theo mức nhớ
let state = load();

function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && Array.isArray(s.profiles)) { s.profiles.forEach(upgrade); return s; } } catch { /* dữ liệu hỏng: bắt đầu mới */ }
  return { profiles: [], current: null };
}
// Mẫu chữ tô đã đổi sang chữ viết tiểu học: cho bé tô lại từ đầu.
function upgrade(p) { if (p.hand !== 2) { p.hand = 2; p.traced = []; } p.steps ||= {}; p.album ||= []; p.warm ||= 0; if (!LESSONS.some((l) => l.id === p.lesson)) p.lesson = 'l1'; }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { toast('Bộ nhớ iPad đầy, chưa lưu được tiến độ.'); }
}
function day(offset = 0) {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const me = () => state.profiles.find((p) => p.id === state.current);

function addProfile(name, pet) {
  const p = { id: 'b' + Date.now().toString(36), name, pet, lesson: 'l1', placed: false, hand: 2, items: {}, traced: [], sessions: {}, food: 0, fed: 0, minutes: {} }; upgrade(p);
  state.profiles.push(p); state.current = p.id; save(); return p;
}

// Ghi kết quả. Đúng thì lần ôn sau xa hơn; sai thì ôn lại sớm.
let tally = { seen: new Set(), ok: 0 }; // đúng ngay lần đầu trong bước đang học
function mark(kind, word, ok) {
  const p = me(); const k = `${kind}:${word}`;
  if (!tally.seen.has(k)) { tally.seen.add(k); if (ok) tally.ok++; }
  const it = p.items[k] || { box: 0, right: 0, wrong: 0 };
  // Từ sai hôm nay thì vẫn cần luyện, tới khi làm đúng vào một ngày khác.
  if (!ok) { it.box = 0; it.wrong++; it.last = false; it.missed = day(); it.due = day(); } else {
    it.right++;
    if (it.missed === day()) it.due = day(1);
    else { if (!it.due || it.due <= day()) it.box = Math.min(it.box + 1, DAYS.length - 1); it.last = true; it.due = day(DAYS[it.box]); }
  }
  p.items[k] = it; save();
}
const item = (kind, word) => me().items[`${kind}:${word}`];
const lessonOf = (word) => LESSONS.find((l) => l.words.some((w) => w[0] === word));
const picture = (word) => lessonOf(word).words.find((w) => w[0] === word)[1];

// Chọn từ: ưu tiên từ chưa vững trong bài, rồi chen vài từ cũ đã đến ngày ôn.
function pickWords(kind, lesson, n, old = 2) {
  const p = me(); const today = day();
  const rank = (w) => { const it = item(kind, w); return it ? (it.box === 0 ? -1 : it.box) : 0; };
  const now = shuffle(lesson.words.map((w) => w[0])).sort((a, b) => rank(a) - rank(b));
  const due = Object.entries(p.items)
    .filter(([k, it]) => k.startsWith(kind + ':') && it.due <= today)
    .map(([k]) => k.slice(kind.length + 1))
    .filter((w) => { const l = lessonOf(w); return l && l !== lesson; });
  const extra = shuffle(due).slice(0, old);
  return shuffle([...now.slice(0, n - extra.length), ...extra]);
}

// Chữ chưa vững hoặc chưa học trước; thêm chữ đến ngày ôn
function pickLetters(n, kind = 'letter') {
  const p = me(); const rank = (x) => { const it = p.items[`${kind}:${x}`]; return !it ? 1 : it.due <= day() ? 0 : 2 + it.box; };
  return ALPHABET.map((a, i) => [rank(a.letter), i, a.letter]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, n).map((x) => x[2]);
}
const knows = (p, x, kind = 'letter') => Boolean(p.items[`${kind}:${x}`]?.last);

function mastered(p, lesson) {
  const known = lesson.words.filter(([w]) => p.items['read:' + w]?.last).length;
  return known / lesson.words.length >= 0.8;
}

// Bốn bước của một bài. Mức: 0 chưa học, 1 đã học, 2 giỏi (đúng ngay lần đầu từ 80%).
const STEPS = [
  { k: 'am', pic: '🔤', name: (l) => (l.letters.length ? 'Chữ mới' : 'Vần mới'), plays: (l) => (l.letters.length ? ['trace', 'unit'] : ['unit']) },
  { k: 'ghep', pic: '🧩', name: () => 'Ghép tiếng', plays: () => ['blend'] },
  { k: 'tu', pic: '🖼️', name: () => 'Học từ', plays: () => ['listen', 'recall', 'spell'] },
  { k: 'doc', pic: '📖', name: () => 'Tập đọc', plays: () => ['read'] },
];
// Bài đã đọc vững từ bản trước được tính là xong.
const stepLevel = (p, l, k) => p.steps[l.id]?.[k] ?? (p.sessions[l.id] && mastered(p, l) ? 2 : 0);
const lessonDone = (p, l) => STEPS.every((s) => stepLevel(p, l, s.k) === 2);
const nextStep = (p, l) => STEPS.find((s) => !stepLevel(p, l, s.k)) || STEPS.find((s) => stepLevel(p, l, s.k) < 2);

let lastTouch = 0;
addEventListener('pointerdown', () => {
  const now = Date.now(); const p = me();
  if (p && lastTouch) { p.minutes[day()] = (p.minutes[day()] || 0) + Math.min(now - lastTouch, 45000) / 60000; }
  lastTouch = now;
}, true);

function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

// Bản thu âm
const dbReady = new Promise((ok, fail) => {
  const q = indexedDB.open(KEY, 1);
  q.onupgradeneeded = () => q.result.createObjectStore('rec');
  q.onsuccess = () => ok(q.result); q.onerror = () => fail(q.error);
});
dbReady.catch(() => {});
async function rec(mode, fn) {
  const db = await dbReady;
  return new Promise((ok, fail) => {
    const tx = db.transaction('rec', mode); const q = fn(tx.objectStore('rec'));
    tx.oncomplete = () => ok(q.result); tx.onerror = tx.onabort = () => fail(tx.error);
  });
}
// Lưu dạng chuỗi data URL: chạy ổn định trên Safari và sao lưu được ngay.
const recPut = (text, dataUrl) => rec('readwrite', (s) => s.put(dataUrl, text));
const recDelete = (text) => rec('readwrite', (s) => s.delete(text));
async function recAll() {
  const [keys, vals] = [await rec('readonly', (s) => s.getAllKeys()), await rec('readonly', (s) => s.getAll())];
  return Object.fromEntries(keys.map((k, i) => [k, vals[i]]));
}
