const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');

function setTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
}

let savedTheme;
try {
  savedTheme = localStorage.getItem('ricko-starter-theme');
} catch {}

setTheme(savedTheme === 'dark' || savedTheme === 'light'
  ? savedTheme
  : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try {
    localStorage.setItem('ricko-starter-theme', next);
  } catch {}
});
