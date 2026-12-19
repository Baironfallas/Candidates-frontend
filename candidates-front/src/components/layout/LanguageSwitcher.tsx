import { useLanguage } from "../../i18n/LanguageContext";

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { language, setLanguage, t } = useLanguage();
  const next = language === "es" ? "en" : "es";

  return (
    <button
      type="button"
      onClick={() => setLanguage(next)}
      aria-label={t.switchLanguage}
      title={t.switchLanguage}
      className={`px-3 py-2 rounded-md font-semibold text-sm border transition ${className}`}
    >
      {next.toUpperCase()}
    </button>
  );
}
