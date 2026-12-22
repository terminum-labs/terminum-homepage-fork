/* Review tool only: sliders for the values in motion.config.js. Remove tuner.js and tuner.css in production. */
{
const M = window.MOTION, D = window.MOTION_DEFAULTS, KEY = 'terminum-motion-v1';
try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); for (const k in s) if (k in D && !(k === 'accordionStep' && s[k] === 400)) M[k] = s[k]; /* 400 was the previous default */ } catch {}
const groups = {
  'Hero timing (ms)': [['introStep', 'Deployment step', 100, 1500, 20], ['introCompleteHold', 'All checks green', 0, 1000, 20], ['introMorph', 'Resize to Live', 100, 1500, 20], ['introFade', 'Fade card content', 100, 1000, 20]],
  'Acceleration': [['navEase', 'Nav link scroll'], ['statementEase', 'Statement fill'], ['smoothing', 'Scroll smoothing (ms)', 0, 400, 10]],
  'Other scroll (px)': [['statementScroll', 'Statement fill', 200, 3000, 50], ['accordionStep', 'Per accordion item', 150, 1600, 50], ['accordionBuffer', 'Accordion buffer', 0, 400, 10]],
  'Timing (ms)': [['wordHold', 'Headline word stays', 500, 6000, 100], ['wordMove', 'Headline word change', 100, 1500, 50], ['accordionDwell', 'Accordion minimum time', 0, 2000, 50], ['flowStep', 'Processing chip', 100, 1500, 20], ['flowStagger', 'Panel stagger', 0, 400, 10], ['flowFade', 'Fade in', 100, 1500, 50], ['countUp', 'Count up', 200, 4000, 100], ['navScroll', 'Nav link scroll', 300, 3000, 100]]
};
const btn = document.createElement('button'), box = document.createElement('aside');
btn.className = 'tuner-btn'; btn.textContent = 'Tune motion'; btn.setAttribute('aria-expanded', 'false'); box.className = 'tuner'; box.hidden = true; box.setAttribute('aria-label', 'Motion settings');
box.innerHTML = Object.entries(groups).map(([g, rows]) => `<h3>${g}</h3>` + rows.map(([k, l, min, max, step]) => min === undefined
  ? `<label>${l}<select id="m-${k}">${Object.keys(window.EASE).map(e => `<option>${e}</option>`).join('')}</select></label>`
  : `<label>${l}<output id="o-${k}"></output><input type="range" id="m-${k}" min="${min}" max="${max}" step="${step}"></label>`).join('')).join('')
  + '<div class="bar"><button id="t-copy">Copy values</button><button id="t-reset">Reset</button><button id="t-replay">Replay intro</button></div>';
document.body.append(box, btn);
const keys = Object.keys(D), el = k => document.getElementById('m-' + k);
const sync = () => { keys.forEach(k => { el(k).value = M[k]; const o = document.getElementById('o-' + k); if (o) o.textContent = M[k]; }); };
keys.forEach(k => el(k).addEventListener('input', e => { M[k] = typeof D[k] === 'number' ? +e.target.value : e.target.value; try { localStorage.setItem(KEY, JSON.stringify(M)); } catch {} sync(); window.refreshMotion(); }));
btn.addEventListener('click', () => { box.hidden = !box.hidden; btn.textContent = box.hidden ? 'Tune motion' : 'Close'; btn.setAttribute('aria-expanded', String(!box.hidden)); });
box.querySelector('#t-copy').addEventListener('click', () => window.copyText(JSON.stringify(M, null, 2), 'Values copied'));
box.querySelector('#t-reset').addEventListener('click', () => { Object.assign(M, D); try { localStorage.removeItem(KEY); } catch {} sync(); window.refreshMotion(); });
box.querySelector('#t-replay').addEventListener('click', () => window.replayIntro());
sync(); window.refreshMotion();
}
