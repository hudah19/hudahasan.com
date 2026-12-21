# Huda Hasan: portfolio

The personal academic and professional site of Huda Hasan. It's a static site built with [Astro](https://astro.build), and it's meant to be hosted free on Cloudflare Pages. See [DEPLOYMENT.md](DEPLOYMENT.md) for the domain and hosting plan.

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

While `npm run dev` is running, dashed green boxes mark content still to be written. They never appear on the published site.

## Where to edit content

| What | File |
|---|---|
| Name, email, LinkedIn, Google Scholar, GitHub | `src/data/site.ts` |
| Jobs, research assistantship, education, publications, talks | `src/data/experience.ts` |
| Volunteer work | `src/data/volunteer.ts` |
| Project list | `src/data/projects.ts` |
| The MRP case study | `src/pages/projects/community-investment-cooperatives.astro` |
| Home, About, Contact wording | `src/pages/index.astro`, `about.astro`, `contact.astro` |

Search for `TODO` to find what still needs filling in.

## Structure

```
src/
  components/   Entry (margin note + text), PageHead, SectionTitle, DevNote
  data/         content as plain TypeScript lists
  layouts/      Base.astro: <head>, header, footer
  pages/        one file per page; projects/ holds case studies
  styles/       global.css: design tokens and all styles
public/         files served as-is (favicon, images)
```

## Design

The site is set like an academic monograph: a narrow margin column for dates, places and notes beside a single reading column. The background is limestone and the text charcoal, with one verdigris accent for links and focus. Headings and body text are set in Newsreader, and metadata in Schibsted Grotesk. The tokens are at the top of `src/styles/global.css`.
