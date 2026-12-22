{
const M = window.MOTION = Object.assign({}, window.MOTION_DEFAULTS);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const desktop = matchMedia('(min-width:1200px)'), mobile = matchMedia('(max-width:767px)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const seg = (y, from, len) => clamp((y - from) / Math.max(1, len));       // 0..1 progress of y inside [from, from+len]
const EASE = window.EASE = {
  linear: t => t,
  easeInCubic: t => t ** 3,
  easeOutCubic: t => 1 - (1 - t) ** 3,
  easeInOutCubic: t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2,
  easeInOutQuint: t => t < .5 ? 16 * t ** 5 : 1 - (2 - 2 * t) ** 5 / 2,
  easeOutBack: t => 1 + 2.2 * (t - 1) ** 3 + 1.2 * (t - 1) ** 2
};
const ease = (name, t) => reduced.matches ? (t >= .5 ? 1 : 0) : EASE[name](t);

/* ---------- icons ---------- */
const ICO = '<span class="ico"><i class="spin"></i><svg class="ok" viewBox="0 0 16 16"><circle cx="8" cy="8" r="8" fill="#16A34A"/><path d="M4.75 8.25 7 10.5l4.25-4.75" fill="none" stroke="#fff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const line = (d, c, v = 16) => `<svg viewBox="0 0 ${v} ${v}" width="${v}" height="${v}" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const I = {
  tick: c => line('M13.3 4 6 11.3 2.7 8', c),
  tri: line('M7 5.25v2.33M7 9.92h.006M12.68 10.5 8.01 2.33a1.17 1.17 0 0 0-2.03 0L1.31 10.5a1.17 1.17 0 0 0 1.02 1.75h9.34a1.17 1.17 0 0 0 1.01-1.75Z', '#DC2626', 14),
  ban: line('M14.67 8A6.67 6.67 0 1 1 1.33 8a6.67 6.67 0 0 1 13.34 0ZM3.29 3.29l9.42 9.42', '#DC2626'),
  globe: line('M14.67 8A6.67 6.67 0 1 1 1.33 8a6.67 6.67 0 0 1 13.34 0ZM8 1.33a9.8 9.8 0 0 0 0 13.34A9.8 9.8 0 0 0 8 1.33ZM1.33 8h13.34', '#111114'),
  clock: line('M14 5V4a1.33 1.33 0 0 0-1.33-1.33H3.33A1.33 1.33 0 0 0 2 4v9.33c0 .74.6 1.34 1.33 1.34h2.34M10.67 1.33V4M5.33 1.33V4M2 6.67h3.33M11.67 11.67l-1-.8V9.33M14.67 10.67a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z', '#111114'),
  phone: line('M9.22 11.05a.67.67 0 0 0 .81-.2l.24-.32a1.33 1.33 0 0 1 1.06-.53h2c.74 0 1.34.6 1.34 1.33v2c0 .74-.6 1.34-1.34 1.34a12 12 0 0 1-12-12c0-.74.6-1.34 1.34-1.34h2C5.4 1.33 6 1.93 6 2.67v2c0 .42-.2.81-.53 1.06l-.32.24a.67.67 0 0 0-.19.82 9.33 9.33 0 0 0 4.26 4.26Z', '#111114'),
  gcp: '<img src="assets/google-cloud.png" width="18" height="18" alt="">',
  pg: '<img src="assets/postgres.svg" width="24" height="24" alt="">'
};

/* ---------- How it works: UI content for each accordion item ---------- */
const pill = (t, c = '') => `<span class="pill ${c}">${t}</span>`;
const row = (b, s, end = '', ico = '') => `<div class="lrow">${ico}<div><b>${b}</b><small>${s}</small></div>${end}</div>`;
const sec = (t, body, em = '') => `<div class="sec" data-a><p>${t}${em && `<em>${em}</em>`}</p>${body}</div>`;
const kv = (k, v) => `<div class="kv"><small>${k}</small>${v}</div>`;
const FLOWS = [
  { chips: [['< run tests >'], ['< issue found >', I.tri], ['< Patching >']], meta: '#128 · a1f9c2e', foot: ['<Next check scheduled>', I.clock], status: ['Vulnerability patched', 'g'],
    body: `<div class="box g" data-a><h4>acme-sign is safe again</h4>${kv('FOUND', 'body-parser 1.20.2 · high severity')}${kv('FIX', 'Upgraded to 1.20.3. All tests pass.')}${kv('IMPACT', 'Live with zero downtime. Rescan is clean.')}<div class="fbtns"><span>View the fix</span><span>Roll back</span></div></div>`
      + sec('Security findings', `<div class="list">${row('body-parser 1.20.2 → 1.20.3', 'checks/package.json · high', pill('FIXED', 'g'))}</div>`) },
  { chips: [['< git push >'], ['< build image >'], ['< go live >']], meta: 'acme-sign', foot: ['<Next backup 2:00 AM>', I.clock], status: ['Live on your domain', 'g'],
    body: `<div class="box g" data-a><h4>${I.globe}sign.acme.com${pill('LIVE', 'g')}</h4>${kv('CUSTOM DOMAIN', 'HTTPS is on. Certificate renews on its own.')}</div>`
      + sec('Database', `<div class="list">${row('acme-sign-db', 'Postgres · backed up 4h ago', pill('HEALTHY', 'g'), I.pg)}</div>`)
      + sec('Deployments', `<div class="list">${row('Patch body-parser to 1.20.3', '#128 · a1f9c2e · 12m ago', pill('LIVE', 'g'))}${row('Add signer reminders', '#127 · 7be04d1 · yesterday', pill('PREVIOUS'))}${row('Switch PDF renderer', '#126 · c93aa52 · never went live', pill('FAILED', 'r'))}${row('New signing page', '#125 · 04f1e8b · 4d ago', pill('PREVIOUS'))}</div>`) },
  { chips: [['< meter usage >'], ['< forecast bill >'], ['< within plan >']], meta: 'Dec 1 - Dec 31', foot: ['<Phone alert at 80%>', I.phone], status: ['No extra cost expected', 'g'],
    body: sec('Current plan', `<div class="list">${row('Pro', '$40 usage credit included', '<span class="price">$29.99 <em>/month</em></span>')}</div>`)
      + `<div class="box" data-a><h4>On track for December${pill('UNDER BUDGET', 'g')}</h4><div class="cols">${kv('USED SO FAR', '$21.40')}${kv('FORECAST', '$31.60')}${kv('INCLUDED', '$40.00')}</div>
<svg class="chart" viewBox="0 0 352 150" width="100%" role="img" aria-label="Usage of $21.40 today, forecast $31.60, under the $40 included"><path d="M0 23h352" stroke="#a6a6b0" stroke-dasharray="3 3"/><text x="0" y="39">$40 included</text><path class="late" d="M4 128.5 27 123 49 119 72 114 95 108 117 103 140 100 163 93 186 88 208 81 220 78 231 73V130H4Z" fill="#0000fd" fill-opacity=".09"/><path d="M0 130h352" stroke="#b8b8bc"/><path class="draw" pathLength="1" d="M4 128.5 27 123 49 119 72 114 95 108 117 103 140 100 163 93 186 88 208 81 220 78 231 73" fill="none" stroke="#0000fd" stroke-width="1.5"/><g class="late"><path d="M231 73 344 45.500" stroke="#0000fd" stroke-width="1.500" stroke-dasharray="4 3"/><circle cx="231" cy="73" r="5" fill="#0000fd" stroke="#fff" stroke-width="2"/><circle cx="344" cy="45" r="4" fill="#fff" stroke="#0000fd" stroke-width="2"/><text class="k" x="240" y="88">$21.40</text><text class="k" x="352" y="66" text-anchor="end">$31.60</text></g><text x="0" y="147">Dec 1</text><text class="k" x="231" y="147" text-anchor="middle">Today</text><text x="352" y="147" text-anchor="end">Dec 31</text></svg></div>`
      + sec('Cost controls', `<div class="list">${row('Daily agent cap', '$0.64 of $2.00 used today', pill('ON', 'g'))}${row('Extra usage', 'Optional. Only if you turn it on.', pill('OFF'))}</div>`) },
  { chips: [['< scan packages >'], ['< find secrets >'], ['< block bad IPs >', I.ban]], meta: 'Checked 5m ago', foot: ['<Built on Google Cloud>', I.gcp], status: ['All checks passed', 'b'],
    body: `<div class="box b" data-a><h4>Security</h4><ul class="ticks">${['No passwords or keys found in your code', 'No vulnerable dependencies', 'Encryption is quantum-safe', 'Builds correctly', 'Service is running'].map(t => `<li>${I.tick('#0000fd')}${t}</li>`).join('')}</ul></div>`
      + sec('Blocked IP addresses', `<div class="list">${row('203.0.113.42', 'DDoS attempt · 2m ago', pill('BLOCKED', 'r'), I.ban)}${row('198.51.100.7', 'Dark IP region · 9m ago', pill('BLOCKED', 'r'), I.ban)}${row('192.0.2.118', 'Login brute force · 21m ago', pill('BLOCKED', 'r'), I.ban)}</div>`, '1,284 today') }
];
const flowHTML = f => `<div class="flow off" aria-hidden="true"><span class="line l1" data-a></span>
${f.chips.map(([t, ic]) => `<div class="chip" data-a>${t}<span class="ico"><i class="spin"></i><span class="ok">${ic || I.tick('#16a34a')}</span></span></div>`).join('')}
<div class="panel" data-a><header><img src="assets/avatar.png" width="20" height="20" alt="">Terminum<em>${f.meta}</em></header><div class="thread"><div class="pstat ${f.status[1]}" data-a>${f.status[0]}</div>${f.body}</div></div>
<span class="line l2" data-a></span><div class="chip foot" data-a>${f.foot[0].replace("<", "&lt;")}${f.foot[1]}</div></div>`;
$$('[data-flow]').forEach(el => el.insertAdjacentHTML('beforeend', flowHTML(FLOWS[el.dataset.flow])));
$('.how-visual .blue').insertAdjacentHTML('beforeend', FLOWS.map(flowHTML).join(''));

const timers = new WeakMap();
function stopFlow(f) { clearTimers(f); f.classList.add('off'); f.classList.remove('play'); }
function clearTimers(k) { (timers.get(k) || []).forEach(clearTimeout); timers.set(k, []); }
function later(k, fn, ms) { const t = timers.get(k) || []; t.push(setTimeout(fn, ms)); timers.set(k, t); }
/* line draws -> chips appear and process one by one -> panel -> its content, staggered -> footer chip */
function playFlow(f) {
  clearTimers(f); f.classList.remove('play', 'off');
  const chips = $$('.chip:not(.foot)', f); chips.forEach(c => c.classList.remove('done')); void f.offsetWidth;
  const step = reduced.matches ? 0 : M.flowStep, set = (el, d) => el.style.setProperty('--d', d + 'ms');
  let t = 0; set($('.l1', f), t); t += 200;
  chips.forEach((c, i) => { set(c, t + i * step); later(f, () => c.classList.add('done'), t + (i + 1) * step); });
  t += chips.length * step; set($('.panel', f), t); t += 150;
  $$('.thread [data-a]', f).forEach(el => { set(el, t); el.style.setProperty('--cd', t + 200 + 'ms'); t += M.flowStagger * 1.5; });
  set($('.l2', f), t += 200); set($('.foot', f), t + 200);
  f.classList.add('play');
}

/* ---------- Generic: single-open fold list (FAQ, accordion) ---------- */
function openOnly(items, target) { items.forEach(it => { const o = it === target; it.classList.toggle('open', o); $('button', it).setAttribute('aria-expanded', o); }); }

/* ---------- Hero ---------- */
const hero = $('.hero'), copy = $('.hero-copy'), panel = $('.panel-clip'), pcopy = $('.panel-copy'), punch = $('.punch');
const cluster = $('.cluster'), deploy = $('.deploy'), issues = $$('.issue'), introSteps = $$('.deploy .steps li');
const st = ['.s1', '.s2', '.s3'].map(s => $(s, deploy)), vSteps = $('.view.steps-view', deploy), vSum = $('.view.summary', deploy);
const icoOk = $('.art .ok', deploy), icoBad = $('.art .bad', deploy), stone = $('.deco.stone'), lime = $('.deco.lime');
/* final centre of each blueprint card, measured from the centre of the deploy card, at scale 1 */
const POS = { receipt: [320, 191], email: [284, -259], bill: [-318, 215], vulnerability: [-351, -175], seo: [-44, -309] };
let G = {};
function measure() {
  const y = scrollY, W = panel.offsetWidth, H = panel.offsetHeight, d = desktop.matches;
  const nav = $('.nav').offsetHeight, top = el => el.getBoundingClientRect().top + scrollY;
  root.style.setProperty('--hero-scroll', M.heroHold1 + M.heroMove1 + M.heroHold2 + M.heroMove2 + M.heroHold3);
  root.style.setProperty('--fill-scroll', M.statementScroll);
  root.style.setProperty('--how-scroll', M.accordionStep * 4);
  root.style.setProperty('--fade', M.flowFade + 'ms');
  G = { d, W, H, start: d ? 0 : copy.offsetHeight + top(hero) - nav };
  if (d) {
    G.clip = innerWidth / 2 - 12; G.x = G.clip + (W - G.clip) / 2; G.y1 = G.y2 = H / 2;
    G.s = Math.min(1, H / 880, (W - G.clip) / 720); G.sx = 1;
  } else {
    const text = pcopy.offsetTop + $('h2', pcopy).offsetHeight + punch.offsetHeight + 8, room = H - text;
    G.clip = 0; G.x = W / 2; G.y1 = H / 2; G.y2 = text + room / 2;
    G.s = Math.min(mobile.matches ? .72 : .9, (W - 34) / 472, (room - 40) / 470); G.sx = mobile.matches ? .66 : 1;
  }
  const pw = W - G.clip, k = d ? .5 : .42;
  Object.assign(stone.style, { left: G.clip + pw * k + 'px', top: H * .457 + 'px', width: pw * (1 - k) + 'px', height: H * .543 + 'px' });
  Object.assign(lime.style, { left: G.clip + pw * .87 + 'px', top: H * .87 + 'px', width: pw * .3 + 'px', height: H * .3 + 'px' });
  // accordion: reserve the height of the tallest open item so nothing below jumps
  if (d) {
    const vh = innerHeight, tight = clamp((vh - 680) / 260);
    root.style.setProperty('--acc-pad', lerp(11, 24, tight) + 'px'); root.style.setProperty('--chk-pad', lerp(5, 16, tight) + 'px');
    const heads = $$('.acc-head').reduce((a, b) => a + b.offsetHeight + 1, 0), body = Math.max(...$$('.acc .fold>div').map(e => e.scrollHeight));
    const h = heads + body; root.style.setProperty('--acc-h', h + 'px');
    $('.how-copy').style.paddingBottom = Math.max(0, innerHeight - nav - 40 - h) + 'px';
    const intro = $('.how-copy .intro'); G.how = top(intro) + intro.offsetHeight + 64 - nav - 40;
  } else $('.how-copy').style.paddingBottom = '';
  G.fill = top($('.statement')) - nav;
  $$('.blue').forEach(b => { if (b.offsetHeight) b.style.setProperty('--s', Math.min(1, (b.offsetHeight - 24) / 990, b.offsetWidth * (mobile.matches ? .84 : .9) / 420)); });
  $$('.tabs').forEach(moveThumb);
}
function renderHero(y) {
  const a0 = seg(y, M.heroHold1, M.heroMove1), b0 = seg(y, M.heroHold1 + M.heroMove1 + M.heroHold2, M.heroMove2);
  const a = ease(M.heroEase1, a0), op = (el, v) => el.style.opacity = clamp(v);
  panel.style.setProperty('--clip-left', G.clip * (1 - a) + 'px');
  if (y > 2) finishIntro();
  // card: same centre, new size
  cluster.style.transform = `translate(${G.x}px,${lerp(G.y1, G.y2, a)}px) scale(${G.s})`;
  deploy.style.width = lerp(472, 434, a) + 'px'; deploy.style.height = lerp(356, 470, a) + 'px';
  op(vSteps, 1 - a * 2.500); op(vSum, (a - .3) / .4);
  op(st[0], 1 - (a - .25) / .25); op(st[1], Math.min((a - .5) / .3, 1 - (b0 - .1) / .3)); op(st[2], (b0 - .3) / .3);
  op(icoOk, 1 - (b0 - .1) / .3); op(icoBad, (b0 - .3) / .3);
  stone.style.transform = `translate(${a * 105}%,${a * 30}%)`; lime.style.transform = `translate(${a * 60}%,${a * 110}%)`;
  op(pcopy, G.d ? 1 : (a - .35) / .5); pcopy.style.visibility = a > .02 ? 'visible' : 'hidden';
  op(punch, (b0 - .45) / .4);
  issues.forEach((el, i) => {
    const t = seg(b0, i * M.cardStagger, 1 - (issues.length - 1) * M.cardStagger), c = ease(M.heroEase2, t), [x, yy] = POS[el.dataset.card];
    el.style.visibility = t > 0 ? 'visible' : 'hidden'; op(el, t * 5);
    el.style.transform = `translate(-50%,-50%) translate(${x * G.sx * c}px,${yy * c}px) rotate(${(1 - c) * (x < 0 ? 14 : -14)}deg) scale(${lerp(.72, 1, c)})`;
  });
  window.dispatchEvent(new CustomEvent('heroscroll', { detail: { y, stage: b0 >= 1 ? 'Deployment failed' : b0 > 0 ? 'Moving to failed' : a0 >= 1 ? 'Deployment ready' : a0 > 0 ? 'Moving to ready' : 'Intro' } }));
}
/* steps complete one by one on load. The last one keeps spinning until the visitor scrolls. */
function setStep(i, s) { const li = introSteps[i]; li.className = s; $('time', li).textContent = s === 'done' ? li.dataset.t : s === 'run' ? 'Running' : ''; }
let introDone = false;
function playIntro() {
  clearTimers(introSteps); introDone = false; introSteps.forEach((_, i) => setStep(i, i ? 'wait' : 'run'));
  const d = reduced.matches ? 0 : M.introStep;
  for (let i = 0; i < 4; i++) later(introSteps, () => { setStep(i, 'done'); setStep(i + 1, 'run'); }, d * (i + 1.4));
}
function finishIntro() { if (introDone) return; introDone = true; clearTimers(introSteps); introSteps.forEach((_, i) => setStep(i, 'done')); }

/* ---------- Statement ---------- */
const sTitle = $('.statement h2'), words = sTitle.textContent.trim().split(/\s+/);
sTitle.innerHTML = `<span class="sr" style="color:inherit">${words.join(' ')}</span>` + words.map(w => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
const wEls = $$('.w', sTitle);
function renderStatement(y) {
  const p = reduced.matches ? 1 : EASE[M.statementEase](seg(y, G.fill, M.statementScroll)) * words.length;
  wEls.forEach((w, i) => { const f = reduced.matches ? 1 : clamp(p - i); if (w._f !== f) { w._f = f; w.style.setProperty('--f', f); w.style.textShadow = f === 1 ? 'var(--shadow-text)' : 'none'; } });
}

/* ---------- How it works ---------- */
const accs = $$('.acc'), dFlows = $$('.how-visual .flow'); let accNow = -1, accLock = 0, accClosed = false, accAt = 0;
function showAcc(i) {
  if (i === accNow && !accClosed) return; accNow = i; accAt = performance.now(); accClosed = false; openOnly(accs, accs[i]);
  dFlows.forEach((f, k) => k === i ? playFlow(f) : stopFlow(f));
}
function renderHow(y) {
  if (!G.d) return;
  const vis = $('.how-visual').getBoundingClientRect().top < innerHeight * .75;
  if (!vis) { if (accNow !== 0) { showAcc(0); stopFlow(dFlows[0]); accNow = -1; accs[0].classList.add('open'); } return; }
  const off = scrollY - G.how; let i = clamp(Math.floor(off / M.accordionStep), 0, 3);
  if (accLock) { if (accLock - 1 === i) accLock = 0; else return; }
  if (accNow >= 0 && i !== accNow) {
    const past = i > accNow ? off - (accNow + 1) * M.accordionStep : accNow * M.accordionStep - off;
    if (past < M.accordionBuffer) i = accNow;                                                   // not far enough past the edge yet
    else if (performance.now() - accAt < M.accordionDwell) { frame.dirty = true; return; }      // too soon: check again next frame
  }
  if (accClosed && i === accNow) return;
  showAcc(i);
}
accs.forEach((it, i) => $('.acc-head', it).addEventListener('click', () => {
  const isOpen = it.classList.contains('open');
  if (G.d) {
    if (isOpen) { accClosed = true; openOnly(accs, null); return; }
    accLock = i + 1; showAcc(i);
    scrollTo({ top: G.how + (i + .5) * M.accordionStep, behavior: reduced.matches ? 'auto' : 'smooth' });
    setTimeout(() => accLock = 0, 1500);
  } else {
    openOnly(accs, isOpen ? null : it); accs.forEach(a => stopFlow($('.flow', a)));
    if (!isOpen) setTimeout(() => { measure(); playFlow($('.flow', it)); }, 350);
  }
}));

/* ---------- Tabs ---------- */
function moveThumb(t) { const b = $('[aria-selected=true]', t), th = $('.thumb', t); if (b && b.offsetWidth) { th.style.width = b.offsetWidth + 'px'; th.style.transform = `translateX(${b.offsetLeft}px)`; } }
function tabs(el, onChange) {
  const bs = $$('button', el);
  const pick = (i, focus) => { bs.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); if (focus) bs[i].focus({ preventScroll: true }); moveThumb(el); onChange(i); };
  bs.forEach((b, i) => { b.addEventListener('click', () => pick(i)); b.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick((i + d + bs.length) % bs.length, true); } }); });
}
const ucV = $$('.uc-visual'), ucC = $$('.uc-copy');
function playDeploy(v) {
  clearTimers(v); const lis = $$('.uc-deploy li', v); lis.forEach(l => l.classList.remove('in', 'done'));
  lis.forEach((l, i) => { later(v, () => l.classList.add('in'), 250 + i * 450); later(v, () => l.classList.add('done'), 600 + i * 450); });
}
tabs($('.uc-side .tabs'), i => { [ucV, ucC].forEach(g => g.forEach((e, k) => e.classList.toggle('off', k !== i))); playDeploy(ucV[i]); });
$$('.uc-deploy li').forEach(l => l.insertAdjacentHTML('afterbegin', ICO)); introSteps.forEach(l => l.insertAdjacentHTML('afterbegin', ICO));

const TERM = {
  vercel: ['Found 2 projects, 14 env vars, 1 database', 'Copied data, verified 48,212 rows', 'Switched DNS at 22:40, zero downtime'],
  railway: ['Found 3 services, 21 env vars, 1 Postgres', 'Copied data, verified 12,860 rows', 'Switched DNS at 23:15, zero downtime'],
  cloudflare: ['Found 4 Workers, 9 env vars, 1 D1 database', 'Copied data, verified 31,507 rows', 'Switched DNS at 21:55, zero downtime']
};
const out = $('.term-out');
function playTerm(k) {
  out.dataset.k = k; clearTimers(out); out.innerHTML = [`<p class="c">$ terminum move --from ${k}</p>`, ...TERM[k].map(t => `<p>✓ ${t}</p>`), '<p class="d">Done. Your app lives here now. Good night.</p>'].join('');
  $$('p', out).forEach((p, i) => later(out, () => p.classList.add('in'), 120 + i * 380));
}
tabs($('.term .tabs'), i => playTerm(Object.keys(TERM)[i]));

/* ---------- Agent prompt ---------- */
const MCP = 'https://app.terminum.ai/mcp', AGENTS = {
  Claude: `claude mcp add --scope user --transport http terminum ${MCP}`,
  Codex: `codex mcp add terminum --url ${MCP}`,
  Antigravity: `agy mcp add --type http terminum ${MCP}`,
  Devin: `devin mcp add --scope user terminum ${MCP}`
};
const toast = $('.toast');
window.copyText = async (t, msg = 'Copied to clipboard') => { try { await navigator.clipboard.writeText(t); toast.textContent = msg; } catch { toast.textContent = 'Copy is blocked here. Select the text to copy it.'; } toast.classList.add('in'); clearTimers(toast); later(toast, () => toast.classList.remove('in'), 1800); };
$$('.prompt').forEach(prompt => {
  const pickBtn = $('.agent-pick', prompt), list = $('.agent-list', prompt), code = $('code', prompt);
  const options = $$('button', list), selected = list.getAttribute('role') === 'listbox' ? 'aria-selected' : 'aria-pressed';
  const toggleList = open => { list.classList.toggle('open', open); pickBtn.setAttribute('aria-expanded', open); };
  pickBtn.addEventListener('click', () => toggleList(!list.classList.contains('open')));
  options.forEach(button => button.addEventListener('click', () => {
    const name = button.dataset.agent;
    code.textContent = AGENTS[name];
    $('.name', pickBtn).textContent = 'Start with ' + name;
    pickBtn.dataset.agent = name;
    $('img', pickBtn).src = $('img', button).src;
    options.forEach(option => option.setAttribute(selected, option === button));
    toggleList(false);
    pickBtn.focus();
  }));
  document.addEventListener('click', e => { if (!pickBtn.contains(e.target)) toggleList(false); });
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
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });
menuBtn.addEventListener('click', () => toggleMenu(!menu.classList.contains('open'))); $$('a', menu).forEach(a => a.addEventListener('click', () => toggleMenu(false)));
const themeBtn = $('.theme'), setTheme = t => { root.dataset.theme = t; themeBtn.setAttribute('aria-checked', t === 'dark'); };
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark')); setTheme('light');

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
  if (!el) return;                                                             // placeholder link
  glideTo(id === 'top' ? null : el, () => { try { history.replaceState(null, '', '#' + id); } catch {} el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); });
});

/* ---------- Play once when visible ---------- */
/* Rotating word in the hero headline. Stays on the first word with reduced motion. */
{
  const box = $('.rotate'), ws = [...box.children]; let i = 0;
  const next = () => {
    if (!document.hidden && !reduced.matches) {
      box.style.setProperty('--word-move', M.wordMove + 'ms'); box.classList.add('run');
      const old = ws[i]; i = (i + 1) % ws.length;
      ws.forEach(w => w.classList.remove('off')); old.classList.replace('on', 'off'); ws[i].classList.add('on');
    }
    setTimeout(next, M.wordHold + M.wordMove);
  };
  setTimeout(next, M.wordHold);
}
function once(el, th, fn) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); fn(el); } }, { threshold: th }); io.observe(el); }
$$('.stat b').forEach((b, i) => { const n = +b.dataset.n; b.textContent = reduced.matches ? n + '%' : '0%'; once(b, .6, () => { const t0 = performance.now() + (desktop.matches ? i * 120 : 0); if (reduced.matches) return; (function f(t) { const p = clamp((t - t0) / M.countUp); b.textContent = Math.round(n * EASE.easeOutCubic(p)) + '%'; if (p < 1) requestAnimationFrame(f); })(t0); }); });
once(ucV[0], .3, playDeploy); once(out, .4, () => out.dataset.k || playTerm('vercel'));
once(accs[0], .2, () => { if (!G.d) { measure(); playFlow($('.flow', accs[0])); } });

/* ---------- Scroll loop ---------- */
let pos = null, last = 0;
function frame(t) {
  const target = scrollY, dt = Math.min(64, t - last); last = t;
  if (pos === null || M.smoothing <= 0 || reduced.matches) pos = target; else { pos += (target - pos) * (1 - Math.exp(-dt / M.smoothing)); if (Math.abs(target - pos) < .3) pos = target; }
  if (pos !== frame.p || frame.dirty) { frame.p = pos; frame.dirty = false; const h = pos - G.start; if (h < M.heroHold1 + M.heroMove1 + M.heroHold2 + M.heroMove2 + M.heroHold3 + G.H * 1.5 || !frame.past) { renderHero(h); frame.past = h > 9e3; } renderStatement(pos); renderHow(pos); }
  requestAnimationFrame(frame);
}
introSteps.forEach((_, i) => setStep(i, i ? "wait" : "run"));
const refresh = window.refreshMotion = () => { measure(); measure(); frame.dirty = true; };
openOnly(accs, accs[0]); refresh(); once(panel, desktop.matches ? 0 : .45, playIntro); requestAnimationFrame(frame);
new ResizeObserver(refresh).observe(document.body); addEventListener('resize', refresh); document.fonts.ready.then(refresh);
window.replayIntro = () => { scrollTo({ top: 0 }); setTimeout(playIntro, 50); };
}
