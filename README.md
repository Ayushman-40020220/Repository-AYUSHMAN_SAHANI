# Ayushman Sahani — Personal Portfolio

A futuristic, responsive personal portfolio website built for **Ayushman Sahani**, a Computer Science & Engineering student at **IIIT Bhubaneswar (2023–2027)**.

Designed with a deep obsidian & midnight navy aesthetic (`#08090D` / `#101522`), electric violet (`#8B5CF6`), neon blue (`#38BDF8`), and cyan (`#22D3EE`) accents, subtle engineering grid lines, glassmorphism, smooth scroll-triggered motion, and an interactive Three.js 3D neural sphere.

## Features

- **Interactive 3D Hero Visual**: WebGL geodesic neural sphere built with Three.js (mouse parallax, connected nodes, dual orbital rings) with an automatic CSS/SVG fallback if WebGL is unavailable.
- **Sticky Navigation & Scroll Spy**: Smooth-scrolling desktop and mobile navigation with active section indicators and top scroll-progress bar.
- **About & Technical Skills**: Editorial split-screen layout with six highlight cards and categorized technical skills (no fabricated ratings or percentages).
- **Featured Projects**: Verified showcase for **TicketIQ**, **LearnScreen**, **Fill-It-Web**, and **AI Object Detection System** with custom UI mockup artwork, problem statements, overviews, verified features, tech stacks, GitHub links, and an interactive Architecture & Details modal.
- **Live GitHub Integration**: Queries `https://api.github.com/users/Ayushman-40020220` and public repositories with language filters and search, falling back cleanly to a verified snapshot if rate-limited or offline.
- **Experience & Education**: Verified leadership role (**Joint Director – Medical Department, SAITED**), certification (**Deloitte Australia Technology Job Simulation, Forage**), and academic timeline (**IIIT Bhubaneswar, B.Tech CSE, 2023–2027**).
- **Resume Download**: Serves `public/Ayushman_Sahani_Resume.pdf` directly from the Hero CTA.
- **Contact Section**: One-click email copy, GitHub link, LinkedIn placeholder, and a validated contact form supporting Formspree (`VITE_FORMSPREE_ENDPOINT`) with a pre-filled `mailto:` handoff when unconfigured.
- **Accessibility & Performance**: Semantic HTML, skip link, keyboard focus rings, Escape-key modal/menu dismissal, `prefers-reduced-motion` support, and lazy-loaded media/3D canvas.

## Tech Stack

- **React 18+** & **Vite**
- **Tailwind CSS**
- **Framer Motion**
- **Three.js**
- **Lucide React**

## Project Structure

```text
portfolio/
├── public/
│   ├── Ayushman_Sahani_Resume.pdf   # Replace with your latest resume PDF anytime
│   └── favicon.svg
├── src/
│   ├── assets/                      # Cohesive dark-mode visual artwork & project mockups
│   ├── components/
│   │   ├── About.jsx
│   │   ├── AmbientBackdrop.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── GitHubSection.jsx
│   │   ├── Hero.jsx
│   │   ├── HeroSphere.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeader.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js         # Single source of truth for profile, projects & links
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── netlify.toml
├── vercel.json
├── tailwind.config.js
└── vite.config.js
```

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Enable direct contact form submissions via Formspree
cp .env.example .env
# Then set VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id

# 3. Start the development server
npm run dev

# 4. Create a production build
npm run build

# 5. Preview the production build locally
npm run preview
```

## Personalization Checklist

- **LinkedIn URL**: Open `src/data/portfolioData.js` and fill in `PROFILE.linkedinUrl`.
- **Profile Photo**: Replace `src/assets/about-visual.jpg` with your portrait (or keep the abstract 3D prism artwork).
- **Resume PDF**: Replace `public/Ayushman_Sahani_Resume.pdf` whenever you update your CV.
- **Contact Form**: Create a free form on [Formspree](https://formspree.io) and set `VITE_FORMSPREE_ENDPOINT` in your `.env` and deployment environment variables.

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects **Vite** (`npm run build`, output directory `dist`).
4. (Optional) Add `VITE_FORMSPREE_ENDPOINT` under **Environment Variables**.
5. Click **Deploy**. `vercel.json` is already included for clean SPA routing.

### Netlify

1. Push this repository to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) and select **Add new site -> Import an existing project**.
3. `netlify.toml` pre-configures the build command (`npm run build`), publish directory (`dist`), and SPA redirect rules.
4. (Optional) Add `VITE_FORMSPREE_ENDPOINT` under **Site configuration -> Environment variables**.
5. Click **Deploy site**.
