import { useLanguage } from "../../i18n/LanguageContext";
import { GlobeIcon } from "../ui/Icons";
import { buttonClass } from "../ui/styles";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  const next = language === "es" ? "en" : "es";

  return (
    <button
      type="button"
      onClick={() => setLanguage(next)}
      aria-label={t.switchLanguage}
      title={t.switchLanguage}
      className={buttonClass("ghost", "px-2.5")}
    >
      <GlobeIcon />
      {next.toUpperCase()}
    </button>
  );
}
