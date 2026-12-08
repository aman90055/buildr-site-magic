import type { UIMessage } from "ai";
import { z } from "zod";
import { toast } from "sonner";

export type AssistantMessage = UIMessage;

export interface AssistantThread {
  id: string;
  title: string;
  updatedAt: number;
  messages: AssistantMessage[];
}

const storedThreadsSchema = z.array(z.object({
  id: z.string().uuid(), title: z.string(), updatedAt: z.number(),
  messages: z.array(z.object({
    id: z.string(), role: z.enum(["user", "assistant"]),
    parts: z.array(z.object({ type: z.literal("text"), text: z.string() })),
  })),
})).min(1);

const STORAGE_KEY = "docunova_assistant_threads_v1";

export const getMessageText = (msg: AssistantMessage): string =>
  msg.parts
    .filter((p) => p.type === "text")
    .flatMap((p) => p.type === "text" ? [p.text] : [])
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
    toast.error("Chat history could not be saved in this browser. Download or copy anything you need before leaving.");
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
      const parsed = storedThreadsSchema.safeParse(JSON.parse(raw));
      if (parsed.success) return parsed.data;
    }
  } catch {
    // Fall through to fresh initial thread.
  }
  const initial = [createAssistantThread()];
  saveAssistantThreads(initial);
  return initial;
};

