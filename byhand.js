{
const STEPS = {
  major: {
    key: 'E♭ major', t: 'E♭', m: 'major',
    steps: [
      { img: 'step1-empty-grid', title: 'Preheat the matrix', cap: 'a fresh matrix, ready to fill', text: 'Draw 5 rows and 7 columns. Rulers are optional. The bottom row is for numerals and the four rows above it are for notes.' },
      { img: 'major-step2-numerals', title: 'Numerals first', cap: 'numerals first, bottom row', text: 'One per column along the bottom: I, ii, iii, IV, V, vi, vii°. Columns 1, 4 and 5 are uppercase because those triads are major in every major key.', note: 'on paper we only wrote the triad part. the matrix below adds the 7th symbols' },
      { img: 'major-step3-scale', title: 'Pipe the scale', cap: 'E♭ major scale, three flats', text: 'E♭ major has three flats, so B, E and A are flat. Write the scale above the numerals, starting on the tonic: E♭ F G A♭ B♭ C D. Every letter once.' },
      { img: 'major-step4-thirds', title: 'Third row', cap: 'thirds, stacked', text: 'Start on scale degree 3, G, and keep going: G A♭ B♭ C D E♭ F. Every note sits a third above the one under it.' },
      { img: 'major-step5-fifths', title: 'Fifth row', cap: 'fifths, stacked', text: 'Start on scale degree 3 of the row below, which is B♭: B♭ C D E♭ F G A♭. You’re just copying the scale and sliding it.' },
      { img: 'major-step6-done', title: 'Seventh row, done', cap: 'IM7 to viiø7, fully baked', text: 'One more slide: D E♭ F G A♭ B♭ C. Read any column bottom to top for its chord. Column 1 is E♭ G B♭ D, a major seventh, so it’s IM7.' }
    ]
  },
  minor: {
    key: 'C minor', t: 'C', m: 'minor',
    steps: [
      { img: 'step1-empty-grid', title: 'Preheat the matrix', cap: 'same grid, new batch', text: 'Same 5 by 7 grid as major. The only difference shows up at the very end.' },
      { img: 'minor-step2-numerals', title: 'Numerals first', cap: 'i to vii°, bottom row', text: 'i, ii°, III, iv, V, VI, vii°. Notice V and vii° are already written the way they’ll taste after we raise the leading tone.', note: 'on paper we only wrote the triad part. the matrix below adds the 7th symbols' },
      { img: 'minor-step3-scale', title: 'Scale, plus stars', cap: 'C minor scale, stars on 5 and 7', text: 'C minor has three flats too: C D E♭ F G A♭ B♭. Then a star under columns 5 and 7, the chords that will get the leading tone.' },
      { img: 'minor-step4-thirds', title: 'Third row', cap: 'thirds, stacked', text: 'Start on scale degree 3, E♭: E♭ F G A♭ B♭ C D. Same move as major.' },
      { img: 'minor-step5-fifths', title: 'Fifth row', cap: 'fifths, stacked (none raised)', text: 'Start on G: G A♭ B♭ C D E♭ F. This row holds the fifth of every chord. Scale degree 5 is never raised.' },
      { img: 'minor-step6-torched', title: 'Seventh row, then torch', cap: 'red naturals: B♭ raised to B♮', text: 'Top row: B♭ C D E♭ F G A♭. Then, in the starred columns, raise scale degree 7, B♭, to B♮. That’s the leading tone. Column 5 becomes G B♮ D F (V7) and column 7 becomes B♮ D F A♭ (vii°7). Same letter, new accidental.' }
    ]
  }
};

const root = document.getElementById('byhand');
if (root) {
  const $ = s => root.querySelector(s);
  const img = $('.bh-photo img');
  const pol = $('.bh-photo');
  const state = { mode: 'major', i: 0 };
  const dots = $('.bh-dots');
  dots.innerHTML = STEPS.major.steps.map((s, i) => '<button type="button" data-i="' + i + '" aria-label="Step ' + (i + 1) + ': ' + s.title + '">' + (i + 1) + '</button>').join('');

  const preload = () => {
    const all = STEPS[state.mode].steps;
    [state.i + 1, state.i - 1].forEach(j => { if (all[j]) { const p = new Image(); p.src = 'img/' + all[j].img + '.jpg'; } });
  };

  const show = animate => {
    const d = STEPS[state.mode];
    const s = d.steps[state.i];
    root.dataset.mode = state.mode;
    const swap = () => {
      img.src = 'img/' + s.img + '.jpg';
      img.alt = 'Our ' + d.key + ' matrix on pink paper, step ' + (state.i + 1) + ': ' + s.title.toLowerCase();
      pol.querySelector('figcaption').textContent = s.cap;
      pol.dataset.more = 'Step ' + (state.i + 1) + ' of 6, ' + d.key + '. ' + s.text;
      pol.style.setProperty('--r', (state.i % 2 ? 2.2 : -2.6) + 'deg');
      $('.bh-count').textContent = d.key + ' | step ' + (state.i + 1) + ' of 6';
      $('.bh-title').textContent = s.title;
      $('.bh-text').textContent = s.text;
      const n = $('.bh-note');
      n.textContent = s.note || '';
      n.hidden = !s.note;
      $('.bh-try').hidden = state.i !== d.steps.length - 1;
      $('.bh-try').textContent = 'Bake ' + d.key + ' in the matrix ↓';
      root.querySelectorAll('.bh-dots button').forEach((b, j) => {
        b.setAttribute('aria-current', j === state.i ? 'step' : 'false');
        b.classList.toggle('past', j < state.i);
      });
      $('.bh-prev').disabled = state.i === 0;
      $('.bh-next').disabled = state.i === d.steps.length - 1;
      root.querySelectorAll('.bh-tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.m === state.mode)));
      pol.classList.remove('out');
      preload();
    };
    if (animate) { pol.classList.add('out'); setTimeout(swap, 160); } else swap();
  };

  root.querySelectorAll('.bh-tabs button').forEach(b => b.addEventListener('click', () => {
    if (state.mode === b.dataset.m) return;
    state.mode = b.dataset.m;
    show(true);
  }));
  dots.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    state.i = +b.dataset.i;
    show(true);
  });
  $('.bh-prev').addEventListener('click', () => { if (state.i > 0) { state.i--; show(true); } });
  $('.bh-next').addEventListener('click', () => { if (state.i < 5) { state.i++; show(true); } });
  root.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === 'ArrowRight' && state.i < 5) { state.i++; show(true); }
    if (e.key === 'ArrowLeft' && state.i > 0) { state.i--; show(true); }
  });
  $('.bh-try').addEventListener('click', () => {
    const d = STEPS[state.mode];
    if (window.HBHPan) window.HBHPan.load(d.t, d.m);
    document.getElementById('pan').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  show(false);
}
}
