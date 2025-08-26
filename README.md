# 🎬 Movie Lokka

Movie Lokka is a modern web application built with **Next.js 15**, **TypeScript**, and **Tailwind CSS** that allows users to search and browse popular movies using **TMDB API**. Users can see detailed movie info, ratings, release dates, and find legal streaming options via JustWatch.

---

## 🚀 Features

- **Search Movies**: Real-time search functionality to find movies by title.
- **Popular Movies**: Displays trending and popular movies by default.
- **Movie Details Modal**: Click on a movie to see release date, ratings, description, and external links.
- **External Links**:
  - Where to watch (JustWatch)
  - TMDB page
  - Google search fallback
- **Responsive Design**: Works on mobile, tablet, and desktop.
- **Smooth Animations**: Movies fade in as you scroll using Framer Motion.
- **Dark Mode Friendly**: Dark/light theme support.

---

## Images

![1](./app_pics/1.png)
![2](./app_pics/2.png)

---

## Demo

- Demo Link: [Movie Lokka](https://movie-lokka.vercel.app)

---

## 💻 Getting Started

1. Clone the repo

```bash
git clone https://github.com/n1cKar/movie-lokka-public.git
cd movie-lokka-public
```

2. Install dependencies

```bash
npm install
# or
yarn
```

3. Create a .env.local file in the root:

TMDB_API_KEY=your_tmdb_api_key

4. Run Development Server

```bash
npm run dev
# or
yarn dev
```

5. Open http://localhost:3000 to see the app.


## 📌Notes

- The search bar is client-side for real-time interaction.
- The movie modal ensures users can quickly access external streaming links.
- Error handling is implemented for both API and fetch failures.

## Contact 

- For questions, suggestions, or feedback, reach out via email: [Nimash Mendis](emailto:nimash.mendis0202@gmail.com)
