# Seyed Ehsan Hashemi — Portfolio

A bilingual (English / Persian) portfolio. The work samples stand in a lit 3D
showroom as physical slabs; below it, each one sits on a shelf with its price.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck
```

`npm run build` fails with `EISDIR … readlink` when the project sits on an exFAT
drive: Windows answers that call differently there, and webpack stops. Build from
an NTFS drive, or let Vercel build it. `npm run dev` works on either.

## Add a work sample

1. Run `npm run dev` and open <http://localhost:3000/admin>.
2. Choose «نمونه‌کار جدید», fill in the fields, upload a 3:2 picture
   (about 1500×1000), and press «ذخیره».
3. Commit and push. The live site shows the sample after it redeploys.

There is no password. The editor writes to files in this folder, so it exists
only while the dev server runs; production builds answer 404 at `/admin`
(see `lib/admin/guard.ts`). `npm run dev` also listens on your local network,
so avoid leaving it running on a network you don't trust.

The first five samples stand in the hero. Reorder them in the editor.

## Where things live

```
app/(site)/            the public page and its shell (nav, footer, dialog)
app/admin/             the local editor
app/api/               contact form; the editor's save and upload
app/globals.css        design tokens: colours, type scale, shadows
components/showroom/   the 3D scene and the detail dialog
components/sections/   hero, works, about, skills, contact (journey is off the page)
content/               profile, works, skills, journey, socials
lib/i18n/              interface copy in both languages
```

## Design rules

- **One light.** Daylight falls from the top left, in the 3D scene and in every
  CSS shadow. New shadows should use `--cast` or `--cast-sm`.
- **One accent.** Firoozeh (`--color-firoozeh`) marks what can be pressed.
- **Type.** Persian headings use Noto Kufi Arabic, Persian text and figures use
  Vazirmatn, Latin uses Archivo. All are self-hosted by `next/font`.
- **Motion answers the visitor.** The scene renders on demand, so it uses no GPU
  time at rest, and `prefers-reduced-motion` is respected.

## Contact form

Copy `.env.example` to `.env.local` and fill in the SMTP values.

## License

© Seyed Ehsan Hashemi. All rights reserved.
