import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export type AiRole = "user" | "assistant" | "system";

export interface AiConversation {
  id: string;
  user_id: string;
  title: string;
  bookmarked: boolean;
  created_at: string;
  updated_at: string;
}

export interface AiMessage {
  id: string;
  conversation_id: string;
  user_id: string;
  role: AiRole;
  content: string;
  created_at: string;
}

// ---------- Conversations ----------
export function useConversations() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["ai_conversations", user?.id],
    enabled: !!user,
    queryFn: async (): Promise<AiConversation[]> => {
      const { data, error } = await supabase
        .from("ai_conversations")
        .select("*")
        .order("updated_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as AiConversation[];
    },
  });
}

export function useCreateConversation() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (title: string): Promise<AiConversation> => {
      const { data, error } = await supabase
        .from("ai_conversations")
        .insert({ user_id: user!.id, title: title.slice(0, 80) || "New conversation" })
        .select("*")
        .single();
      if (error) throw error;
      return data as AiConversation;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ai_conversations"] }),
  });
}

export function useRenameConversation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, title }: { id: string; title: string }) => {
      const { error } = await supabase
        .from("ai_conversations")
        .update({ title: title.slice(0, 80) })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ai_conversations"] }),
  });
}

export function useToggleConversationBookmark() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, bookmarked }: { id: string; bookmarked: boolean }) => {
      const { error } = await supabase
        .from("ai_conversations")
        .update({ bookmarked })
        .eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ai_conversations"] }),
  });
}

export function useDeleteConversation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("ai_conversations").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ai_conversations"] }),
  });
}

// ---------- Messages ----------
export function useMessages(conversationId: string | undefined) {
  return useQuery({
    queryKey: ["ai_messages", conversationId],
    enabled: !!conversationId,
    queryFn: async (): Promise<AiMessage[]> => {
      const { data, error } = await supabase
        .from("ai_messages")
        .select("*")
        .eq("conversation_id", conversationId!)
        .order("created_at", { ascending: true });
      if (error) throw error;
      return (data ?? []) as AiMessage[];
    },
  });
}

export async function insertMessage(params: {
  conversationId: string;
  userId: string;
  role: AiRole;
  content: string;
}): Promise<AiMessage> {
  const { data, error } = await supabase
    .from("ai_messages")
    .insert({
      conversation_id: params.conversationId,
      user_id: params.userId,
      role: params.role,
      content: params.content,
    })
    .select("*")
    .single();
  if (error) throw error;
  return data as AiMessage;
}

// ---------- Streaming ----------
export async function streamAiReply(
  history: { role: AiRole; content: string }[],
  onChunk: (delta: string) => void,
  signal?: AbortSignal,
  memory?: unknown,
): Promise<string> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: history, memory }),
    signal,
  });

  if (!res.ok) {
    if (res.status === 429) throw new Error("Too many requests — please slow down and try again in a moment.");
    if (res.status === 402) throw new Error("AI credits exhausted for this workspace. Please add credits and try again.");
    const text = await res.text().catch(() => "");
    throw new Error(text || `AI request failed (${res.status})`);
  }
  if (!res.body) throw new Error("No response stream from AI.");

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let full = "";
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    if (chunk) {
      full += chunk;
      onChunk(chunk);
    }
  }
  return full;
}
