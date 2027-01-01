import { useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );
  const [storageNotice, setStorageNotice] = useState("");

  function changeTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";

    function applyTheme() {
      document.documentElement.classList.toggle("dark", nextTheme === "dark");
      document.documentElement.style.colorScheme = nextTheme;
      const themeColorMeta = document.getElementById("theme-color-meta");
      if (themeColorMeta) {
        themeColorMeta.content = nextTheme === "dark" ? "#17111a" : "#f4f2f3";
      }
      setTheme(nextTheme);

      try {
        window.localStorage.setItem("jiji-esthetic-theme", nextTheme);
        setStorageNotice("");
      } catch {
        setStorageNotice("თემა შეიცვალა, თუმცა არჩევანი ამ მოწყობილობაზე ვერ შეინახა.");
      }
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const startViewTransition = document.startViewTransition;

    if (!reduceMotion && typeof startViewTransition === "function") {
      startViewTransition.call(document, applyTheme);
      return;
    }

    applyTheme();
  }

  return (
    <div className="theme-control">
      <button
        className="theme-toggle"
        type="button"
        aria-label={`ჩართე ${theme === "dark" ? "დღის" : "ღამის"} რეჟიმი`}
        aria-pressed={theme === "dark"}
        onClick={changeTheme}
      >
        {theme === "dark" ? "დღე" : "ღამე"}
      </button>
      {storageNotice && (
        <span className="theme-status" role="status" aria-live="polite">
          {storageNotice}
        </span>
      )}
    </div>
  );
}
