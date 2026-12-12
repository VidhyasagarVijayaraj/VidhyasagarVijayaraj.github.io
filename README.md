# Vidhyasagar Vijayaraj — Construction Project Management & Property Development Portfolio

Static **React + Vite + TypeScript + Tailwind CSS** portfolio website styled in a *Technical Blueprint Dark* theme.

## Quick Local Run
```bash
npm install
npm run dev
```

## Production Build (Static `dist/` Output)
```bash
npm run build
```

## Easy Content Updates (No Code Restructuring Needed)
- **Profile, Contact, Visa, Experience, Credentials & Formspree Endpoint:** edit `src/data/profile.ts`
  - To enable direct web-form submission (instead of `mailto:` fallback), create a free form at [formspree.io](https://formspree.io) and paste your endpoint URL into `PROFILE.formspreeEndpoint`.
- **Add Your Headshot Portrait:** drop a photo at `public/images/profile.jpg` and set `portraitImageUrl: '/images/profile.jpg'` in `src/data/profile.ts`.
- **Update Resume PDF:** replace `src/assets/downloads/Vidhyasagar_Vijayaraj_Resume.pdf` (and optionally `public/downloads/Vidhyasagar_Vijayaraj_Resume.pdf`).
- **Edit or Add Case Studies:** edit `src/data/projects.ts` (and place downloadable files in `src/assets/downloads/`).
- **Edit or Add Technical Notes / Articles:** edit `src/data/insights.ts`.

## Free 1-Click Hosting
Deploy the repository directly to **Vercel**, **Netlify**, or **Cloudflare Pages**:
- **Build command:** `npm run build`
- **Output directory:** `dist`
