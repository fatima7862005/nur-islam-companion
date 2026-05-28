import { createFileRoute } from "@tanstack/react-router";

interface Payload {
  segments: string[];
  target: "hi"; // currently Hindi only
}

export const Route = createFileRoute("/api/learn-translate")({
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
        const segments = Array.isArray(body?.segments) ? body.segments.slice(0, 200) : [];
        if (segments.length === 0) {
          return new Response(JSON.stringify({ translations: [] }), {
            headers: { "Content-Type": "application/json" },
          });
        }

        const numbered = segments
          .map((s, i) => `${i + 1}. ${s.replace(/\s+/g, " ").trim()}`)
          .join("\n");

        const system = `You are a precise Islamic-content translator. Translate the user's numbered English segments into clear, natural spoken Hindi (Devanagari). Keep Arabic terms transliterated (e.g., Salah, Qur'an, Allah, Prophet Muhammad ﷺ). Do NOT add commentary. Return ONLY valid JSON of the form {"translations":["...","...",...]} where the array length and order exactly match the input numbering.`;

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
              messages: [
                { role: "system", content: system },
                { role: "user", content: numbered },
              ],
              response_format: { type: "json_object" },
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
        const text: string = json?.choices?.[0]?.message?.content ?? "{}";
        let translations: string[] = [];
        try {
          const parsed = JSON.parse(text);
          if (Array.isArray(parsed?.translations)) {
            translations = parsed.translations.map((x: unknown) => String(x ?? ""));
          }
        } catch {
          translations = [];
        }
        // Pad / trim to match segment count
        if (translations.length < segments.length) {
          translations = translations.concat(Array(segments.length - translations.length).fill(""));
        } else if (translations.length > segments.length) {
          translations = translations.slice(0, segments.length);
        }

        return new Response(JSON.stringify({ translations }), {
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
