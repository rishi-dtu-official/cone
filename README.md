## FornixAI  Small Business Websites & SEO

FornixAI is a modern, single-page marketing experience built for agencies that help small businesses grow online. It highlights strategy, web design, SEO, and automation services through a polished Next.js + Tailwind build tailored to owners who need measurable results.

### ✨ Highlights
- Light/Dark theme toggle with smooth persistence and motion-aware transitions.
- Rich hero with FornixAI positioning, animated stats, and a dental practice spotlight story.
- Auto-scrolling client roster, service overviews, capabilities grid, and neighborhood business case studies.
- Process timeline, testimonials, and insights feed for storytelling depth.
- Responsive glassmorphism aesthetic with subtle animations and motion-safe fallbacks.
- Reusable section patterns and layout components (header/footer) for future pages.

### 🛠️ Tech Stack
- [Next.js 15 (App Router)](https://nextjs.org/docs)
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) with Manrope & Space Grotesk

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore the experience. Edits to files under `src/` trigger instant reloads.

### Useful Commands

```bash
npm run dev     # start the development server with Turbopack
npm run lint    # run ESLint across the project
npm run build   # create an optimized production build
npm start       # serve the production build locally
```

## Project Structure

```
src/
	app/
		layout.tsx     # Global layout, metadata, ambient background, header/footer
		page.tsx       # Marketing homepage composed of modular sections
		globals.css    # Tailwind entrypoint, custom theme tokens, utilities, and animations
	components/
		layout/
			header.tsx   # Responsive navigation with mobile menu
			footer.tsx   # Multi-column footer with contact details
public/
	...              # Static assets (favicons, etc.)
```

Key sections on the homepage include hero, services, capabilities, selected work, process, testimonials, insights, and a contact call-to-action. Each section is driven by data arrays near the top of `src/app/page.tsx`, making it straightforward to localize for other niches.

## Customization Notes
- Update copy, case studies, and insight items directly in `src/app/page.tsx`.
- Tweak color tokens, typography, and utilities in `src/app/globals.css`.
- Navigation links are defined once in `src/components/layout/header.tsx` and match the section IDs.
- Background glow animations respect `prefers-reduced-motion` and can be extended with additional gradients or imagery.
- Footer contact details live in `src/components/layout/footer.tsx`; update the email and social links there as needed.

## Deployment

When you're ready to deploy, run `npm run build` to create an optimized bundle. The output is suitable for platforms like Vercel, Netlify, or any environment that supports Node.js hosting.
