# Hanzi Companion

A mobile-first Mandarin learning workspace built with Next.js 15, React 19, TypeScript and Tailwind CSS.

This branch contains the expanded learning-platform foundation. It is intentionally structured as a usable first release rather than a large set of empty module screens.

## Learning modules

- Personal dashboard with XP, streaks, weekly activity and skill indicators.
- Structured learning path across four curated difficulty bands.
- Vocabulary library with Hanzi, tone-marked Pinyin, English, optional Arabic, examples, usage notes, search and saved words.
- Spaced-repetition flashcards with Again / Hard / Good / Easy scheduling.
- Five original graded stories with sentence-level audio, Pinyin and English toggles, vocabulary links and comprehension questions.
- Listening practice with replay and comprehension checks.
- Speaking studio with a connected ElevenLabs Mandarin tutor agent.
- Handwriting practice canvas for mouse, touch or stylus.
- Grammar explanations, examples, common mistakes and quick checks.
- Sentence builder, practice games and short vocabulary exam drills.
- Four learning-plan templates: four months, one year, two years and three years.
- Progress dashboard for six learning skills.
- Optional Supabase email authentication and manual progress backup / restore.

## Curriculum integrity

The app keeps **HSK 3.0** and **legacy HSK 2.0** as separate track selections. The included word bank and lessons are curated learning examples arranged into four internal difficulty bands. They are **not** a full official HSK vocabulary or grammar import, and the practice centre does not claim to reproduce official test formats or scoring.

The new HSK 3.0 framework has nine levels. Official syllabus data should be imported as its own versioned dataset before using this application for official exam-readiness claims. Keep legacy HSK 2.0 content in a separate dataset.

## Integrations and current boundaries

| Feature | Current state |
|---|---|
| Navigation, learning modules and exercises | Implemented in this branch |
| Vocabulary, stories and grammar content | Curated starter dataset |
| Learner progress | Saved in browser localStorage |
| Spaced review | Local scheduler implemented |
| Mandarin tutor | Real ElevenLabs conversational agent configured |
| Vocabulary TTS | Browser speech fallback; server-side ElevenLabs TTS route is ready when credentials are configured |
| Supabase authentication | UI and client integration prepared; requires project URL and publishable key |
| Cloud progress backup | Requires Supabase project and the included SQL schema |
| Handwriting | Drawing canvas only; no automatic character recognition or stroke-order scoring |
| Pronunciation assessment | Not enabled; no automated pronunciation score is claimed |
| Offline downloads | Not implemented |
| AI tutor memory of learner progress | Not yet connected to learner database |
| Official HSK question bank / simulator | Not included |

## Supabase setup

1. Create a Supabase project.
2. Copy the Project URL and publishable key into your Vercel project environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. Run `supabase/schema.sql` in the Supabase SQL editor.
4. Redeploy the Vercel preview / production deployment.
5. Open **Settings → Account & cloud backup**, create an account or sign in, then choose **Save this browser to cloud**.

The schema enables Row Level Security on the public tables and restricts learner rows to `auth.uid()`. The browser uses only the publishable key. Never put a Supabase service-role or secret key into `NEXT_PUBLIC_*` variables or frontend code.

## ElevenLabs setup

The Mandarin conversational tutor agent has already been created in the connected ElevenLabs workspace.

The app embeds agent ID `agent_4701maxbn4gnf85bzsa93945gch2`. To override it, set:

- `NEXT_PUBLIC_ELEVENLABS_AGENT_ID`

For ElevenLabs text-to-speech in vocabulary and listening modules, set these **server-only** Vercel environment variables:

- `ELEVENLABS_API_KEY`
- `ELEVENLABS_VOICE_ID=1VjciV5L1TXN7zzKteQK`
- `ELEVENLABS_TTS_MODEL=eleven_multilingual_v2`

Do not expose `ELEVENLABS_API_KEY) in a `NEXT_PUBLIC_*` variable. Without the TTS secret, the application falls back to the browser's Chinese voice.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Branch and deployment

This expanded implementation is currently on `feature/full-hanzi-platform). The existing production `main` branch is left unchanged until the preview is reviewed and approved for promotion.
