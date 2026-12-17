# Ollama on Rashifal.net

The site proxies AI features to **your** Ollama instance (no OpenAI / NVIDIA keys).

## Easypanel (production container → your Mac or VPS)

Set on the **rashifal** service:

| Variable | Example | Meaning |
|----------|---------|---------|
| `OLLAMA_BASE_URL` | `http://100.x.x.x:11434` | Tailscale / LAN / tunnel URL reachable from the VPS |
| `OLLAMA_MODEL` | `qwen2.5:7b-instruct` | Default chat model |
| `OLLAMA_TIMEOUT_MS` | `120000` | Max wait per reply |

On your Mac (Ollama already running on `:11434`):

1. Expose safely to the VPS — e.g. **Tailscale** IP `http://<mac-tailscale>:11434`, or Cloudflare Tunnel to Ollama (not public without auth).
2. Redeploy rashifal.net after setting env.
3. Check `GET https://rashifal.net/api/v1/ai/health` → `"ollama": true`.

## API

- `POST /api/v1/ai/chat` — `{ "messages": [...], "lang": "hi"|"en", "persona": "guru"|"prem"|"muhurta", "chartContext": "..." }`
- `POST /api/v1/ai/rashifal` — `{ "signId": "singh", "lang": "hi", "lat", "lon", "date" }` → LLM narrative + transit facts

## UI

- `/ai-jyotish` — VedAstro-style AI astrologer chat
- `/tools` — toolbox hub
- `/panchang` — live panchang + planet signs

Cannot copy VedAstro’s full Blazor app or 200+ calculators without their .NET stack; we mirror **layout patterns** (large tiles, chat, panchang now, kundli) on Rashifal.net + your Ollama brain.