// Thứ tự ưu tiên: giọng người nhà thu > tệp giọng máy trong thư mục audio > giọng tiếng Việt có sẵn trên iPad.
const player = new Audio();
let recorded = {}; let files = {}; const blobs = {};
let turn = 0; let finish = null;

// Safari chỉ cho phát tệp âm thanh sau khi trình phát đã chạy trong một lần chạm.
const SILENCE = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
addEventListener('click', () => { player.src = SILENCE; player.play().catch(() => {}); }, { capture: true, once: true });

const soundReady = Promise.all([
  recAll().then((r) => { recorded = r; }).catch(() => {}),
  fetch('audio/manifest.json').then((r) => r.json()).then((m) => { files = m; }).catch(() => {}),
]);

const viVoice = () => ('speechSynthesis' in window ? speechSynthesis.getVoices().find((v) => /^vi\b/i.test(v.lang)) : null);
// Giọng iPad tự đọc chữ y đứng một mình thành "y dài", nên chỉ gửi chữ y.
const DEVICE = { 'y dài': 'y' };
const canSay = (text) => Boolean(recorded[text] || files[text] || viVoice());

function hush() {
  turn++;
  player.pause();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  if (finish) { finish(false); finish = null; }
}

async function playOne(text) {
  let src = recorded[text];
  if (!src && files[text]) {
    try {
      if (!blobs[text]) { const r = await fetch('audio/' + files[text]); if (!r.ok) throw 0; blobs[text] = URL.createObjectURL(await r.blob()); }
      src = blobs[text];
    } catch { src = null; }
  }
  return new Promise((ok) => {
    let timer; const end = (v) => { clearTimeout(timer); if (finish === end) finish = null; ok(v); };
    finish = end; timer = setTimeout(() => end(false), 9000);
    if (src) {
      player.onended = () => end(true); player.onerror = () => end(false);
      player.src = src; player.play().catch(() => end(false));
      return;
    }
    const v = viVoice();
    if (!v) return end(false);
    const u = new SpeechSynthesisUtterance(DEVICE[text] || text);
    u.voice = v; u.lang = v.lang; u.rate = 0.8; u.onend = () => end(true); u.onerror = () => end(false);
    speechSynthesis.speak(u);
  });
}

// Đọc một hoặc nhiều đoạn nối nhau. Lần gọi mới sẽ dừng lần cũ.
async function say(texts, onStep) {
  hush(); const mine = turn;
  await soundReady;
  for (const [i, t] of [texts].flat().entries()) {
    if (mine !== turn) return false;
    onStep?.(i);
    await playOne(t);
    if (mine !== turn) return false;
    await wait(120);
  }
  return mine === turn;
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
