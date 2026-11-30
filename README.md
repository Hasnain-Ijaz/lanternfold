# Lanternfold landing page

A responsive landing page for **Lanternfold**, a fictional customer-intelligence
product. This is a frontend portfolio project. The product, accounts and data
are made up.

## Tech stack

- React and JavaScript
- Vite
- Tailwind CSS 4
- ESLint
- Self-hosted Bricolage Grotesque and Instrument Sans fonts (Fontsource)

There are no UI, chart, icon or animation libraries. The logo, lantern, sample
brief and dashboard are made with React, CSS and SVG.

## Run it locally

You need Node.js 22.13 or later in the 22.x line, or Node.js 24 or later.

```bash
npm install
npm run dev
```

| Command           | What it does                        |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Starts the development server       |
| `npm run lint`    | Checks the code and allows no warnings |
| `npm run build`   | Creates a production build in `dist` |
| `npm run preview` | Serves the production build locally |

## What works

- Responsive layouts for mobile, tablet and desktop
- Section links and a mobile menu that closes with Escape
- A sample brief that unfolds on tablets and larger screens
- A sample dashboard where you can choose a week to see its details
- Visible keyboard focus, a skip link and reduced-motion support

## What isn't included

- There is no backend, login, analytics, form or real product. The dashboard
  uses fixed sample data from `src/data/landing.js`.
- There is no sign-up or demo booking. The main buttons lead to the sample
  brief and dashboard.
- Pricing, Blog, Log in, Privacy and Terms pages aren't included. The footer
  lists them as plain text.
- The page includes a `noindex` tag, which asks search engines not to list it.

## Project structure

```text
src/
├─ data/landing.js     Navigation, sample data and repeated content
├─ hooks/              Shared React hooks
├─ index.css           Colours, type and fold styles
└─ components/
   ├─ layout/          Header, mobile menu and footer
   ├─ sections/        One component for each page section
   ├─ ui/              Reusable interface parts
   └─ visuals/         Lantern, brief, dashboard and other artwork
```

## Design reference

Design reference: A Figma Community file titled 'SaaS Website UI Kit – Pano' by Web to Figma was consulted as a general structural reference. The file describes itself as an import of Pano's public website. Lanternfold is an independently developed fictional SaaS demo and is not affiliated with Pano or Web to Figma. No Pano branding, copy, imagery, or proprietary assets were intentionally reused.

The name Lanternfold has not been cleared for trademark use.

## Font licences

Both fonts are installed from Fontsource. Their licence files are included in
the installed `@fontsource-variable` packages.
