import { LanguageCode, Translations } from "./types";
import en from "./locales/en";
import nl from "./locales/nl";
import de from "./locales/de";
import fr from "./locales/fr";
import es from "./locales/es";

export const LANGUAGES: Record<LanguageCode, Translations> = {
  en,
  nl,
  de,
  fr,
  es,
};

export const LANGUAGE_LABELS: Record<LanguageCode, string> = {
  en: "English",
  nl: "Nederlands",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
};

export const SUPPORTED_LANGUAGES: LanguageCode[] = [
  "nl",
  "en",
  "de",
  "fr",
  "es",
];

export function isSupportedLanguage(code: string): code is LanguageCode {
  return (SUPPORTED_LANGUAGES as string[]).includes(code);
}

export type { LanguageCode, Translations } from "./types";
