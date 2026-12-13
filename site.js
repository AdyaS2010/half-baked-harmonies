{
const SPRITE = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
<symbol id="s-brownie" viewBox="0 0 100 100">
<rect x="14" y="18" width="72" height="66" rx="12" fill="#fff"/>
<rect x="20" y="24" width="60" height="54" rx="7" fill="#4a2a1a"/>
<path d="M20 36 Q30 30 40 35 T60 33 T80 36 V30 Q80 24 74 24 H26 Q20 24 20 30Z" fill="#82522f"/>
<path d="M30 30 l6 3 M48 28 l5 4 l4 -2 M66 29 l4 3" stroke="#c2895c" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="38" cy="54" r="3" fill="#2b1910"/><circle cx="60" cy="62" r="3" fill="#2b1910"/>
</symbol>
<symbol id="s-note" viewBox="0 0 100 100">
<ellipse cx="50" cy="50" rx="40" ry="29" transform="rotate(-18 50 50)" fill="#fff"/>
<ellipse cx="50" cy="50" rx="33" ry="22" transform="rotate(-18 50 50)" fill="#2b1910"/>
<ellipse cx="50" cy="50" rx="13" ry="9" transform="rotate(48 50 50)" fill="#f6d39a"/>
</symbol>
<symbol id="s-vii" viewBox="0 0 100 100">
<path d="M50 4 C58 16 70 18 68 32 C76 28 78 22 77 16 C92 32 94 52 86 68 A40 40 0 1 1 18 36 C20 44 24 46 28 46 C24 30 36 18 50 4Z" fill="#fff"/>
<path d="M50 14 C56 24 64 26 62 38 C70 34 72 30 72 26 C84 40 86 56 78 68 A32 32 0 1 1 24 44 C28 50 32 52 36 52 C32 36 40 26 50 14Z" fill="#e2552b"/>
<circle cx="52" cy="64" r="24" fill="#fffdf8"/>
<text x="52" y="72" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="800" font-size="22" fill="#2b1910">vii°</text>
</symbol>
<symbol id="s-certified" viewBox="0 0 100 100">
<path d="M50 2 L58 10 L69 6 L73 17 L85 18 L84 30 L95 36 L90 47 L98 56 L89 64 L92 76 L80 78 L77 90 L66 87 L58 97 L50 90 L42 97 L34 87 L23 90 L20 78 L8 76 L11 64 L2 56 L10 47 L5 36 L16 30 L15 18 L27 17 L31 6 L42 10Z" fill="#fff"/>
<circle cx="50" cy="50" r="38" fill="#a3c93a"/>
<circle cx="50" cy="50" r="32" fill="none" stroke="#2b1910" stroke-width="1.5" stroke-dasharray="3 3"/>
<text x="50" y="45" text-anchor="middle" font-family="DM Mono, monospace" font-weight="500" font-size="10.5" fill="#2b1910">CERTIFIED</text>
<text x="50" y="62" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="900" font-size="15" fill="#2b1910">DIATONIC</text>
</symbol>
<symbol id="s-noraise" viewBox="0 0 100 100">
<rect x="4" y="26" width="92" height="48" rx="10" fill="#fff"/>
<rect x="10" y="32" width="80" height="36" rx="6" fill="#9b2148"/>
<text x="50" y="47" text-anchor="middle" font-family="DM Mono, monospace" font-weight="500" font-size="10" fill="#fffdf8">NO RAISED</text>
<text x="50" y="62" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="900" font-size="14" fill="#f6d39a">FIFTHS</text>
</symbol>
<symbol id="s-meringue" viewBox="0 0 100 100">
<path d="M10 74 C8 50 30 44 38 28 C42 18 48 10 52 4 C56 12 58 22 64 30 C72 44 94 50 90 74 C88 92 12 92 10 74Z" fill="#fff"/>
<path d="M18 72 C16 54 36 50 42 36 C46 26 50 20 52 14 C55 22 56 30 60 38 C66 50 86 54 82 72 C80 86 20 86 18 72Z" fill="#fbf1dd"/>
<path d="M24 66 C38 58 62 58 76 66 M32 52 C42 46 58 46 66 52 M42 38 C47 34 55 34 58 38" stroke="#d9bf8f" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<ellipse cx="38" cy="58" rx="6" ry="3" fill="#fff" opacity=".9"/>
</symbol>
<symbol id="s-star" viewBox="0 0 100 100">
<path d="M50 4 L62 36 L96 38 L70 60 L79 94 L50 75 L21 94 L30 60 L4 38 L38 36Z" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>
<path d="M50 14 L59 40 L86 41 L65 58 L72 85 L50 70 L28 85 L35 58 L14 41 L41 40Z" fill="#ffd55a"/>
<path d="M42 44 C46 40 52 40 54 44" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>
</symbol>
<symbol id="s-cherry" viewBox="0 0 100 100">
<path d="M52 10 C60 22 64 34 62 48" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>
<circle cx="50" cy="66" r="30" fill="#fff"/>
<path d="M52 10 C60 22 64 34 62 48" stroke="#4d6b1c" stroke-width="5" fill="none" stroke-linecap="round"/>
<path d="M54 14 C64 8 76 10 80 18 C70 22 60 20 54 14Z" fill="#7fa52a"/>
<circle cx="50" cy="66" r="23" fill="#b3123c"/>
<ellipse cx="41" cy="57" rx="6" ry="4" transform="rotate(-30 41 57)" fill="#fff" opacity=".7"/>
</symbol>
<symbol id="s-baked" viewBox="0 0 100 100">
<path d="M50 3 L61 30 L92 26 L70 48 L90 74 L60 70 L50 97 L40 70 L10 74 L30 48 L8 26 L39 30Z" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
<path d="M50 12 L59 35 L84 32 L66 49 L82 70 L57 66 L50 88 L43 66 L18 70 L34 49 L16 32 L41 35Z" fill="#d98a2b"/>
<text x="50" y="55" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="900" font-size="14" fill="#2b1910">BAKED</text>
</symbol>
</defs>
</svg>`;
document.body.insertAdjacentHTML('afterbegin', SPRITE);

document.querySelectorAll('svg.stk[data-s]').forEach(s => {
  s.setAttribute('viewBox', '0 0 100 100');
  s.setAttribute('aria-hidden', 'true');
  s.innerHTML = '<use href="#s-' + s.dataset.s + '"/>';
});

const page = document.body.dataset.page;
document.querySelectorAll('.nav a').forEach(a => {
  if (a.dataset.p === page) a.setAttribute('aria-current', 'page');
});

const tilt = i => {
  const mag = 2 + ((i * 37 + 11) % 31) / 10;
  return (i % 2 ? 1 : -1) * mag;
};
const pols = [...document.querySelectorAll('.pol')];
pols.forEach((p, i) => {
  if (!p.style.getPropertyValue('--r')) p.style.setProperty('--r', tilt(i).toFixed(1) + 'deg');
  p.tabIndex = 0;
  p.setAttribute('role', 'button');
});

const lb = document.getElementById('lb');
if (lb) {
  const card = lb.querySelector('.lb-card');
  const close = () => lb.classList.remove('open');
  const open = p => {
    lb.querySelector('.lb-ph').innerHTML = p.querySelector('.ph').innerHTML;
    lb.querySelector('.lb-cap').textContent = p.querySelector('figcaption')?.textContent || '';
    lb.querySelector('.lb-more').textContent = p.dataset.more || '';
    card.style.setProperty('--r', p.style.getPropertyValue('--r'));
    lb.classList.add('open');
    lb.querySelector('.lb-x').focus({ preventScroll: true });
  };
  pols.forEach(p => {
    p.addEventListener('click', () => open(p));
    p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(p); } });
  });
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  lb.querySelector('.lb-x').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

let toastTimer;
const toast = msg => {
  let t = document.querySelector('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 4200);
};

const chips = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div');
  box.className = 'chips';
  const C = ['#ffd55a', '#f2a7c3', '#a3c93a', '#9fc6ee', '#c9b6e4', '#fffdf8'];
  box.innerHTML = Array.from({ length: 56 }, (_, i) =>
    '<i style="background:' + C[i % C.length] + ';left:' + ((i * 53) % 100) + '%;animation-delay:' + ((i * 71) % 900) + 'ms;--t:' + (1.3 + (i % 5) * .18) + 's;--spin:' + (120 + (i * 47) % 300) + 'deg"></i>').join('');
  document.body.append(box);
  setTimeout(() => box.remove(), 3400);
};

window.Kitchen = { toast, chips };

const mug = document.querySelector('.mug');
if (mug && window.HBH) {
  mug.setAttribute('role', 'button');
  mug.setAttribute('tabindex', '0');
  mug.setAttribute('aria-label', 'Play V7 to i in C minor');
  const sip = () => {
    const d = window.HBH.bake('C', 'minor');
    window.HBH.progression([d.chords[4], d.chords[0]]);
    toast('V7 → i in C minor. B♮ pulls up to C. That’s the leading tone doing its job.');
  };
  mug.addEventListener('click', sip);
  mug.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sip(); } });
}

const logo = document.querySelector('.logo');
if (logo && page === 'home') {
  const lines = [
    'You are already home.',
    'Still home.',
    'Clicking the logo does not preheat anything.',
    'Okay. The secret ingredient is a minor third. And a little magic.',
    'That’s all we’ve got. Go read the meringue.'
  ];
  let n = 0;
  logo.addEventListener('click', e => {
    e.preventDefault();
    logo.classList.add('spin');
    setTimeout(() => logo.classList.remove('spin'), 350);
    toast(lines[Math.min(n++, lines.length - 1)]);
  });
}

document.querySelectorAll('form.crumb').forEach(f => {
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = f.querySelector('input').value.trim();
    const p = document.createElement('p');
    p.className = 'ink-note';
    p.textContent = v ? 'Noted: ' + v + '. It goes on the list of things to bake next.' : 'You left it blank, which is a valid answer. A rest is still music.';
    f.replaceChildren(p);
  });
});
}
