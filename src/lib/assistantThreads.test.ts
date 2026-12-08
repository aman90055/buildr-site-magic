import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  createAssistantThread,
  loadOrInitAssistantThreads,
  saveAssistantThreads,
} from "./assistantThreads";
import { AI_QUOTA_FUNCTIONS } from "../../supabase/functions/_shared/aiQuota";

vi.mock("sonner", () => ({ toast: { error: vi.fn() } }));

beforeEach(() => localStorage.clear());

describe("assistant browser history", () => {
  it("initializes only one thread even when loaded twice", () => {
    const first = loadOrInitAssistantThreads();
    const second = loadOrInitAssistantThreads();
    expect(second.map((t) => t.id)).toEqual(first.map((t) => t.id));
    expect(second).toHaveLength(1);
  });

  it("restores two threads with their own messages", () => {
    const first = createAssistantThread();
    const second = createAssistantThread();
    first.messages = [{ id: "first", role: "user", parts: [{ type: "text", text: "Merge my files" }] }];
    second.messages = [{ id: "second", role: "assistant", parts: [{ type: "text", text: "OCR sends images for recognition" }] }];
    saveAssistantThreads([first, second]);
    expect(loadOrInitAssistantThreads()).toEqual([first, second]);
  });

  it("recovers from malformed saved history without crashing", () => {
    localStorage.setItem("docunova_assistant_threads_v1", "[{\"id\": 3}]");
    const restored = loadOrInitAssistantThreads();
    expect(restored).toHaveLength(1);
    expect(restored[0].messages).toEqual([]);
    expect(typeof restored[0].id).toBe("string");
  });

  it("does not bring back a deleted thread on reload", () => {
    const first = createAssistantThread();
    const second = createAssistantThread();
    saveAssistantThreads([first, second]);
    saveAssistantThreads([second]);
    expect(loadOrInitAssistantThreads().map((t) => t.id)).toEqual([second.id]);
  });
});

describe("assistant AI usage", () => {
  it("includes app assistant requests in the shared daily allowance", () => {
    expect(AI_QUOTA_FUNCTIONS).toContain("app-assistant");
  });
});