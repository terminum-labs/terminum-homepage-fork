{
const dialog = document.createElement('dialog');
dialog.id = 'waitlist';
dialog.className = 'waitlist';
dialog.setAttribute('aria-labelledby', 'waitlist-title');
dialog.innerHTML = `
  <div class="waitlist-content">
    <div class="waitlist-header">
      <h2 id="waitlist-title">Join the waitlist</h2>
      <button class="waitlist-close" type="button" aria-label="Close">&times;</button>
    </div>
    <form>
      <label for="waitlist-email">Email address</label>
      <input id="waitlist-email" type="email" autocomplete="email" required autofocus>
      <button class="btn inverse" type="submit">Join the waitlist</button>
    </form>
    <p role="status"></p>
  </div>
`;
document.body.append(dialog);

const form = dialog.querySelector('form');
const status = dialog.querySelector('[role="status"]');
const close = dialog.querySelector('.waitlist-close');
let returnFocus;
let backdropPressed = false;

document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-waitlist]');
  if (!trigger || dialog.open) return;
  e.preventDefault();
  returnFocus = trigger.closest('.menu') ? document.querySelector('.menu-btn') : trigger;
  form.reset();
  form.hidden = false;
  status.textContent = '';
  dialog.showModal();
});

form.addEventListener('submit', e => {
  e.preventDefault();
  form.reset();
  form.hidden = true;
  status.textContent = "You're on the waitlist (placeholder — live waitlist coming soon).";
  close.focus();
});

close.addEventListener('click', () => dialog.close());
dialog.addEventListener('pointerdown', e => { backdropPressed = e.target === dialog; });
dialog.addEventListener('click', e => {
  if (backdropPressed && e.target === dialog) dialog.close();
  backdropPressed = false;
});
dialog.addEventListener('close', () => returnFocus?.focus({preventScroll: true}));
}
