# Meas Diyamong — UX/UI Portfolio

A responsive React + Vite portfolio for junior UX/UI design roles. It keeps the warm editorial visual style of the original portfolio and presents self-initiated interface concepts and Figma design references with transparent case-study scope.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

Use the project directory as the Vercel root, with `npm run build` as the build command and `dist` as the output directory. `vercel.json` rewrites the `/about` and `/projects/:slug` routes to `index.html` so direct visits and refreshes work with the client-side router.

## Portfolio content

Profile details, project briefs, design hypotheses, skills, experience and education live in `src/data/portfolio.js`. The interface previews are built in `src/ProjectPreview.jsx` and styled in `src/styles.css`.

The POS Dashboard and Hotel Booking Experience are presented as self-initiated concepts. Their user needs are hypotheses, not research findings; no usability results or shipped product outcomes are claimed. The Hotel Booking Experience, Rocki Studio Frontend, Cinema Management System, and Mobile Banking App case studies include embedded Figma design references and direct links to open them in Figma.

Verify contact details and all project claims before publishing.

## Stack

- React 19
- Vite 6
- Framer Motion
- Lucide React
- Custom CSS (chosen over Tailwind for precise editorial art direction)

The page uses Google Fonts, so typography falls back to system fonts if the font service is unavailable.
