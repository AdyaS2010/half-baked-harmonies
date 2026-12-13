{
const H = window.HBH;
const K = window.Kitchen;
const $ = id => document.getElementById(id);
const ROLE_ORDER = [3, 2, 1, 0];
const TRIAD = { '43': 'major', '34': 'minor', '33': 'diminished', '44': 'augmented' };
const SEV = { 11: 'a major seventh', 10: 'a minor seventh', 9: 'a diminished seventh' };

const SPARKS = [[-26, -22, 1.05], [24, -26, 1.12], [28, 14, 1.2], [-24, 18, 1.28]].map(([x, y, t]) =>
  '<svg class="spark" viewBox="-10 -10 20 20" style="left:calc(50% - 9px);top:calc(50% - 9px);--sx:' + x + 'px;--sy:' + y + 'px;--sd:' + t + 's" aria-hidden="true"><path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2Z"/></svg>').join('');

const state = { tonic: 'C', mode: 'major', rule: 'common', sel: null, data: null };

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const noteHTML = n => {
  const t = H.noteName(n);
  return t[0] + (t.length > 1 ? '<sup>' + t.slice(1) + '</sup>' : '');
};
const seed = (a, b, c) => {
  const x = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
  return x - Math.floor(x);
};
const hash = s => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 997, 7);

function shelf() {
  ['major', 'minor'].forEach(mode => {
    $('shelf-' + mode).innerHTML = H.KEYS[mode].map(t =>
      '<button type="button" class="box ' + (mode === 'major' ? 'maj' : 'min') + '" data-t="' + t + '" data-m="' + mode + '" aria-pressed="false" aria-label="' + H.keyLabel(t, mode) + '">' +
      '<b>' + (mode === 'minor' ? t.toLowerCase() : t) + '</b><small>' + mode + '</small></button>').join('');
  });
  document.querySelectorAll('.box').forEach(b => b.addEventListener('click', () => {
    state.tonic = b.dataset.t;
    state.mode = b.dataset.m;
    render(true);
  }));
}

function render(animate) {
  const d = state.data = H.bake(state.tonic, state.mode, state.mode === 'minor' ? state.rule : 'common');
  document.querySelectorAll('.box').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === d.tonic && b.dataset.m === d.mode)));
  const now = $('now');
  now.textContent = H.keyLabel(d.tonic, d.mode);
  now.className = 'now ' + (d.mode === 'minor' ? 'min' : 'maj');
  $('rule').hidden = d.mode !== 'minor';
  const kh = hash(d.tonic + d.mode);

  $('cols').innerHTML = d.chords.map((ch, c) => {
    const sqs = ROLE_ORDER.map(r => {
      const n = ch.notes[r];
      const rot = (seed(c, r, kh) * 1.8 - .9).toFixed(2);
      const cls = 'sq' + (n.raised ? ' raised' : '') + (c === 6 && r === 0 ? ' burnt' : '');
      const extra = n.raised ? '<span class="tb"></span>' + SPARKS : '';
      return '<div class="' + cls + '" style="--rot:' + rot + 'deg;--d:' + (150 + r * 120 + c * 25) + 'ms">' + extra + '<b>' + noteHTML(n) + '</b></div>';
    }).join('');
    const tag = '<div class="tag ' + (ch.q.up ? 'up' : 'lo') + '" style="--rot:' + (seed(c, 9, kh) * 2 - 1).toFixed(2) + 'deg;--d:' + (c * 25) + 'ms">' + H.numeral(ch) + '</div>';
    const cherry = ch.raised ? '<svg class="star" viewBox="0 0 100 100" aria-hidden="true"><use href="#s-star"/></svg>' : '';
    const label = 'Column ' + (c + 1) + ', ' + H.numeralText(ch) + ', ' + ch.notes.map(H.noteName).join(' ');
    return '<div class="col' + (state.sel === c ? ' on' : '') + '" data-c="' + c + '" tabindex="0" role="button" aria-label="' + esc(label) + '">' + cherry + sqs + tag + '</div>';
  }).join('');

  document.querySelectorAll('.col').forEach(el => {
    const pick = () => select(+el.dataset.c);
    el.addEventListener('click', pick);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });

  staffRow();
  const pan = $('panel');
  pan.classList.remove('baking', 'still');
  if (animate) { void pan.offsetWidth; pan.classList.add('baking'); } else pan.classList.add('still');
  say();
  card();
}

function select(c) {
  state.sel = c;
  document.querySelectorAll('.col').forEach(x => x.classList.toggle('on', +x.dataset.c === c));
  staffRow();
  card();
}

function staffRow() {
  const d = state.data;
  $('staffrow').innerHTML = H.staff(d, { sel: state.sel, label: H.keyLabel(d.tonic, d.mode) + ' seventh chords on a treble staff' });
}

$('staffrow').addEventListener('click', e => {
  const g = e.target.closest('.stf-ch');
  if (!g) return;
  select(+g.dataset.c);
  H.play(state.data.chords[+g.dataset.c]);
});

document.addEventListener('keydown', e => {
  if (e.target.matches('input, textarea, button') || e.metaKey || e.ctrlKey || e.altKey) return;
  const n = +e.key;
  if (n >= 1 && n <= 7) {
    select(n - 1);
    H.play(state.data.chords[n - 1]);
  }
});

function say() {
  const d = state.data;
  const el = $('say');
  if (d.mode === 'major') {
    el.innerHTML = 'Major batches come out sweet, bright, and the same in every key: <strong>IM7, ii7, iii7, IVM7, V7, vi7, viiø7</strong>. If yours ever doesn’t, the scale is spelled wrong, not the theory.';
    return;
  }
  const lt = d.chords[4].notes.find(n => n.deg === 6);
  const raisedName = H.noteName({ ...lt, a: lt.a + (lt.raised ? 0 : 1), raised: true });
  const plain = H.noteName({ ...d.scale[6] });
  if (d.rule === 'natural') {
    el.innerHTML = 'Plain natural minor. Nothing torched yet, so column 5 is a minor <strong>v7</strong> and column 7 is a major <strong>VII7</strong>. Switch on the torch and watch exactly those two starred columns change.';
  } else if (d.rule === 'common') {
    el.innerHTML = 'The starred columns got torched. Scale degree 7, ' + esc(plain) + ', is raised to <span class="lt">' + esc(raisedName) + '</span>, the leading tone. In <strong>column 5</strong> it’s the <strong>third</strong> of the chord. In <strong>column 7</strong> it’s the <strong>root</strong>. Same note, different job. Scale degree 5 never moves.';
  } else {
    el.innerHTML = 'Torched everywhere it appears: <span class="lt">' + esc(raisedName) + '</span> is the <strong>seventh</strong> in column 1, the <strong>fifth</strong> in column 3, the <strong>third</strong> in column 5 and the <strong>root</strong> in column 7. Columns 1 and 3 turn into i(M7) and III+M7, which you will almost never hear. That’s why most music only raises it in V and vii.';
  }
}

function card() {
  const el = $('colcard');
  const d = state.data;
  if (state.sel === null) { el.innerHTML = '<p class="empty">click a column to taste it →</p>'; return; }
  const c = state.sel;
  const ch = d.chords[c];
  const n = ch.notes;
  const span = (n[3].pc - n[0].pc + 12) % 12;
  const triad = TRIAD[ch.thirds.slice(0, 2).join('')];
  const rows = ch.thirds.map((s, i) =>
    '<li><span>' + noteHTML(n[i]) + ' → ' + noteHTML(n[i + 1]) + '</span><span class="' + (s === 4 ? 'h-maj' : 'h-min') + '">' + H.thirdName(s) + ' (' + s + ')</span></li>').join('');
  const r = n.find(x => x.raised);
  const raisedLine = r ? '<p class="why"><strong>' + esc(H.noteName(r)) + '</strong> is raised scale degree 7 (the leading tone) of ' + esc(H.keyLabel(d.tonic, d.mode)) + '. In this chord it’s the <strong>' + H.ROLES[r.role] + '</strong>.</p>' : '';
  const burnt = c === 6 ? '<p class="burnt-note">this corner always comes out a little toasty. nobody asks for the vii. but take it off the tray and the scale has a hole in it.</p>' : '';
  el.innerHTML =
    '<h3>' + H.numeral(ch) + ' <span class="small" style="font-family:var(--body)">in ' + esc(H.keyLabel(d.tonic, d.mode)) + '</span></h3>' +
    '<p class="q">column ' + (c + 1) + ' | built on scale degree ' + (c + 1) + ' | ' + ch.q.name + ' (' + ch.q.abbr + ')</p>' +
    '<div class="roles">' + n.map((x, i) => '<div class="' + (x.raised ? 'r' : '') + '"><b>' + noteHTML(x) + '</b><small>' + H.ROLES[i] + '</small></div>').join('') + '</div>' +
    '<ul class="thirds">' + rows + '</ul>' +
    '<p class="why">The bottom three notes make a <strong>' + triad + '</strong> triad, so the numeral is ' + (ch.q.up ? 'uppercase' : 'lowercase') + '. Root to top is ' + SEV[span] + ', so it’s a <strong>' + ch.q.name + '</strong>.</p>' +
    raisedLine + burnt +
    '<button class="btn" type="button" id="hear">Taste it (sound)</button>';
  $('hear').addEventListener('click', () => H.play(ch));
}

$('bake').addEventListener('click', () => render(true));
document.querySelectorAll('#rule input').forEach(i => i.addEventListener('change', () => { state.rule = i.value; render(true); }));

shelf();
render(false);
window.HBHPan = { load(t, m) { state.tonic = t; state.mode = m; state.sel = null; setTimeout(() => render(true), 500); } };

const rate = $('rate');
const stars = [...rate.querySelectorAll('button')];
stars.forEach((b, i) => b.addEventListener('click', () => {
  if (i === 4 && !rate.querySelector('.six')) {
    const six = document.createElement('button');
    six.type = 'button';
    six.className = 'six';
    six.textContent = '★';
    six.setAttribute('aria-label', '6 stars');
    rate.append(six);
    const note = document.createElement('span');
    note.className = 'rate-note';
    note.textContent = 'six stars?? the scale only goes to five. ours goes to seven, it’s diatonic';
    rate.after(note);
    K.chips();
  } else if (i < 4) {
    K.toast('Thanks for the ' + (i + 1) + ' star' + (i ? 's' : '') + '. Gerald the sheet pan has been informed.');
  }
}));

const jump = $('jump');
const jumpLines = ['Jump to Recipe', 'Jump to Recipe (again)', 'Okay, JUMPING to recipe', 'Fine. It’s at the bottom. I believe in you.'];
let jumps = 0;
jump.addEventListener('click', () => {
  jumps = Math.min(jumps + 1, jumpLines.length - 1);
  setTimeout(() => { jump.textContent = jumpLines[jumps]; }, 400);
});

$('copy').addEventListener('click', () => {
  const text = [...document.querySelectorAll('#recipe h2, #recipe h3, #recipe li')].map(e => (e.tagName === 'LI' ? '- ' : '\n') + e.textContent).join('\n').trim();
  navigator.clipboard.writeText(text).then(() => K.toast('Recipe copied. Gertrude would be proud.'), () => K.toast('Your browser said no to copying. Gertrude would say write it down.'));
});

const chordHTML = notes => '<span class="chord">' + notes + '</span>';
const stack = (pairs, out) => '<div class="stack3">' + pairs.map(p => '<b class="' + (p[1] === 'major third' ? 'M' : 'm') + '">' + p[0] + ': ' + p[1] + '</b>').join('') + '<span>= ' + out + '</span></div>';

H.taste($('t1'), {
  prompt: 'Column 2 of C major is ' + chordHTML('D F A C') + '. What does it taste like?',
  options: [
    { label: 'major 7', ok: false, why: 'A major 7 starts with a major third. D up to F is only three half steps, a minor third.' },
    { label: 'dominant 7', ok: false, why: 'A dominant 7 also starts with a major third. D to F is minor, so this isn’t one.' },
    { label: 'minor 7', ok: true, why: 'Minor third, then major, then minor. That’s a minor seventh, so it’s ii7.' },
    { label: 'half-diminished 7', ok: false, why: 'Half-diminished needs two minor thirds at the bottom. F to A is four half steps, a major third.' }
  ],
  reveal: stack([['D→F', 'minor third'], ['F→A', 'major third'], ['A→C', 'minor third']], 'minor seventh, <b>ii7</b>')
});

H.taste($('t2'), {
  prompt: 'In D minor, scale degree 7 (C) is raised to C♯. Column 7 is now ' + chordHTML('C♯ E G B♭') + '. What job is C♯ doing in this chord?',
  options: [
    { label: 'root', ok: true, why: 'It’s the bottom note, so it’s the root. In column 5, A C♯ E G, the very same C♯ is the third.' },
    { label: 'third', ok: false, why: 'That’s its job in column 5 (A C♯ E G). Here it’s at the bottom of the column.' },
    { label: 'fifth', ok: false, why: 'Read the column from the bottom: C♯ is first, so it’s the root.' },
    { label: 'seventh', ok: false, why: 'The seventh is the top note, B♭. C♯ is at the bottom.' }
  ],
  reveal: stack([['C♯→E', 'minor third'], ['E→G', 'minor third'], ['G→B♭', 'minor third']], 'fully diminished seventh, <b>vii°7</b>')
});

H.taste($('t3'), {
  prompt: 'In C minor with the leading tone, column 7 is ' + chordHTML('B♮ D F A♭') + '. Name it.',
  options: [
    { label: 'viiø7', ok: false, why: 'Half-diminished would need a major third on top, F up to A natural. In C minor the 6th note is A♭, so the top third is minor.' },
    { label: 'vii°7', ok: true, why: 'Three minor thirds stacked. Fully diminished. It’s the B♮ (raised from B♭) that turns this column from VII7 into vii°7.' },
    { label: 'VII7', ok: false, why: 'That’s what you’d get with B♭ (no leading tone). With B♮ the bottom third shrinks to minor.' },
    { label: 'V7', ok: false, why: 'V7 lives in column 5 and is built on G: G B♮ D F. Same B♮, different column.' }
  ],
  reveal: stack([['B♮→D', 'minor third'], ['D→F', 'minor third'], ['F→A♭', 'minor third']], 'fully diminished seventh'),
  onRight: () => K.chips()
});
}
