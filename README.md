# Muhammad Muhamid: portfolio

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion · Lenis. Exports as a static site.

## Run it
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # writes the static site to ./out

## Edit content
Everything (projects, case studies, websites, graphics, experience, stack) is in `src/data/site.ts`.
Screenshots and designs are in `public/work/` (WebP). Add a screenshot there and reference it in `site.ts`.

## Pages
- `/`: hero, tech marquee, stacked project cards, pinned horizontal website gallery,
  graphics masonry with lightbox, services, experience timeline, process, contact
- `/work/<slug>/`: one case study per project (problem, what I built, facts, diagram, screens)

## Deploy
- **Vercel:** import the folder at vercel.com/new (framework: Next.js). No settings needed.
- **Netlify:** build command `npm run build`, publish directory `out`.
- **GitHub Pages / Hostinger / any host:** run `npm run build` and upload the `out` folder.
