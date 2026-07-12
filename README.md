# Ganesh M — Portfolio 💼

A premium, production-ready personal portfolio built with **React 19 + Vite +
Framer Motion + Vanilla CSS**. Designed for a Full Stack Java Developer who is
transitioning from a VFX career.

> All content is mock data stored under `src/data/*.js` — swap it out and the
> whole site updates.

---

## ✨ Features

- ⚡ React 19 + Vite 6 (fast dev + tiny builds)
- 🧭 React Router 7 (Hash router — GitHub Pages friendly)
- 🎬 Framer Motion animated page transitions + scroll reveals
- 🌗 Dark / Light theme (persisted, respects OS preference)
- 📱 Fully responsive — Desktop / Laptop / Tablet / Mobile
- 🎯 Sticky navbar, scroll progress bar, back-to-top, custom scrollbar
- 📄 SEO friendly (Open Graph, meta tags, semantic HTML)
- 💌 Contact form with **EmailJS** integration placeholder
- 🧩 Modular, reusable components
- 🚀 Lazy-loaded pages + loading screen
- ❌ Beautiful 404 page

## 🗂 Pages

| Route            | Description                             |
| ---------------- | --------------------------------------- |
| `/`              | Hero, stats, featured work & CTAs       |
| `/about`         | Story, timeline, personal info          |
| `/skills`        | Categorized skills with progress bars   |
| `/projects`      | Filterable project gallery              |
| `/experience`    | Work, VFX, Education, Internships, Ach. |
| `/certificates`  | Filterable certificate grid             |
| `/contact`       | Contact form + info + map               |
| `*`              | 404                                     |

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

### Build

```bash
npm run build
npm run preview
```

## 🌐 Deploy to GitHub Pages

1. Install the deploy tool (once):
   ```bash
   npm install --save-dev gh-pages
   ```
2. Ensure `vite.config.js` `base` is set to `'./'` (already configured) or your
   repo path (e.g. `/portfolio/`).
3. Deploy:
   ```bash
   npm run deploy
   ```

The site uses `HashRouter`, so deep links like `/about` work on GitHub Pages
without extra server config.

## 📁 Structure

```
src/
├── assets/
├── components/     # Reusable UI (Navbar, Footer, Cards, ...)
├── data/           # ALL MOCK DATA — edit here to update site
│   ├── profile.js
│   ├── skills.js
│   ├── projects.js
│   ├── experience.js
│   ├── education.js
│   ├── certificates.js
│   └── achievements.js
├── hooks/          # useTheme, useScrollProgress
├── pages/          # Route pages
├── styles/         # global.css (design tokens + resets)
├── utils/          # ScrollToTopOnRoute
├── App.jsx
└── main.jsx
```

## 📮 EmailJS Setup

Open `src/components/ContactForm.jsx` and replace:

```js
const SERVICE_ID  = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
```

Get these from https://www.emailjs.com — free tier is enough.

## 🛠 Tech Stack

- React 19
- Vite
- React Router DOM 7 (HashRouter)
- Framer Motion
- React Icons
- @emailjs/browser
- Vanilla CSS (no frameworks)

## 📝 License

MIT — free to use as a starting template. Please replace all personal content.
