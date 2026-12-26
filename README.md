# Hanzi Companion MVP

A mobile-first Mandarin learning app starter built with Next.js, React, TypeScript and Tailwind CSS.

## Included
- Learning dashboard and navigation
- Starter HSK-1-style vocabulary sample (illustrative, not an official syllabus dataset)
- Mark-as-learned vocabulary with browser-local persistence
- Short interactive beginner lesson
- Demo AI-teacher interface with clearly labeled simulated responses
- Basic progress view

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Current limitations
- No live AI provider is connected. The tutor uses deterministic demo responses.
- No Supabase project is connected. Vocabulary progress is stored in localStorage on the current browser/device.
- No live speech, pronunciation scoring, handwriting recognition, or official HSK question bank.
- Starter vocabulary is illustrative and should be reviewed against the selected HSK curriculum before exam-prep claims are made.
