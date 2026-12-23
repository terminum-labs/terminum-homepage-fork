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
