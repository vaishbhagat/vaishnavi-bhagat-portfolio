# Vaishnavi Bhagat

A personal portfolio designed like a streaming service, where my work is told through seasons, episodes and originals.

## Setup

Make sure Node.js 18 or later is installed, then start the development server:

```bash
npm install
npm run dev
```

Vite will print a local link, normally `http://localhost:5173`. Open it in your browser.

### Going live

```bash
npm run build     # creates the production files
npm run preview   # lets you check them locally
```

Upload the generated `dist/` folder to any static hosting service, such as Netlify, Vercel or GitHub Pages. No extra configuration is needed.

## Making it yours

You don't have to touch the components to change the text. Almost all of it is stored in `src/data/portfolio.ts`:

- **`profile`**: name, introduction, email and social links. Its `originalLabel` field sets the opening card text.
- **`hero`**: the small facts around the portrait.
- **`experience`**: work history.
- **`projects`**: project entries. Add one here and the rest of the site, including the totals, updates itself.
- **`seasons`**: the My Journey timeline.
- **`skillCategories`** and **`skillEvidence`**: skills, and notes on where they were applied.
- **`achievements`** and **`certifications`**: awards and credentials. The certifications row appears once there is one to show.
- **`topPicks`**: entries in the Top 10 row.
- **`introSlides`**: slides in the Play Intro reel.
- **`viewerProfiles`**: the section order Recruiter, Developer and Creative visitors see.

### Resume

Save the latest PDF as `public/assets/Vaishnavi_Bhagat_Resume.pdf`, and an image of the page as `public/assets/resume-preview.webp`.

### Portrait

One image is needed: `photos/portrait-cutout.png`, a portrait with a transparent background. After replacing it, run:

```bash
npm run images
```

The script writes new WebP portraits and a social preview image to `public/assets/`.

## A tour of the site

1. **Opening:** a short cinematic title sequence that leads to a Play button.
2. **Who's watching?** Visitors choose a profile, which rearranges the sections without hiding any.
3. **Hero:** a large banner with a moving portrait, particles and streaks of light.
4. **Play Intro:** a slideshow of highlights, controlled by keyboard or tap.
5. **Continue Exploring:** cards that track how much has been viewed.
6. **The Pilot:** the About section.
7. **Experience:** roles, results and the stack behind them.
8. **Originals:** projects that scroll sideways and open in full screen.
9. **My Journey:** the story so far, arranged into seasons and episodes.
10. **Skills and Top 10:** skills linked to real work, plus top picks.
11. **Achievements:** poster-style awards.
12. **Resume:** an on-page version, a full-page view and a PDF download.
13. **To Be Continued:** contact links to close the show.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/data/portfolio.ts` | Site content |
| `src/App.tsx` | Moves between the opening, profile and home screens, and manages overlays |
| `src/components/` | Page sections and visual effects |
| `src/hooks/` | Scrolling, screen-size checks and viewing progress |
| `scripts/build-images.mjs` | Image processing with sharp |

## Technology

React 18 and TypeScript, bundled by Vite 6. Tailwind CSS 4 handles styling, Framer Motion 11 the animation, and Lenis the smooth scrolling.

## Designed for everyone

- **Less motion on request:** visitors who prefer reduced motion get a calmer site, with no heavy effects and no opening animation.
- **Suited to each device:** mouse users get hover effects and a custom cursor, while touch users get taps and swipes.
- **Quick to load:** portraits weigh 25–50 KB, overlays are fetched only when opened, and particles stop when out of view.

## Controls

| Key | Action |
| --- | --- |
| `Enter` | Skip the opening |
| `Esc` | Skip the opening, or close the reel or an overlay |
| `Space` | Pause the reel |
| `←` `→` | Move between reel slides |
