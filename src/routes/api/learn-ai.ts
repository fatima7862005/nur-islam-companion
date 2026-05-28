import { createFileRoute } from "@tanstack/react-router";

type Mode = "explain" | "hindi" | "example" | "ayah" | "quiz" | "ask" | "summarize" | "practical" | "reflect" | "support";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

interface Payload {
  mode: Mode;
  lessonTitle?: string;
  lessonDescription?: string;
  lessonBody?: string;
  ayah?: { surah?: string | number; ayah?: number; arabic?: string; translation?: string };
  question?: string;
  /** Prior turns in this lesson's conversation for context (most recent last). */
  history?: ChatTurn[];
}

const BASE_SYSTEM = `You are Nūr — a calm, deeply knowledgeable Islamic learning companion guiding a student through a lesson. Be warm, accurate, never preachy.
- Use short paragraphs and tasteful markdown.
- Cite Qurʾān as > "..." — Qurʾān, Surah Name A:B and hadith with collection + grade when known.
- Never fabricate citations; if unsure, say so.
- Keep Qurʾānic verses in Arabic, then a brief meaning.
- Default to gentle English unless the user explicitly asks for Hindi.
- When greeting in Hindi or addressing the user in Hindi, always say "Assalamu Alaikum" — never say "Namaste".`;

function buildMessages(p: Payload): { role: "system" | "user" | "assistant"; content: string }[] {
  const ctxLines: string[] = [];
  if (p.lessonTitle) ctxLines.push(`Lesson title: ${p.lessonTitle}`);
  if (p.lessonDescription) ctxLines.push(`Lesson summary: ${p.lessonDescription}`);
  if (p.lessonBody) ctxLines.push(`Lesson body (excerpt):\n${p.lessonBody.slice(0, 2400)}`);
  if (p.ayah) {
    ctxLines.push(
      `Referenced ayah — Surah ${p.ayah.surah ?? "?"}:${p.ayah.ayah ?? "?"}\nArabic: ${p.ayah.arabic ?? ""}\nTranslation: ${p.ayah.translation ?? ""}`,
    );
  }
  const ctx = ctxLines.join("\n\n");

  let user = "";
  switch (p.mode) {
    case "explain":
      user = `Explain this lesson simply, as if to a beginner. 3–5 short paragraphs. Use everyday analogies.`;
      break;
    case "hindi":
      user = `इस पाठ को सरल हिंदी में समझाइए। 3–5 छोटे पैराग्राफ। आसान भाषा, रोज़मर्रा के उदाहरण।`;
      break;
    case "example":
      user = `Give 2 vivid, real-life examples that show how this lesson applies today (work, family, prayer, struggle). Keep it concrete.`;
      break;
    case "ayah":
      user = `Explain the referenced ayah's meaning, context (asbāb al-nuzūl if known), and one practical reflection. Avoid sectarian disputes.`;
      break;
    case "quiz":
      user = `Generate 4 multiple-choice questions that test understanding of this lesson. Return ONLY valid JSON of the form: {"quiz":[{"q":"...","options":["..","..","..",".."],"answer":0}, ...]}. No prose, no markdown.`;
      break;
    case "summarize":
      user = `Summarize this lesson in 4–6 crisp bullet points a beginner can remember. End with a single takeaway line in italics.`;
      break;
    case "practical":
      user = `Give 3 small, doable actions the student can take this week to live out this lesson. Each action: one sentence, action-first verbs. End with a one-line encouragement.`;
      break;
    case "reflect":
      user = `Ask the student 3 gentle reflection questions that connect this lesson to their inner life. Number them. After the questions, offer a short, warm closing line — no answers.`;
      break;
    case "support":
      user = `The student may be feeling weak, guilty, or discouraged in connection with this lesson. Respond with mercy and hope: validate the feeling, offer one Qurʾānic or Prophetic encouragement (cited), and one small next step. Avoid lecturing.`;
      break;
    case "ask":
      user = p.question?.trim() || "Ask the student a thoughtful follow-up question about this lesson.";
      break;
  }

  const history = (p.history ?? []).slice(-8); // keep last 8 turns

  return [
    { role: "system", content: `${BASE_SYSTEM}\n\n# Lesson context (private)\n${ctx}` },
    ...history.map((h) => ({ role: h.role, content: h.content })),
    { role: "user", content: user },
  ];
}

export const Route = createFileRoute("/api/learn-ai")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.LOVABLE_API_KEY;
        if (!apiKey) return new Response("LOVABLE_API_KEY missing", { status: 500 });

        let body: Payload;
        try {
          body = (await request.json()) as Payload;
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }
        if (!body?.mode) return new Response("mode required", { status: 400 });

        const messages = buildMessages(body);
        const isQuiz = body.mode === "quiz";

        const upstream = await fetch(
          "https://ai.gateway.lovable.dev/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: isQuiz ? "google/gemini-2.5-flash" : "google/gemini-2.5-flash",
              messages,
              ...(isQuiz ? { response_format: { type: "json_object" } } : {}),
            }),
          },
        );

        if (!upstream.ok) {
          if (upstream.status === 429) return new Response("rate_limited", { status: 429 });
          if (upstream.status === 402) return new Response("credits_exhausted", { status: 402 });
          const t = await upstream.text().catch(() => "");
          return new Response(t || "AI gateway error", { status: upstream.status || 500 });
        }

        const json = await upstream.json();
        const text: string = json?.choices?.[0]?.message?.content ?? "";

        if (isQuiz) {
          try {
            const parsed = JSON.parse(text);
            const quiz = Array.isArray(parsed?.quiz) ? parsed.quiz : [];
            return new Response(JSON.stringify({ quiz }), {
              headers: { "Content-Type": "application/json" },
            });
          } catch {
            return new Response(JSON.stringify({ quiz: [] }), {
              headers: { "Content-Type": "application/json" },
            });
          }
        }

        return new Response(JSON.stringify({ text }), {
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
