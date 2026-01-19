'use client';

import { useEffect, useState } from 'react';
import { Moon01, Sun } from '@untitledui/icons';
import { useTheme } from 'next-themes';

export function ThemeToggler() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-10 w-10" />;
  }

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="flex h-10 w-10 items-center justify-center rounded-lg text-secondary transition-colors hover:bg-secondary hover:text-primary"
    >
      {resolvedTheme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon01 className="h-5 w-5" />}
    </button>
  );
}
