import { useState } from "react";
import {
  Plus,
  Volume2,
  Trash2,
  Wind,
  Play,
  RotateCcw,
  Sparkles,
  Bookmark,
} from "lucide-react";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useLocalStorage } from "@/lib/storage";
import { useSettings } from "@/lib/settings";
import { speak } from "@/lib/speech";

type Phrase = { id: string; text: string };

const BREATH_STEPS = [
  { label: "Inhale", seconds: 4 },
  { label: "Hold", seconds: 2 },
  { label: "Exhale", seconds: 6 },
];

export default function SavedPhrases() {
  const [phrases, setPhrases] = useLocalStorage<Phrase[]>("ss:phrases", [
    { id: "1", text: "I'm doing okay, thank you for asking." },
    { id: "2", text: "Could you please speak more slowly?" },
  ]);

  const [draft, setDraft] = useState("");
  const [breathing, setBreathing] = useState(false);
  const [breathIndex, setBreathIndex] = useState(0);

  const { lang, gender } = useSettings();

  const add = () => {
    if (!draft.trim()) return;

    setPhrases([
      { id: Date.now().toString(), text: draft.trim() },
      ...phrases,
    ]);

    setDraft("");
  };

  const remove = (id: string) => {
    setPhrases(phrases.filter((p) => p.id !== id));
  };

  const startBreathing = () => {
    setBreathing(true);
    setBreathIndex(0);

    let current = 0;

    const runStep = () => {
      setBreathIndex(current);

      const stepTime = BREATH_STEPS[current].seconds * 1000;

      setTimeout(() => {
        current += 1;

        if (current >= BREATH_STEPS.length) {
          setBreathing(false);
          setBreathIndex(0);
          return;
        }

        runStep();
      }, stepTime);
    };

    runStep();
  };

  const resetBreathing = () => {
    setBreathing(false);
    setBreathIndex(0);
  };

  const activeBreath = BREATH_STEPS[breathIndex];

  return (
    <div className="relative space-y-6 overflow-hidden pb-8">
      <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-primary/15 blur-[90px]" />
      <div className="pointer-events-none absolute -left-24 bottom-24 h-60 w-60 rounded-full bg-primary-glow/10 blur-[80px]" />

      <ScreenHeader
        eyebrow="SAVED PHRASES"
        title="Your library."
        description="Save phrases you use often and speak them instantly."
      />

      {/* Take a Breath */}
      <div className="glass relative overflow-hidden rounded-[2rem] p-5 animate-fade-in-up">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/15 blur-[70px]" />

        <div className="relative flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary-glow ring-1 ring-primary/25">
            <Wind className="h-5 w-5" />
          </div>

          <div className="flex-1">
            <h2 className="font-display text-2xl font-black tracking-tight text-foreground">
              Take a breath
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Slow your nervous system before speaking.
            </p>
          </div>

          <Sparkles className="h-5 w-5 text-primary-glow" />
        </div>

        <div className="relative mt-8 flex flex-col items-center">
          <div
            className={`flex h-40 w-40 items-center justify-center rounded-full bg-gradient-primary text-center text-lg font-bold text-primary-foreground shadow-[0_0_80px_hsl(226_100%_52%/0.35)] transition-all duration-1000 ${
              breathing && activeBreath.label === "Inhale"
                ? "scale-110"
                : breathing && activeBreath.label === "Exhale"
                ? "scale-90"
                : "scale-100"
            }`}
          >
            {breathing ? activeBreath.label : "Ready"}
          </div>

          <div className="mt-5 flex items-center gap-2">
            {BREATH_STEPS.map((step, index) => (
              <div
                key={step.label}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === breathIndex && breathing
                    ? "w-8 bg-primary-glow"
                    : "w-2 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          <button
            onClick={breathing ? resetBreathing : startBreathing}
            className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-gradient-primary px-6 py-3 font-display text-sm font-bold text-primary-foreground shadow-[0_0_35px_hsl(226_100%_52%/0.35)] transition-all hover:scale-105 active:scale-95"
          >
            {breathing ? (
              <>
                <RotateCcw className="h-4 w-4" />
                Reset
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Begin
              </>
            )}
          </button>
        </div>
      </div>

      {/* Add Phrase */}
      <div
        className="glass relative overflow-hidden rounded-3xl p-2 animate-fade-in-up"
        style={{ animationDelay: "0.15s" }}
      >
        <div className="flex items-center gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="Add a new phrase…"
            className="flex-1 bg-transparent px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
          />

          <button
            onClick={add}
            disabled={!draft.trim()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground transition-all hover:scale-105 active:scale-95 disabled:opacity-40"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {phrases.length === 0 && (
          <div className="glass rounded-3xl p-8 text-center text-sm text-muted-foreground">
            No saved phrases yet. Add your first above.
          </div>
        )}

        {phrases.map((p, i) => (
          <div
            key={p.id}
            className="glass group flex items-center gap-3 rounded-3xl p-4 transition-all duration-500 ease-luxe hover:-translate-y-0.5 hover:border-primary/40 animate-fade-in-up"
            style={{ animationDelay: `${0.2 + i * 0.04}s` }}
          >
            <button
              onClick={() => speak(p.text, lang, gender)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary-glow transition-all hover:scale-105 hover:bg-primary/25"
              aria-label="Speak phrase"
            >
              <Volume2 className="h-5 w-5" />
            </button>

            <p className="flex-1 text-sm leading-relaxed text-foreground">
              {p.text}
            </p>

            <button
              onClick={() => remove(p.id)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-destructive/15 hover:text-destructive"
              aria-label="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}