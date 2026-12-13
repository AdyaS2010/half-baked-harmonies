(() => {
const L = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const NAT = [0, 2, 4, 5, 7, 9, 11];
const STEPS = { major: [2, 2, 1, 2, 2, 2, 1], minor: [2, 1, 2, 2, 1, 2, 2] };
const ACC = { '-2': '𝄫', '-1': '♭', '0': '', '1': '♯', '2': '𝄪' };
const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const ROLES = ['root', 'third', 'fifth', 'seventh'];
const KEYS = {
  major: ['C', 'G', 'D', 'A', 'E', 'B', 'F♯', 'G♭', 'D♭', 'A♭', 'E♭', 'B♭', 'F'],
  minor: ['A', 'E', 'B', 'F♯', 'C♯', 'G♯', 'D♯', 'E♭', 'B♭', 'F', 'C', 'G', 'D']
};
const RAISE = { natural: [], common: [4, 6], strict: [0, 2, 4, 6] };
const QUAL = {
  '434': { name: 'major seventh', abbr: 'MM7', up: true, sup: 'M7' },
  '433': { name: 'dominant seventh', abbr: 'Mm7', up: true, sup: '7' },
  '343': { name: 'minor seventh', abbr: 'mm7', up: false, sup: '7' },
  '334': { name: 'half-diminished seventh', abbr: 'ø7', up: false, sup: 'ø7' },
  '333': { name: 'fully diminished seventh', abbr: '°7', up: false, sup: '°7' },
  '344': { name: 'minor-major seventh', abbr: 'mM7', up: false, sup: '(M7)' },
  '443': { name: 'augmented major seventh', abbr: '+M7', up: true, sup: '+M7' }
};

function parse(t) {
  let a = 0;
  for (const ch of t.slice(1)) a += ch === '♯' ? 1 : ch === '♭' ? -1 : 0;
  return { l: L.indexOf(t[0]), a };
}

function scale(tonic, mode) {
  const { l, a } = parse(tonic);
  let pc = (NAT[l] + a + 12) % 12;
  const out = [];
  for (let i = 0; i < 7; i++) {
    const li = (l + i) % 7;
    let acc = ((pc - NAT[li]) % 12 + 12) % 12;
    if (acc > 6) acc -= 12;
    out.push({ l: li, a: acc, pc, deg: i });
    pc = (pc + STEPS[mode][i]) % 12;
  }
  return out;
}

function chord(sc, c, mode, rule = 'common') {
  const raise = mode === 'minor' && RAISE[rule].includes(c);
  const notes = [0, 2, 4, 6].map((k, j) => {
    const n = { ...sc[(c + k) % 7], role: j };
    if (raise && n.deg === 6) { n.a += 1; n.pc = (n.pc + 1) % 12; n.raised = true; }
    return n;
  });
  const thirds = [1, 2, 3].map(i => (notes[i].pc - notes[i - 1].pc + 12) % 12);
  const q = QUAL[thirds.join('')];
  const base = q.up ? ROM[c] : ROM[c].toLowerCase();
  return { col: c, notes, thirds, q, base, sup: q.sup, raised: raise };
}

function bake(tonic, mode, rule = 'common') {
  const sc = scale(tonic, mode);
  return { tonic, mode, rule, scale: sc, chords: sc.map((_, c) => chord(sc, c, mode, rule)) };
}

function noteName(n) {
  return L[n.l] + (n.raised && n.a === 0 ? '♮' : ACC[n.a]);
}

function numeral(ch) {
  return ch.base + '<sup>' + ch.sup + '</sup>';
}

function numeralText(ch) {
  return ch.base + ch.sup;
}

function thirdName(s) {
  return s === 4 ? 'major third' : s === 3 ? 'minor third' : s + ' half steps';
}

function keyLabel(tonic, mode) {
  return tonic + (mode === 'minor' ? ' minor' : ' major');
}


const SHARP_POS = [38, 35, 39, 36, 33, 37, 34];
const FLAT_POS = [34, 37, 33, 36, 32, 35, 31];
const RAISE_SIGN = { '-1': '♮', '0': '♯', '1': '𝄪' };

function staff(d, opt = {}) {
  const cols = opt.cols || [0, 1, 2, 3, 4, 5, 6];
  const sharps = d.scale.filter(n => n.a > 0).length;
  const flats = d.scale.filter(n => n.a < 0).length;
  const top = 34;
  const y = st => top + (38 - st) * 6;
  const ks = sharps ? SHARP_POS.slice(0, sharps) : FLAT_POS.slice(0, flats);
  const ksSign = sharps ? '♯' : '♭';
  const x0 = 62 + ks.length * 11 + 22;
  const gap = opt.gap || 66;
  const W = x0 + cols.length * gap + 6;
  const H = 150;
  let out = '<svg class="stf" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (opt.label || 'Staff notation') + '">';
  for (let i = 0; i < 5; i++) out += '<line class="stf-l" x1="4" x2="' + (W - 4) + '" y1="' + y(30 + i * 2) + '" y2="' + y(30 + i * 2) + '"/>';
  out += '<line class="stf-b" x1="' + (W - 8) + '" x2="' + (W - 8) + '" y1="' + y(38) + '" y2="' + y(30) + '"/><line class="stf-bb" x1="' + (W - 3) + '" x2="' + (W - 3) + '" y1="' + y(38) + '" y2="' + y(30) + '"/>';
  out += '<line class="stf-b" x1="4" x2="4" y1="' + y(38) + '" y2="' + y(30) + '"/>';
  out += '<text class="stf-clef" x="9" y="' + (y(32) + 13) + '">𝄞</text>';
  ks.forEach((st, i) => { out += '<text class="stf-acc" x="' + (48 + i * 11) + '" y="' + (y(st) + (sharps ? 7 : 4)) + '">' + ksSign + '</text>'; });
  const keyText = (d.mode === 'minor' ? d.tonic[0].toLowerCase() + d.tonic.slice(1) : d.tonic) + ':';
  out += '<text class="stf-key" x="8" y="' + (H - 12) + '">' + keyText + '</text>';
  cols.forEach((c, k) => {
    const ch = d.chords[c];
    const cx = x0 + k * gap + gap / 2 - 8;
    const rootSt = 28 + ch.notes[0].l;
    let g = '<g class="stf-ch' + (opt.sel === c ? ' on' : '') + '" data-c="' + c + '">';
    g += '<rect class="stf-hit" x="' + (cx - gap / 2 + 4) + '" y="4" width="' + (gap - 8) + '" height="' + (H - 8) + '" rx="8"/>';
    ch.notes.forEach((n, j) => {
      const st = rootSt + j * 2;
      for (let s = 28; s >= st; s -= 2) g += '<line class="stf-led" x1="' + (cx - 12) + '" x2="' + (cx + 12) + '" y1="' + y(s) + '" y2="' + y(s) + '"/>';
      for (let s = 40; s <= st; s += 2) g += '<line class="stf-led" x1="' + (cx - 12) + '" x2="' + (cx + 12) + '" y1="' + y(s) + '" y2="' + y(s) + '"/>';
      g += '<ellipse class="stf-n' + (n.raised ? ' r' : '') + '" cx="' + cx + '" cy="' + y(st) + '" rx="7.2" ry="5" transform="rotate(-22 ' + cx + ' ' + y(st) + ')"/>';
      if (n.raised) g += '<text class="stf-acc r" x="' + (cx - 25) + '" y="' + (y(st) + 6) + '">' + RAISE_SIGN[n.a - 1] + '</text>';
    });
    g += '<text class="stf-rn" x="' + cx + '" y="' + (H - 12) + '" text-anchor="middle">' + ch.base + '<tspan class="stf-sup" dy="-8">' + ch.sup + '</tspan></text>';
    out += g + '</g>';
  });
  return out + '</svg>';
}

function progression(seq) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    seq.forEach((ch, i) => setTimeout(() => play(ch), i * 900));
  } catch (e) {}
}

let ctx;
function play(ch) {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    let midi = 48 + ch.notes[0].pc;
    if (midi > 55) midi -= 12;
    const ms = [midi];
    for (let i = 1; i < 4; i++) ms.push(ms[i - 1] + ch.thirds[i - 1]);
    const t0 = ctx.currentTime + 0.02;
    ms.forEach((m, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'triangle';
      o.frequency.value = 440 * 2 ** ((m - 69) / 12);
      const s = t0 + i * 0.09;
      g.gain.setValueAtTime(0, s);
      g.gain.linearRampToValueAtTime(0.12, s + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, s + 2.2);
      o.connect(g).connect(ctx.destination);
      o.start(s);
      o.stop(s + 2.3);
    });
  } catch (e) {}
}

function taste(el, d) {
  el.classList.add('taste');
  el.innerHTML =
    '<p class="taste-q">' + d.prompt + '</p>' +
    '<div class="taste-opts">' + d.options.map((o, i) => '<button type="button" data-i="' + i + '">' + o.label + '</button>').join('') + '</div>' +
    '<p class="taste-fb" aria-live="polite"></p>' +
    '<div class="taste-reveal" hidden>' + (d.reveal || '') + '</div>';
  const fb = el.querySelector('.taste-fb');
  el.querySelectorAll('.taste-opts button').forEach(b => {
    b.addEventListener('click', () => {
      const o = d.options[+b.dataset.i];
      el.querySelectorAll('.taste-opts button').forEach(x => x.classList.remove('picked', 'yes', 'no'));
      b.classList.add('picked', o.ok ? 'yes' : 'no');
      fb.innerHTML = (o.ok ? '<b>That’s the one.</b> ' : '<b>Not quite, that’s a different pan.</b> ') + o.why;
      if (o.ok) {
        el.querySelector('.taste-reveal').hidden = false;
        el.classList.add('done');
        if (d.onRight) d.onRight();
      }
    });
  });
}

window.HBH = { L, KEYS, ROLES, QUAL, scale, chord, bake, noteName, numeral, numeralText, thirdName, keyLabel, play, progression, staff, taste };
document.querySelectorAll && document.querySelectorAll('[data-staff]').forEach(el => {
  const [t, m, rule] = el.dataset.staff.split(' ');
  const d = bake(t, m, rule || 'common');
  el.innerHTML = staff(d, { label: keyLabel(t, m) + ' diatonic seventh chords on a treble staff' });
  el.addEventListener('click', e => { const g = e.target.closest('.stf-ch'); if (g) play(d.chords[+g.dataset.c]); });
});
if (typeof module !== 'undefined') module.exports = window.HBH;
})();
