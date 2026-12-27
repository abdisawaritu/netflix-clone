# Netflix Clone

A collaborative React-based web application inspired by Netflix. The project recreates the core user interface and movie-browsing experience of Netflix, using movie data from The Movie Database (TMDB) API.

## Project Overview

The Netflix Clone is a group project developed as part of the Evangadi Tech Academy Full Stack Development Bootcamp. It focuses on building a responsive movie-streaming platform interface using modern frontend technologies and collaborative GitHub workflows.

## Technologies Used

- **React.js** – Building reusable UI components.
- **Vite** – Frontend development and build tool.
- **JavaScript (ES6+)** – Application logic and functionality.
- **CSS3 (CSS Modules)** – Styling and responsive layouts.
- **Axios** – Making HTTP requests to the TMDB API.
- **React Router** – Client-side routing.
- **React Icons / Lucide React** – Interface icons.
- **Swiper.js** – Movie sliders and carousels.
- **TMDB API** – Movie information, posters, backdrops and trailers.
- **Git & GitHub** – Version control and team collaboration.

## Key Features

- Netflix-inspired responsive interface (desktop, tablet and mobile).
- Hero banner with a random Netflix original, with working **Play** (trailer) and **My List** buttons.
- Category sliders on the home page, plus dedicated pages for **TV Shows**, **Movies**, **New & Popular** and **Browse by Language**.
- Hover (desktop) or tap (touch) preview cards with real title, year, rating and genres.
- **Trailers** – the Play button opens the title's YouTube trailer in a modal.
- **My List** – save titles with the `+` button; the list is stored in your browser (`localStorage`).
- **Search** – search movies and TV shows from the header.
- Multi-column footer linking to the real Netflix help pages.

There is no authentication or user accounts: "Sign out" simply returns to the home page, and the Account page is a placeholder.

## Project Structure

```text
netflix/
├── public/
├── src/
│   ├── assets/image/          # logo and banner images
│   ├── components/
│   │   ├── Banner/            # hero banner
│   │   ├── DisplayRow/        # a list of category sliders
│   │   ├── Footer/
│   │   ├── Header/            # nav, search, notifications, profile menu
│   │   ├── Layout/            # header + page + footer shell
│   │   ├── MovieCard/         # card with hover / tap preview
│   │   ├── PosterGrid/        # grid of cards (My List, Search)
│   │   ├── SlideShow/         # one Swiper slider with loading / error states
│   │   └── TrailerModal/      # YouTube trailer dialog
│   ├── context/               # My List + trailer state
│   ├── hooks/useRows.js       # loads several TMDB lists in parallel
│   ├── pages/                 # Home, BrowsePage, MyList, Search, Message
│   ├── utility/
│   │   ├── MovieInstance.js   # axios instance (adds the API key)
│   │   ├── requestUrls.js     # TMDB endpoint paths
│   │   ├── rowDefinitions.js  # which rows each page shows
│   │   └── movieMeta.js       # title / year / genre helpers
│   ├── App.jsx                # routes
│   └── main.jsx
├── .env.example
├── vercel.json                # SPA rewrites for Vercel
├── index.html
└── package.json
```

(`src/Resources/` holds the team's design mockups and notes; it is not part of the build.)

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/abdisawaritu/netflix-clone.git
cd netflix-clone
```

### 2. Install Dependencies

This project needs **Node 22.22.0 or newer** (`react-router` sets that floor;
`.nvmrc` and the `engines` field both pin it). With nvm, `nvm use` picks it up.
On an older Node, `npm install` warns `EBADENGINE` and the build may fail in
ways that are hard to read.

```bash
npm install
```

### 3. Configure the TMDB API

Copy `.env.example` to `.env` and add your TMDB **v3 API key**:

```env
VITE_API_KEY=your_tmdb_v3_api_key
```

Get a free key from [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api).

**Important:** never commit your `.env` file, and never paste the key into source files or comments. Because this is a front-end only app, the key is bundled into the JavaScript the browser downloads, so use a free, read-only TMDB key.

### 4. Run the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Scripts

| Command           | What it does                                      |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the development server                      |
| `npm run build`   | Production build into `dist/` (needs the API key) |
| `npm run preview` | Serve the production build locally                |
| `npm run lint`    | Run ESLint                                        |

`npm run build` **fails on purpose** if `VITE_API_KEY` is not set, so you can never publish a site that silently shows no movies.

## Deploying

The project is configured for **both Vercel and Netlify**, so each team member
can deploy their own copy without sharing one project. Each host reads only its
own file and ignores the other's:

| Host    | Config file     | What it does                              |
| ------- | --------------- | ----------------------------------------- |
| Vercel  | `vercel.json`   | Rewrites every path to `index.html`       |
| Netlify | `netlify.toml`  | Build command, publish dir, SPA redirect, asset caching |

Whichever you pick, one rule matters more than the rest: **`VITE_API_KEY` must
exist before the build runs.** Vite inlines `VITE_*` variables at build time, so
adding the variable afterwards does nothing until you redeploy. `npm run build`
fails on purpose when the key is missing, so a missing variable looks like a
failed build rather than a site that silently shows no movies.

Use your **own** TMDB key rather than a teammate's. The key is bundled into the
JavaScript the browser downloads — unavoidable in a front-end only app — so keep
it a free, read-only v3 key.

### Vercel

1. Import the repository in Vercel (the Vite preset is detected automatically).
2. **Project Settings → Environment Variables** → add `VITE_API_KEY` for Production
   (and Preview, if you use preview deployments).
3. Deploy.

### Netlify

1. **Add new site → Import an existing project** and pick this repository. The
   build command and publish directory come from `netlify.toml`, so leave them
   as detected.
2. **Site configuration → Environment variables** → add `VITE_API_KEY`. Do this
   *before* the first deploy, or it will fail with the missing-key error.
3. Deploy. `.nvmrc` pins Node 22.22.0, which Netlify respects automatically.

Deep links such as `/movies` work on both hosts: each config serves `index.html`
for unknown paths so React Router can handle the URL, instead of returning a 404
on refresh or on a shared link.

## Team Collaboration

This project is developed collaboratively by a 12-member development team.

We use Git and GitHub to manage contributions through:

- A shared `main` branch.
- Individual feature branches for assigned tasks.
- Pull Requests (PRs) for code review.
- Testing and approval before merging into `main`.
- Regular synchronization with the latest project changes.

## Development Status

Status: In Progress

The team is progressively developing, reviewing, and integrating the assigned components and application features.

## Acknowledgments

- [Evangadi Tech Academy](https://www.evangadi.com/) – Learning and project guidance.
- [TMDB](https://www.themoviedb.org/) – Movie data and images. This product uses the TMDB API but is not endorsed or certified by TMDB.

## Disclaimer

This project is developed for educational purposes as part of a software development bootcamp. It is not affiliated with, endorsed by, or officially connected to Netflix.
