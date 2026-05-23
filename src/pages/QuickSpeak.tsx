import {
  Check,
  X,
  HandHelping,
  Droplet,
  UtensilsCrossed,
  HeartPulse,
  Smile,
  PhoneCall,
  Sparkles,
  Volume2,
} from "lucide-react";
import { PhraseButton } from "@/components/PhraseButton";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useSettings } from "@/lib/settings";
import { speak } from "@/lib/speech";

const PHRASES_BY_LANG: Record<string, { label: string; text: string }[]> = {
  en: [
    { label: "Yes", text: "Yes" },
    { label: "No", text: "No" },
    { label: "Help Me", text: "Please help me" },
    { label: "Water", text: "I would like some water" },
    { label: "Food", text: "I am hungry" },
    { label: "Pain", text: "I am in pain" },
    { label: "Thank You", text: "Thank you" },
    { label: "Call Family", text: "Please call my family" },
  ],
  sq: [
    { label: "Yes", text: "Po" },
    { label: "No", text: "Jo" },
    { label: "Help Me", text: "Të lutem më ndihmo" },
    { label: "Water", text: "Dua pak ujë" },
    { label: "Food", text: "Kam uri" },
    { label: "Pain", text: "Kam dhimbje" },
    { label: "Thank You", text: "Faleminderit" },
    { label: "Call Family", text: "Të lutem thirr familjen time" },
  ],
  mk: [
    { label: "Yes", text: "Да" },
    { label: "No", text: "Не" },
    { label: "Help Me", text: "Те молам помогни ми" },
    { label: "Water", text: "Сакам малку вода" },
    { label: "Food", text: "Гладен сум" },
    { label: "Pain", text: "Имам болка" },
    { label: "Thank You", text: "Благодарам" },
    { label: "Call Family", text: "Те молам јави му се на семејството" },
  ],
  tr: [
    { label: "Yes", text: "Evet" },
    { label: "No", text: "Hayır" },
    { label: "Help Me", text: "Lütfen bana yardım edin" },
    { label: "Water", text: "Biraz su istiyorum" },
    { label: "Food", text: "Açım" },
    { label: "Pain", text: "Acım var" },
    { label: "Thank You", text: "Teşekkür ederim" },
    { label: "Call Family", text: "Lütfen aileme ulaşın" },
  ],
};

const ICONS = [
  Check,
  X,
  HandHelping,
  Droplet,
  UtensilsCrossed,
  HeartPulse,
  Smile,
  PhoneCall,
];

const LANGUAGE_LABELS: Record<string, string> = {
  en: "English",
  sq: "Albanian",
  mk: "Macedonian",
  tr: "Turkish",
};

export default function QuickSpeak() {
  const { lang, gender } = useSettings();
  const phrases = PHRASES_BY_LANG[lang] || PHRASES_BY_LANG.en;

  return (
    <div className="relative space-y-6 overflow-hidden pb-8">
      <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-primary/15 blur-[90px]" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-56 w-56 rounded-full bg-primary-glow/10 blur-[80px]" />

      <ScreenHeader
        eyebrow="QUICK SPEAK"
        title="Tap to speak."
        description="Large, accessible phrases — instantly voiced aloud."
      />

      <div className="glass relative overflow-hidden rounded-3xl p-4 animate-fade-in">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary-glow ring-1 ring-primary/25">
            <Volume2 className="h-5 w-5" />
          </div>

          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">
              Ready to speak
            </p>
            <p className="text-xs text-muted-foreground">
              Language: {LANGUAGE_LABELS[lang] || "English"}
            </p>
          </div>

          <Sparkles className="h-5 w-5 text-primary-glow" />
        </div>
      </div>

      <div
        className="grid grid-cols-2 gap-3 animate-fade-in-up"
        style={{ animationDelay: "0.15s" }}
      >
        {phrases.map((p, i) => {
          const Icon = ICONS[i % ICONS.length];

          return (
            <div
              key={p.label}
              className="transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]"
              style={{ animationDelay: `${0.2 + i * 0.05}s` }}
            >
              <PhraseButton
                label={p.label}
                icon={<Icon className="h-5 w-5" />}
                onSpeak={() => speak(p.text, lang, gender)}
              />
            </div>
          );
        })}
      </div>

      <div className="glass rounded-3xl px-5 py-4 text-center animate-fade-in">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Tip: keep your most-used phrases saved for faster communication.
        </p>
      </div>
    </div>
  );
}