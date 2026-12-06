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
└── .nojekyll
```

## Resume PDF Setup (Google Drive)

All **Download Resume** links and the **Resume Preview** modal use a centralized Google Drive direct download URL configured in `src/data/portfolio.ts`:

1. Upload your resume PDF (e.g. `Pavan Borkar 1-11-26.pdf`) to Google Drive and set its sharing access to **Anyone with the link → Viewer**.
2. Copy the File ID from the share URL (`https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing`).
3. Replace `YOUR_GOOGLE_DRIVE_FILE_ID` in `src/data/portfolio.ts` (`GOOGLE_DRIVE_RESUME_FILE_ID`) with that `<FILE_ID>`.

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
