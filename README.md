# Abdullah Orewole — Portfolio

A responsive personal portfolio for Abdullah Orewole, showcasing product design and frontend development work, skills, experience, and contact information.

## Features

- Responsive portfolio sections for introduction, skills, selected projects, process, experience, and contact.
- Filterable project gallery with detail modals and a compact experiments grid.
- Animated technology ticker, cursor-drawn trail, and fine-pointer custom cursor.
- Interactive Matter.js physics arena with reduced-motion support.
- Contact form that validates input and sends messages through FormSubmit, with a direct email fallback.
- Resume download and links to project demos, prototypes, and professional profiles.

## Tech stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4
- Matter.js for the interactive physics playground
- Lucide icons

## Requirements

- Node.js 22.12.0 or later
- npm

## Local development

Install dependencies from the lockfile and start the development server:

```bash
npm ci
npm run dev
```

Vite serves the app at `http://localhost:3000`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run the TypeScript check |
| `npx tsx --test src/utils/portfolioLogic.test.ts` | Run the portfolio logic tests |

## Content and assets

- Portfolio copy, project details, skills, and experience are maintained in [`src/data/portfolio.ts`](./src/data/portfolio.ts).
- Public files such as the resume and profile images are in [`public/assets/`](./public/assets/).
- Project showcase images are in [`src/assets/images/`](./src/assets/images/).

## Deploy to Vercel

The repository includes [`vercel.json`](./vercel.json), which configures Vercel to:

- Install dependencies with `npm ci`
- Build with `npm run build`
- Serve the generated `dist/` directory

Import the repository into Vercel and deploy from the repository root. The Node.js requirement is declared in `package.json`; no server process or environment variables are required. The contact form uses FormSubmit as an external service and may require confirming the recipient email address on its first submission.

Social preview metadata uses `https://pd-portfolio-five.vercel.app` as its canonical origin by default. Set `APP_URL` to another HTTPS origin when deploying under a custom domain. The OG image URL includes a version derived from the image contents, so replacing `public/og-image.png` automatically refreshes the social preview cache key.
