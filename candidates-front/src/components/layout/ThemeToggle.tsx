import { useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { MoonIcon, SunIcon } from "../ui/Icons";
import { buttonClass } from "../ui/styles";

export default function ThemeToggle() {
  const { t } = useLanguage();
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains("dark"));

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Not critical: the choice just won't be remembered.
    }
    setIsDark(next);
  };

  const label = isDark ? t.themeLight : t.themeDark;

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className={buttonClass("ghost", "px-2.5")}>
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
