# Yogeshwaran — Engineering Portfolio

A vibrant, responsive portfolio for Yogeshwaran Senthilkumar, focused on selected enterprise engineering work in Document AI, FastAPI integrations, and Azure delivery pipelines.

## Tech stack

- Next.js 15 App Router and React 19
- TypeScript with strict mode
- Custom, responsive CSS (no CSS/UI component dependency), set in Poppins, JetBrains Mono and Doto
- Framer Motion for scroll effects and canvas art (`lib/tileField.ts`, `components/RibbonArt.tsx`)
- An interactive terminal; add commands in `lib/terminal.ts`
- Native SVG, semantic HTML and accessible interactive controls
- Vercel-compatible static project routes

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For production:

```bash
npm run check
npm start
```

`npm run check` runs TypeScript checks and the Next.js production build.

## Deploy on Vercel

1. Extract this project and push its contents to a GitHub repository.
2. In [Vercel](https://vercel.com/new), choose **Add New Project** and import that repository.
3. Keep the auto-detected Next.js framework settings and click **Deploy**.
4. After assigning your domain, set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` in **Project Settings → Environment Variables**, then redeploy for correct canonical links and sitemap URLs.

The Hobby tier is available for eligible personal and non-commercial use subject to Vercel's terms.

## Project structure

```text
app/
  page.tsx                   Homepage: hero, widgets, projects
  work/page.tsx              All projects, with a technology picker
  about/page.tsx             Background, stack and career
  contact/page.tsx           Email composer and contact details
  layout.tsx                 Layout, metadata, header and footer
  globals.css                Design tokens, layout and breakpoints
  not-found.tsx              Accessible fallback page
  work/[slug]/page.tsx       Case-study pages with static parameters
components/
  widgets/                   Pipeline, clock, documents, stack and career widgets
  CommandPalette.tsx         Quick search (Cmd/Ctrl + K)
  WorkIndex.tsx              Project list and technology picker
  ContactComposer.tsx        Prepares an email draft in the visitor's mail app
  Header.tsx                 Responsive navigation
  Footer.tsx                 Footer links
  CopyEmail.tsx              Clipboard interaction with mailto fallback
  HeroVisual.tsx             Hero tiles that sort into a document, API and pipeline
  ProjectArtwork.tsx         CSS/HTML illustrations for case studies
  Arrow.tsx                  Directional affordance
lib/
  site.ts                    Bio, contact information, capabilities, career
  projects.ts                Case-study content, stage diagrams and decisions
  career.ts                  Dates for the career chart
  commands.ts                Entries in the quick search
public/
  Yogeshwaran_Senthilkumar_Public_Resume.pdf
```

## Customize

- **Contact**: Edit `lib/site.ts` to update your email and location.
- **Selected work**: Edit `lib/projects.ts` — each project automatically gets a homepage card and detailed case-study route.
- **Career**: Edit `experience` in `lib/site.ts` and the matching dates in `lib/career.ts`.
- **Visuals**: Edit `components/ProjectArtwork.tsx` and `components/HeroVisual.tsx`.
- **Styling**: Edit `app/globals.css` for the palette, layout, motion and responsive breakpoints.
- **Résumé**: Replace `public/Yogeshwaran_Senthilkumar_Public_Resume.pdf`, and adjust `resumePath` in `lib/site.ts` if renaming it.
- **SEO**: Add `NEXT_PUBLIC_SITE_URL` to `.env.local` (for local development) and to Vercel's environment variables.

## Content and confidentiality

The case studies are grounded in the supplied November 2026 résumé and describe **selected professional workstreams**, not independently published repositories or unverified client outcomes. System diagrams and example records are conceptual and do not represent real client data. No confidential client identities, code, systems or datasets are published.

The included public résumé has the phone number removed. The original uploaded résumé remains unchanged and is **not** included in the published website. Review any public contact details before deployment.

## Accessibility and performance

- Responsive layout for desktop, tablet and mobile
- Keyboard-visible focus states, skip link and semantic sections
- Meaningful accessible labels for the visual workflow
- `prefers-reduced-motion` support
- No remote image/font requests, analytics, tracking or API keys
- No client-side fetching or third-party packages required for the visual sections

## Verification note

The files have been checked for JavaScript/TypeScript syntax and file consistency. A full dependency installation and Next.js production build were not possible in this environment because the npm registry could not be reached. Run `npm run check` after installing dependencies locally or verify the Vercel build logs during deployment.
