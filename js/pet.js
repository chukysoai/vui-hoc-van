// Thú cưng vẽ bằng SVG. Lớn dần theo số lần được cho ăn, không bao giờ buồn hay mất đi.
const PETS = {
  meo: { name: 'Mèo', fur: '#ff9f45', dark: '#e07a1f', food: '🐟' },
  cun: { name: 'Cún', fur: '#c98a5a', dark: '#8f5a35', food: '🦴' },
  tho: { name: 'Thỏ', fur: '#f3f0fa', dark: '#cfc6e6', food: '🥕' },
};
const GROW = [0, 5, 15, 30];
const petStage = (fed) => GROW.filter((g) => fed >= g).length - 1;

function petSVG(kind, fed) {
  const { fur, dark } = PETS[kind]; const s = petStage(fed); const k = [0.72, 0.84, 0.94, 1][s];
  const ears = {
    meo: `<path d="M62 78 L58 22 Q80 30 102 52Z" fill="${fur}"/><path d="M178 78 L182 22 Q160 30 138 52Z" fill="${dark}"/><path d="M69 62 L67 38 Q78 43 88 54Z" fill="#ffc9b8"/><path d="M171 62 L173 38 Q162 43 152 54Z" fill="#ffc9b8"/>`,
    cun: `<path d="M66 60 C30 50 26 108 46 130 C64 128 72 96 78 72Z" fill="${dark}"/><path d="M174 60 C210 50 214 108 194 130 C176 128 168 96 162 72Z" fill="${dark}"/>`,
    tho: `<path d="M88 60 C62 20 66 -34 86 -34 C108 -32 112 20 110 54Z" fill="${fur}"/><path d="M152 60 C178 20 174 -34 154 -34 C132 -32 128 20 130 54Z" fill="${dark}"/><path d="M91 46 C78 18 78 -16 87 -18 C98 -14 101 20 101 46Z" fill="#ffc9d6"/>`,
  }[kind];
  const tail = { meo: `<path d="M172 214 C222 212 214 158 200 150" fill="none" stroke="${dark}" stroke-width="17" stroke-linecap="round"/>`, cun: `<path d="M172 208 C200 202 208 180 204 164" fill="none" stroke="${dark}" stroke-width="16" stroke-linecap="round"/>`, tho: `<circle cx="178" cy="214" r="17" fill="#fff"/>` }[kind];
  const scarf = s >= 1 ? '<path d="M78 148 Q120 176 162 148 L164 163 Q120 192 76 163Z" fill="#12a594"/><path d="M136 168 L160 164 L164 202 L142 204Z" fill="#0b7f72"/>' : '';
  const star = s >= 2 ? '<path d="M106 196l5 10 11 1.500-8 8 2 11-10-5-10 5 2-11-8-8 11-1.500z" fill="#ffc53d"/>' : '';
  const crown = s >= 3 ? '<path d="M92 48 L88 16 L106 30 L120 8 L134 30 L152 16 L148 48Z" fill="#ffc53d"/><path d="M120 8 L134 30 L152 16 L148 48 L120 48Z" fill="#eda514"/>' : '';
  return `<svg class="pet" viewBox="0 -40 240 300" role="img" aria-label="${PETS[kind].name}">
  <ellipse cx="120" cy="248" rx="${78 * k}" ry="10" fill="#2b1d4f" opacity=".18"/>
  <g transform="translate(${120 * (1 - k)} ${248 * (1 - k)}) scale(${k})">${tail}
  <path d="M120 132 C60 132 58 246 78 248 L162 248 C182 246 180 132 120 132Z" fill="${fur}"/>
  <path d="M120 132 C180 132 182 246 162 248 L134 248 C160 220 156 160 120 132Z" fill="${dark}" opacity=".55"/>
  <ellipse cx="116" cy="212" rx="29" ry="33" fill="#fff" opacity=".8"/>
  <ellipse cx="92" cy="246" rx="19" ry="11" fill="${fur}"/><ellipse cx="148" cy="246" rx="19" ry="11" fill="${dark}"/>
  ${ears}<ellipse cx="120" cy="98" rx="67" ry="59" fill="${fur}"/>
  <path d="M160 52 C196 82 190 138 148 151 C170 124 174 82 160 52Z" fill="${dark}" opacity=".55"/>
  <ellipse cx="120" cy="120" rx="31" ry="22" fill="#fff"/>
  <g class="eyes"><ellipse cx="95" cy="94" rx="9" ry="12" fill="#2b1d4f"/><ellipse cx="145" cy="94" rx="9" ry="12" fill="#2b1d4f"/><circle cx="98" cy="89" r="3.500" fill="#fff"/><circle cx="148" cy="89" r="3.500" fill="#fff"/></g>
  <circle cx="74" cy="114" r="9" fill="#ff7a7a" opacity=".55"/><circle cx="166" cy="114" r="9" fill="#ff7a7a" opacity=".55"/>
  <path d="M112 109 h16 l-8 9z" fill="#2b1d4f"/><path d="M106 124 Q113 132 120 123 Q127 132 134 124" fill="none" stroke="#2b1d4f" stroke-width="4" stroke-linecap="round"/>
  ${scarf}${star}${crown}</g></svg>`;
}
