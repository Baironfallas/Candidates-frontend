import { createContext, useContext } from "react";
import { getErrorMessage } from "../api/apiConfig";
import { translations, type Language, type Translations } from "./translations";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translations;
};

export const LanguageContext = createContext<LanguageContextValue>({
  language: "es",
  setLanguage: () => {},
  t: translations.es,
});

export function useLanguage() {
  const { language, setLanguage, t } = useContext(LanguageContext);

  // The API only returns its error messages in Spanish, so English falls back to our own text.
  const apiError = (error: unknown, fallback: string) =>
    language === "es" ? getErrorMessage(error, fallback) : fallback;

  return { language, setLanguage, t, apiError };
}
