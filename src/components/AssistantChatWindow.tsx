import { useEffect, useRef, useState } from "react";
import type { ChatStatus } from "ai";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
  type PromptInputMessage,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { AlertCircle } from "lucide-react";
import docunovaLogo from "@/assets/logo.png";
import {
  getMessageText,
  streamAppAssistant,
  type AssistantMessage,
  type AssistantThread,
} from "@/lib/assistantThreads";

const STARTER_QUESTIONS = [
  "Which tool should I use to merge and compress PDFs?",
  "Are my files uploaded to a server when I use Docunova?",
  "How does PDF to Word work on scanned PDFs?",
  "What is the difference between Edit PDF, PDF Filler, and Redact PDF?",
];

interface AssistantChatWindowProps {
  thread: AssistantThread;
  onUpdateMessages: (threadId: string, messages: AssistantMessage[]) => void;
}

const AssistantChatWindow = ({ thread, onUpdateMessages }: AssistantChatWindowProps) => {
  const [messages, setMessages] = useState<AssistantMessage[]>(thread.messages);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const focusInput = () => {
    requestAnimationFrame(() => textareaRef.current?.focus());
  };

  useEffect(() => {
    focusInput();
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sendPrompt = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || status === "submitted" || status === "streaming") return;

    setError(null);
    const userMsg: AssistantMessage = {
      id: crypto.randomUUID(),
      role: "user",
      parts: [{ type: "text", text }],
      createdAt: Date.now(),
    };
    const nextWithUser = [...messages, userMsg];
    setMessages(nextWithUser);
    onUpdateMessages(thread.id, nextWithUser);
    setDraft("");
    setStatus("submitted");
    focusInput();

    const controller = new AbortController();
    abortRef.current = controller;

    const assistantId = crypto.randomUUID();
    let accumulated = "";
    let streamingStarted = false;

    try {
      await streamAppAssistant({
        messages: nextWithUser.map((m) => ({ role: m.role, content: getMessageText(m) })),
        signal: controller.signal,
        onDelta: (chunk) => {
          accumulated += chunk;
          if (!streamingStarted) {
            streamingStarted = true;
            setStatus("streaming");
          }
          const assistantMsg: AssistantMessage = {
            id: assistantId,
            role: "assistant",
            parts: [{ type: "text", text: accumulated }],
            createdAt: Date.now(),
          };
          setMessages([...nextWithUser, assistantMsg]);
        },
      });

      if (accumulated.trim()) {
        const finalAssistant: AssistantMessage = {
          id: assistantId,
          role: "assistant",
          parts: [{ type: "text", text: accumulated }],
          createdAt: Date.now(),
        };
        const completed = [...nextWithUser, finalAssistant];
        setMessages(completed);
        onUpdateMessages(thread.id, completed);
      }
      setStatus("ready");
    } catch (err) {
      if (controller.signal.aborted) {
        if (accumulated.trim()) {
          const partial: AssistantMessage = {
            id: assistantId,
            role: "assistant",
            parts: [{ type: "text", text: accumulated }],
            createdAt: Date.now(),
          };
          const withPartial = [...nextWithUser, partial];
          setMessages(withPartial);
          onUpdateMessages(thread.id, withPartial);
        }
        setStatus("ready");
      } else {
        setError(err instanceof Error ? err.message : "Could not get a response.");
        setStatus("error");
      }
    } finally {
      abortRef.current = null;
      focusInput();
    }
  };

  const handleSubmit = (message: PromptInputMessage) => {
    void sendPrompt(message.text);
  };

  const handleStop = () => {
    abortRef.current?.abort();
  };

  const isBusy = status === "submitted" || status === "streaming";

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <Conversation className="flex-1 min-h-0">
        <ConversationContent className="mx-auto w-full max-w-3xl px-4 py-6 gap-6">
          {messages.length === 0 ? (
            <div className="py-10 text-center space-y-6">
              <img
                src={docunovaLogo}
                alt="Docunova Assistant"
                className="w-14 h-14 mx-auto rounded-2xl object-contain border border-border bg-background p-1.5"
              />
              <div className="space-y-2">
                <h1 className="text-2xl font-display font-bold text-foreground">
                  Docunova Assistant
                </h1>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Ask about any PDF, image, OCR, or conversion tool, how files are processed, or which tool fits your task.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5 max-w-2xl mx-auto text-left">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void sendPrompt(q)}
                    className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground hover:bg-muted/60 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <Message key={msg.id} from={msg.role}>
                <MessageContent
                  className={
                    msg.role === "user"
                      ? "group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground"
                      : "bg-transparent px-0 py-0 text-foreground"
                  }
                >
                  {msg.parts.map((part, idx) =>
                    part.type === "text" ? (
                      msg.role === "assistant" ? (
                        <MessageResponse key={idx}>{part.text}</MessageResponse>
                      ) : (
                        <p key={idx} className="whitespace-pre-wrap leading-relaxed">
                          {part.text}
                        </p>
                      )
                    ) : null
                  )}
                </MessageContent>
              </Message>
            ))
          )}

          {status === "submitted" && (
            <Message from="assistant">
              <MessageContent className="bg-transparent px-0 py-0">
                <Shimmer className="text-sm">Thinking...</Shimmer>
              </MessageContent>
            </Message>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="border-t border-border bg-background/95 px-4 py-3">
        <div className="mx-auto w-full max-w-3xl">
          <PromptInput onSubmit={handleSubmit}>
            <PromptInputTextarea
              ref={textareaRef}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask anything about Docunova tools, privacy, or workflows..."
              disabled={status === "submitted"}
            />
            <PromptInputFooter className="justify-end">
              <PromptInputSubmit
                status={status}
                disabled={!isBusy && !draft.trim()}
                onStop={handleStop}
              />
            </PromptInputFooter>
          </PromptInput>
        </div>
      </div>
    </div>
  );
};

export default AssistantChatWindow;