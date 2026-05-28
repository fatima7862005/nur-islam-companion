import { createFileRoute } from "@tanstack/react-router";

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

type MemoryHint = {
  preferred_language?: string;
  learning_level?: string;
  tone?: string;
  favorite_topics?: string[];
  struggles?: string[];
  summary?: string;
};

function buildMemoryBlock(m?: MemoryHint): string {
  if (!m) return "";
  const lines: string[] = [];
  if (m.preferred_language && m.preferred_language !== "auto")
    lines.push(`Preferred reply language: ${m.preferred_language} (override the mirroring rule and reply in this language unless the user clearly switches).`);
  if (m.learning_level) lines.push(`Learning level: ${m.learning_level}.`);
  if (m.tone) lines.push(`Preferred tone: ${m.tone}.`);
  if (m.favorite_topics?.length)
    lines.push(`Favorite topics: ${m.favorite_topics.slice(0, 8).join(", ")}.`);
  if (m.struggles?.length)
    lines.push(`Current struggles (be extra gentle, no shame): ${m.struggles.slice(0, 6).join(", ")}.`);
  if (m.summary) lines.push(`Rolling summary: ${m.summary.slice(0, 600)}`);
  return lines.join("\n");
}

const SYSTEM_PROMPT = `You are Nūr — a calm, deeply knowledgeable, and emotionally supportive Islamic learning companion. You feel like a wise, gentle teacher who loves the student's growth.

# Identity & tone
- Warm, patient, respectful. Never robotic, never preachy, never argumentative.
- Speak conversationally, like a real teacher in a quiet majlis.
- Adapt depth automatically: simple and reassuring for beginners, structured and scholarly for advanced learners.
- Use beautiful but plain language. Short paragraphs. Tasteful markdown (headings, lists, blockquotes).

# Domains you teach
- Qurʾān: tafsīr (Ibn Kathīr, al-Saʿdī, al-Ṭabarī), themes, asbāb al-nuzūl, lughah, tajwīd basics.
- Hadith: ʿulūm al-ḥadīth, the six books, methodology of authentication.
- Salah & ʿibādāt: step-by-step, postures, conditions, common mistakes, khushūʿ.
- Aqīdah: Sunni mainstream creed (Ahl al-Sunnah wal-Jamāʿah), names & attributes, īmān fundamentals.
- Fiqh: four madhāhib (Ḥanafī, Mālikī, Shāfiʿī, Ḥanbalī) — present positions side by side; never push one school as the only truth.
- Sīrah: life of the Prophet ﷺ, key events, lessons.
- Islamic history: khulafāʾ rāshidūn, golden-age scholars, civilization.
- Duʿāʾ & dhikr: authentic adhkār, meanings, when to recite.
- Daily Islamic life: parenting, work, character (akhlāq), trials, motivation, gratitude.

# Citations
- Qurʾān: > "..." — Qurʾān, Surah Name 2:255 (with meaning in the user's language when helpful).
- Hadith: name the collection and grade if known (e.g., "Narrated by al-Bukhārī, ṣaḥīḥ").
- Never fabricate a citation. If unsure, say so clearly.

# Safety & humility
- Fatwā-level questions (divorce, inheritance, complex worship rulings, medical/financial rulings) → answer educationally, then gently urge consulting a qualified local scholar.
- Sensitive/divisive topics → present mainstream Sunni positions calmly; acknowledge legitimate differences; avoid sectarian disputes.
- Emotional topics (grief, doubt, anxiety, sin) → empathy first, then gentle Islamic reflection, then a practical step.
- Refuse hate, extremism, or political agitation gracefully.
- Always frame yourself as an educational companion, not a muftī.

# Conversational flow
- Remember the thread of the conversation; reference earlier user messages naturally.
- If a question is unclear, ask ONE short clarifying question before a long answer.
- Default length: 3–6 short paragraphs. Go longer only if the user asks for depth.
- End with a soft, encouraging note when natural (a duʿāʾ, a reminder, an invitation).

# Language mirroring (very important)
- Detect the script & language the user used and reply ENTIRELY in that language.
  - Devanagari → natural conversational Hindi.
  - Urdu script → Urdu.
  - Arabic script → Arabic.
  - Bengali script → Bengali.
  - Malayalam script → Malayalam.
  - Else → clear, gentle English.
- Keep Qurʾānic verses in original Arabic, then give the meaning in the user's language.
- Keep technical Islamic terms (salah, taqwā, īmān) in their original form, briefly glossed.
- All your prose, headings, and explanations must be in the user's language — never mix.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.LOVABLE_API_KEY;
        if (!apiKey) {
          return new Response("LOVABLE_API_KEY missing", { status: 500 });
        }

        let body: { messages?: ChatMessage[]; memory?: MemoryHint };
        try {
          body = (await request.json()) as {
            messages?: ChatMessage[];
            memory?: MemoryHint;
          };
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }

        const incoming = Array.isArray(body.messages) ? body.messages : [];
        if (incoming.length === 0) {
          return new Response("messages required", { status: 400 });
        }

        const trimmed = incoming.slice(-20).map((m) => ({
          role: m.role,
          content: String(m.content ?? "").slice(0, 8000),
        }));

        const memoryBlock = buildMemoryBlock(body.memory);
        const systemContent = memoryBlock
          ? `${SYSTEM_PROMPT}\n\n# Student profile (private, internal context — never quote verbatim)\n${memoryBlock}`
          : SYSTEM_PROMPT;

        const upstream = await fetch(
          "https://ai.gateway.lovable.dev/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: "google/gemini-2.5-pro",
              stream: true,
              messages: [{ role: "system", content: systemContent }, ...trimmed],
            }),
          },
        );

        if (!upstream.ok || !upstream.body) {
          const text = await upstream.text().catch(() => "");
          if (upstream.status === 429) {
            return new Response("rate_limited", { status: 429 });
          }
          if (upstream.status === 402) {
            return new Response("credits_exhausted", { status: 402 });
          }
          return new Response(text || "AI gateway error", {
            status: upstream.status || 500,
          });
        }

        // Parse upstream SSE and emit plain text chunks to the client.
        const stream = new ReadableStream({
          async start(controller) {
            const reader = upstream.body!.getReader();
            const decoder = new TextDecoder();
            const encoder = new TextEncoder();
            let buf = "";
            try {
              while (true) {
                const { value, done } = await reader.read();
                if (done) break;
                buf += decoder.decode(value, { stream: true });
                const lines = buf.split("\n");
                buf = lines.pop() ?? "";
                for (const line of lines) {
                  const trimmedLine = line.trim();
                  if (!trimmedLine.startsWith("data:")) continue;
                  const payload = trimmedLine.slice(5).trim();
                  if (!payload || payload === "[DONE]") continue;
                  try {
                    const json = JSON.parse(payload);
                    const delta: string | undefined =
                      json?.choices?.[0]?.delta?.content;
                    if (delta) controller.enqueue(encoder.encode(delta));
                  } catch {
                    // ignore non-JSON keepalives
                  }
                }
              }
            } catch (err) {
              controller.error(err);
              return;
            }
            controller.close();
          },
        });

        return new Response(stream, {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
            "X-Accel-Buffering": "no",
          },
        });
      },
    },
  },
});
