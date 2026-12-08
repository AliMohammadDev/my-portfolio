// Resolve document preferences before paint. React hydrates deterministic English
// markup, then reads these preferences after mounting.
export const preferencesScript = `(() => {
  let theme;
  let language;
  try {
    theme = localStorage.getItem('portfolio-theme');
    language = localStorage.getItem('portfolio-language');
  } catch {}
  const dark = theme === 'dark' || (theme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  if (language !== 'ar' && language !== 'en') {
    language = navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en';
  }
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
})();`;
