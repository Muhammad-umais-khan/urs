# Maria's Pocket Plus-One

A simple, mobile-optimized web app gift — a tiny “virtual plus-one” for the night.

### What it does

- **“Press if you’re bored in line”** → pops up a random silly joke or sweet memory.
- **“Press for Hydration”** → pops up a cute animated glass of water.
- **“Miss You”** → shows a random, pre-written sweet note.

## Customize it (the important part)

Edit **one file**:

- `src/lib/giftContent.ts`
	- Set `FROM_NAME` (you)
	- Set `TO_NAME` (Maria)
	- Set `CONCERT_ARTIST` (e.g. THE URS)
	- Edit `NICKNAMES` (your inside names for her)
	- Add/replace jokes, memories, and notes

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Deploy (optional)

This is a standard Next.js app — deploying on Vercel is the simplest path.

## Add to Home Screen

Once deployed (or if you open it from a phone on your local network), you can add it to the Home Screen:

- **iPhone (Safari):** Share → “Add to Home Screen”
- **Android (Chrome):** Menu → “Add to Home screen”
