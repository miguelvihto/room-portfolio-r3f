# Room Portfolio (R3F)

> **Built in 2023–2024** while learning React Three Fiber — one of my first serious 3D web projects. Kept as-is to show where I started. I was trying to make it like a game with the intro and pixel art.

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
