# Seyed Ehsan Hashemi — Portfolio

A bilingual portfolio with a Persian homepage, English translation, a portrait
introduction, project gallery, résumé downloads and an email contact form.
The default theme is dark. Language and theme preferences are saved locally.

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

The first six projects appear in the initial grid. The optional 3D gallery
features the first five. Reorder projects in the editor.

## Where things live

```
app/(site)/            the public page and its shell (nav, footer, dialog)
app/admin/             the local editor
app/api/               contact form; the editor's save and upload
app/globals.css        theme colours, typography and shared controls
app/portfolio.css      public sections, navigation and responsive layout
public/portraits/      optimized photos for the hero, about and contact sections
components/showroom/   the 3D scene and the detail dialog
components/sections/   hero, about, works, skills, journey, contact
content/               profile, works, skills, journey, socials
lib/i18n/              interface copy in both languages
```

## Design rules

- **Photography.** Keep the subject near the left third of the wide hero
  image. Personal reference photos in `my_picture/` stay out of version control.
- **Colour.** Black and charcoal form the main dark surfaces. The story and
  contact sections use burgundy. Red marks actions and important details.
- **Type.** Persian uses Pinar when regular.woff2, bold.woff2 and extrabold.woff2 are supplied in public/fonts/pinar/ before building. Keep licensed files outside Git. Vazirmatn is the fallback and Archivo is used for English.
- **Motion answers the visitor.** The scene renders on demand, so it uses no GPU
  time at rest, and `prefers-reduced-motion` is respected.

## Contact form

Copy `.env.example` to `.env.local` and fill in the SMTP values.

## License

© Seyed Ehsan Hashemi. All rights reserved.
