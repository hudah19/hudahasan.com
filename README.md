# Huda Hasan: portfolio

The personal academic and professional site of Huda Hasan. It's a static site built with [Astro](https://astro.build), and it's published free on GitHub Pages at https://hudahasan.com. Every push to `main` updates the live site. See [DEPLOYMENT.md](DEPLOYMENT.md) for how that works.

## Why Astro

- It outputs plain HTML and CSS, with no JavaScript sent to visitors unless a page needs it. Pages load quickly and work everywhere.
- The header, footer and page layout are written once and shared by every page. A plain HTML site would need them copied into each file.
- Cloudflare Pages, GitHub Pages, Netlify and Vercel can all build it with a preset, so you're not tied to one host.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.23.4 or later. The current LTS release is 26.

```bash
npm install
npm run dev
```

Then open http://localhost:4321. Pages reload as you edit.

While `npm run dev` is running, dashed blue boxes mark notes and content still to be written. They never appear on the published site.

## Where to edit content

| What | File |
|---|---|
| Name, email, LinkedIn, Google Scholar, GitHub | `src/data/site.ts` |
| Menu labels and order | `src/data/site.ts` |
| Jobs, research assistantship and education; kept for later, as no page shows them at the moment | `src/data/experience.ts` |
| What the mobile on Home says when clicked | `src/data/affirmations.ts` |
| Publications and talks (Perspectives) | `src/data/perspectives.ts` |
| Volunteering, certificates and other side quests | `src/data/side-quests.ts` |
| Selected projects (Work) | `src/data/projects.ts` |
| Project pages (Work) | one file each in `src/pages/work/` |
| Research pages (Perspectives) | one file each in `src/pages/perspectives/` |
| Images for both | `src/assets/projects/` |
| Certificates and badges (Side quests) | `src/assets/side-quests/` |
| Photo on About | `src/assets/about/` |
| Skills on About | `src/data/skills.ts` |
| Home, About, Contact wording | `src/pages/index.astro`, `about.astro`, `contact.astro` |

Search for `TODO` to find what still needs filling in.

## Add a project

1. Add an entry to `src/data/projects.ts` with a one-sentence `summary`, a `category` (its tag and filter button), a 4:3 `image` and a `plate` (the colour behind it). Its `slug` is the name of its page's file. Projects appear on Work in the order they are listed.
2. For a page, copy one of the files in `src/pages/work/` and name it after the `slug`. Each page has the same four headings: the context, my role and process, the deliverable, the impact.
3. Put images in `src/assets/projects/` and place them with `Figure` (one image) or `FigureRow` (two or three side by side). Give each an `alt` description.

Keep source files (reports, decks) in `projects to add/`. Git ignores that folder, so they never reach the public repository.

## Structure

```
src/
  assets/       images; Astro resizes and compresses them on build
  components/   Logo, HangingMobile, PageHead, SectionTitle, Entry, ProjectEntry, ProjectHero, Figure, FigureRow, NextPage, NextProject, DevNote
  data/         content as plain TypeScript lists
  layouts/      Base.astro: <head>, header, footer
  pages/        one file per page; work/ and perspectives/ hold the project and research pages
  styles/       global.css: design tokens and all styles
public/         files served as-is (favicon)
```

## Design

Every page is one centred column on white. Headings, notes, captions and short lines are centred; paragraphs keep a straight left edge inside the column, so they stay easy to read. Text is charcoal, with blue as the accent for links and focus. Red, mustard, cream and lilac appear only in pictures and diagrams. The mobile on Home is drawn in `src/components/HangingMobile.astro`, which also holds the small script that makes it sway and speak; for visitors who ask their device for reduced motion it stays still, but still speaks. Headings are set in Playfair Display, and everything else in Montserrat. The tokens are at the top of `src/styles/global.css`.

When someone shares a link, the preview picture comes from `public/og/` (1200 × 630 PNG files). A page chooses one with `image="name"` on `Base`; without it, the Home picture is used. If you change a project's title or picture, its preview needs a new file.

The buttons on Work come from `categories` in `src/data/projects.ts`; a category with no projects has no button. If you add a category, give it a colour and a filter rule in `global.css`, under "The gallery on Work".
