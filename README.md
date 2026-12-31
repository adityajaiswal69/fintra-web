# Fintra website

Marketing site for a medium-frequency trading firm. Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript.

## Five home page designs

| Design        | Route                 | Look                                                            |
| ------------- | --------------------- | --------------------------------------------------------------- |
| Rosette       | `/`                   | Banknote line engraving, aubergine and coral                    |
| Market day    | `/samples/market-day` | A Mumbai skyline that goes from morning to night as you scroll  |
| Trading board | `/samples/board`      | Split-flap board and hard-edged tiles, yellow and black         |
| Layers        | `/samples/layers`     | A 3D stack of the five systems, white, forest, lilac and peach  |
| Horizon       | `/samples/horizon`    | Dawn horizon, a working chart desk and an isometric town        |

The pill at the bottom of each page switches between them. To settle on one, move its sections into `app/(fintra)/page.tsx`,
then delete `app/samples`, the unused folders in `components/samples`, and `<SampleSwitcher />` in `app/layout.tsx`.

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
  app/                 root layout, global styles, icons
    (fintra)/          the main home page (calls every section in order)
    samples/           the four other designs, one page each
  content/             all copy and data: site, strategies, platform, samples
  components/
    layout/            header, footer, sample switcher
    sections/          one folder per page section
      hero/ verbs/ strategies/ record/ platform/ lifecycle/ wealth/ contact/
    samples/           sections for each other design: market-day/ board/ layers/ horizon/
    animations/        our own: guilloche-field, engraved-image, heading, pressure-word
    visuals/           the live product visual for each of the five systems
    react-bits/        components copied from reactbits.dev, unmodified
    ui/                button, logo, rosette mark
  hooks/  lib/         shared helpers
scripts/generate-art.mjs   draws the rosettes, the banyan and the share card
```

Horizon takes its cues from the layout of tradingview.com and groww.in. All of its code, artwork, copy and prices are our own; no
assets from either site are used. Its chart desk runs on simulated prices from `horizon/desk/market.ts`.

To add a section: create `components/sections/<name>/<name>-section.tsx`, then add it to `app/(fintra)/page.tsx`.

## Before launch

- `src/content/site.ts`: replace the placeholder email, and confirm the ₹250 crore and 20+ years figures.
- Set `NEXT_PUBLIC_SITE_URL` to the live address so share cards link correctly.
- Have the footer disclaimer checked, and add any registration details the firm must show.

## Credits

React Bits by David Haz, MIT + Commons Clause. See `src/components/react-bits/LICENSE.md`.
