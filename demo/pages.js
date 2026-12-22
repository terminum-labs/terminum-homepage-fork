{
const menu = document.querySelector('.menu'), menuBtn = document.querySelector('.menu-btn');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) toggleMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { toggleMenu(false); menuBtn.focus(); }
});

const root = document.documentElement, themeBtn = document.querySelector('.theme');
function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.setAttribute('aria-checked', theme === 'dark');
}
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

const toast = document.querySelector('.toast');
let toastTimer;
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(document.querySelector('.mail b').textContent);
    toast.textContent = 'Email copied';
  } catch {
    toast.textContent = 'Copy is blocked here. Select the text to copy it.';
  }
  toast.classList.add('in');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('in'), 1800);
}
document.querySelectorAll('.mail button, [data-copy-email]').forEach(button => button.addEventListener('click', copyEmail));
}
