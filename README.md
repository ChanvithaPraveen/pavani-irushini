# පවනි ඉරුෂිනි — Hiru Star Season 5 (SUPER 24)

Single-page Next.js site promoting Pawani Irushini's SUPER 24 performance on
Hiru TV (Saturday, December 19, 7.30 pm, live), with the poster, the Sinhala
caption, app download links, the voting guide, and a share section.

Copy from earlier rounds lives in `archive/` (`super-30.md`,
`super-league.md`).

## Share features

- **QR code** — scannable on screen, and downloadable as PNG (`⬇️ QR Download`)
  so it can be dropped into posters, stories, or printed handouts.
- **Copy URL** — the live page URL in a read-only field with a one-tap copy
  button (falls back to `execCommand` selection copy on non-secure contexts).
- **Share** — native share sheet via the Web Share API on mobile.
- **Facebook** — direct link to Pawani's Facebook page
  (`facebook.com/profile.php?id=61580171928007`).

The URL is read from `window.location` at runtime, so the QR, copy and share
always point at whatever domain the site is actually served from — no rebuild
needed after a domain change. `public/qr.png` is only the fallback shown before
the browser draws the live QR.

## Stack

- Next.js 16 (App Router)
- React 19
- `qrcode` (draws the QR in the browser; also used by `npm run qr`)
- Google Font: Noto Sans Sinhala (self-hosted by `next/font`)

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

## QR code

The fallback QR lives at `public/qr.png` (plus `public/qr.svg` for print) and
is committed to the repo. Regenerate it if the production domain changes:

```bash
npm run qr -- https://your-real-domain.com
# or
SITE_URL=https://your-real-domain.com npm run qr
```

Default URL if none is given: `https://pavani-irushini.vercel.app`

## Deploy to Vercel

The repo is connected to Vercel through GitHub: pushing to `main` deploys
production at https://pavani-irushini.vercel.app.

Manual deploy, if ever needed:

```bash
npm i -g vercel      # once
vercel --prod
```

## Files

| Path | Purpose |
| --- | --- |
| `app/page.js` | The page: poster, Sinhala caption, download and vote steps |
| `app/ShareActions.js` | Client component: copy URL, QR download, share |
| `app/layout.js` | Metadata, Open Graph / Twitter tags, Sinhala font |
| `app/globals.css` | Gold/black theme styling |
| `public/pawani-super24.jpeg` | Current poster (SUPER 24) |
| `public/how-to-vote.jpeg` | Official voting guide |
| `public/how-to-download.mp4` | App download walkthrough |
| `archive/*.md` | Copy from earlier rounds |
| `public/qr.png`, `public/qr.svg` | Generated QR code |
| `scripts/generate-qr.mjs` | QR generator |
