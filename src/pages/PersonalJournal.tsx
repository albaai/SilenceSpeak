import { useState } from "react";
import {
  Lock,
  Unlock,
  Plus,
  Trash2,
  BookOpenText,
  Sparkles,
  KeyRound,
} from "lucide-react";
import { ScreenHeader } from "@/components/ScreenHeader";
import { useLocalStorage } from "@/lib/storage";

type JournalEntry = {
  id: string;
  text: string;
  createdAt: string;
};

export default function PersonalJournal() {
  const [entries, setEntries] = useLocalStorage<JournalEntry[]>(
    "ss:journal",
    []
  );

  const [savedPin, setSavedPin] = useLocalStorage<string>("ss:journal-pin", "");

  const [draft, setDraft] = useState("");
  const [pinInput, setPinInput] = useState("");
  const [newPin, setNewPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");

  const hasPin = savedPin.length === 4;

  const saveEntry = () => {
    if (!draft.trim()) return;

    setEntries([
      {
        id: Date.now().toString(),
        text: draft.trim(),
        createdAt: new Date().toISOString(),
      },
      ...entries,
    ]);

    setDraft("");
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter((entry) => entry.id !== id));
  };

  const createPin = () => {
    if (!/^\d{4}$/.test(newPin)) {
      setError("PIN must be exactly 4 numbers.");
      return;
    }

    setSavedPin(newPin);
    setUnlocked(true);
    setNewPin("");
    setError("");
  };

  const unlockJournal = () => {
    if (pinInput === savedPin) {
      setUnlocked(true);
      setPinInput("");
      setError("");
    } else {
      setError("Wrong PIN. Try again.");
      setPinInput("");
    }
  };

  const resetPin = () => {
    setSavedPin("");
    setUnlocked(false);
    setPinInput("");
    setNewPin("");
    setError("");
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString([], {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (!unlocked) {
    return (
      <div className="relative space-y-6 overflow-hidden pb-8">
        <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-primary/15 blur-[90px]" />
        <div className="pointer-events-none absolute -left-24 bottom-24 h-60 w-60 rounded-full bg-primary-glow/10 blur-[80px]" />

        <ScreenHeader
          eyebrow="PRIVATE JOURNAL"
          title={hasPin ? "Enter your PIN." : "Create your PIN."}
          description="Protect your private thoughts with a 4-digit PIN."
        />

        <div className="glass relative overflow-hidden rounded-[2rem] p-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-primary/15 text-primary-glow ring-1 ring-primary/25">
            {hasPin ? <Lock className="h-7 w-7" /> : <KeyRound className="h-7 w-7" />}
          </div>

          <h2 className="mt-5 font-display text-2xl font-black text-foreground">
            {hasPin ? "Journal Locked" : "Set Journal PIN"}
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            {hasPin
              ? "Enter your 4-digit PIN to open your journal."
              : "Create a 4-digit PIN for your personal journal."}
          </p>

          <input
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={hasPin ? pinInput : newPin}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              hasPin ? setPinInput(value) : setNewPin(value);
              setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                hasPin ? unlockJournal() : createPin();
              }
            }}
            placeholder="••••"
            className="mt-6 w-full rounded-3xl bg-white/5 px-6 py-5 text-center font-display text-3xl font-black tracking-[0.5em] text-foreground outline-none ring-1 ring-border/60 placeholder:text-muted-foreground/40 focus:ring-primary/40"
          />

          {error && (
            <p className="mt-3 text-sm font-medium text-destructive">
              {error}
            </p>
          )}

          <button
            onClick={hasPin ? unlockJournal : createPin}
            disabled={(hasPin ? pinInput : newPin).length !== 4}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-3xl bg-gradient-primary px-6 py-5 font-display text-lg font-bold text-primary-foreground shadow-[0_0_40px_hsl(226_100%_52%/0.35)] transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
          >
            {hasPin ? <Unlock className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
            {hasPin ? "Unlock Journal" : "Create PIN"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative space-y-6 overflow-hidden pb-8">
      <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-primary/15 blur-[90px]" />
      <div className="pointer-events-none absolute -left-24 bottom-24 h-60 w-60 rounded-full bg-primary-glow/10 blur-[80px]" />

      <ScreenHeader
        eyebrow="PERSONAL JOURNAL"
        title="Personal Journal"
        description="A private place for your unspoken thoughts."
      />

      <div className="glass relative overflow-hidden rounded-3xl p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary-glow ring-1 ring-primary/25">
            <BookOpenText className="h-5 w-5" />
          </div>

          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">
              Private journal unlocked
            </p>
            <p className="text-xs text-muted-foreground">
              Your notes are saved on this device.
            </p>
          </div>

          <Sparkles className="h-5 w-5 text-primary-glow" />
        </div>
      </div>

      <div className="glass rounded-3xl p-2">
        <div className="flex items-center gap-2">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && saveEntry()}
            placeholder="Write a private thought..."
            className="flex-1 bg-transparent px-4 py-4 text-base text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
          />

          <button
            onClick={saveEntry}
            disabled={!draft.trim()}
            className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-2xl bg-gradient-primary px-5 font-display text-sm font-bold text-primary-foreground transition-all hover:scale-105 active:scale-95 disabled:opacity-40"
          >
            <Plus className="h-4 w-4" />
            Save
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {entries.length === 0 && (
          <div className="glass rounded-3xl p-8 text-center">
            <p className="font-display text-base font-semibold text-foreground">
              No journal notes yet.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Write your first private thought above.
            </p>
          </div>
        )}

        {entries.map((entry) => (
          <div key={entry.id} className="glass rounded-3xl p-5">
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="text-sm leading-relaxed text-foreground">
                  {entry.text}
                </p>

                <p className="mt-3 text-xs font-medium text-muted-foreground">
                  {formatDate(entry.createdAt)}
                </p>
              </div>

              <button
                onClick={() => deleteEntry(entry.id)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-all hover:bg-destructive/15 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => setUnlocked(false)}
        className="w-full rounded-3xl bg-white/5 px-5 py-4 text-sm font-bold text-muted-foreground transition-all hover:bg-white/10 hover:text-foreground"
      >
        Lock Journal
      </button>

      <button
        onClick={resetPin}
        className="w-full rounded-3xl bg-destructive/10 px-5 py-4 text-sm font-bold text-destructive transition-all hover:bg-destructive/15"
      >
        Reset PIN
      </button>
    </div>
  );
}