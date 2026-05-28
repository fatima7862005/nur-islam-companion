import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export interface AiRecommendation {
  title: string;
  why: string;
  prompt: string;
  icon: "book" | "heart" | "moon" | "sparkles" | "compass";
}

const InputSchema = z.object({
  level: z.enum(["beginner", "intermediate", "advanced"]).default("beginner"),
  goals: z.array(z.string()).transform((a) => a.slice(0, 8)).default([]),
  recentTopics: z.array(z.string()).transform((a) => a.slice(0, 6)).default([]),
});

const SYSTEM = `You are Nūr, a calm Islamic learning guide.
Generate 3 short, personalized learning recommendations for the user.
Return STRICT JSON only, matching this TypeScript type:

{ "recommendations": Array<{
    "title": string,        // <= 48 chars, warm and inviting
    "why": string,          // 1 sentence, <= 110 chars, gentle and motivating
    "prompt": string,       // a great first question or task they can send to the AI teacher
    "icon": "book" | "heart" | "moon" | "sparkles" | "compass"
}> }

Rules:
- Respect the user's level: don't overwhelm beginners.
- Vary the icons and themes (Qur'an, Salah, character, habits, reflection).
- Never recommend fatwa-level rulings.
- No markdown, no commentary, JSON only.`;

const FALLBACK: AiRecommendation[] = [
  { title: "Reflect on Surah Al-Fātiḥah", why: "The chapter you recite in every prayer — start with its meaning.", prompt: "Explain the meaning of Surah Al-Fātiḥah verse by verse.", icon: "book" },
  { title: "Build a calm Salah routine", why: "Small focus practices help your prayer feel present.", prompt: "Give me 3 small practices to improve khushūʿ in my Salah.", icon: "moon" },
  { title: "A gentle daily dhikr", why: "A short morning routine to anchor your heart.", prompt: "Share a beginner-friendly morning dhikr routine I can do in 5 minutes.", icon: "sparkles" },
];

export const getAiRecommendations = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => InputSchema.parse(input ?? {}))
  .handler(async ({ data }): Promise<{ recommendations: AiRecommendation[] }> => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) return { recommendations: FALLBACK };

    const userContext = [
      `Level: ${data.level}`,
      data.goals.length ? `Goals: ${data.goals.join(", ")}` : "Goals: not specified",
      data.recentTopics.length ? `Recent topics: ${data.recentTopics.join(", ")}` : "Recent topics: none",
    ].join("\n");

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
            { role: "system", content: SYSTEM },
            { role: "user", content: userContext },
          ],
        }),
      });

      if (!res.ok) return { recommendations: FALLBACK };
      const json = (await res.json()) as {
        choices?: { message?: { content?: string } }[];
      };
      const content = json.choices?.[0]?.message?.content ?? "";
      const parsed = JSON.parse(content) as { recommendations?: unknown };
      if (!Array.isArray(parsed.recommendations)) return { recommendations: FALLBACK };

      const clean = parsed.recommendations
        .slice(0, 3)
        .map((r): AiRecommendation | null => {
          if (!r || typeof r !== "object") return null;
          const rec = r as Record<string, unknown>;
          const title = typeof rec.title === "string" ? rec.title.slice(0, 80) : "";
          const why = typeof rec.why === "string" ? rec.why.slice(0, 160) : "";
          const prompt = typeof rec.prompt === "string" ? rec.prompt.slice(0, 400) : "";
          const icon = (["book", "heart", "moon", "sparkles", "compass"] as const).includes(
            rec.icon as AiRecommendation["icon"],
          )
            ? (rec.icon as AiRecommendation["icon"])
            : "sparkles";
          if (!title || !prompt) return null;
          return { title, why, prompt, icon };
        })
        .filter((r): r is AiRecommendation => r !== null);

      return { recommendations: clean.length ? clean : FALLBACK };
    } catch {
      return { recommendations: FALLBACK };
    }
  });
