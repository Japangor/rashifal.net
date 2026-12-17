# Rashifal.net API (self-hosted)

Ephemeris: **astronomy-engine** (JPL-based) with **Lahiri** ayanamsa — same as the on-site kundli calculator.

## Endpoints

| Method | Path | Query |
|--------|------|--------|
| GET | `/api/health` | — |
| GET | `/api/v1/panchang` | `date` (YYYY-MM-DD), `lat`, `lon` |
| GET | `/api/v1/transits` | `date`, `lat`, `lon` |
| GET | `/api/v1/rashifal/daily` | `date`, `lat`, `lon`, `sign` or `rashi` (0–11) |
| GET | `/api/v1/ai/health` | Ollama status |
| POST | `/api/v1/ai/chat` | Jyotish chat (see [OLLAMA.md](./OLLAMA.md)) |
| POST | `/api/v1/ai/rashifal` | LLM daily reading from transit JSON |
| GET | `/api/openapi.json` | — |

CORS: `*` (for the Android app and third-party clients).

## Example

```bash
curl -s 'https://rashifal.net/api/v1/rashifal/daily?sign=singh&date=2026-12-17&lat=28.6139&lon=77.209'
```

## Easypanel

The Docker image runs `node server.mjs` on port 80. Schedule `GET /api/cron/refresh` (no secret) to regenerate `/astro/daily/*` JSON with embedded real transit metadata.

## Flutter app

Remote Config `rashifal.api_base_url` → base URL (default `https://rashifal.net`). The app merges API transit notes with on-device section text.