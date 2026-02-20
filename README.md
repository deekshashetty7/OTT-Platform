# Serivia – Premium OTT Streaming Dashboard

A Netflix-inspired streaming platform dashboard UI built with React, Vite, Tailwind CSS, React Icons, and Framer Motion.

## Tech Stack

- **React 19** + **Vite 7**
- **Tailwind CSS v4**
- **React Icons**
- **Framer Motion** (hover and transition animations)

## Features

- **Fixed sidebar**: Logo "Serivia", nav (Home, Favorites, Coming Soon, Trending, Settings, Support), Continue Watching with progress bars
- **Top navbar**: Category dropdown (Movies/TV Shows/etc.), center search bar, notifications, user avatar with Premium badge
- **Hero banner**: Featured movie (How to Train Your Dragon) with Play Trailer, overlay gradient, genre tags
- **Category pills**: Horizontal scroll (Trending, Adventure, Action, Comedy, Crime, Drama, Fantasy, Horror)
- **Movie rows**: Horizontal scroll carousels with poster, title, year, rating; hover scale and shadow
- **Responsive**: Mobile-friendly with collapsible sidebar
- **Dummy data**: `src/data/movies.js` – featured movie, continue watching, categories, and movies by genre

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx
│   ├── Navbar.jsx
│   ├── HeroBanner.jsx
│   ├── CategoryFilter.jsx
│   ├── MovieCard.jsx
│   └── MovieRow.jsx
├── pages/
│   └── Home.jsx
├── data/
│   └── movies.js
├── App.jsx
├── main.jsx
└── index.css
```

Design: dark cinematic theme, glassmorphism panels, rounded cards, smooth hover animations.
