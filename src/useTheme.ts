'use client';

import { useEffect, useRef, useState } from 'react';

const storageKey = 'portfolio-theme';
type Theme = 'light' | 'dark';

function readPreference(): Theme | null {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch { return null; }
}

export function useTheme() {
  const [selectedDark, setIsDark] = useState<boolean | null>(null);
  const isDark = selectedDark ?? false;
  const preference = useRef<Theme | null>(null);

  useEffect(() => {
    preference.current = readPreference();
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  useEffect(() => {
    if (selectedDark === null) return;
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  }, [isDark, selectedDark]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const followSystem = () => { if (!preference.current) setIsDark(media.matches); };
    const syncTabs = (event: StorageEvent) => {
      if (event.key !== storageKey && event.key !== null) return;
      preference.current = event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : null;
      setIsDark(preference.current ? preference.current === 'dark' : media.matches);
    };
    media.addEventListener('change', followSystem);
    window.addEventListener('storage', syncTabs);
    return () => {
      media.removeEventListener('change', followSystem);
      window.removeEventListener('storage', syncTabs);
    };
  }, []);

  const toggleTheme = () => {
    preference.current = isDark ? 'light' : 'dark';
    try { localStorage.setItem(storageKey, preference.current); } catch { /* Keep the preference for this session. */ }
    setIsDark((dark) => !dark);
  };

  return { isDark, toggleTheme };
}
