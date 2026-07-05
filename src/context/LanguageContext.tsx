import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import * as Localization from "expo-localization";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LanguageCode, Translations } from "../i18n/types";
import { LANGUAGES, isSupportedLanguage } from "../i18n";

const STORAGE_KEY = "@foodspots/language";
const DEFAULT_LANGUAGE: LanguageCode = "en";

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: Translations;
  isLoaded: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: DEFAULT_LANGUAGE,
  setLanguage: () => {},
  t: LANGUAGES[DEFAULT_LANGUAGE],
  isLoaded: false,
});

/** Reads the device's current system language and maps it to one of our
 *  supported languages, falling back to English if the device language
 *  isn't one we have translations for. */
function detectSystemLanguage(): LanguageCode {
  try {
    const locales = Localization.getLocales();
    const deviceCode = locales[0]?.languageCode ?? "";
    if (isSupportedLanguage(deviceCode)) {
      return deviceCode; // no idea why there's an error here
    }
  } catch (e) {
    console.warn("Failed to detect system language", e);
  }
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved && isSupportedLanguage(saved)) {
          // User previously picked a language explicitly, that always wins.
          setLanguageState(saved); // another error.
        } else {
          // No explicit preference yet: use the device's system language.
          setLanguageState(detectSystemLanguage());
        }
      } catch (e) {
        console.warn("Failed to load language preference", e);
        setLanguageState(detectSystemLanguage());
      } finally {
        setIsLoaded(true);
      }
    })();
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    AsyncStorage.setItem(STORAGE_KEY, lang).catch((e) =>
      console.warn("Failed to persist language preference", e),
    );
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: LANGUAGES[language], isLoaded }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
