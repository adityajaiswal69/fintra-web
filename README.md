# Fintra website

Marketing site for a medium-frequency trading firm. Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `npm run build`     | Production build                               |
| `npm run lint`      | ESLint                                         |
| `npm run typecheck` | TypeScript, no output                          |
| `npm run art`       | Redraws the images in `public/images`          |

## Structure

```
src/
  app/                 layout, page (calls every section in order), global styles, icons
  content/             all copy and data: site, strategies, platform
  components/
    layout/            header, footer
    sections/          one folder per page section
      hero/ verbs/ strategies/ record/ platform/ lifecycle/ wealth/ contact/
    animations/        our own: guilloche-field, engraved-image, heading, pressure-word
    visuals/           the live product visual for each of the five systems
    react-bits/        components copied from reactbits.dev, unmodified
    ui/                button, logo, rosette mark
  hooks/  lib/         shared helpers
scripts/generate-art.mjs   draws the rosettes, the banyan and the share card
```

To add a section: create `components/sections/<name>/<name>-section.tsx`, then add it to `app/page.tsx`.

## Before launch

- `src/content/site.ts`: replace the placeholder email, and confirm the ₹250 crore and 20+ years figures.
- Set `NEXT_PUBLIC_SITE_URL` to the live address so share cards link correctly.
- Have the footer disclaimer checked, and add any registration details the firm must show.

## Credits

React Bits by David Haz, MIT + Commons Clause. See `src/components/react-bits/LICENSE.md`.
