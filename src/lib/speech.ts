// Lightweight Web Speech API wrapper
export type Lang = 'en' | 'sq' | 'mk' | 'tr';
export type VoiceGender = 'male' | 'female';

const LANG_MAP: Record<Lang, string[]> = {
  en: ['en-US', 'en-GB', 'en'],
  sq: ['sq-AL', 'sq'],
  mk: ['mk-MK', 'mk'],
  tr: ['tr-TR', 'tr'],
};

export const LANG_LABEL: Record<Lang, string> = {
  en: 'English',
  sq: 'Albanian',
  mk: 'Macedonian',
  tr: 'Turkish',
};

export function getVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices();
}

function pickVoice(lang: Lang, gender: VoiceGender): SpeechSynthesisVoice | undefined {
  const voices = getVoices();
  const targets = LANG_MAP[lang];
  const matches = voices.filter(v =>
    targets.some(t => v.lang.toLowerCase().startsWith(t.toLowerCase()))
  );
  if (matches.length === 0) return voices.find(v => v.default) || voices[0];

  // Heuristic: voice names often hint gender
  const femaleHints = ['female', 'woman', 'samantha', 'victoria', 'karen', 'tessa', 'fiona', 'zira', 'eva', 'amelia', 'aria'];
  const maleHints = ['male', 'man', 'daniel', 'alex', 'fred', 'david', 'mark', 'george', 'oliver', 'tom'];
  const hints = gender === 'female' ? femaleHints : maleHints;
  const byHint = matches.find(v => hints.some(h => v.name.toLowerCase().includes(h)));
  return byHint || matches[0];
}

export function speak(text: string, lang: Lang = 'en', gender: VoiceGender = 'female') {
  if (!text.trim()) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported');
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(lang, gender);
  if (voice) {
    utter.voice = voice;
    utter.lang = voice.lang;
  } else {
    utter.lang = LANG_MAP[lang][0];
  }
  utter.pitch = gender === 'female' ? 1.05 : 0.92;
  utter.rate = 0.98;
  utter.volume = 1;
  window.speechSynthesis.speak(utter);
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

// Some browsers populate voices async — preload
export function preloadVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// Simple alarm tone using WebAudio
export function playAlarm(durationMs = 3000) {
  try {
    const Ctx = (window.AudioContext || (window as any).webkitAudioContext);
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = 880;
    gain.gain.value = 0.18;
    osc.connect(gain).connect(ctx.destination);
    osc.start();

    let high = true;
    const interval = setInterval(() => {
      high = !high;
      osc.frequency.value = high ? 880 : 660;
    }, 250);

    setTimeout(() => {
      clearInterval(interval);
      osc.stop();
      ctx.close();
    }, durationMs);
  } catch (e) {
    console.warn('Alarm failed', e);
  }
}
