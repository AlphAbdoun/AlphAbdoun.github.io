# ABDOUN Ahcene Rayan · Portfolio

Personal portfolio of an AI engineer: language interfaces to enterprise data, LLM agents and on-premise AI.

**Stack:** React 19, TypeScript (strict), Vite, Tailwind CSS v4, Framer Motion, Lenis.

## Highlights

- Live NL-to-MDX query console in the hero, animating the eight-stage pipeline
- Interactive dot field that reacts to the cursor, paused when off screen
- Case studies open as full-screen overlays with deep links (`#case-<slug>`)
- Scroll-linked text reveal, velocity marquee, timeline drawn on scroll, magnetic buttons, custom cursor
- Respects `prefers-reduced-motion`, keyboard accessible, no layout shift on mobile

## Run

```bash
npm install
npm run dev
npm run build
```

`dist/` is a static site with relative paths, so it can be hosted anywhere. The workflow in `.github/workflows/deploy.yml` publishes it to GitHub Pages on every push to `main`.

## Edit content

Everything on the page comes from `src/content.ts`, typed by `src/types.ts`. Add a project to `projects` and it gets a card and a case study automatically. 
## Résumé

The LaTeX source lives in `resume/CV_2026.tex`. Build it and copy the PDF into the site:

```bash
cd resume
pdflatex CV_2026.tex && pdflatex CV_2026.tex
cp CV_2026.pdf ../public/cv/Abdoun_Rayan_CV.pdf
```
