# EduNova

**Learn Today. Lead Tomorrow.**

EduNova is a responsive, frontend-only learning platform template created for PixelCoderStudio. It includes a course catalog, public marketing pages, an interactive student workspace, and browser-local demo progress. Designed by PixelCoderStudio at WEBMART.

## What is included

- Responsive home, course discovery, course detail, instructor directory and instructor profile pages.
- Student dashboard, enrolled courses, bookmarks, learning paths, lesson player, quizzes, assignments, certificates, achievements, and settings.
- 24 sample courses, 8 instructors, 12 journal articles, 4 learning paths, 4 interactive quizzes, and 5 assignments.
- A built-in command palette (`Ctrl/Cmd + K` or `/`) searches courses, instructors, journal ideas, learning paths, and quick actions with full keyboard navigation.
- Subject discovery page with featured courses per category and a guided starting point for undecided learners.
- Search, category and course filters, sorting, grid/list views, pagination, enrollment, lesson completion, bookmarks, notes, quiz scoring, and assignment submission demonstrations.
- Recently viewed courses, a personalized catalog continue banner, drag-and-drop filename demonstration, keyboard-answerable quizzes, course sharing, and a completion celebration in the lesson player.
- Light and dark themes, accessible navigation, page titles, reduced-motion support, toast messages, and responsive layouts.
- React Context API state persisted to `localStorage`. No database, API, backend, auth, payment processing, file upload, or cloud synchronization is used.

## Technology

- React 19 and TypeScript
- Vite
- Tailwind CSS v4 (Vite plugin) with a small custom design system in `src/index.css`
- React Router DOM
- Motion for React (`framer-motion`)
- Lucide React
- Recharts
- React Context API and browser `localStorage`

## Quick start

Use Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal. To create and preview a production build:

```bash
npm run build
npm run preview
```

The static production output is written to `dist/`.

## Routes

| Route | Page |
| --- | --- |
| `/` | Homepage |
| `/courses` | Searchable course catalog with saved-progress banner |
| `/categories` | Browse all subjects with featured courses |
| `/courses/:courseId` | Course details, curriculum, sharing, and enrollment |
| `/learn/:courseId` | Lesson player, resources, notes, discussion demo |
| `/instructors` | Instructor directory |
| `/instructors/:instructorId` | Instructor profile and courses |
| `/dashboard` | Student dashboard |
| `/my-courses` | Enrolled courses |
| `/bookmarks` | Saved courses |
| `/learning-paths` | Selectable learning roadmaps |
| `/assignments` | Local submission demonstration |
| `/quizzes` | Interactive quiz engine |
| `/certificates` | Demo certificate preview and browser printing |
| `/achievements` | Sample learning milestones |
| `/settings` | Profile, theme, preferences, and demo reset |
| `/pricing` | Editable example plans; no checkout |
| `/blog` | Searchable journal with article previews |
| `/about` | Brand story and mission |
| `/contact` | Validated local-only contact form demonstration |

Unknown routes show a custom not-found page.

## Project structure

```text
public/
  _redirects
  assets/edunova-hero.jpg
src/
  assets/
    edunova-hero.jpg
  components/
    CommandPalette.tsx
    Modal.tsx
    cards.tsx
    common.tsx
    layout.tsx
  context/AppContext.tsx
  data/
    catalog.ts
    content.ts
  pages/
    MarketingPages.tsx
    StudentPages.tsx
  utils/usePageMeta.ts
  App.tsx
  index.css
  main.tsx
index.html
vercel.json
```

## Customize the catalog

- Edit course titles, subjects, levels, prices, ratings, descriptions, and image URLs in `src/data/catalog.ts`.
- Course curriculum is generated from the seed data. Update the module lesson sets in the same file to change the default lesson structure.
- Add instructors, course relationships, articles, testimonials, assignments, quizzes, FAQs, and pricing examples in `src/data/content.ts`.
- Learning paths use course IDs and milestone lists in `src/data/content.ts`. The page rendering and course completion state live in `src/pages/MarketingPages.tsx`.
- Public page and student-workspace layouts live in `src/pages/MarketingPages.tsx` and `src/pages/StudentPages.tsx`.

Course and instructor images use Unsplash-hosted photo URLs; the hero visual is a custom generated asset at `src/assets/edunova-hero.jpg` and is bundled by Vite. Review current image terms and replace URLs with assets you have permission to distribute before shipping a commercial end product.

## Theme and typography

Edit the CSS variables near the top of `src/index.css` to change the light palette, dark palette, content width, and primary accent. Dark mode uses the same variables under `html[data-theme="dark"]`. Manrope is used for headings and Inter for body copy. The font import is in `src/index.css`; change it there if you want to self-host fonts.

The primary brand color is `#6D5AE6`, the deep navy is `#18213A`, and the light background is `#F8F9FC`. The `EduNova` wordmark is a text-and-icon component in `src/components/layout.tsx`.

## Demo state and privacy

`src/context/AppContext.tsx` is the single frontend state layer. It persists the theme, sample profile, course enrollment, bookmarked courses, completed lessons, notes, quiz results, learning path choice, preferences, and assignment text/file names under the `edunova-demo-v1` localStorage key.

This is browser-local demonstration data. It is not synchronized across devices and is not an account system. Assignment files are never uploaded; only a selected filename is demonstrated. The password interface is visual only. Newsletter and contact forms do not send messages. Pricing buttons do not charge money. Certificates are illustrative, unaccredited, and unverified. Use **Settings > Reset demo progress** to restore the starter state.

## Deployment

### Vercel

1. Import the repository into Vercel.
2. Select the Vite preset, or use `npm run build` as the build command and `dist` as the output directory.
3. Keep `vercel.json` in the project so BrowserRouter deep links resolve to the app shell.
4. Deploy. No environment variables are required.

### Netlify

1. Import the repository into Netlify.
2. Set the build command to `npm run build` and the publish directory to `dist`.
3. The `public/_redirects` file is copied into `dist` and provides the SPA fallback for BrowserRouter routes.
4. Deploy. No server functions or environment variables are required.

## Editable placeholder license terms

Replace this section with the license that applies to your commercial template before sale. Suggested placeholder only: the purchaser may customize the template for client and personal end products; redistribution of the unmodified source as a competing template or asset bundle is not included. This wording is not legal advice and should be reviewed for your business and jurisdiction.

---

EduNova is a demo product brand. Designed by PixelCoderStudio at WEBMART."# EduNova" 
