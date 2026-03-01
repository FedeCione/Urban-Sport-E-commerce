const darkModeBtn = document.querySelector('#dark-mode');
const headerDark  = document.querySelector('#header-dark');
const mainDark    = document.querySelector('#main-dark');
const darkIcon    = document.querySelector('#dark-mode span i');

function applyTheme(isLight) {
  document.body.classList.toggle('light', isLight);
  if (headerDark) headerDark.classList.toggle('light', isLight);
  if (mainDark)   mainDark.classList.toggle('light', isLight);
  if (darkModeBtn) darkModeBtn.classList.toggle('active', !isLight);
  if (darkIcon) darkIcon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
}

// Dark is the default — only go light if explicitly stored as 'light'
const isLight = localStorage.getItem('theme') === 'light';
applyTheme(isLight);

if (darkModeBtn) {
  darkModeBtn.addEventListener('click', () => {
    const nowLight = document.body.classList.toggle('light');
    if (headerDark) headerDark.classList.toggle('light', nowLight);
    if (mainDark)   mainDark.classList.toggle('light', nowLight);
    darkModeBtn.classList.toggle('active', !nowLight);
    if (darkIcon) darkIcon.className = nowLight ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('theme', nowLight ? 'light' : 'dark');
  });
}
