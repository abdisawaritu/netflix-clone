# Netflix Clone

A collaborative React-based web application inspired by Netflix. The project aims to recreate the core user interface and movie-browsing experience of Netflix, integrating movie data from The Movie Database (TMDB) API.

## Project Overview

The Netflix Clone is a group project developed as part of the Evangadi Tech Academy Full Stack Development Bootcamp. It focuses on building a responsive movie-streaming platform interface using modern frontend technologies and collaborative GitHub workflows.

## Technologies Used

- **React.js** – Building reusable UI components.
- **Vite** – Frontend development and build tool.
- **JavaScript (ES6+)** – Application logic and functionality.
- **CSS3** – Styling and responsive layouts.
- **Axios** – Making HTTP requests to the TMDB API.
- **React Router** – Client-side navigation.
- **React Icons / Lucide React** – Interface icons.
- **Swiper.js** – Movie sliders and carousels.
- **TMDB API** – Movie information, posters, and background images.
- **Git & GitHub** – Version control and team collaboration.

## Key Features

The project includes the following features:

- Netflix-inspired responsive user interface.
- Navigation header with search and profile functionality.
- Dynamic movie banner with background images and descriptions.
- Reusable movie cards and movie display rows.
- Movie carousels and interactive browsing.
- Multi-column footer with useful links and social media icons.
- Movie data integration using the TMDB API.
- Responsive layouts for different screen sizes.

*Note: Features are being implemented and integrated progressively.*

## Project Structure

```text
netflix/
├── public/
├── src/
│   ├── assets/
│   │   └── image/
│   ├── components/
│   │   ├── Header/
│   │   ├── BannerUI/
│   │   ├── Footer/
│   │   ├── MovieCard/
│   │   └── DisplayRow/
│   ├── Data/
│   ├── Utility/
│   │   ├── MovieInstance.js
│   │   └── requestUrls.js
│   ├── App.jsx
│   ├── App.css
│   └── index.css
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

*The structure may evolve as development continues.*

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/abdisawaritu/netflix-clone.git
```

### 2. Navigate to the Project

```bash
cd netflix-clone
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure the TMDB API

Create a `.env` file in the project root and add your TMDB API key:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

Obtain an API key from [The Movie Database (TMDB)](https://www.themoviedb.org/).

**Important:** Never commit your `.env` file or expose your API credentials publicly.

### 5. Run the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Team Collaboration

This project is developed collaboratively by a 12-member development team.

We use Git and GitHub to manage contributions through:

- A shared `main` branch.
- Individual feature branches for assigned tasks.
- Pull Requests (PRs) for code review.
- Testing and approval before merging into `main`.
- Regular synchronization with the latest project changes.

## Development Status

**Status:** In Progress

The team is progressively developing, reviewing, and integrating the assigned components and application features.

## Acknowledgments

- [Evangadi Tech Academy](https://www.evangadi.com/) – Learning and project guidance.
- [TMDB](https://www.themoviedb.org/) – Movie data and images.

## Disclaimer

This project is developed for educational purposes as part of a software development bootcamp. It is not affiliated with, endorsed by, or officially connected to Netflix.