# ARC — Aerial Robotics Club

The club's public-facing Next.js website. It introduces ARC, presents its projects and activities, and shows the current team. The site uses React, Tailwind CSS, Framer Motion, and a Spline scene.

This repository contains the website, not flight-control software, avionics firmware, ROS packages, or simulation assets.

## Run the site locally

With Node.js and npm installed:

```sh
cd app
npm ci
npm run dev
```

Open `http://localhost:3000`. Use `npm run lint` to check the site and `npm run build` to create a production build. The Spline scene is loaded from an external service, so it requires network access.

## Where to look

- [`app/src/app/page.tsx`](app/src/app/page.tsx): Main page and section layout.
- [`ProjectsSection.tsx`](app/src/components/ProjectsSection.tsx): Project showcase.
- [`MembersSection.tsx`](app/src/components/MembersSection.tsx): Team section.
- [`SceneBackground.tsx`](app/src/components/SceneBackground.tsx): Spline scene and visibility handling.
- [`app/vercel.json`](app/vercel.json): Deployment configuration.
