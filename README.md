# The Regency PU College — Official Website Revamp

Modern, mobile-first institutional web application for **The Regency PU College** (S.V. Educational Trust, Est. 2010), Vidyaranyapura, Bengaluru – 560 097.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 7
- **Styling:** Tailwind CSS v4 with Regency Burgundy design tokens (`#702C3B`, `#963F50`, `#C7A66A`, `#FBF6EF`, `#38282B`)
- **Typography:** Cormorant Garamond (editorial serif) & Manrope (body/UI sans-serif)
- **Motion & Scrolling:** Framer Motion, GSAP (`ScrollTrigger`), Lenis smooth scrolling
- **Routing & Icons:** React Router DOM v7, Lucide React

## Key Features

- Branded Burgundy preloader (`?previewLoader=1` in development mode)
- Mobile-first responsive architecture (`320px` to `1920px+`) with touch-swipeable carousels and mobile sticky quick-action bar
- Academic programmes: Science (`PCMB`, `PCMC`), Commerce (`CEBA`), integrated `PUC + CET`, `NEET`, `JEE` coaching, and supplementary `Tally Certification`
- Separate **Student Voices** video interview section and **Parent Testimonials** showcase (written, image-based lightbox, and video testimonials) plus dedicated `/testimonials/` page
- Preserved institutional routes (`/about-regency/`, `/management/`, `/vision-and-mission/`, `/principals-message/`, `/faculty/`, `/course-offered/`, `/science/`, `/commerce/`, `/puc-cet-coaching/`, `/neet-program/`, `/jee-program/`, `/tally-certification/`, `/admission-process/`, `/apply-online/`, `/rules-and-regulations/`, `/facilities/`, `/campus-life/`, `/sports/`, `/parent-counsel/`, `/career/`, `/achievements/`, `/toppers/`, `/events/`, `/gallery/`, `/contact-us/`, `/privacy-policy/`)
- Centralized data and media asset manifests under `src/data/` and `public/images/` / `public/videos/`

## Local Development

```bash
npm install
npm run dev
```

Preview the branded opening loader in development:

```text
http://localhost:5173/?previewLoader=1
```

## Production Build & Lint

```bash
npm run build
npm run lint
```

## Media Replacement

Replace placeholder assets in `public/images/` and `public/videos/` using the file paths configured in `src/data/images.ts`, `src/data/testimonials.ts`, and `src/data/studentExperiences.ts`. Note that empty media directories are not tracked by Git until official photographs or videos are added.
