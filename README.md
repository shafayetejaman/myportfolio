# Shafayet Portfolio

A single-page portfolio for **A.M Shafayet E Jaman**, built with Vite, React 19,
Tailwind CSS 3 and `lucide-react`. There is no backend, API or contact form:
all content lives in local data files, and contact happens through `mailto:` and
external profile links.

## Tech stack

- Vite 8 + React 19 (plain JSX, no router)
- Tailwind CSS 3 with semantic color tokens (see `tailwind.config.js`)
- `lucide-react` for interface icons
- Custom inline SVG brand marks in `src/component/TechIcons.jsx`
- ESLint flat config + Prettier

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

The dev server runs at <http://localhost:3000>.

### Scripts

| Script          | What it does                              |
| --------------- | ----------------------------------------- |
| `npm run dev`   | Start the Vite dev server on port 3000.   |
| `npm start`     | Alias for `npm run dev`.                  |
| `npm run build` | Build the production bundle into `dist/`. |
| `npm run lint`  | Run ESLint over the project.              |
| `npm run preview` | Serve the built `dist/` locally.        |

## Project structure

```text
.
├── index.html
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css              # Tailwind layers, orbit 3D styles, reduced motion
│   ├── component/
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Orbit.jsx
│   │   ├── ProfileLinks.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Stats.jsx
│   │   ├── TechIcons.jsx       # Inline brand SVGs used by the orbit
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── Section.jsx
│   │       └── Tag.jsx
│   ├── data/                   # All editable page content
│   │   ├── contact.js
│   │   ├── education.js
│   │   ├── experience.js
│   │   ├── navigation.js
│   │   ├── orbit.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── stats.js
│   ├── pages/
│   │   └── Home.jsx            # Section order for the one-page layout
│   └── utils/
│       └── index.js            # classNameJoin helper
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── .prettierrc
└── .prettierignore
```

## Editing content

Everything user-facing is data-driven. Update the files in `src/data/`:

- `profile.js` — name, role, intro, location, email, social links.
- `experience.js` — role, company, period and the three project cards.
- `projects.js` — the two featured projects and their links.
- `skills.js` — the four skill groups.
- `stats.js` — stat cards and the CodeChef/LeetCode/Codeforces profile row.
- `education.js` — degree and courses/community cards.
- `contact.js` — contact banner heading and message.
- `navigation.js` — anchor links in the top bar.
- `orbit.js` — which tech icons orbit on which ring, plus radius, speed, tilt.

Add or remove an orbit icon by importing its component from
`src/component/TechIcons.jsx` and adding it to a ring's `items` array. The layout
is spread evenly around the ring automatically.

Colors, gradients, fonts and shadows are defined once in `tailwind.config.js`.
The orbit transforms and keyframes live in `src/index.css` under
`@layer components`.

## Accessibility

- Semantic landmarks, one `h1`, ordered headings and a skip link.
- Every external link opens in a new tab with `rel="noopener noreferrer"`.
- Visible `:focus-visible` outlines and 44px minimum touch targets.
- Decorative SVGs are `aria-hidden`; the orbit scene is a single labelled image.
- `prefers-reduced-motion` stops the orbit animations and smooth scrolling.
- Checked with axe-core at 360px and 1440px: zero WCAG 2.1 A/AA violations.

## Notes and placeholders

- The chatbot link in `src/data/experience.js` points at
  `https://test.iconisl.com`, which may be a test deployment. There is a `TODO`
  next to it — replace it with the production URL when available.
- The site intentionally has no analytics, forms, API calls or environment
  variables, so it can be hosted as static files from `dist/`.
- Brand icon paths are from [Simple Icons](https://simpleicons.org/) (CC0 1.0).
- The core's alternate Terminator-style icon is "Android mask" by
  [Lorc](https://lorcblog.blogspot.com/) from [Game Icons](https://game-icons.net/)
  (CC BY 3.0).
