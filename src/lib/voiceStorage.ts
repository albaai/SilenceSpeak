export type VoicePhrase = {
  id: string;
  label: string;
  audioBlob: Blob;
  createdAt: number;
};

const DB_NAME = "SilenceSpeakVoiceDB";
const STORE_NAME = "voice_phrases";

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveVoicePhrase(phrase: VoicePhrase): Promise<void> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(phrase);

    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getVoicePhrases(): Promise<VoicePhrase[]> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const request = tx.objectStore(STORE_NAME).getAll();

    request.onsuccess = () => {
      const phrases = request.result.sort(
        (a, b) => b.createdAt - a.createdAt
      );
      resolve(phrases);
    };

    request.onerror = () => reject(request.error);
  });
}

export async function deleteVoicePhrase(id: string): Promise<void> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);

    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function playVoicePhrase(audioBlob: Blob): void {
  const audioUrl = URL.createObjectURL(audioBlob);
  const audio = new Audio(audioUrl);

  audio.play();

  audio.onended = () => {
    URL.revokeObjectURL(audioUrl);
  };
}