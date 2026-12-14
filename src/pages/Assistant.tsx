import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";
import AssistantChatWindow from "@/components/AssistantChatWindow";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { PanelLeft, Plus, Trash2 } from "lucide-react";
import docunovaLogo from "@/assets/docunova-logo.asset.json";
import {
  createAssistantThread,
  deriveThreadTitle,
  getMessageText,
  loadOrInitAssistantThreads,
  saveAssistantThreads,
  type AssistantMessage,
  type AssistantThread,
} from "@/lib/assistantThreads";

const Assistant = () => {
  const { threadId } = useParams<{ threadId?: string }>();
  const navigate = useNavigate();
  const [mobileListOpen, setMobileListOpen] = useState(false);

  const [threads, setThreads] = useState<AssistantThread[]>(() => loadOrInitAssistantThreads());

  const activeThread = threadId ? threads.find((t) => t.id === threadId) : undefined;

  useEffect(() => {
    if (!threadId && threads[0]) {
      navigate(`/assistant/${threads[0].id}`, { replace: true });
    } else if (threadId && !activeThread && threads[0]) {
      navigate(`/assistant/${threads[0].id}`, { replace: true });
    }
  }, [threadId, activeThread, threads, navigate]);

  const handleNewThread = () => {
    const next = createAssistantThread();
    setThreads((prev) => {
      const updated = [next, ...prev];
      saveAssistantThreads(updated);
      return updated;
    });
    setMobileListOpen(false);
    navigate(`/assistant/${next.id}`);
  };

  const handleSelectThread = (id: string) => {
    setMobileListOpen(false);
    navigate(`/assistant/${id}`);
  };

  const handleDeleteThread = (id: string) => {
    const remaining = threads.filter((t) => t.id !== id);
    const next = remaining.length ? remaining : [createAssistantThread()];
    saveAssistantThreads(next);
    setThreads(next);
    if (id === activeThread?.id && next[0]) {
      navigate(`/assistant/${next[0].id}`, { replace: true });
    }
  };

  const handleUpdateMessages = useCallback((id: string, nextMessages: AssistantMessage[]) => {
    setThreads((prev) => {
      const updated = prev.map((t) => {
        if (t.id !== id) return t;
        const firstUser = nextMessages.find((m) => m.role === "user");
        return {
          ...t,
          title: firstUser ? deriveThreadTitle(getMessageText(firstUser)) : t.title,
          updatedAt: Date.now(),
          messages: nextMessages,
        };
      });
      saveAssistantThreads(updated);
      return updated;
    });
  }, []);

  const renderThreadList = () => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 p-3 border-b border-border">
        <div className="flex items-center gap-2 min-w-0">
          <img src={docunovaLogo.url} alt="" className="w-6 h-6 rounded-md object-contain" />
          <span className="font-semibold text-sm truncate">Chats</span>
        </div>
        <Button size="sm" variant="outline" onClick={handleNewThread} className="gap-1.5">
          <Plus className="h-4 w-4" />
          New chat
        </Button>
      </div>
      <nav aria-label="Conversation threads" className="flex-1 overflow-y-auto p-2 space-y-1">
        {threads.map((t) => {
          const isActive = t.id === activeThread?.id;
          return (
            <div
              key={t.id}
              className={`flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                isActive ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted/50"
              }`}
            >
              <Button
                variant="ghost"
                type="button"
                onClick={() => handleSelectThread(t.id)}
                className="flex-1 min-w-0 justify-start truncate text-left py-1 px-1"
              >
                {t.title}
              </Button>
              <Button
                variant="ghost"
                size="icon-sm"
                type="button"
                onClick={() => handleDeleteThread(t.id)}
                aria-label={`Delete ${t.title}`}
                className="shrink-0 rounded-md p-1 text-muted-foreground hover:text-destructive hover:bg-background transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          );
        })}
      </nav>
      <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
        Saved in this browser only.
      </p>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>AI Assistant — Docunova</title>
        <meta name="robots" content="noindex,follow" />
        <meta
          name="description"
          content="Ask the Docunova AI Assistant about PDF, image, OCR, and conversion tools, file privacy, and workflows."
        />
      </Helmet>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 pt-28 flex min-h-[calc(100dvh-7rem)]">
          <aside className="hidden md:flex w-72 shrink-0 flex-col border-r border-border bg-card/40">
            {renderThreadList()}
          </aside>

          <section className="flex-1 flex flex-col min-w-0 h-[calc(100dvh-7rem)]">
            <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5 md:hidden">
              <Sheet open={mobileListOpen} onOpenChange={setMobileListOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <PanelLeft className="h-4 w-4" />
                    Chats ({threads.length})
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 p-0">
                  <SheetHeader className="sr-only">
                    <SheetTitle>Conversation threads</SheetTitle>
                  </SheetHeader>
                  {renderThreadList()}
                </SheetContent>
              </Sheet>
              <Button variant="ghost" size="sm" onClick={handleNewThread} className="gap-1">
                <Plus className="h-4 w-4" />
                New chat
              </Button>
            </div>

            {activeThread && (
              <AssistantChatWindow
                key={activeThread.id}
                thread={activeThread}
                onUpdateMessages={handleUpdateMessages}
              />
            )}
          </section>
        </main>
      </div>
    </>
  );
};

export default Assistant;