{
const M = window.MOTION = Object.assign({}, window.MOTION_DEFAULTS);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width:1200px)'), mobile = matchMedia('(max-width:767px)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const EASE = window.EASE = {
  linear: t => t,
  easeInCubic: t => t ** 3,
  easeOutCubic: t => 1 - (1 - t) ** 3,
  easeInOutCubic: t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2,
  easeInOutQuint: t => t < .5 ? 16 * t ** 5 : 1 - (2 - 2 * t) ** 5 / 2,
  easeOutBack: t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2
};

/* ---------- icons ---------- */
const ICO = '<span class="ico"><i class="spin"></i><svg class="ok" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#16A34A"/><path d="M4.75 8.25 7 10.5l4.25-4.75" fill="none" stroke="#fff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const line = (d, c, v = 16) => `<svg viewBox="0 0 ${v} ${v}" width="${v}" height="${v}" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const I = {
  tick: c => line('M13.3 4 6 11.3 2.7 8', c),
  tri: line('M7 5.25v2.33M7 9.92h.006M12.68 10.5 8.01 2.33a1.17 1.17 0 0 0-2.03 0L1.31 10.5a1.17 1.17 0 0 0 1.02 1.75h9.34a1.17 1.17 0 0 0 1.01-1.75Z', '#DC2626', 14),
  ban: line('M14.67 8A6.67 6.67 0 1 1 1.33 8a6.67 6.67 0 0 1 13.34 0ZM3.29 3.29l9.42 9.42', '#DC2626'),
  globe: line('M14.67 8A6.67 6.67 0 1 1 1.33 8a6.67 6.67 0 0 1 13.34 0ZM8 1.33a9.8 9.8 0 0 0 0 13.34A9.8 9.8 0 0 0 8 1.33ZM1.33 8h13.34', '#111114'),
  clock: line('M14 5V4a1.33 1.33 0 0 0-1.33-1.33H3.33A1.33 1.33 0 0 0 2 4v9.33c0 .74.6 1.34 1.33 1.34h2.34M10.67 1.33V4M5.33 1.33V4M2 6.67h3.33M11.67 11.67l-1-.8V9.33M14.67 10.67a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', '#111114'),
  gcp: '<img src="assets/google-cloud.png" width="18" height="18" alt="">',
  pg: '<img src="assets/postgres.svg" width="24" height="24" alt="">'
};

/* ---------- How it works: UI content for each accordion item ---------- */
const pill = (t, c = '') => `<span class="pill ${c}">${t}</span>`;
const row = (b, s, end = '', ico = '') => `<div class="lrow">${ico}<div><b>${b}</b><small>${s}</small></div>${end}</div>`;
const sec = (t, body, em = '') => `<div class="sec"><p>${t}${em && `<em>${em}</em>`}</p>${body}</div>`;
const kv = (k, v) => `<div class="kv"><small>${k}</small>${v}</div>`;
const FLOWS = [
  { chips: [['< health check >'], ['< issue found >', I.tri], ['< open fix PR >']], meta: '#128 · a1f9c2e', foot: ['<Next check scheduled>', I.clock], status: ['Fix ready for approval', 'g'],
    body: `<div class="box g"><p class="box-title">Security fix proposed</p>${kv('FOUND', 'body-parser 1.20.2 · high severity')}${kv('FIX', 'PR proposes upgrading to 1.20.3.')}${kv('DEPLOY', 'Current version is live and healthy.')}<div class="fbtns"><span>View the fix</span></div></div>`
      + sec('Security findings', `<div class="list">${row('body-parser 1.20.2 → 1.20.3', 'checks/package.json · high', pill('PR OPEN', 'g'))}</div>`) },
  { chips: [['< git push >'], ['< build image >'], ['< go live >']], meta: 'acme-sign', foot: ['<Next backup 2:00 AM>', I.clock], status: ['Live on your domain', 'g'],
    body: `<div class="box g"><p class="box-title">${I.globe}sign.acme.com${pill('LIVE', 'g')}</p>${kv('CUSTOM DOMAIN', 'HTTPS is on. Certificate renews on its own.')}</div>`
      + sec('Database', `<div class="list">${row('acme-sign-db', 'Postgres · backed up 4h ago', pill('HEALTHY', 'g'), I.pg)}</div>`)
      + sec('Recent activity', `<div class="list">${row('Fix PR: Update body-parser to 1.20.3', 'Awaiting your approval', pill('PR OPEN', 'g'))}${row('Add signer reminders', '#127 · 7be04d1 · yesterday', pill('PREVIOUS'))}${row('Switch PDF renderer', '#126 · c93aa52 · never went live', pill('FAILED', 'r'))}${row('New signing page', '#125 · 04f1e8b · 4d ago', pill('PREVIOUS'))}</div>`) },
  { chips: [['< meter usage >'], ['< forecast bill >'], ['< within plan >']], meta: 'Dec 1 - Dec 31', status: ['No extra cost expected', 'g'],
    body: sec('Current plan', `<div class="list">${row('Pro', '$40 usage credit included', '<span class="price">$29.99 <em>/month</em></span>')}</div>`)
      + `<div class="box"><p class="box-title">On track for December${pill('UNDER BUDGET', 'g')}</p><div class="cols">${kv('USED SO FAR', '$21.40')}${kv('FORECAST', '$31.60')}${kv('INCLUDED', '$40.00')}</div>
<svg class="chart" viewBox="0 0 352 150" width="100%" role="img" aria-label="Usage of $21.40 today, forecast $31.60, under the $40 included"><path d="M0 23h352" stroke="#a6a6b0" stroke-dasharray="3 3"/><text x="0" y="39">$40 included</text><path d="M4 128.5 27 123 49 119 72 114 95 108 117 103 140 100 163 93 186 88 208 81 220 78 231 73V130H4Z" fill="#0000fd" fill-opacity=".09"/><path d="M0 130h352" stroke="#b8b8bc"/><path pathLength="1" d="M4 128.5 27 123 49 119 72 114 95 108 117 103 140 100 163 93 186 88 208 81 220 78 231 73" fill="none" stroke="#0000fd" stroke-width="1.5"/><g><path d="M231 73 344 45.500" stroke="#0000fd" stroke-width="1.500" stroke-dasharray="4 3"/><circle cx="231" cy="73" r="5" fill="#0000fd" stroke="#fff" stroke-width="2"/><circle cx="344" cy="45" r="4" fill="#fff" stroke="#0000fd" stroke-width="2"/><text class="k" x="240" y="88">$21.40</text><text class="k" x="352" y="66" text-anchor="end">$31.60</text></g><text x="0" y="147">Dec 1</text><text class="k" x="231" y="147" text-anchor="middle">Today</text><text x="352" y="147" text-anchor="end">Dec 31</text></svg></div>`
      + sec('Cost controls', `<div class="list">${row('Extra usage', 'Optional. Only if you turn it on.', pill('OFF'))}</div>`) },
  { chips: [['< scan packages >'], ['< find secrets >'], ['< block bad IPs >', I.ban]], meta: 'Checked 5m ago', foot: ['<Built on Google Cloud>', I.gcp], status: ['All checks passed', 'b'],
    body: `<div class="box b"><p class="box-title">Security</p><ul class="ticks">${['No passwords or keys found in your code', 'No vulnerable dependencies', 'Encryption is quantum-safe', 'Builds correctly', 'Service is running'].map(t => `<li>${I.tick('#0000fd')}${t}</li>`).join('')}</ul></div>`
      + sec('Blocked IP addresses', `<div class="list">${row('203.0.113.42', 'DDoS attempt · 2m ago', pill('BLOCKED', 'r'), I.ban)}${row('198.51.100.7', 'Dark IP region · 9m ago', pill('BLOCKED', 'r'), I.ban)}${row('192.0.2.118', 'Login brute force · 21m ago', pill('BLOCKED', 'r'), I.ban)}</div>`, '1,284 today') }
];
const flowHTML = (f, hidden = false) => `<div class="flow"${hidden ? ' hidden' : ''} aria-hidden="true">
${f.chips.map(([t, ic], i) => `<div class="chip done" style="--chip-index:${i}">${t}<span class="ico"><span class="ok">${ic || I.tick('#16a34a')}</span></span></div>`).join('')}
<div class="panel"><header><img src="assets/avatar.png" width="20" height="20" alt="">Terminum<em>${f.meta}</em></header><div class="thread"><div class="pstat ${f.status[1]}">${f.status[0]}</div>${f.body}</div></div>
${f.foot ? `<span class="line l2"></span><div class="chip foot">${f.foot[0].replace("<", "&lt;")}${f.foot[1]}</div>` : ''}</div>`;
$$('[data-flow]').forEach(el => el.insertAdjacentHTML('beforeend', flowHTML(FLOWS[el.dataset.flow])));
$('.how-visual .blue').insertAdjacentHTML('beforeend', FLOWS.map((f, i) => flowHTML(f, i !== 0)).join(''));

const timers = new WeakMap();
function clearTimers(k) { (timers.get(k) || []).forEach(clearTimeout); timers.set(k, []); }
function later(k, fn, ms) { const t = timers.get(k) || []; t.push(setTimeout(fn, ms)); timers.set(k, t); }

/* ---------- Generic: single-open fold list (FAQ, accordion) ---------- */
function openOnly(items, target) { items.forEach(it => { const o = it === target; it.classList.toggle('open', o); $('button', it).setAttribute('aria-expanded', o); }); }

/* ---------- Hero ---------- */
const panel = $('.panel-clip'), cluster = $('.cluster'), deploy = $('.deploy'), introSteps = $$('.deploy .steps li');
const deployingTag = $('.s1', deploy), liveTag = $('.s2', deploy), stepsView = $('.steps-view', deploy), summary = $('.summary', deploy);
const stone = $('.deco.stone'), lime = $('.deco.lime');
const layers = [[$('.deco.sky'), 'parallaxBlue'], [stone, 'parallaxRock'], [lime, 'parallaxLime']];
let panelTop = 0, panelRest = 0, parallaxFrame = 0;
function parallax() {
  parallaxFrame = 0;
  const y = Math.max(0, scrollY);
  $('.nav').classList.toggle('scrolled', y > 0);
  if (!reduced.matches && y > panelTop + panel.offsetHeight) return;
  layers.forEach(([el, key]) => {
    el.style.transform = reduced.matches ? '' : `translate3d(0,${((y - panelRest) * (1 - M[key] / 100)).toFixed(2)}px,0)`;
  });
}
function scheduleParallax() {
  if (!parallaxFrame) parallaxFrame = requestAnimationFrame(parallax);
}
addEventListener('scroll', scheduleParallax, { passive: true });
reduced.addEventListener('change', scheduleParallax);
function measure() {
  const W = panel.offsetWidth, H = panel.offsetHeight, d = desktop.matches;
  root.style.setProperty('--overview-reveal-duration', M.overviewRevealDuration + 'ms');
  root.style.setProperty('--overview-reveal-offset', M.overviewRevealOffset + 'px');
  root.style.setProperty('--how-chip-fade', M.howChipFade + 'ms');
  root.style.setProperty('--how-chip-stagger', M.howChipStagger + 'ms');
  const clip = d ? innerWidth / 2 - 12 : 0, pw = W - clip, k = d ? .5 : .42;
  const scale = d ? Math.min(1, H / 880, pw / 720)
    : Math.min(mobile.matches ? .72 : .9, (pw - 34) / 472, (H - 40) / 470);
  panel.style.setProperty('--clip-left', clip + 'px');
  panel.style.setProperty('--live-duration', M.introMorph + 'ms');
  panel.style.setProperty('--live-fade', M.introFade + 'ms');
  cluster.style.transform = `translate(${clip + pw / 2}px,${H / 2}px) scale(${scale})`;
  Object.assign(stone.style, { left: clip + pw * k + 'px', top: H * .457 + 'px', width: pw * (1 - k) + 'px', height: H * .543 + (d ? 24 : 150) + 'px' });
  Object.assign(lime.style, { left: clip + pw * .87 + 'px', top: H * .87 + 'px', width: pw * .3 + 'px', height: H * .3 + 'px' });
  if (d) {
    const heads = $$('.acc-head').reduce((sum, el) => sum + el.offsetHeight + 1, 0);
    const body = Math.max(...$$('.acc .fold > div').map(el => el.scrollHeight));
    root.style.setProperty('--acc-h', heads + body + 'px');
  }
  sizeFlows();
  $$('.tabs').forEach(moveThumb);
  panelTop = panel.getBoundingClientRect().top + scrollY;
  panelRest = desktop.matches ? 0 : panelTop - $('.nav').offsetHeight;
  parallax();
}
function setStep(i, s) { const li = introSteps[i]; li.className = s; $('time', li).textContent = s === 'done' ? li.dataset.t : s === 'run' ? 'Running' : ''; }
function showLive(live) {
  deploy.classList.toggle('live', live);
  [deployingTag, stepsView].forEach(el => el.setAttribute('aria-hidden', live));
  [liveTag, summary].forEach(el => el.setAttribute('aria-hidden', !live));
}
function finishIntro() {
  clearTimers(introSteps);
  introSteps.forEach((_, i) => setStep(i, 'done'));
  showLive(true);
}
function playIntro() {
  if (reduced.matches) { finishIntro(); return; }
  clearTimers(introSteps);
  showLive(false);
  introSteps.forEach((_, i) => setStep(i, i ? 'wait' : 'run'));
  introSteps.forEach((_, i) => later(introSteps, () => {
    setStep(i, 'done');
    if (i + 1 < introSteps.length) setStep(i + 1, 'run');
    else later(introSteps, finishIntro, M.introCompleteHold);
  }, M.introStep * (i + 1.4)));
}

/* ---------- How it works ---------- */
const accs = $$('.acc'), dFlows = $$('.how-visual .flow');
let chipObserver;
function revealChips(i) {
  chipObserver?.disconnect();
  chipObserver = undefined;
  $$('.how .chips-pending, .how .chips-enter').forEach(flow => flow.classList.remove('chips-pending', 'chips-enter'));
  if (i === -1 || reduced.matches || !('IntersectionObserver' in window)) return;
  const flows = [dFlows[i], $('.acc-visual .flow', accs[i])];
  chipObserver = new IntersectionObserver((entries, observer) => {
    if (observer !== chipObserver) return;
    const visible = entries.find(entry => entry.isIntersecting);
    if (!visible) return;
    observer.disconnect();
    flows.forEach(flow => flow.classList.remove('chips-pending'));
    visible.target.parentElement.classList.add('chips-enter');
  });
  flows.forEach(flow => {
    flow.classList.add('chips-pending');
    chipObserver.observe($('.chip.done', flow));
  });
}
function sizeFlows() {
  $$('.how .flow:not([hidden])').forEach(flow => {
    const blue = flow.parentElement, box = blue.parentElement;
    if (!blue.offsetWidth) return;
    const fit = Math.min(1, blue.offsetWidth * (mobile.matches ? .84 : .9) / 420);
    const inline = box.classList.contains('acc-visual');
    blue.style.setProperty('--s', inline ? fit : Math.min(fit, (blue.offsetHeight - 24) / Math.max(990, flow.offsetHeight)));
    if (inline) box.style.height = flow.offsetHeight * fit + 40 + 'px';
  });
}
accs.forEach((it, i) => $('.acc-head', it).addEventListener('click', () => {
  const index = it.classList.contains('open') ? -1 : i;
  openOnly(accs, accs[index]);
  dFlows.forEach((flow, j) => { flow.hidden = j !== index; });
  sizeFlows();
  revealChips(index);
}));
revealChips(0);

/* ---------- Tabs ---------- */
function moveThumb(t) { const b = $('[aria-selected=true]', t), th = $('.thumb', t); if (b && b.offsetWidth) { th.style.width = b.offsetWidth + 'px'; th.style.transform = `translateX(${b.offsetLeft}px)`; } }
function tabs(el, onChange) {
  const bs = $$('button', el);
  const pick = (i, focus) => { bs.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); if (focus) bs[i].focus({ preventScroll: true }); moveThumb(el); onChange(i); };
  bs.forEach((b, i) => {
    b.addEventListener('click', () => pick(i));
    b.addEventListener('keydown', e => {
      const next = { ArrowRight: (i + 1) % bs.length, ArrowLeft: (i + bs.length - 1) % bs.length, Home: 0, End: bs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      pick(next, true);
    });
  });
}
const ucV = $$('.uc-visual'), ucC = $$('.uc-copy');
function playDeploy(v) {
  clearTimers(v); const lis = $$('.uc-deploy li', v); lis.forEach(l => l.classList.remove('in', 'done'));
  lis.forEach((l, i) => { later(v, () => l.classList.add('in'), 250 + i * 450); later(v, () => l.classList.add('done'), 600 + i * 450); });
}
tabs($('.uc-side .tabs'), i => {
  [ucV, ucC].forEach(group => group.forEach((el, j) => {
    el.classList.toggle('off', j !== i);
    el.inert = j !== i;
  }));
  playDeploy(ucV[i]);
});
$$('.uc-deploy li').forEach(l => l.insertAdjacentHTML('afterbegin', ICO)); introSteps.forEach(l => l.insertAdjacentHTML('afterbegin', ICO));

/* ---------- Agent prompt ---------- */
const MCP = 'https://app.terminum.ai/mcp', AGENTS = {
  Claude: `claude mcp add --scope user --transport http terminum ${MCP}`,
  Codex: `codex mcp add terminum --url ${MCP} && codex mcp login terminum`,
  Antigravity: JSON.stringify({ mcpServers: { terminum: { serverUrl: MCP } } }),
  Devin: `devin mcp add --scope user --transport http terminum ${MCP}`
};
const toast = $('.toast');
const copyText = async (t, msg = 'Copied to clipboard') => { try { await navigator.clipboard.writeText(t); toast.textContent = msg; } catch { toast.textContent = 'Copy is blocked here. Select the text to copy it.'; } toast.classList.add('in'); clearTimers(toast); later(toast, () => toast.classList.remove('in'), 1800); };
$$('.prompt').forEach(prompt => {
  const pickBtn = $('.agent-pick', prompt), list = $('.agent-list', prompt), code = $('code', prompt);
  const instruction = $('.agent-instruction', prompt.parentElement);
  const terminalInstruction = instruction.textContent;
  const options = $$('button', list), isListbox = list.getAttribute('role') === 'listbox';
  const selected = isListbox ? 'aria-selected' : 'aria-pressed';
  const toggleList = open => { list.classList.toggle('open', open); pickBtn.setAttribute('aria-expanded', open); };
  const openListbox = () => {
    toggleList(true);
    options.find(option => option.getAttribute(selected) === 'true').focus();
  };
  pickBtn.addEventListener('click', () => {
    const open = list.classList.contains('open');
    if (isListbox && !open) openListbox();
    else {
      toggleList(!open);
      if (isListbox) pickBtn.focus();
    }
  });
  if (isListbox) {
    pickBtn.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      openListbox();
    });
    list.addEventListener('keydown', e => {
      const i = options.indexOf(e.target);
      const next = { ArrowDown: Math.min(i + 1, options.length - 1), ArrowUp: Math.max(i - 1, 0), Home: 0, End: options.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      options[next].focus();
    });
    prompt.addEventListener('focusout', e => {
      if (e.relatedTarget && e.relatedTarget !== pickBtn && !list.contains(e.relatedTarget)) toggleList(false);
    });
  }
  options.forEach(button => button.addEventListener('click', () => {
    const name = button.dataset.agent;
    code.textContent = AGENTS[name];
    instruction.textContent = name === 'Antigravity'
      ? 'Add this in Agent panel > ... > MCP Servers > Manage MCP Servers > View raw config'
      : terminalInstruction;
    $('.name', pickBtn).textContent = 'Start with ' + name;
    pickBtn.dataset.agent = name;
    $('img', pickBtn).src = $('img', button).src;
    options.forEach(option => option.setAttribute(selected, option === button));
    toggleList(false);
    pickBtn.focus();
  }));
  document.addEventListener('click', e => { if (!pickBtn.contains(e.target) && !list.contains(e.target)) toggleList(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !list.classList.contains('open')) return;
    toggleList(false);
    if (prompt.contains(document.activeElement)) pickBtn.focus();
  });
  $('.copy', prompt).addEventListener('click', () => copyText(code.textContent));
});
$('.mail button').addEventListener('click', () => copyText('hello@terminum.ai', 'Email copied'));

/* ---------- FAQ, menu, theme ---------- */
const qas = $$('.qa'); qas.forEach(q => $('button', q).addEventListener('click', () => openOnly(qas, q.classList.contains('open') ? null : q)));
const menu = $('.menu'), menuBtn = $('.menu-btn');
function toggleMenu(o) { menu.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { toggleMenu(false); menuBtn.focus(); }
});
menuBtn.addEventListener('click', () => toggleMenu(!menu.classList.contains('open'))); $$('a', menu).forEach(a => a.addEventListener('click', () => toggleMenu(false)));
const themeBtn = $('.theme'), setTheme = t => { root.dataset.theme = t; themeBtn.setAttribute('aria-checked', t === 'dark'); };
function restoreTheme() {
  try { setTheme(localStorage.getItem('terminum-theme') === 'dark' ? 'dark' : 'light'); } catch {}
}
restoreTheme();
window.addEventListener('pageshow', e => { if (e.persisted) restoreTheme(); });
themeBtn.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('terminum-theme', theme); } catch {}
});

/* ---------- Smooth scroll for in-page links ---------- */
let glide = 0;
const stopGlide = () => { cancelAnimationFrame(glide); glide = 0; };
['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(e => addEventListener(e, stopGlide, { passive: true }));   // the visitor always wins
function glideTo(el, done) {
  stopGlide();
  const from = scrollY, goal = () => Math.max(0, Math.min(root.scrollHeight - innerHeight, el ? el.getBoundingClientRect().top + scrollY - $('.nav').offsetHeight : 0));
  if (reduced.matches) { scrollTo(0, goal()); done(); return; }
  const ms = M.navScroll * Math.min(1, .4 + Math.abs(goal() - from) / 4000), t0 = performance.now();
  (function step(now) {
    const p = clamp((now - t0) / ms); scrollTo(0, lerp(from, goal(), EASE[M.navEase](p)));   // the goal is measured on every frame, so a layout change on the way is corrected
    if (p < 1) glide = requestAnimationFrame(step); else { glide = 0; done(); }
  })(t0);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); const id = a.getAttribute('href').slice(1), el = id && document.getElementById(id);
  if (!el) return;
  glideTo(id === 'top' ? null : el, () => { try { history.replaceState(null, '', '#' + id); } catch {} el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); });
});

/* ---------- Hosting credit ---------- */
{
  const credit = $('.hosting-credit');
  credit.style.setProperty('--hosting-credit-move', M.hostingCreditMove + 'ms');
  const syncCredit = () => {
    const hidden = scrollY >= M.hostingCreditScroll;
    credit.classList.toggle('offscreen', hidden);
    credit.inert = hidden;
  };
  syncCredit();
  addEventListener('scroll', syncCredit, { passive: true });
  addEventListener('pageshow', syncCredit);
}

/* ---------- Rotating word in the hero headline ---------- */
{
  const glyphs = 'bcdghnpqsvxz', out = $('.rotate b'), words = $$('.rotate span').map(w => w.textContent);
  let i = 0, hold = 0, frame = 0;
  const stop = () => {
    clearTimeout(hold); cancelAnimationFrame(frame);
    hold = frame = 0;
  };
  const schedule = () => {
    if (!reduced.matches && !document.hidden && !hold && !frame) hold = setTimeout(next, M.wordHold);
  };
  const next = () => {
    hold = 0;
    if (document.hidden || reduced.matches) return;
    const from = words[i];
    i = (i + 1) % words.length;
    const to = words[i], n = Math.max(from.length, to.length), t0 = performance.now();
    let tick = -1, noise = [];
    const draw = now => {
      const t = now - t0, p = t / M.wordMove;
      if (p >= 1) {
        out.textContent = to; frame = 0; schedule(); return;
      }
      const k = Math.floor(t / M.wordGlyph);
      if (k !== tick) {
        tick = k;
        noise = Array.from({ length: n }, (_, c) => {
          const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
          return c === 0 && to[0] === to[0].toUpperCase() ? glyph.toUpperCase() : glyph;
        });
      }
      let s = '';
      for (let c = 0; c < n; c++) {
        const start = c / n * .3, end = c < to.length ? .4 + .6 * c / to.length : start + .3;
        s += p < start ? from[c] || '' : p < end ? noise[c] : to[c] || '';
      }
      if (out.textContent !== s) out.textContent = s;
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
  };
  const syncMotion = () => {
    stop();
    if (reduced.matches) i = 0;
    out.textContent = words[i];
    schedule();
  };
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', syncMotion);
  window.addEventListener('pagehide', () => {
    stop();
    document.removeEventListener('visibilitychange', schedule);
    reduced.removeEventListener('change', syncMotion);
  });
  window.addEventListener('pageshow', e => {
    if (!e.persisted) return;
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', syncMotion);
    syncMotion();
  });
  schedule();
}

/* ---------- Play once when visible ---------- */
function once(el, th, fn) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); fn(el); } }, { threshold: th }); io.observe(el); }
if (!reduced.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('reveal-pending');
      observer.unobserve(entry.target);
    }
  });
  $$('.stats .stat, .statement > *, .how-copy, .how-visual').forEach(el => {
    el.classList.add('overview-reveal', 'reveal-pending');
    reveal.observe(el);
  });
}
once(ucV[0], .3, playDeploy);
if (reduced.matches) finishIntro();
else {
  showLive(false);
  introSteps.forEach((_, i) => setStep(i, i ? 'wait' : 'run'));
  const introObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting || entry.intersectionRatio < .45) return;
    introObserver.disconnect();
    playIntro();
  }, { threshold: .45 });
  introObserver.observe(panel);
}
reduced.addEventListener('change', () => { if (reduced.matches) finishIntro(); });
const refresh = () => { measure(); measure(); };
refresh();
new ResizeObserver(refresh).observe(document.body); addEventListener('resize', refresh); document.fonts.ready.then(refresh);
}
