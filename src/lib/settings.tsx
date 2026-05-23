import { createContext, useContext, ReactNode, useEffect } from "react";
import { useLocalStorage } from "./storage";
import { Lang, VoiceGender } from "./speech";

type Theme = "dark" | "light";

type Settings = {
  lang: Lang;
  gender: VoiceGender;
  theme: Theme;

  setLang: (l: Lang) => void;
  setGender: (g: VoiceGender) => void;
  setTheme: (t: Theme) => void;

  emergencyContact: string;
  setEmergencyContact: (n: string) => void;
};

const Ctx = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useLocalStorage<Lang>("ss:lang", "en");
  const [gender, setGender] = useLocalStorage<VoiceGender>(
    "ss:gender",
    "female"
  );
  const [emergencyContact, setEmergencyContact] =
    useLocalStorage<string>("ss:contact", "");

  // 🔥 NEW: THEME
  const [theme, setTheme] = useLocalStorage<Theme>("ss:theme", "dark");

  // 🔥 APPLY THEME TO WHOLE APP
  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove("dark", "light");
    root.classList.add(theme);
  }, [theme]);

  return (
    <Ctx.Provider
      value={{
        lang,
        gender,
        theme,

        setLang,
        setGender,
        setTheme,

        emergencyContact,
        setEmergencyContact,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useSettings() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSettings must be used inside SettingsProvider");
  return v;
}