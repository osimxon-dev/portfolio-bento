# portfolio-bento

Personal portfolio of **Osimxon Dadaxanov**, a full-stack & frontend web developer from Samarkand, Uzbekistan.

A bento-grid home page, a page per project, About and Contact pages, and a light/dark theme.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router · Framer Motion · Lucide icons

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

## Pages

| Route | Content |
| --- | --- |
| `/` | Bento grid: profile, tech stack, projects, GitHub, local time, AI focus, contact |
| `/projects` | All projects with coded preview screens |
| `/projects/:id` | One project: preview, overview, stack, repository, previous / next |
| `/about` | Bio, grouped stack, services, location, GitHub |
| `/contact` | Message form (opens the visitor's email app), local time, socials |

## Editing content

Everything on the page comes from [`src/data/portfolio.ts`](src/data/portfolio.ts): profile, links, tech stack, projects and the sample data drawn inside the project previews. Values marked `TODO` are placeholders to replace, and the CV goes in `public/cv.pdf`.

## Structure

```
src/
  components/
    bento/      home grid cards
    contact/    contact actions and form
    layout/     header, footer, page header, route shell
    projects/   preview screens, links, list item
    ui/         buttons, tags, panels
  data/         portfolio.ts — all content
  lib/          clipboard, clock, number format
  pages/        one file per route
  router.tsx
```

## Deploying

The site is a single-page app: configure the host to serve `index.html` for every path, so `/about` and `/projects/careerly` load when opened directly. On Vercel and Netlify, a Vite project needs a rewrite of `/(.*)` to `/index.html`.
