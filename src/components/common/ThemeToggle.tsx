import { useLayoutEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import "@/styles/theme-mode.css";

type Theme = "light" | "dark";

const THEME_KEY = "eventbox-theme";

function getTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getTheme);

  const dark = theme === "dark";

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;

    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Storage may be unavailable.
    }
  }, [theme]);

  return (
    <button
      type="button"
      aria-label="الوضع الداكن"
      aria-pressed={dark}
      title={dark ? "الوضع الفاتح" : "الوضع الداكن"}
      className="eventbox-header-control"
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? (
        <Sun size={21} aria-hidden="true" />
      ) : (
        <Moon size={21} aria-hidden="true" />
      )}
    </button>
  );
}
