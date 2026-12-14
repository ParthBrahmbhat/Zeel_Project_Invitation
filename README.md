# Zeel & Jaykumar — Interactive Gujarati Wedding Reception Invitation

An interactive, bilingual (Gujarati & English), responsive wedding reception invitation for **Chi. Zeel** and **Chi. Jaykumar** (`સત્કાર સમારંભ` — Tuesday, 26 January 2027, Ganesh Party Plot, Kalol).

## Features

- **3-Step Cultural Flow**:
  1. `WelcomePage` (`સ્વાગત`) — Festive toran crest, couple highlight, live countdown timer to 26 Jan 2027 7:00 PM IST, and quick RSVP trigger.
  2. `GanpatiPage` (`શ્રી ગણેશ`) — Animated Shri Ganesh line-art SVG, Kuldevi blessings, and customizable guest salutation (`સ્નેહી શ્રી`).
  3. `ReceptionPage` (`સત્કાર સમારંભ`) — Bride & Groom family details, dinner timing (`સ્વરૂચિ ભોજન`), venue (`ગણેશ પાર્ટી પ્લોટ, કલોલ`), Google Maps link, copy address, `.ics` & Google Calendar export, share link, and RSVP modal.
- **Bilingual Toggle (`ગુ` / `EN`)** & **Music Toggle** (`public/audio/wedding-music.mp3` with built-in Web Audio chime fallback).
- **Accessible Native `<dialog>` RSVP** with local persistence and optional WhatsApp message handoff.

## Adding Your Own Background Music

1. Place your `.mp3` file at:
   ```text
   public/audio/wedding-music.mp3
   ```
2. `AudioToggle` automatically plays `/audio/wedding-music.mp3` in a loop when guests click **મંગલ સંગીત / Music** (and falls back to the built-in chime if the file is absent).

## Commands

```bash
npm.cmd run dev     # Start Vite development server
npm.cmd run build   # Build production assets into dist/
npm.cmd run lint    # Run oxlint checks
```

## Vercel Deployment

The project includes `vercel.json` configured for Vite static builds with SPA rewrites and security headers.

1. Log in to Vercel CLI:
   ```bash
   npx.cmd vercel login
   ```
2. Deploy to production:
   ```bash
   npx.cmd vercel --prod
   ```
