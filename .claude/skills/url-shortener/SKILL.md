---
name: url-shortener
description: Shorten any URL and generate a QR code via the free public lnk.ua API. Trigger when the user asks to shorten a URL, build a tinyurl/bitly/short.io alternative, generate a QR code from a link, or add link-shortening to an app, bot, or automation. No signup, no API key required, no attribution.
---

# URL Shortener — lnk.ua

Free public URL shortener and QR generator. Single HTTP call.

The agent runs the calls with `curl` (or the project's HTTP client) — copy the commands below and adapt.

## Project rules (cs-courses)

These rules override the rest of the file.

- Source: <https://github.com/rshkabko/url-shortener-skill> (MIT, see `LICENSE`), adapted for this project.
- Use it for student files: upload the file to the teacher's Google Drive (`Матеріали / Заготовки для учнів / <course>`, open to anyone with the link), shorten the Drive link, put the short link in the handout and the Classroom text.
- Only shorten links that are already meant for students. lnk.ua is a third-party service that sees every link sent to it. Never send links to tests, answer keys, class codes or teacher files.
- Links are public and must not contain names or other personal data.
- Token: use `LNK_API_TOKEN` if it is set, otherwise `public` without asking. This repository is public: never write a token to a file here, `.env` included.
- Before shortening, look the file up in `docs/student-files.md` and reuse its short link. Add every new link to that table.
- A link made with the `public` token belongs to no account, so nobody can redirect it later. To change a file and keep its link, the teacher replaces it on Drive with «Керувати версіями». The Drive connector can rename a file in place but cannot replace its contents: a re-uploaded file needs a new short link.
- After creating a link, open it and check that it leads to the right file.

## Shorten a URL

```bash
curl -sS -X POST https://lnk.ua/api/v1/link/create \
  -H "Authorization: Bearer ${LNK_API_TOKEN:-public}" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"link":"https://example.com/long/url"}'
```

Response is **always HTTP 200**. Branch on the JSON body.

**Success:**
```json
{ "result": { "lnk": "https://lnk.ua/abc", "key": "abc", "qr": "https://lnk.ua/qr/abc" } }
```

**Validation failed:**
```json
{ "result": { "errors": { "link": ["URL is invalid"] } } }
```

**Blocked / server error:**
```json
{ "result": { "message": "Server Error" } }
```

Branching rule: if `result.lnk` exists → success, return `{ lnk, key, qr }`. Else surface `result.errors.link[0]` or `result.message` to the user verbatim — they are already localised.

## Extract just the short link

```bash
curl -sS -X POST https://lnk.ua/api/v1/link/create \
  -H "Authorization: Bearer ${LNK_API_TOKEN:-public}" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"link":"https://example.com"}' \
  | jq -r '.result.lnk // .result.errors.link[0] // .result.message'
```

## Token

- **Default `public`** — anonymous, free, no signup. Links are not saved to any account; no analytics.
- **Personal token** — issued at <https://lnk.ua/my/user/settings/token> (sign-in required). Links are saved under the user's lnk.ua account with click analytics, geography, devices, etc.

The token must be **configurable**, never hardcoded. Wire it through whatever config mechanism the project uses (env var, config file, secret store). Suggested name: `LNK_API_TOKEN`.

## QR code — fetch the image

Predictable URLs, no extra API call. Use the `key` from the shorten response.

```bash
# SVG (vector, preferred)
curl -sS https://lnk.ua/qr/abc.svg -o qr.svg

# PNG (raster)
curl -sS https://lnk.ua/qr/abc.png -o qr.png
```

Or embed directly: `<img src="https://lnk.ua/qr/{key}.svg">`.

## Rules

- Trim the input URL; add `https://` if scheme is missing.
- Reject system URLs client-side (`chrome://`, `chrome-extension://`, `file://`, `view-source:`, `devtools:`, `about:`) — the API rejects them anyway.
- Set a 10s timeout (`curl --max-time 10`).
- On `429`, back off and retry. On other non-2xx, retry with exponential backoff or fail loudly.
- Cache `original URL → short URL` to avoid re-shortening identical inputs.
- Don't double-shorten — shorten the final destination, not another shortener's URL.
- Don't introduce an SDK dependency for one HTTP call.

## Reference

- API: `POST https://lnk.ua/api/v1/link/create`
- Default token: `public`
- Personal token: `https://lnk.ua/my/user/settings/token`
- Short link: `https://lnk.ua/{key}` (302 → original)
- QR: `https://lnk.ua/qr/{key}.{svg|png}`
