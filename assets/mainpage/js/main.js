'use strict';
const root = document.documentElement;
const theme = document.getElementById('theme-toggle');
const menu = document.getElementById('menu-toggle');
const links = document.getElementById('nav-links');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const desktop = matchMedia('(min-width: 900px)');
function getPreference() { try { return localStorage.getItem('portfolio-theme'); } catch { return null; } }
function currentTheme() { return root.dataset.theme || (systemDark.matches ? 'dark' : 'light'); }
function updateThemeButton() {
  const label = currentTheme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  theme.setAttribute('aria-label', label);
  theme.title = label;
  theme.textContent = currentTheme() === 'dark' ? '☀' : '☾';
}
const saved = getPreference();
if (saved === 'dark' || saved === 'light') root.dataset.theme = saved;
updateThemeButton();
theme.addEventListener('click', () => {
  root.dataset.theme = currentTheme() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch {}
  updateThemeButton();
});
systemDark.addEventListener('change', updateThemeButton);
function setMenu(open, returnFocus = false) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.textContent = open ? '✕' : '☰';
  if (returnFocus) menu.focus();
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
links.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') setMenu(false, true);
});
document.addEventListener('click', event => {
  if (!event.target.closest('.nav') && menu.getAttribute('aria-expanded') === 'true') setMenu(false);
});
desktop.addEventListener('change', () => setMenu(false));
root.classList.add('js-ready');
document.getElementById('year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window) {
  const items = Array.from(links.querySelectorAll('a'));
  const watcher = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) for (const link of items) {
      const active = link.getAttribute('href') === '#' + visible.target.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    }
  }, { rootMargin: '-15% 0px -45% 0px', threshold: 0 });
  for (const item of items) {
    const section = document.querySelector(item.getAttribute('href'));
    if (section) watcher.observe(section);
  }
}
