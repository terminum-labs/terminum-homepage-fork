{
const form = document.querySelector('.contact-form');
const fields = [...form.querySelectorAll('[required]')];
const submit = form.querySelector('button[type=submit]');
const error = form.querySelector('[role=alert]');
const handoff = document.querySelector('.contact-handoff');
const draft = document.querySelector('.contact-draft');
const message = form.querySelector('#contact-message');
const messageLimit = 2000;
let submitted = false;

form.noValidate = true;
function validate(field) {
  const tooLong = field === message && [...field.value].length > messageLimit;
  const valid = field.validity.valid && field.value.trim() !== '' && !tooLong;
  const fieldError = document.getElementById(field.getAttribute('aria-describedby'));
  if (field === message) {
    fieldError.textContent = valid ? '' : tooLong ? 'Please use 2,000 characters or fewer.' : 'Write a short message.';
  }
  field.setAttribute('aria-invalid', String(!valid));
  fieldError.hidden = valid;
  return valid;
}
fields.forEach(field => field.addEventListener('input', () => { if (submitted) validate(field); }));

form.addEventListener('submit', event => {
  event.preventDefault();
  submitted = true;
  error.hidden = true;
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  submit.disabled = true;
  try {
    const { Name, Email, Topic, Message } = Object.fromEntries(new FormData(form));
    const subject = encodeURIComponent(Topic || 'Hello Terminum');
    const body = encodeURIComponent(`Name: ${Name.trim()}\r\nEmail: ${Email.trim()}\r\n\r\n${Message.trim().replace(/\r?\n/g, '\r\n')}`);
    draft.href = `${form.getAttribute('action')}?subject=${subject}&body=${body}`;
    draft.click();
    form.hidden = true;
    handoff.hidden = false;
    handoff.querySelector('h2').focus();
  } catch {
    error.textContent = 'Could not prepare the email draft. Try again or email us directly.';
    error.hidden = false;
  } finally {
    submit.disabled = false;
  }
});

handoff.querySelector('button').addEventListener('click', () => {
  handoff.hidden = true;
  form.hidden = false;
  submit.focus();
});
}

{
const nav = document.querySelector('.nav');
const panel = document.querySelector('.contact-panel');
const desktop = matchMedia('(min-width: 1200px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const layers = [
  ['.sky', 'parallaxBlue'], ['.stone', 'parallaxRock'], ['.lime', 'parallaxLime']
].map(([selector, key]) => [panel.querySelector(selector), 1 - window.MOTION_DEFAULTS[key] / 100]);
let frame = 0;
function parallax() {
  frame = 0;
  const y = Math.max(0, scrollY);
  nav.classList.toggle('scrolled', y > 0);
  const bounds = panel.getBoundingClientRect();
  if (!reduced.matches && (bounds.bottom < nav.offsetHeight || bounds.top > innerHeight)) return;
  const offset = desktop.matches ? y : nav.offsetHeight - bounds.top;
  layers.forEach(([layer, speed]) => {
    layer.style.transform = reduced.matches ? '' : `translate3d(0,${(offset * speed).toFixed(2)}px,0)`;
  });
}
function scheduleParallax() {
  if (!frame) frame = requestAnimationFrame(parallax);
}
addEventListener('scroll', scheduleParallax, { passive: true });
addEventListener('resize', scheduleParallax);
addEventListener('pageshow', scheduleParallax);
reduced.addEventListener('change', scheduleParallax);
new ResizeObserver(scheduleParallax).observe(panel);
parallax();
}
