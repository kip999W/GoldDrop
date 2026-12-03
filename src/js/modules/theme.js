const THEME_KEY = 'theme';
const DEFAULT_THEME = 'dark';

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
};

export const initTheme = () => {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) {
    console.warn('[THEME] Элемент с id "themeToggle" не найден на странице.');
    return;
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || DEFAULT_THEME;
  document.documentElement.setAttribute('data-theme', savedTheme);

  const handleToggle = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || savedTheme;
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  };

  themeToggle.addEventListener('click', handleToggle);

  return () => {
    themeToggle.removeEventListener('click', handleToggle);
  }; 
};