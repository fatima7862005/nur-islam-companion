import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export interface UserMemory {
  user_id: string;
  preferred_language: string;
  learning_level: string;
  tone: string;
  favorite_topics: string[];
  struggles: string[];
  summary: string;
  last_surah_id: number | null;
  last_ayah: number | null;
  playback_speed: number;
  preferred_reciter: string | null;
  last_path_id: string | null;
  last_lesson_id: string | null;
  last_lesson_position_seconds: number;
  updated_at: string;
}

const EMPTY: Omit<UserMemory, "user_id" | "updated_at"> = {
  preferred_language: "auto",
  learning_level: "beginner",
  tone: "gentle",
  favorite_topics: [],
  struggles: [],
  summary: "",
  last_surah_id: null,
  last_ayah: null,
  playback_speed: 1.0,
  preferred_reciter: null,
  last_path_id: null,
  last_lesson_id: null,
  last_lesson_position_seconds: 0,
};

export const getUserMemory = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<UserMemory> => {
    const { supabase, userId } = context as { supabase: any; userId: string };
    const { data } = await supabase
      .from("user_memory")
      .select("*")
      .eq("user_id", userId)
      .maybeSingle();
    if (data) return data as UserMemory;
    const row = { user_id: userId, ...EMPTY };
    await supabase.from("user_memory").insert(row);
    return { ...row, updated_at: new Date().toISOString() } as UserMemory;
  });

const UpdateSchema = z.object({
  preferred_language: z.string().max(20).optional(),
  learning_level: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  tone: z.enum(["gentle", "scholarly", "concise"]).optional(),
  last_surah_id: z.number().int().min(1).max(114).optional(),
  last_ayah: z.number().int().min(1).max(300).optional(),
  playback_speed: z.number().min(0.5).max(2).optional(),
  preferred_reciter: z.string().max(80).optional(),
  last_path_id: z.string().uuid().optional(),
  last_lesson_id: z.string().uuid().optional(),
  last_lesson_position_seconds: z.number().min(0).max(36000).optional(),
  add_favorite_topic: z.string().max(60).optional(),
  add_struggle: z.string().max(60).optional(),
});

export const updateUserMemory = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => UpdateSchema.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context as { supabase: any; userId: string };
    const { data: current } = await supabase
      .from("user_memory")
      .select("favorite_topics, struggles")
      .eq("user_id", userId)
      .maybeSingle();

    const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    for (const k of [
      "preferred_language", "learning_level", "tone",
      "last_surah_id", "last_ayah", "playback_speed", "preferred_reciter",
    ] as const) {
      if (data[k] !== undefined) patch[k] = data[k];
    }
    const favs = new Set<string>(current?.favorite_topics ?? []);
    if (data.add_favorite_topic) favs.add(data.add_favorite_topic);
    if (favs.size) patch.favorite_topics = Array.from(favs).slice(-12);

    const strugs = new Set<string>(current?.struggles ?? []);
    if (data.add_struggle) strugs.add(data.add_struggle);
    if (strugs.size) patch.struggles = Array.from(strugs).slice(-12);

    const { error } = await supabase
      .from("user_memory")
      .upsert({ user_id: userId, ...patch });
    if (error) throw new Error(error.message);
    return { ok: true };
  });

const LogEventSchema = z.object({
  kind: z.string().min(1).max(40),
  payload: z.record(z.string(), z.unknown()).optional(),
});

export const logEvent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => LogEventSchema.parse(d))
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context as { supabase: any; userId: string };
    await supabase.from("user_events").insert({
      user_id: userId,
      kind: data.kind,
      payload: data.payload ?? {},
    });
    return { ok: true };
  });

// Summarize the latest conversation turn and merge into memory.
const SummarizeSchema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string() }))
    .min(1)
    .max(20),
});

export const summarizeAndStoreConversation = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => SummarizeSchema.parse(d))
  .handler(async ({ data, context }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) return { ok: false };
    const { supabase, userId } = context as { supabase: any; userId: string };

    const { data: current } = await supabase
      .from("user_memory")
      .select("summary, favorite_topics, struggles, preferred_language")
      .eq("user_id", userId)
      .maybeSingle();

    const transcript = data.messages
      .slice(-8)
      .map((m) => `${m.role.toUpperCase()}: ${m.content.slice(0, 1200)}`)
      .join("\n\n");

    const sys = `You maintain a private memory profile of an Islamic-learning student.
Given the prior summary and the latest conversation, output STRICT JSON:
{
  "summary": string,            // <= 600 chars, rolling 3rd-person summary of what the student cares about, has learned, and is working on. Keep prior facts that still matter.
  "new_topics": string[],       // up to 4 new short topic tags (e.g. "tafsir-fatiha", "wudu", "patience")
  "new_struggles": string[],    // up to 3 short struggles if any (e.g. "fajr consistency", "arabic pronunciation"). Empty if none clearly stated.
  "language": string             // ISO-ish: "en","hi","ur","ar","bn","ml" or "auto"
}
No markdown, JSON only.`;

    const usr = `Prior summary: ${current?.summary || "(none)"}\nExisting topics: ${(current?.favorite_topics ?? []).join(", ") || "(none)"}\nExisting struggles: ${(current?.struggles ?? []).join(", ") || "(none)"}\n\nLatest conversation:\n${transcript}`;

    try {
      const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: sys },
            { role: "user", content: usr },
          ],
        }),
      });
      if (!res.ok) return { ok: false };
      const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const content = json.choices?.[0]?.message?.content ?? "{}";
      const parsed = JSON.parse(content) as {
        summary?: string;
        new_topics?: string[];
        new_struggles?: string[];
        language?: string;
      };

      const topics = new Set<string>(current?.favorite_topics ?? []);
      (parsed.new_topics ?? []).slice(0, 4).forEach((t) => {
        if (typeof t === "string" && t.length <= 60) topics.add(t.toLowerCase());
      });
      const strugs = new Set<string>(current?.struggles ?? []);
      (parsed.new_struggles ?? []).slice(0, 3).forEach((t) => {
        if (typeof t === "string" && t.length <= 60) strugs.add(t.toLowerCase());
      });

      const patch: Record<string, unknown> = {
        user_id: userId,
        summary: (parsed.summary ?? current?.summary ?? "").slice(0, 800),
        favorite_topics: Array.from(topics).slice(-12),
        struggles: Array.from(strugs).slice(-12),
        updated_at: new Date().toISOString(),
      };
      if (parsed.language && parsed.language !== current?.preferred_language) {
        patch.preferred_language = parsed.language.slice(0, 12);
      }
      await supabase.from("user_memory").upsert(patch);
      return { ok: true };
    } catch {
      return { ok: false };
    }
  });
