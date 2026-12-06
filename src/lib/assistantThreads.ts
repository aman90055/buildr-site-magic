export interface AssistantTextPart {
  type: "text";
  text: string;
}

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  parts: AssistantTextPart[];
  createdAt: number;
}

export interface AssistantThread {
  id: string;
  title: string;
  updatedAt: number;
  messages: AssistantMessage[];
}

const STORAGE_KEY = "docunova_assistant_threads_v1";

export const getMessageText = (msg: AssistantMessage): string =>
  msg.parts
    .filter((p) => p.type === "text")
    .map((p) => p.text)
    .join("");

export const deriveThreadTitle = (text: string): string => {
  const clean = text.trim().replace(/\s+/g, " ");
  if (!clean) return "New conversation";
  return clean.length > 48 ? `${clean.slice(0, 48).trimEnd()}…` : clean;
};

export const createAssistantThread = (id?: string): AssistantThread => ({
  id: id ?? crypto.randomUUID(),
  title: "New conversation",
  updatedAt: Date.now(),
  messages: [],
});

export const saveAssistantThreads = (threads: AssistantThread[]): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
  } catch {
    // Ignore storage quota errors in restricted browsing modes.
  }
};

/**
 * Idempotent client-safe loader. Reads localStorage and creates one default
 * thread only when the stored array is empty, writing it in the same path so
 * React StrictMode never produces duplicate blank threads.
 */
export const loadOrInitAssistantThreads = (): AssistantThread[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed as AssistantThread[];
      }
    }
  } catch {
    // Fall through to fresh initial thread.
  }
  const initial = [createAssistantThread()];
  saveAssistantThreads(initial);
  return initial;
};

export async function streamAppAssistant(params: {
  messages: Array<{ role: "user" | "assistant"; content: string }>;
  signal?: AbortSignal;
  onDelta: (text: string) => void;
}): Promise<void> {
  const baseUrl = import.meta.env["VITE_SUPABASE_URL"];
  const anonKey = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!baseUrl || !anonKey) {
    throw new Error("Assistant service is not configured.");
  }

  const resp = await fetch(`${baseUrl}/functions/v1/app-assistant`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: anonKey,
      Authorization: `Bearer ${anonKey}`,
    },
    body: JSON.stringify({ messages: params.messages }),
    signal: params.signal,
  });

  if (!resp.ok) {
    let errMsg = `Assistant request failed (${resp.status}).`;
    try {
      const data = await resp.json();
      if (typeof data?.error === "string" && data.error) errMsg = data.error;
    } catch {
      // Use fallback message.
    }
    throw new Error(errMsg);
  }

  if (!resp.body) {
    throw new Error("Assistant stream ended unexpectedly.");
  }

  const reader = resp.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const frames = buffer.split("\n\n");
    buffer = frames.pop() ?? "";

    for (const frame of frames) {
      const line = frame.trim();
      if (!line.startsWith("data:")) continue;
      const jsonStr = line.slice(5).trim();
      if (!jsonStr) continue;
      const evt = JSON.parse(jsonStr) as { type?: string; text?: string; error?: string };
      if (evt.type === "delta" && typeof evt.text === "string") {
        params.onDelta(evt.text);
      } else if (evt.type === "error") {
        throw new Error(evt.error || "Assistant stream interrupted.");
      }
    }
  }
}