{
const H = window.HBH;
const $ = id => document.getElementById(id);
const PAT = { 'major seventh': 'M m M', 'dominant seventh': 'M m m', 'minor seventh': 'm M m', 'half-diminished seventh': 'm m M', 'fully diminished seventh': 'm m m' };
const SHORT = { 'major seventh': 'major 7', 'dominant seventh': 'dominant 7', 'minor seventh': 'minor 7', 'half-diminished seventh': 'half-dim 7', 'fully diminished seventh': 'fully dim 7' };
let mix = 'both';

const pick = a => a[Math.floor(Math.random() * a.length)];
const pat = ch => ch.thirds.map(s => (s === 4 ? 'M' : 'm')).join(' ');
const names = ch => ch.notes.map(H.noteName).join(' ');
const stack = ch => '<div class="stack3">' + ch.thirds.map((s, i) =>
  '<b class="' + (s === 4 ? 'M' : 'm') + '">' + H.noteName(ch.notes[i]) + '→' + H.noteName(ch.notes[i + 1]) + ': ' + H.thirdName(s) + '</b>').join('') +
  '<span>= ' + ch.q.name + ', <b>' + H.numeral(ch) + '</b></span></div>';

function randomChord() {
  const mode = mix === 'both' ? pick(['major', 'minor']) : mix;
  const tonic = pick(H.KEYS[mode]);
  const d = H.bake(tonic, mode, 'common');
  return { d, ch: pick(d.chords) };
}

function flavor() {
  const { d, ch } = randomChord();
  H.taste($('s1'), {
    prompt: 'From the ' + H.keyLabel(d.tonic, d.mode) + ' pan: <span class="chord">' + names(ch) + '</span>. What does it taste like?',
    options: Object.keys(PAT).map(q => ({
      label: SHORT[q],
      ok: q === ch.q.name,
      why: q === ch.q.name
        ? 'Its thirds go ' + pat(ch) + '.'
        : 'A ' + q + ' stacks ' + PAT[q] + '. This one stacks ' + pat(ch) + '.'
    })),
    reveal: stack(ch)
  });
}

const norm = s => s.trim()
  .replace(/♯|#/g, 's').replace(/♭/g, 'b').replace(/𝄪|x/gi, 'ss').replace(/𝄫/g, 'bb').replace(/♮|n/gi, '')
  .split(/[\s,]+/).filter(Boolean).map(t => t[0].toUpperCase() + t.slice(1).toLowerCase());
const key = n => {
  const t = H.noteName(n).replace('♮', '');
  return t[0] + t.slice(1).replace(/♯/g, 's').replace(/♭/g, 'b').replace(/𝄪/g, 'ss').replace(/𝄫/g, 'bb');
};

let spellChord;
function spell() {
  const { d, ch } = randomChord();
  spellChord = ch;
  $('s2q').innerHTML = 'Spell <b>' + H.numeral(ch) + '</b> in <b>' + H.keyLabel(d.tonic, d.mode) + '</b>, bottom to top.';
  $('s2in').value = '';
  $('s2fb').textContent = '';
  $('s2rev').hidden = true;
}
function checkSpell(e) {
  e.preventDefault();
  const ch = spellChord;
  const got = norm($('s2in').value);
  const want = ch.notes.map(key);
  const fb = $('s2fb');
  if (got.length !== 4) { fb.innerHTML = 'Four notes, please. A seventh chord is root, third, fifth and seventh. (Use # or b for sharps and flats.)'; return; }
  const wrong = want.map((w, i) => (got[i] === w ? -1 : i)).filter(i => i >= 0);
  if (!wrong.length) {
    fb.innerHTML = '<b>That’s the one.</b> ' + names(ch) + '.';
    $('s2rev').innerHTML = stack(ch);
    $('s2rev').hidden = false;
    return;
  }
  const i = wrong[0];
  const letterOk = got[i] && got[i][0] === want[i][0];
  fb.innerHTML = '<b>Not quite, that’s a different pan.</b> Check the ' + H.ROLES[i] + '. ' +
    (letterOk ? 'The letter is right, the accidental isn’t. Look at the key signature' + (ch.notes[i].raised ? ', and remember this is raised scale degree 7 (the leading tone).' : '.')
      : 'The letters should skip one each time, so the ' + H.ROLES[i] + ' is on the letter ' + want[i][0] + '.');
}

function gap() {
  const { d, ch } = randomChord();
  const hide = Math.floor(Math.random() * 4);
  const n = ch.notes[hide];
  const right = H.noteName(n);
  const alts = new Set([right]);
  [-1, 1].forEach(dA => { const a = n.a + dA; if (a >= -2 && a <= 2) alts.add(H.noteName({ ...n, a, raised: false })); });
  alts.add(H.noteName({ ...n, l: (n.l + 1) % 7, a: 0, raised: false }));
  const opts = [...alts].slice(0, 4).sort();
  const shown = ch.notes.map((x, i) => (i === hide ? '<span class="hole">?</span>' : H.noteName(x))).join(' ');
  H.taste($('s3'), {
    prompt: 'The ' + H.ROLES[hide] + ' fell out of column ' + (ch.col + 1) + ' in ' + H.keyLabel(d.tonic, d.mode) + ' (' + H.numeral(ch) + '): <span class="chord">' + shown + '</span>',
    options: opts.map(o => ({
      label: o,
      ok: o === right,
      why: o === right ? (n.raised ? 'It’s raised scale degree 7 (the leading tone): same letter, a half step higher than the key signature gives.' : 'Straight from the key signature.')
        : o[0] !== right[0] ? 'Wrong letter. Each note skips one letter, so the ' + H.ROLES[hide] + ' has to be some kind of ' + right[0] + '.'
        : 'Right letter, wrong accidental. ' + (n.raised ? 'This is raised scale degree 7, so it sits a half step higher than the key signature gives.' : 'Check the key signature for ' + H.keyLabel(d.tonic, d.mode) + '.')
    })),
    reveal: stack(ch)
  });
}

document.querySelectorAll('#mix input').forEach(i => i.addEventListener('change', () => { mix = i.value; flavor(); spell(); gap(); }));
$('n1').addEventListener('click', flavor);
$('n2').addEventListener('click', spell);
$('n3').addEventListener('click', gap);
$('s2form').addEventListener('submit', checkSpell);
$('s2show').addEventListener('click', () => {
  $('s2fb').innerHTML = 'It’s <b>' + names(spellChord) + '</b>.';
  $('s2rev').innerHTML = stack(spellChord);
  $('s2rev').hidden = false;
});
flavor();
spell();
gap();
}
