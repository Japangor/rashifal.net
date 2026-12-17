/**
 * Proxy to local / LAN Ollama for AI jyotish features.
 * Env: OLLAMA_BASE_URL (e.g. http://host.docker.internal:11434), OLLAMA_MODEL
 */

const DEFAULT_BASE = "http://127.0.0.1:11434";

export function ollamaConfig() {
  return {
    baseUrl: (process.env.OLLAMA_BASE_URL || DEFAULT_BASE).replace(/\/+$/, ""),
    model: process.env.OLLAMA_MODEL || "qwen2.5:7b-instruct",
    timeoutMs: Number(process.env.OLLAMA_TIMEOUT_MS || "120000"),
  };
}

export async function ollamaTags() {
  const { baseUrl, timeoutMs } = ollamaConfig();
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), Math.min(timeoutMs, 15000));
  try {
    const res = await fetch(`${baseUrl}/api/tags`, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`Ollama tags ${res.status}`);
    return res.json();
  } finally {
    clearTimeout(t);
  }
}

export async function ollamaChat(messages, options = {}) {
  const { baseUrl, model, timeoutMs } = ollamaConfig();
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: ctrl.signal,
      body: JSON.stringify({
        model: options.model || model,
        messages,
        stream: false,
        options: {
          temperature: options.temperature ?? 0.65,
          num_predict: options.maxTokens ?? 700,
        },
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Ollama chat ${res.status}: ${text.slice(0, 200)}`);
    }
    const data = await res.json();
    return data.message?.content ?? "";
  } finally {
    clearTimeout(t);
  }
}

export function systemPrompt(persona, lang, chartBlock) {
  const langRule =
    lang === "hi"
      ? "Reply in simple Hindi (Devanagari). Hinglish only if the user writes Hinglish."
      : "Reply in simple English.";
  const personaLine =
    persona === "muhurta"
      ? "You specialise in muhurat and panchang-friendly practical timing."
      : persona === "prem"
        ? "You specialise in relationship and Venus/Moon themes."
        : "You are a warm Vedic astrologer on Rashifal.net.";
  return `${personaLine}
You are an AI assistant, not a human priest. Be hopeful, concise, and practical.
${langRule}
Use ONLY the chart/transit facts provided; if birth time is missing, say so and give general Moon-sign style guidance.
No markdown headings. 120–200 words unless the user asks for shorter.
${chartBlock}`.trim();
}