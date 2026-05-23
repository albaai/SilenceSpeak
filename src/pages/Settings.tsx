import {
  Check,
  Settings,
  Languages,
  Mic2,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  Sun,
  Moon,
} from "lucide-react";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useSettings } from "@/lib/settings";
import { Lang, LANG_LABEL, VoiceGender, speak } from "@/lib/speech";
import { cn } from "@/lib/utils";
import VoiceRecorder from "@/components/VoiceRecorder";

const LANGS: Lang[] = ["sq", "en", "mk", "tr"];

const VOICES: { value: VoiceGender; label: string; desc: string }[] = [
  { value: "female", label: "Female", desc: "Soft and clear" },
  { value: "male", label: "Male", desc: "Calm and steady" },
];

export default function SettingsPage() {
  const {
    lang,
    gender,
    theme,
    setLang,
    setGender,
    setTheme,
    emergencyContact,
    setEmergencyContact,
  } = useSettings();

  return (
    <div className="relative space-y-8 overflow-hidden pb-32 text-gray-950 dark:text-foreground">
      <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-primary/15 blur-[90px]" />
      <div className="pointer-events-none absolute -left-24 bottom-24 h-60 w-60 rounded-full bg-primary-glow/10 blur-[80px]" />

      <ScreenHeader
        eyebrow="SETTINGS"
        title="Make it yours."
        description="Personalize language, voice, emergency contact, and appearance."
      />

      {/* STATUS */}
      <section className="glass flex items-center gap-3 rounded-3xl p-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-blue-600 dark:text-primary-glow">
          <Settings />
        </div>

        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-950 dark:text-foreground">
            Preferences ready
          </p>
          <p className="text-xs text-gray-700 dark:text-muted-foreground">
            Language: {LANG_LABEL[lang]}
          </p>
        </div>

        <Sparkles className="text-blue-600 dark:text-primary-glow" />
      </section>

      {/* LANGUAGE */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <Languages className="h-4 w-4 text-blue-600 dark:text-primary-glow" />
          <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-gray-700 dark:text-muted-foreground">
            Language
          </h2>
        </div>

        <div className="glass grid grid-cols-2 gap-2 rounded-3xl p-2">
          {LANGS.map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={cn(
                "rounded-2xl px-4 py-4 text-left transition-all",
                lang === l
                  ? "bg-primary/15 text-gray-950 ring-1 ring-primary/30 dark:text-foreground"
                  : "text-gray-700 hover:bg-black/5 hover:text-gray-950 dark:text-muted-foreground dark:hover:bg-white/5 dark:hover:text-foreground"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold">{LANG_LABEL[l]}</span>

                {lang === l && (
                  <Check className="h-4 w-4 text-blue-600 dark:text-primary-glow" />
                )}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* VOICE */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <Mic2 className="h-4 w-4 text-blue-600 dark:text-primary-glow" />
          <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-gray-700 dark:text-muted-foreground">
            Voice
          </h2>
        </div>

        <div className="glass grid grid-cols-2 gap-2 rounded-3xl p-2">
          {VOICES.map((v) => (
            <button
              key={v.value}
              onClick={() => {
                setGender(v.value);
                setTimeout(() => speak("This is your voice.", lang, v.value), 100);
              }}
              className={cn(
                "rounded-2xl px-4 py-4 text-left transition-all",
                gender === v.value
                  ? "bg-gradient-primary text-white shadow-lg"
                  : "text-gray-700 hover:bg-black/5 hover:text-gray-950 dark:text-muted-foreground dark:hover:bg-white/5 dark:hover:text-foreground"
              )}
            >
              <p className="font-bold">{v.label}</p>
              <p className="text-xs opacity-80">{v.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* APPEARANCE */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <Sun className="h-4 w-4 text-blue-600 dark:text-primary-glow" />
          <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-gray-700 dark:text-muted-foreground">
            Appearance
          </h2>
        </div>

        <div className="glass grid grid-cols-2 gap-2 rounded-3xl p-2">
          <button
            onClick={() => setTheme("light")}
            className={cn(
              "flex items-center justify-center gap-2 rounded-2xl px-4 py-4 font-bold transition-all",
              theme === "light"
                ? "bg-gradient-primary text-white shadow-lg"
                : "text-gray-700 hover:bg-black/5 hover:text-gray-950 dark:text-muted-foreground dark:hover:bg-white/5 dark:hover:text-foreground"
            )}
          >
            <Sun className="h-4 w-4" />
            Light
          </button>

          <button
            onClick={() => setTheme("dark")}
            className={cn(
              "flex items-center justify-center gap-2 rounded-2xl px-4 py-4 font-bold transition-all",
              theme === "dark"
                ? "bg-gradient-primary text-white shadow-lg"
                : "text-gray-700 hover:bg-black/5 hover:text-gray-950 dark:text-muted-foreground dark:hover:bg-white/5 dark:hover:text-foreground"
            )}
          >
            <Moon className="h-4 w-4" />
            Dark
          </button>
        </div>
      </section>

      <VoiceRecorder />

      {/* EMERGENCY CONTACT */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <PhoneCall className="h-4 w-4 text-blue-600 dark:text-primary-glow" />
          <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-gray-700 dark:text-muted-foreground">
            Emergency Contact
          </h2>
        </div>

        <div className="glass rounded-3xl p-2">
          <input
            type="tel"
            value={emergencyContact}
            onChange={(e) => setEmergencyContact(e.target.value)}
            placeholder="+389 70 000 000"
            className="w-full bg-transparent px-4 py-4 text-gray-950 placeholder:text-gray-500 focus:outline-none dark:text-foreground dark:placeholder:text-muted-foreground/60"
          />
        </div>

        <div className="glass flex gap-3 rounded-3xl p-4">
          <ShieldCheck className="text-blue-600 dark:text-primary-glow" />
          <p className="text-xs text-gray-700 dark:text-muted-foreground">
            This number will be used in Emergency SOS.
          </p>
        </div>
      </section>

      {/* ABOUT */}
      <section className="glass rounded-3xl p-6 text-center">
        <div className="font-bold text-gray-950 dark:text-foreground">
          SilenceSpeak
        </div>

        <div className="text-xs text-gray-700 dark:text-muted-foreground">
          v1.0 · Premium
        </div>

        <div className="mt-3 text-[11px] uppercase tracking-[0.25em] text-gray-600 dark:text-muted-foreground/60">
          Designed for everyone
        </div>
      </section>
    </div>
  );
}