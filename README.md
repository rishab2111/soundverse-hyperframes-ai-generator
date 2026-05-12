# Soundverse AI Hyperframes Generator

## Overview

AI-powered cinematic video composition generator inspired by Hyperframes.

The application generates motion-graphics-style cinematic layouts using AI prompts and renders them live in the browser.

---

## Features

- AI-powered cinematic composition generation
- Iterative editing workflow
- Live HTML preview rendering
- Modern dark UI
- Downloadable compositions
- Responsive layouts
- Motion graphics inspired animations
- Prompt presets

---

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- OpenAI API

---

## Architecture

User Prompt
→ OpenAI API
→ AI Generated HTML
→ Live iframe Rendering

---

## AI Workflow

1. User enters cinematic prompt
2. Prompt sent to OpenAI API
3. AI generates cinematic HTML composition
4. HTML rendered in live preview iframe
5. User can iteratively refine composition

---

## Challenges Faced

- Rendering AI-generated HTML safely
- Maintaining iterative editing context
- Preventing malformed AI output
- Responsive cinematic layout generation

---

## Future Improvements

- MP4 export
- Real GSAP timelines
- Asset uploads
- Timeline editor
- Composition history

---

## Run Locally

```bash
npm install
npm run dev

## Screenshots

### Homepage

![Homepage](./public/screenshots/homepage.png)

### Cinematic Preview

![Preview](./public/screenshots/preview.png)

### Iterative Editing

![Editing](./public/screenshots/editing.png)