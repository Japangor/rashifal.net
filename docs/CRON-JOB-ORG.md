# cron-job.org → rashifal.net (no GitHub)

The live app can **refresh daily rashi / kahani JSON and sitemap** on demand. Kundli and sign pages are already in the build; cron updates **dated prediction & story content** for all featured Indian languages.

## 1. Set secret on the server (EasyPanel)

On service **gjam / rashifal**, add environment variable:

| Name | Example |
|------|---------|
| `CRON_SECRET` | long random string (32+ chars) |

Optional tuning:

| Name | Default | Meaning |
|------|---------|---------|
| `FUTURE_DAYS` | `90` | Days ahead of JSON predictions |
| `PAST_DAYS` | `21` | Days back in JSON archive |
| `DINANK_PAST` | `14` | Past dates in sitemap `dinank` URLs |
| `DINANK_FUTURE` | same as `FUTURE_DAYS` | Future `dinank` URLs in sitemap |

Redeploy after changing env.

## 2. URL for cron-job.org

**Method:** `GET` (or `POST`)  
**Schedule suggestion:** once per day, e.g. `30 0 * * *` (00:30 UTC ≈ 06:00 IST)

```
https://rashifal.net/api/cron/refresh?key=YOUR_CRON_SECRET
```

Alternative header (if you prefer not to put the key in the URL):

- Header: `X-Cron-Key: YOUR_CRON_SECRET`
- URL: `https://rashifal.net/api/cron/refresh`

**Timeout:** set at least **120 seconds** (generates thousands of JSON files).

**Success response (200):**

```json
{
  "ok": true,
  "message": "Daily rashi, kahani, kundli hub pages data and sitemap refreshed",
  "at": "2026-12-15T…",
  "files": 9792,
  "urls": 12000,
  "sitemap": "/sitemap.xml",
  "manifest": "/astro/manifest.json"
}
```

## 3. Check status (no secret)

```
https://rashifal.net/api/cron/status
```

## 4. Health

```
https://rashifal.net/api/health
```

## 5. What it does *not* do

- It does **not** run a full `vite build` or prerender HTML (that still happens on deploy).
- It **does** update files under `/astro/daily/…`, `/astro/manifest.json`, and `/sitemap.xml` immediately on the running container.

After deploy, submit `https://rashifal.net/sitemap.xml` in Google Search Console if the URL count jumps.