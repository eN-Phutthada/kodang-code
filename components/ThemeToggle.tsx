"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-10 h-10"></div>;
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed top-6 right-6 z-50 p-3 bg-zzz-panel-light dark:bg-zzz-panel-dark border-2 border-zzz-border-light dark:border-zzz-border-dark rounded-full shadow-[4px_4px_0_rgba(0,0,0,0.1)] dark:shadow-[4px_4px_0_rgba(214,246,51,0.2)] hover:scale-110 transition-transform active:translate-y-1"
    >
      {theme === "dark" ? (
        <span className="text-zzz-neon-green">🌕</span>
      ) : (
        <span className="text-zzz-text-light">🌑</span>
      )}
    </button>
  );
}
