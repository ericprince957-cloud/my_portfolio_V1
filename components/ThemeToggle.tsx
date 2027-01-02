"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const syncTheme = () => {
      setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
    };

    syncTheme();
    window.addEventListener("vc-theme-change", syncTheme);
    window.addEventListener("storage", syncTheme);

    return () => {
      window.removeEventListener("vc-theme-change", syncTheme);
      window.removeEventListener("storage", syncTheme);
    };
  }, []);

  function toggleTheme() {
    const current: Theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next: Theme = current === "light" ? "dark" : "light";

    document.documentElement.dataset.theme = next;
    setTheme(next);

    try {
      localStorage.setItem("vc-theme", next);
    } catch {
      // The theme still applies for this page view if storage is unavailable.
    }

    window.dispatchEvent(new Event("vc-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={theme === "dark"}
      title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-line text-subtle transition hover:border-gold/50 hover:text-gold ${compact ? "h-10 w-10" : "px-3 py-2 text-xs font-medium"}`}
    >
      {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
      {!compact && <span>{theme === "light" ? "Dark mode" : "Light mode"}</span>}
    </button>
  );
}
