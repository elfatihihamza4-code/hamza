# Hanzi Companion

A mobile-first Mandarin learning workspace built with Next.js 15, React 19, TypeScript and Tailwind CSS.

This branch contains the expanded learning-platform foundation. It is intentionally structured as a usable first release rather than a large set of empty module screens.

## Learning modules

- Personal dashboard with XP, streaks, weekly activity and skill indicators.
- Structured learning path across four curated difficulty bands.
- Full cumulative HSK 3.0 Levels 1–4 vocabulary library: 2,000 syllabus entries with Hanzi, tone-marked Pinyin, part of speech, English glosses, level filters, search, paginated browsing, saved words and spaced review. The original 48 curated words retain Arabic glosses and example sentences.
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

The vocabulary library now contains the complete **2,000-entry cumulative HSK 3.0 vocabulary list through Level 4**, following the November 2025 examination syllabus: 300 Level 1 entries, 200 Level 2 entries, 500 Level 3 entries and 1,000 Level 4 entries. The dataset preserves the syllabus entry IDs, levels, Pinyin, source part-of-speech labels (normalized for display), and source-page references.

The syllabus does not provide English or Arabic translations. English glosses are learner aids adapted from a separate CC BY-SA 4.0 dataset; they are not official CTI translations. Arabic glosses, usage notes and example sentences are currently available for the 48 original curated starter words. Other vocabulary entries show their English gloss and do not pretend to have a verified example sentence. See [data/HSK-VOCABULARY-SOURCES.md](data/HSK-VOCABULARY-SOURCES.md) for attribution and license details.

The nine-level HSK 3.0 framework is distinct from legacy HSK 2.0. This branch currently loads the new HSK 3.0 vocabulary only. Grammar lessons, stories, listening tasks and exam drills remain curated practice material and are not an official question bank or score predictor.

## Integrations and current boundaries

| Feature | Current state |
|---|---|
| Navigation, learning modules and exercises | Implemented in this branch |
| Vocabulary | Full cumulative HSK 3.0 Levels 1–4 list (2,000 syllabus entries); 48 words have curated Arabic, notes and examples |
| Stories and grammar content | Original curated learning material |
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

This expanded implementation is currently on `feature/full-hanzi-platform`. The existing production `main` branch is left unchanged until the preview is reviewed and approved for promotion.
