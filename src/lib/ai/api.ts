export type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

export async function aiHealth(): Promise<{ ok: boolean; ollama?: boolean; error?: string }> {
  const res = await fetch("/api/v1/ai/health");
  return res.json();
}

export async function aiChat(body: {
  messages: ChatMessage[];
  lang: "hi" | "en";
  persona?: string;
  chartContext?: string;
}): Promise<{ ok: boolean; reply?: string; error?: string }> {
  const res = await fetch("/api/v1/ai/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

export async function aiRashifal(body: {
  signId: string;
  lang: "hi" | "en";
  lat?: number;
  lon?: number;
  date?: string;
}): Promise<{ ok: boolean; reply?: string; facts?: unknown; error?: string }> {
  const res = await fetch("/api/v1/ai/rashifal", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return res.json();
}

export async function fetchPanchang(date: string, lat: number, lon: number) {
  const q = new URLSearchParams({ date, lat: String(lat), lon: String(lon) });
  const res = await fetch(`/api/v1/panchang?${q}`);
  if (!res.ok) throw new Error("panchang failed");
  return res.json();
}

export async function fetchTransits(date: string, lat: number, lon: number) {
  const q = new URLSearchParams({ date, lat: String(lat), lon: String(lon) });
  const res = await fetch(`/api/v1/transits?${q}`);
  if (!res.ok) throw new Error("transits failed");
  return res.json();
}