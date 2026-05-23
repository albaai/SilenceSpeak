import { useMemo, useState } from "react";
import {
  Volume2,
  Square,
  Trash2,
  Heart,
} from "lucide-react";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useSettings } from "@/lib/settings";
import { speak, stopSpeaking } from "@/lib/speech";

const SUGGESTIONS = [
  "I need help.",
  "Please give me a moment.",
  "I am not feeling well.",
  "Can you call my family?",
];

const EMOTIONS = [
  {
    label: "Anxious",
    phrases: [
      "I need a moment to gather my thoughts — thank you for your patience.",
      "I'm feeling a bit overwhelmed right now. Could we talk in a quieter space?",
      "Could you repeat that? I want to make sure I understand you correctly.",
    ],
  },
  {
    label: "Shy",
    phrases: [
      "I'm a bit shy, please give me a moment.",
      "It's hard for me to speak, but I'm trying.",
    ],
  },
  {
    label: "Nervous",
    phrases: [
      "I'm feeling nervous right now.",
      "Please be patient with me.",
    ],
  },
  {
    label: "Overwhelmed",
    phrases: [
      "I need a short break.",
      "This is a bit too much for me right now.",
    ],
  },
  {
    label: "Sad",
    phrases: [
      "I'm not feeling okay today.",
      "I feel a bit sad and quiet.",
    ],
  },
];

export default function TypeToSpeak() {
  const [text, setText] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [activeEmotion, setActiveEmotion] = useState("Anxious");

  const { lang, gender } = useSettings();

  const wordCount = useMemo(() => {
    return text.trim() ? text.trim().split(/\s+/).length : 0;
  }, [text]);

  const handleSpeak = () => {
    if (!text.trim()) return;

    speak(text.trim(), lang, gender);
    setSpeaking(true);

    setTimeout(() => {
      setSpeaking(false);
    }, Math.min(9000, text.length * 85));
  };

  const handleStop = () => {
    stopSpeaking();
    setSpeaking(false);
  };

  const currentEmotion = EMOTIONS.find(e => e.label === activeEmotion);

  return (
    <div className="relative space-y-6 overflow-hidden pb-8">
      <ScreenHeader
        eyebrow="TYPE TO SPEAK"
        title="Type. Speak. Be heard."
        description="Write anything — SilenceSpeak turns it into clear spoken words."
      />

      {/* TEXT BOX */}
      <div className="glass rounded-[2rem] p-1">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type what you want to say…"
          className="min-h-[220px] w-full resize-none rounded-3xl bg-transparent p-5 text-xl text-foreground focus:outline-none"
        />

        <div className="flex justify-between px-5 py-3 text-xs text-muted-foreground">
          <span>
            {text.length} chars • {wordCount} words
          </span>

          {text && (
            <button
              onClick={() => setText("")}
              className="hover:text-foreground"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* QUICK SUGGESTIONS */}
      <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SUGGESTIONS.map((item) => (
          <button
            key={item}
            onClick={() => setText(item)}
            className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-muted-foreground transition-all hover:bg-primary/10 hover:text-foreground"
          >
            {item}
          </button>
        ))}
      </div>

      {/* SPEAK BUTTON */}
      {!speaking ? (
        <button
          onClick={handleSpeak}
          disabled={!text.trim()}
          className="w-full rounded-3xl bg-gradient-primary py-5 font-display text-lg font-bold text-white shadow-[0_0_40px_hsl(226_100%_52%/0.45)] transition-all hover:scale-[1.02] disabled:opacity-40"
        >
          Speak Now
        </button>
      ) : (
        <button
          onClick={handleStop}
          className="w-full rounded-3xl bg-destructive py-5 font-display text-lg font-bold text-white"
        >
          <div className="flex items-center justify-center gap-2">
            <Square className="h-5 w-5" />
            Stop
          </div>
        </button>
      )}

      {/* 🔥 FEELINGS SECTION */}
      <div className="glass rounded-[2rem] p-5 space-y-5">
        <div className="flex items-center gap-3">
          <Heart className="text-primary-glow" />
          <div>
            <h2 className="text-lg font-bold text-foreground">
              How are you feeling?
            </h2>
            <p className="text-sm text-muted-foreground">
              We'll suggest words that match where you are.
            </p>
          </div>
        </div>

        {/* Emotion Tabs (FIXED) */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {EMOTIONS.map((e) => (
            <button
              key={e.label}
              onClick={() => setActiveEmotion(e.label)}
              className={`rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
                activeEmotion === e.label
                  ? "bg-gradient-primary text-white shadow-[0_0_25px_hsl(226_100%_52%/0.35)]"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground"
              }`}
            >
              {e.label}
            </button>
          ))}
        </div>

        {/* PHRASES */}
        <div className="space-y-3">
          {currentEmotion?.phrases.map((phrase, i) => (
            <div
              key={i}
              className="flex items-center justify-between rounded-2xl bg-white/5 p-4 transition-all hover:bg-white/10"
            >
              <p className="text-sm leading-relaxed text-foreground">
                "{phrase}"
              </p>

              <button
                onClick={() => speak(phrase, lang, gender)}
                className="ml-3 rounded-xl bg-primary/10 p-2 hover:bg-primary/20"
              >
                <Volume2 className="h-4 w-4 text-primary-glow" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}