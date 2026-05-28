import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  getUserMemory,
  updateUserMemory,
  summarizeAndStoreConversation,
  logEvent,
  type UserMemory,
} from "@/lib/memory.functions";
import { useAuth } from "@/hooks/useAuth";

export function useUserMemory() {
  const { user } = useAuth();
  const fetchMemory = useServerFn(getUserMemory);
  return useQuery<UserMemory>({
    queryKey: ["user_memory", user?.id],
    enabled: !!user,
    staleTime: 1000 * 60 * 5,
    queryFn: () => fetchMemory(),
  });
}

type UpdateInput = {
  preferred_language?: string;
  learning_level?: "beginner" | "intermediate" | "advanced";
  tone?: "gentle" | "scholarly" | "concise";
  last_surah_id?: number;
  last_ayah?: number;
  playback_speed?: number;
  preferred_reciter?: string;
  add_favorite_topic?: string;
  add_struggle?: string;
};

export function useUpdateUserMemory() {
  const qc = useQueryClient();
  const fn = useServerFn(updateUserMemory);
  return useMutation({
    mutationFn: (data: UpdateInput) => fn({ data }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["user_memory"] }),
  });
}

export function useLogEvent() {
  const fn = useServerFn(logEvent);
  return (kind: string, payload?: Record<string, unknown>) =>
    fn({ data: { kind, payload } }).catch(() => undefined);
}

export function useSummarizeConversation() {
  const fn = useServerFn(summarizeAndStoreConversation);
  const qc = useQueryClient();
  return (messages: { role: "user" | "assistant"; content: string }[]) =>
    fn({ data: { messages } })
      .then(() => qc.invalidateQueries({ queryKey: ["user_memory"] }))
      .catch(() => undefined);
}
