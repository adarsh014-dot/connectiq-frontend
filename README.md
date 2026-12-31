# ConnectIQ Frontend

React + Vite UI for **ConnectIQ** (AI-powered social media & real-time chat).
Built during the Emertxe MERN Stack internship (Day 1: plan the product, Day 2: setup).

## Tech

- React 18 + Vite
- React Router
- Redux Toolkit + React Redux

## Setup

```bash
npm install
```

`VITE_API_URL` is in `.env` (see `.env.example`):

```
VITE_API_URL=http://localhost:8000
```

## Run

```bash
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Screens

- **Login / Signup** – real auth. Sends the form to `POST /api/auth/login` or `POST /api/auth/signup`, stores the user and token in `localStorage`.
- **Home feed** – posts, double-click to like, comments, save.
- **Explore** – search people, follow, trending posts.
- **Profile** – own posts and saved posts.
- **Messages** – chat list, message bubbles, demo AI Suggest / Summarize buttons.
- **Create post** – preview, caption, demo AI caption ideas, share.

The Home page also shows the backend status from `GET /api/health` (connected / offline).
The backend must be running for Login and Signup to work.

## Structure

```
frontend/
├─ index.html
├─ vite.config.js
├─ .env.example
└─ src/
   ├─ App.jsx           # routes + auth guard
   ├─ main.jsx
   ├─ index.css
   ├─ components/       # Layout, Avatar, PostCard, FollowButton, CreatePostModal
   ├─ pages/            # Login, Signup, Home, Explore, Profile, Chat
   ├─ store/            # Redux store (auth, posts, users)
   └─ utils/            # api.js (backend helper), mockData.js (demo data)
```

## Status (31 Dec 2026)

- Login and Signup call the real backend auth API (`POST /api/auth/signup`, `POST /api/auth/login`), store the user and token in `localStorage`, and are protected by the auth guard.
- The Home page shows live backend status from `GET /api/health`.
- Feed, Explore, Profile, Messages and Create post still use local demo data in `src/utils/mockData.js` until the internship covers those sessions.
