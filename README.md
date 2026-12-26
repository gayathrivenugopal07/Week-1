# Week 1 - Frontend Fundamentals

**Gayathri V** | B.E. CSE (Cybersecurity), currently pursuing, 2025-2029.

Three deliverables for the MERN internship: a pure HTML/CSS portfolio, five reusable React components, and the Fieldnotes React blog mini project.

## Run locally

Requires Node.js 20.19+ (Node.js 24 was used for validation).

```bash
npm ci
npm run dev -- --port 3000
```

Open http://localhost:3000 for the React blog and component practice. Open http://localhost:3000/portfolio/ for the HTML/CSS portfolio.

```bash
npm run build
npm run preview -- --port 3000
```

The production output is in `dist/`. Deploy the entire folder to a static host. The portfolio is copied into that build by Vite's public directory configuration.

## Assignment 1 - Personal Portfolio

`public/portfolio/index.html` and `public/portfolio/style.css` use semantic HTML and CSS only. About, Education, Projects and Contact sections are included. Grid, Flexbox, a viewport meta tag and responsive breakpoints support desktop and mobile screens.

The portfolio is personalized for Gayathri V using the supplied degree and study period. Institution and contact links can be added if desired. No contact details have been invented.

## Assignment 2 - React Components Practice

| Component | File | Reusable behavior |
| --- | --- | --- |
| Header | `src/components/Header.jsx` | title and subtitle props, navigation |
| Footer | `src/components/Footer.jsx` | name prop |
| Card | `src/components/Card.jsx` | post object and onRead callback |
| Button | `src/components/Button.jsx` | children, variant and native button props |
| Form | `src/components/Form.jsx` | title, onSubmit callback and local success state |

The blog uses all five. The component playground demonstrates a stateful click counter and form submission. Valid messages are held in React memory for the session; there is no backend, persistence, or email delivery.

## Mini Project - React Blog UI

- Six original sample articles loaded from `src/data/posts.json`.
- Case-insensitive live search over titles, excerpts, categories and article content.
- Category filters combine with the search query.
- Result count, empty state and reset action.
- Full article reading in an accessible native dialog.
- Responsive card grid, visible keyboard focus and labeled controls.

## Project layout

```text
public/portfolio/       HTML/CSS assignment
src/components/         Five reusable components
src/data/posts.json     Blog content
src/App.jsx             Search, filters, reading and practice state
src/styles.css          Responsive blog styles
docs/                   Assignment report and submission instructions
```

## Explain the code

1. Props supply data and event callbacks to reusable components.
2. useState tracks search, category, selected story, click count and demo messages.
3. Array.filter derives the visible posts without mutating JSON data.
4. Array.map renders cards with stable post IDs as keys.
5. Controlled inputs update state in event handlers; the UI rerenders automatically.

Read `docs/assignment-report.md` for a concise walkthrough and `docs/SUBMISSION.md` for the hand-in checklist.

## Screenshots

![Blog desktop](docs/blog-desktop.png)

![Portfolio desktop](docs/portfolio-desktop.png)

## Validation

Production build passed. Browser checks passed for combined search/category filters, empty-state reset, article dialog and Escape dismissal, click counter, email validation, valid form submission, required portfolio sections, and no horizontal overflow at 375, 768 and 1440 pixels.
