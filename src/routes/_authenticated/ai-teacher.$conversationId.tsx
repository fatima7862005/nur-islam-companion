import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import {
  ArrowLeft, Send, Sparkles, Bookmark, Copy, Check, Share2,
  Mic, MicOff, Trash2, Loader2, Shield, Pencil, BookOpen, Languages, Volume2, VolumeX,
} from "lucide-react";
import { useVoiceInput } from "@/hooks/useVoiceInput";
import { useSpeak, detectLang, type SpeakLang } from "@/hooks/useSpeak";
import { SpeakControls } from "@/components/ai/SpeakControls";
import { useAuth } from "@/hooks/useAuth";
import {
  useMessages, useConversations, useToggleConversationBookmark,
  useDeleteConversation, useRenameConversation,
  insertMessage, streamAiReply,
  type AiMessage,
} from "@/lib/services/ai-chat";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Link as RouterLink } from "@tanstack/react-router";
import { useUserMemory, useSummarizeConversation, useLogEvent } from "@/hooks/useUserMemory";

export const Route = createFileRoute("/_authenticated/ai-teacher/$conversationId")({
  validateSearch: (s: Record<string, unknown>) => ({
    autosend: s.autosend === 1 || s.autosend === "1" ? 1 : undefined,
  }),
  head: () => ({ meta: [{ title: "Conversation — Nūr" }] }),
  component: ConversationPage,
});

const FOLLOWUP_PROMPTS = [
  "Can you simplify that further?",
  "Share a related verse or hadith.",
  "Give me a small daily practice based on this.",
  "What would a beginner misunderstand here?",
];

function ConversationPage() {
  const { conversationId } = Route.useParams();
  const { autosend } = Route.useSearch();
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: conversations } = useConversations();
  const conversation = useMemo(
    () => conversations?.find((c) => c.id === conversationId),
    [conversations, conversationId],
  );
  const { data: messages, isLoading } = useMessages(conversationId);

  const toggleBookmark = useToggleConversationBookmark();
  const deleteConv = useDeleteConversation();
  const renameConv = useRenameConversation();

  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [voiceLang, setVoiceLang] = useState<SpeakLang>("auto");
  const [autoplay, setAutoplay] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const lastAutoplayedRef = useRef<string | null>(null);

  const speech = useSpeak({ defaultLang: "auto" });

  // Auto-speak the latest assistant message when autoplay is on
  useEffect(() => {
    if (!autoplay || streaming !== null || !messages || messages.length === 0) return;
    const last = messages[messages.length - 1];
    if (last.role !== "assistant") return;
    if (lastAutoplayedRef.current === last.id) return;
    lastAutoplayedRef.current = last.id;
    speech.speak(last.id, last.content);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, autoplay, streaming]);

  // Stop any speech when navigating away
  useEffect(() => () => { speech.stop(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, streaming]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [conversationId, sending]);

  const autosendDoneRef = useRef(false);
  useEffect(() => {
    if (autosendDoneRef.current) return;
    if (!autosend || !user || !messages) return;
    if (messages.length === 1 && messages[0].role === "user") {
      autosendDoneRef.current = true;
      void runAiTurn(messages);
      navigate({
        to: "/ai-teacher/$conversationId",
        params: { conversationId },
        search: {},
        replace: true,
      });
    }
  }, [autosend, user, messages, conversationId]);

  const { data: memory } = useUserMemory();
  const summarize = useSummarizeConversation();
  const logEvt = useLogEvent();

  async function runAiTurn(allMessages: AiMessage[]) {
    if (!user) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setStreaming("");
    try {
      const history = allMessages.map((m) => ({ role: m.role, content: m.content }));
      let acc = "";
      await streamAiReply(
        history,
        (delta) => {
          acc += delta;
          setStreaming(acc);
        },
        controller.signal,
        memory
          ? {
              preferred_language: memory.preferred_language,
              learning_level: memory.learning_level,
              tone: memory.tone,
              favorite_topics: memory.favorite_topics,
              struggles: memory.struggles,
              summary: memory.summary,
            }
          : undefined,
      );
      if (!acc.trim()) throw new Error("The AI returned an empty response.");
      await insertMessage({
        conversationId,
        userId: user.id,
        role: "assistant",
        content: acc,
      });
      await queryClient.invalidateQueries({ queryKey: ["ai_messages", conversationId] });
      await queryClient.invalidateQueries({ queryKey: ["ai_conversations"] });

      // Fire-and-forget: update memory + activity log
      const turn = [
        ...history.filter((m) => m.role === "user" || m.role === "assistant"),
        { role: "assistant" as const, content: acc },
      ].slice(-8) as { role: "user" | "assistant"; content: string }[];
      void summarize(turn);
      void logEvt("ai_chat", { conversationId, chars: acc.length });
    } catch (err) {
      if ((err as Error)?.name === "AbortError") return;
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setStreaming(null);
    }
  }

  async function sendMessage(text: string) {
    if (!user) return;
    const value = text.trim();
    if (!value) return;
    setSending(true);
    setInput("");
    try {
      await insertMessage({
        conversationId,
        userId: user.id,
        role: "user",
        content: value,
      });
      const fresh = await queryClient.fetchQuery<AiMessage[]>({
        queryKey: ["ai_messages", conversationId],
      });
      await runAiTurn(fresh ?? []);
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Could not send your message.");
    } finally {
      setSending(false);
    }
  }

  function stopStream() {
    abortRef.current?.abort();
    setStreaming(null);
  }

  function copyMessage(m: AiMessage) {
    navigator.clipboard?.writeText(m.content).then(() => {
      setCopiedId(m.id);
      setTimeout(() => setCopiedId(null), 1500);
    });
  }

  function shareMessage(m: AiMessage) {
    const data = { title: "Nūr — AI Teacher", text: m.content };
    if (typeof navigator !== "undefined" && "share" in navigator) {
      (navigator as Navigator & { share: (d: ShareData) => Promise<void> })
        .share(data)
        .catch(() => copyMessage(m));
    } else {
      copyMessage(m);
      toast("Copied to clipboard.");
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-50" />

      <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-border bg-background/70 px-4 py-3 backdrop-blur-xl sm:px-6">
        <RouterLink
          to="/ai-teacher"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground"
          title="Back"
        >
          <ArrowLeft className="h-4 w-4" />
        </RouterLink>
        <div className="min-w-0 flex-1">
          {renaming ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (renameValue.trim()) {
                  renameConv.mutate(
                    { id: conversationId, title: renameValue.trim() },
                    { onSuccess: () => setRenaming(false) },
                  );
                } else setRenaming(false);
              }}
            >
              <input
                autoFocus
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                onBlur={() => setRenaming(false)}
                className="w-full rounded-md border border-border bg-background px-2 py-1 text-sm font-medium text-foreground focus:border-primary focus:outline-none"
              />
            </form>
          ) : (
            <button
              onClick={() => {
                setRenameValue(conversation?.title ?? "");
                setRenaming(true);
              }}
              className="group flex w-full items-center gap-1.5 truncate text-left"
              title="Rename"
            >
              <span className="truncate text-sm font-medium text-foreground">
                {conversation?.title ?? "Conversation"}
              </span>
              <Pencil className="h-3 w-3 shrink-0 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
            </button>
          )}
        </div>
        <LanguagePicker value={voiceLang} onChange={setVoiceLang} />
        <button
          title={autoplay ? "Autoplay on — assistant replies will be read aloud" : "Autoplay off"}
          onClick={() => {
            const next = !autoplay;
            setAutoplay(next);
            if (!next) speech.stop();
            toast(next ? "Autoplay enabled" : "Autoplay disabled");
          }}
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${
            autoplay ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"
          }`}
        >
          {autoplay ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
        {conversation && (
          <>
            <button
              title={conversation.bookmarked ? "Remove bookmark" : "Save"}
              onClick={() =>
                toggleBookmark.mutate({ id: conversation.id, bookmarked: !conversation.bookmarked })
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-gold"
            >
              <Bookmark
                className={`h-4 w-4 ${conversation.bookmarked ? "fill-gold text-gold" : ""}`}
              />
            </button>
            <button
              title="Delete conversation"
              onClick={() => {
                if (confirm("Delete this conversation?")) {
                  deleteConv.mutate(conversation.id, {
                    onSuccess: () => navigate({ to: "/ai-teacher" }),
                  });
                }
              }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </>
        )}
      </header>

      <div ref={scrollRef} className="relative flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6">
          {isLoading && (
            <div className="flex justify-center py-12 text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading conversation…
            </div>
          )}

          <div className="space-y-6">
            <AnimatePresence initial={false}>
              {(messages ?? []).map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className={m.role === "user" ? "flex justify-end" : "flex justify-start gap-3"}
                >
                  {m.role === "assistant" && <AssistantAvatar />}
                  <div className={m.role === "user" ? "max-w-[85%]" : "max-w-[85%] flex-1"}>
                    {m.role === "user" ? (
                      <div className="rounded-2xl rounded-tr-sm bg-gradient-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground shadow-glow">
                        {m.content}
                      </div>
                    ) : (
                      <>
                      <div className="group">
                        <div className="prose prose-sm prose-neutral max-w-none rounded-2xl rounded-tl-sm bg-card/70 px-4 py-3 text-foreground backdrop-blur-xl dark:prose-invert">
                          <ReactMarkdown>{m.content}</ReactMarkdown>
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1 px-1">
                          <SpeakControls
                            id={m.id}
                            text={m.content}
                            speakingId={speech.speakingId}
                            paused={speech.paused}
                            rate={speech.rate}
                            setRate={speech.setRate}
                            onSpeak={speech.speak}
                            onStop={speech.stop}
                            onReplay={speech.replay}
                            progress={speech.speakingId === m.id ? speech.progress : 0}
                            detectedLangLabel={detectLang(m.content).split("-")[0].toUpperCase()}
                          />
                          <div className="ml-1 flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
                          <button
                            onClick={() => copyMessage(m)}
                            className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-muted-foreground transition hover:bg-accent hover:text-foreground"
                          >
                            {copiedId === m.id ? (
                              <Check className="h-3 w-3 text-primary" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                            {copiedId === m.id ? "Copied" : "Copy"}
                          </button>
                          <button
                            onClick={() => shareMessage(m)}
                            className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs text-muted-foreground transition hover:bg-accent hover:text-foreground"
                          >
                            <Share2 className="h-3 w-3" /> Share
                          </button>
                          <span className="ml-auto text-[10px] text-muted-foreground/70">
                            {new Date(m.created_at).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                          </div>
                        </div>
                      </div>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {streaming !== null && (
              <div className="flex justify-start gap-3">
                <AssistantAvatar pulsing />
                <div className="max-w-[85%] flex-1">
                  <div className="prose prose-sm prose-neutral max-w-none rounded-2xl rounded-tl-sm bg-card/70 px-4 py-3 text-foreground backdrop-blur-xl dark:prose-invert">
                    {streaming ? (
                      <ReactMarkdown>{streaming}</ReactMarkdown>
                    ) : (
                      <TypingDots />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {messages && messages.length >= 2 && messages[messages.length - 1].role === "assistant" && streaming === null && (
            <div className="mt-6">
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Continue the reflection
              </p>
              <div className="flex flex-wrap gap-2">
                {FOLLOWUP_PROMPTS.map((p) => (
                  <button
                    key={p}
                    onClick={() => void sendMessage(p)}
                    disabled={sending || streaming !== null}
                    className="rounded-full border border-border bg-card/50 px-3 py-1.5 text-xs text-foreground backdrop-blur-xl transition hover:border-primary/40 hover:bg-card hover:text-primary disabled:opacity-60"
                  >
                    {p}
                  </button>
                ))}
                <Link
                  to="/learn"
                  className="inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 text-xs text-foreground transition hover:border-gold hover:bg-gold/20"
                >
                  <BookOpen className="h-3 w-3 text-gold" /> Explore related lessons
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="sticky bottom-0 z-30 border-t border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto max-w-3xl px-4 py-3 sm:px-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (streaming === null) void sendMessage(input);
            }}
            className="group relative rounded-3xl border border-border bg-card/80 p-1.5 shadow-elegant transition-all focus-within:border-primary/40 focus-within:shadow-glow"
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question, share a verse, or reflect…"
              rows={1}
              disabled={sending || streaming !== null}
              className="block max-h-40 w-full resize-none rounded-2xl bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none disabled:opacity-60"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  if (streaming === null) void sendMessage(input);
                }
              }}
            />
            <div className="flex items-center justify-between gap-2 px-2 pb-0.5">
              <VoiceButton
                disabled={sending || streaming !== null}
                lang={voiceLang === "auto" ? "en-US" : voiceLang}
                onText={(t) =>
                  setInput((prev) => (prev ? `${prev.trim()} ${t}` : t))
                }
              />
              {streaming !== null ? (
                <Button type="button" size="sm" variant="outline" onClick={stopStream} className="rounded-full">
                  Stop
                </Button>
              ) : (
                <Button
                  type="submit"
                  size="sm"
                  disabled={!input.trim() || sending}
                  className="rounded-full px-4"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send
                </Button>
              )}
            </div>
          </form>

          <p className="mt-2 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
            <Shield className="h-3 w-3" />
            Educational guidance — please consult a qualified scholar for rulings.
          </p>
        </div>
      </div>
    </div>
  );
}

function AssistantAvatar({ pulsing = false }: { pulsing?: boolean }) {
  return (
    <div
      className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow ${
        pulsing ? "animate-pulse" : ""
      }`}
    >
      <Sparkles className="h-4 w-4" />
    </div>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" />
    </span>
  );
}

function VoiceButton({
  disabled,
  onText,
  lang = "en-US",
}: {
  disabled?: boolean;
  onText: (text: string) => void;
  lang?: string;
}) {
  const { supported, listening, start, stop } = useVoiceInput({
    lang,
    onFinal: (t) => {
      if (t) onText(t);
    },
  });

  if (!supported) {
    return (
      <button
        type="button"
        title="Voice input is not supported in this browser"
        onClick={() =>
          toast("Voice input isn't supported here.", {
            description: "Try Chrome or Safari for voice mode.",
          })
        }
        className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground/50 transition hover:bg-accent"
      >
        <MicOff className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled={disabled}
      title={listening ? "Stop listening" : "Speak your question"}
      onClick={() => (listening ? stop() : start())}
      className={`relative inline-flex h-8 w-8 items-center justify-center rounded-full transition ${
        listening
          ? "bg-gradient-primary text-primary-foreground shadow-glow"
          : "text-muted-foreground hover:bg-accent hover:text-foreground"
      } disabled:opacity-50`}
    >
      {listening && (
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
      )}
      <Mic className="relative h-4 w-4" />
    </button>
  );
}

function LanguagePicker({
  value, onChange,
}: { value: SpeakLang; onChange: (l: SpeakLang) => void }) {
  const opts: { v: SpeakLang; label: string }[] = [
    { v: "auto", label: "Auto" },
    { v: "en-US", label: "EN" },
    { v: "hi-IN", label: "हि" },
    { v: "ur-PK", label: "اردو" },
    { v: "ar-SA", label: "ع" },
    { v: "bn-IN", label: "বাং" },
  ];
  return (
    <div className="inline-flex items-center gap-0.5 rounded-full border border-border bg-background/60 px-1 py-1 text-[11px]" title="Voice & response language">
      <Languages className="ml-1 h-3 w-3 text-muted-foreground" />
      {opts.map((o) => (
        <button
          key={o.v}
          onClick={() => onChange(o.v)}
          className={`rounded-full px-2 py-0.5 transition ${
            value === o.v ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
