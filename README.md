# Muhammad Imran Kazmi — Portfolio

Personal portfolio for **Muhammad Imran Kazmi** — Agentic AI Engineer, PhD Scholar (Generative AI), Senior Lecturer, and AI/ML Researcher based in Islamabad, Pakistan.

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with custom dark AI-lab design tokens
- **Animation:** Framer Motion, Lenis smooth scroll, and dynamic HTML5 Canvas agent network
- **Icons:** Lucide React
- **Fonts:** Space Grotesk, Inter, and JetBrains Mono via `next/font/google`

## Scripts

```bash
npm install
npm run dev      # Start development server at http://localhost:3000
npm run lint     # Run ESLint
npx tsc --noEmit # Type-check TypeScript
npm run build    # Production build
npm start        # Serve production build
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure the following variables:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical production URL used for SEO metadata, Open Graph, `robots.txt`, and `sitemap.xml` |
| `CONTACT_TO_EMAIL` | Destination email address for contact form submissions |
| `WEB3FORMS_ACCESS_KEY` | Server-side Web3Forms API access key used by `POST /api/contact` |

## Deploying to Vercel

1. Push the repository to GitHub (ensure `.env.local` and any private files are not committed).
2. In Vercel, choose **Add New → Project** and import the repository.
3. Add `NEXT_PUBLIC_SITE_URL`, `CONTACT_TO_EMAIL`, and `WEB3FORMS_ACCESS_KEY` under **Project Settings → Environment Variables**.
4. Deploy with the default Next.js build settings.
