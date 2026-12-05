# Pavan Borkar — Software Engineer Portfolio

Personal developer portfolio for **Pavan Borkar** (Java Full Stack Developer), built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and a **Three.js** rotating Earth background with circular orbital motion.

## Architecture & Directory Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── icon.svg
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── background/
│   │   └── ThreeEarthBackground.tsx
│   ├── layout/
│   │   ├── Footer.tsx
│   │   └── Navbar.tsx
│   ├── sections/
│   │   ├── About.tsx
│   │   ├── Architecture.tsx
│   │   ├── Certifications.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx
│   ├── ui/
│   │   ├── BackToTop.tsx
│   │   ├── Button.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── SectionHeading.tsx
│   │   └── SkillBadge.tsx
│   └── PortfolioShell.tsx
├── data/
│   ├── portfolio.ts
│   ├── projects.ts
│   └── skills.ts
└── lib/
    └── utils.ts
public/
└── resume/
    └── Pavan_Borkar_Resume.pdf   <-- Place your actual resume PDF here
```

## Resume PDF Setup

No synthetic/placeholder PDF is generated. To activate direct PDF download and embedded PDF preview:

1. Place your resume PDF file at:
   `public/resume/Pavan_Borkar_Resume.pdf`
2. Clicking **Download Resume** in the navbar or hero will then directly download `Pavan_Borkar_Resume.pdf`, and **Preview Resume** will render the embedded PDF alongside your verified summary.

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification & Production Build

```bash
# TypeScript check
npm run typecheck

# ESLint check
npm run lint

# Production build
npm run build

# Serve production build locally
npm run start
```

## Deployment on Vercel

1. Push this repository to GitHub (`Pawanborkar04`).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default **Next.js** framework preset (`npm run build` / `.next`).
4. No environment variables are required for this portfolio.
5. Click **Deploy**.
