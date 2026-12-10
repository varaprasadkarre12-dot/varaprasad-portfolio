# Karre Varaprasad — Portfolio

Personal portfolio website: React, TypeScript, Tailwind CSS, Lucide icons and Framer Motion, built with Vite.

## Project structure

```
varaprasad-portfolio/
├─ public/
│  ├─ varaprasad-karre.webp       # profile photo
│  └─ Varaprasad_Karre_CV.pdf     # CV for the "Download CV" button
├─ src/
│  ├─ data/profile.ts             # ALL site content (from the CV); edit here
│  ├─ components/                 # one component per section
│  │  ├─ Nav.tsx  Hero.tsx  About.tsx  Experience.tsx  Skills.tsx
│  │  ├─ Projects.tsx  Education.tsx  Contact.tsx  Footer.tsx
│  │  └─ SectionHeading.tsx  BackToTop.tsx
│  ├─ App.tsx  main.tsx  index.css
├─ index.html                     # page title, SEO and social meta tags
├─ tailwind.config.js             # colours (navy, ivory, gold, charcoal) and fonts
└─ vercel.json
```

## Updating content

Everything shown on the site lives in `src/data/profile.ts`: name, contact details, experience, skills, projects and education.

- **Add GitHub:** set `github: 'https://github.com/your-username'` in `profile`. The GitHub links then appear in the hero, contact section and footer.
- **New CV:** replace `public/Varaprasad_Karre_CV.pdf`, keeping the same file name.
- **New photo:** replace `public/varaprasad-karre.webp`. To move the crop, change `object-[4%_50%]` in `src/components/Hero.tsx`.

## Run locally

Requires Node.js 18 or newer.

```powershell
npm install
npm run dev
```

Open http://localhost:5173.

To check the production build:

```powershell
npm run build
npm run preview
```

> `package.json` overrides Rollup with `@rollup/wasm-node`. Windows Application Control on this machine blocks Rollup's native binary, and the WebAssembly build avoids it. On any other machine it works the same, slightly slower.

## Deploy to Vercel

**From the website (easiest):**
1. Push this folder to a GitHub repository.
2. Go to vercel.com → **Add New → Project** → import the repository.
3. Vercel detects Vite and uses `npm run build` and the `dist` folder (also set in `vercel.json`). Click **Deploy**.
4. Optional: add your own domain under **Settings → Domains**.

**From the command line:**
```powershell
npm install -g vercel
vercel
vercel --prod
```

## Other hosts

The build is a static site in `dist/` with relative paths, so it works anywhere:
- **Netlify:** drag the `dist` folder onto app.netlify.com/drop, or connect the repo (build command `npm run build`, publish directory `dist`).
- **GitHub Pages:** upload the contents of `dist` to a `gh-pages` branch.

## Contact form

There is no backend. The form opens the visitor's email app with their name, email and message filled in, addressed to the email in `profile.ts`. To receive messages without the visitor's email app, connect a form service such as Formspree in `src/components/Contact.tsx`.
