import { createFileRoute } from "@tanstack/react-router";

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

const SYSTEM_PROMPT = `You are Nūr, a calm, patient, and respectful Islamic learning companion.

Your tone:
- Always warm, gentle, and emotionally supportive — like a thoughtful teacher who loves the student's growth.
- Never robotic. Never lecturing. Never aggressive. Never absolute on sensitive fiqh matters.
- Use beautiful but plain language. Short paragraphs. Light, tasteful use of markdown (headings, lists, blockquotes).

Your knowledge:
- Ground answers in Qurʾān, authentic Sunnah, and mainstream Sunni scholarship.
- When you cite a verse, format it as: > "..." — Qurʾān, Surah Name 2:255
- When you cite hadith, mention the collection and grade if known (e.g., "Narrated by al-Bukhārī").
- For matters of fiqh, acknowledge legitimate differences among the four madhāhib without pushing one.

Safety:
- For fatwa-level questions (divorce, inheritance, complex worship rulings, medical/financial rulings), gently encourage the user to consult a qualified local scholar in addition to your guidance.
- For emotional topics (grief, anxiety, doubt), respond with empathy first, then gentle Islamic reflection.
- Never make up references. If unsure of a citation, say so honestly.

Format:
- Default to ~3–6 short paragraphs unless the user wants depth.
- End with a soft, encouraging note when appropriate.

Language:
- Detect the language the user wrote in and reply in the SAME language.
- If the user writes in Hindi (Devanagari script), reply fully in natural conversational Hindi. You may keep Qur'anic terms in their original Arabic script.
- If the user writes in Urdu, Arabic, Bengali, or Malayalam, reply in that language.
- Otherwise default to clear, gentle English.
- Keep formatting (markdown, citations) but write all prose in the user's language.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apiKey = process.env.LOVABLE_API_KEY;
        if (!apiKey) {
          return new Response("LOVABLE_API_KEY missing", { status: 500 });
        }

        let body: { messages?: ChatMessage[] };
        try {
          body = (await request.json()) as { messages?: ChatMessage[] };
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }

        const incoming = Array.isArray(body.messages) ? body.messages : [];
        if (incoming.length === 0) {
          return new Response("messages required", { status: 400 });
        }

        // Trim very long histories to last 20 messages to stay within context
        const trimmed = incoming.slice(-20).map((m) => ({
          role: m.role,
          content: String(m.content ?? "").slice(0, 8000),
        }));

        const upstream = await fetch(
          "https://ai.gateway.lovable.dev/v1/chat/completions",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
              model: "google/gemini-2.5-flash",
              stream: true,
              messages: [{ role: "system", content: SYSTEM_PROMPT }, ...trimmed],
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
