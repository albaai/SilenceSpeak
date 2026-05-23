import { useEffect, useRef, useState } from "react";
import {
  deleteVoicePhrase,
  getVoicePhrases,
  playVoicePhrase,
  saveVoicePhrase,
  VoicePhrase,
} from "@/lib/voiceStorage";
import { Mic, Play, Trash2, Square } from "lucide-react";

export default function VoiceRecorder() {
  const [recording, setRecording] = useState(false);
  const [label, setLabel] = useState("");
  const [phrases, setPhrases] = useState<VoicePhrase[]>([]);

  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);

  const loadPhrases = async () => {
    const saved = await getVoicePhrases();
    setPhrases(saved);
  };

  useEffect(() => {
    loadPhrases();
  }, []);

  const startRecording = async () => {
    try {
      if (!label.trim()) {
        alert("Write phrase name first");
        return;
      }

      if (!navigator.mediaDevices?.getUserMedia) {
        alert("Microphone is not supported on this browser.");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      chunks.current = [];

      const recorder = new MediaRecorder(stream);
      mediaRecorder.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(chunks.current, { type: "audio/webm" });

        await saveVoicePhrase({
          id: crypto.randomUUID(),
          label: label.trim(),
          audioBlob,
          createdAt: Date.now(),
        });

        stream.getTracks().forEach((track) => track.stop());

        setLabel("");
        setRecording(false);
        await loadPhrases();

        alert("Voice saved successfully!");
      };

      recorder.start();
      setRecording(true);
    } catch (error) {
      console.error(error);
      alert("Microphone permission denied or not available.");
    }
  };

  const stopRecording = () => {
    mediaRecorder.current?.stop();
    streamRef.current?.getTracks().forEach((track) => track.stop());
    setRecording(false);
  };

  const handleDelete = async (id: string) => {
    await deleteVoicePhrase(id);
    await loadPhrases();
  };

  return (
    <div className="glass space-y-4 rounded-3xl p-5">
      <div>
        <h3 className="font-display text-xl font-bold text-foreground">
          Record Your Voice
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Save your own voice phrases and play them anytime.
        </p>
      </div>

      <input
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder="Example: I need help"
        className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 font-display text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary/50"
      />

      {!recording ? (
        <button
          type="button"
          onClick={startRecording}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-primary px-4 py-3.5 font-display font-semibold text-primary-foreground shadow-[0_0_30px_hsl(226_100%_52%/0.35)] transition active:scale-[0.98]"
        >
          <Mic className="h-4 w-4" />
          Record My Voice
        </button>
      ) : (
        <button
          type="button"
          onClick={stopRecording}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500 px-4 py-3.5 font-display font-semibold text-white transition active:scale-[0.98]"
        >
          <Square className="h-4 w-4" />
          Stop Recording
        </button>
      )}

      <div className="space-y-2">
        {phrases.length === 0 ? (
          <p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-center text-sm text-muted-foreground">
            No voice phrases saved yet.
          </p>
        ) : (
          phrases.map((phrase) => (
            <div
              key={phrase.id}
              className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
            >
              <span className="font-display text-sm font-medium text-foreground">
                {phrase.label}
              </span>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => playVoicePhrase(phrase.audioBlob)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <Play className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(phrase.id)}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-red-500/15 text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}