# Yashwant Classes Latur — React App Setup Guide

## Tech Stack
- **React 18** + **TypeScript** (strict mode)
- **Vite 5** (blazing-fast dev server & build)
- **Tailwind CSS 3** (utility-first styling)
- **React Router DOM 6** (client-side routing)
- **Framer Motion 11** (animations)
- **Lucide React** (icons)

---

## Prerequisites

Make sure you have installed:
- **Node.js** v18 or later → https://nodejs.org
- **npm** v9 or later (comes with Node)

---

## Installation

```bash
# 1. Navigate into the project folder
cd yashwant-classes

# 2. Install all dependencies
npm install
```

---

## Development Server

```bash
npm run dev
```

Opens at **http://localhost:5173** with hot module replacement.

---

## Production Build

```bash
npm run build
```

Output goes to the `dist/` folder. Ready to deploy to Netlify, Vercel, or any static host.

---

## Preview Production Build Locally

```bash
npm run preview
```

Serves the `dist/` folder at **http://localhost:4173**.

---

## Lint

```bash
npm run lint
```

---

## Folder Structure

```
yashwant-classes/
├── index.html                  # Root HTML entry point
├── package.json                # Dependencies & scripts
├── vite.config.ts              # Vite configuration
├── tailwind.config.js          # Tailwind theme (colors, fonts)
├── postcss.config.js           # PostCSS (Tailwind + Autoprefixer)
├── tsconfig.json               # TypeScript config (strict)
├── tsconfig.node.json          # TypeScript config for Vite
└── src/
    ├── index.css               # Tailwind directives + global styles
    ├── main.tsx                # React root entry
    ├── App.tsx                 # BrowserRouter wrapper
    ├── assets/
    │   └── images/             # Local images (if any)
    ├── types/
    │   ├── course.ts           # Course interface
    │   └── testimonial.ts      # Testimonial, GalleryImage, Statistic interfaces
    ├── data/
    │   ├── courses.ts          # All 5 courses (NEET, JEE, CET, Foundation, Boards)
    │   ├── testimonials.ts     # 6 student testimonials
    │   ├── gallery.ts          # 12 gallery images + category filters
    │   └── statistics.ts       # 6 institute statistics
    ├── components/
    │   ├── Navbar/             # Fixed top navbar with mobile menu
    │   ├── Footer/             # 4-column footer with links & contact
    │   ├── Hero/               # Full-screen hero with animated stat cards
    │   ├── About/              # AboutPreview section (home page)
    │   ├── DirectorMessage/    # Dark section with director photo & quote
    │   ├── CourseCard/         # Reusable course card with color variants
    │   ├── Statistics/         # Stats bar with 6 metrics
    │   ├── Testimonials/       # Desktop grid + mobile carousel
    │   ├── Gallery/            # Filterable grid with lightbox
    │   ├── ContactForm/        # Validated form with success state
    │   ├── CTASection/         # Admission CTA banner
    │   └── ScrollToTop/        # Floating back-to-top button
    ├── layouts/
    │   └── MainLayout.tsx      # Navbar + Outlet + Footer + ScrollToTop
    ├── pages/
    │   ├── Home.tsx            # Hero, About, Courses, Director, Stats, Why, Testimonials, CTA
    │   ├── About.tsx           # Full about, vision, mission, timeline, why us
    │   ├── Courses.tsx         # All 5 courses + admission process
    │   ├── Gallery.tsx         # Filterable gallery
    │   ├── Contact.tsx         # Contact info, form, map
    │   └── NotFound.tsx        # 404 page
    └── routes/
        └── AppRoutes.tsx       # All route definitions
```

---

## Routes

| Path       | Page         |
|------------|--------------|
| `/`        | Home         |
| `/about`   | About Us     |
| `/courses` | Courses      |
| `/gallery` | Gallery      |
| `/contact` | Contact      |
| `*`        | 404 NotFound |

---

## Customisation Guide

### Update Contact Details
Edit phone/email in:
- `src/components/Navbar/Navbar.tsx` (top bar phone)
- `src/components/Footer/Footer.tsx` (footer contact)
- `src/pages/Contact.tsx` (contact info cards)

### Update Courses
Edit `src/data/courses.ts` — all 5 courses with features, duration, eligibility.

### Update Testimonials
Edit `src/data/testimonials.ts` — names, ranks, quotes, colleges.

### Update Statistics
Edit `src/data/statistics.ts` — values, labels, icons.

### Update Gallery
Edit `src/data/gallery.ts` — replace Unsplash URLs with real institute photos.

### Add Real Google Maps
In `src/pages/Contact.tsx`, replace the `<iframe src="...">` embed URL with your institute's actual Google Maps embed link.

### Replace Director Photo
In `src/components/DirectorMessage/DirectorMessage.tsx`, replace the Unsplash image src with the actual photo.

---

## Deployment

### Netlify
```bash
npm run build
# Drag-drop the `dist/` folder to Netlify dashboard
# Or connect GitHub repo for auto-deploy
```

### Vercel
```bash
npm install -g vercel
vercel --prod
```

### GitHub Pages
```bash
# Add to vite.config.ts: base: '/repo-name/'
npm run build
# Deploy dist/ to gh-pages branch
```

---

## Notes
- All data is static (no backend, no API)
- Images use Unsplash CDN URLs — replace with real institute photos
- Contact form submission is simulated (shows success state after 1.2s)
- To wire up a real form, integrate Formspree, EmailJS, or a serverless function
