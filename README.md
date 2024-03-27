# Room Portfolio (R3F)

> **Built in 2023–2024** while learning React Three Fiber — one of my first serious 3D web projects. Kept as-is to show where I started.

An interactive 3D room that works as a personal portfolio. A pixel-art avatar guides you through the scene, and each part of the room is a section you can visit.

## Features

- **Pixel-art HUD intro** with typewriter-style dialogue and custom pixel fonts.
- **Section-based camera navigation**: the camera travels between areas of the room (projects, hobbies, contact) with per-section orbit limits.
- **Baked lighting**: the room was modeled in Blender and its lighting baked into textures, so the scene renders with unlit materials and only a few draw calls.
- **Interactive smartphone** on the desk with a chat-style contact flow.
- **3D annotations** anchored to objects in the scene.

## Tech stack

Next.js 13 · React Three Fiber · drei · three.js · react-spring · Framer Motion · Tailwind CSS · Blender

## Running locally

The lockfile was created with pnpm 8:

```bash
npx pnpm@8 install
npx pnpm@8 dev
```

Then open [http://localhost:3000](http://localhost:3000).

The contact form's email endpoint (`src/app/api/send/route.ts`) is currently disabled. To enable it, uncomment it and add `RESEND_API_KEY` and `CONTACT_EMAIL` to a `.env` file.
