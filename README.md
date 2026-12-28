# Hanzi Companion

A mobile-first Mandarin learning workspace built with Next.js 15, React 19, TypeScript and Tailwind CSS.

This branch contains the expanded learning-platform foundation. It is intentionally structured as a usable first release rather than a large set of empty module screens.

## Learning modules

- Personal dashboard with XP, streaks, weekly activity and skill indicators.
- Structured learning path across four HSK difficulty bands.
- Full cumulative HSK 3.0 Levels 1–4 vocabulary library: 2,000 syllabus entries with Hanzi, tone-marked Pinyin, parts of speech, English glosses, HSK filters, search, paginated browsing, saved words and spaced review. The original 48 curated words retain Arabic glosses and example sentences.
- Dedicated tones course with all four tones plus neutral tone, interactive pitch-contour diagrams, 8 common tone-pair examples, third-tone sandhi, 一 / 不 changes, mouth-shape cues and a 15-item tone quiz.
- Searchable explorer for all 214 Chinese radicals, with the source guide's top 50 highlighted, stroke-count filters, alternate forms, Pinyin, meanings and example-character notes.
- Character writing selector with 198 unique study cards adapted from the two 100-character component workbooks, including Pinyin, short meanings and component cues.
- A colorful 30-word picture-matching game, emoji picture cues on vocabulary flashcards, four original panda sticker mascots and a brighter pastel interface with animated sticker cards.
- A 13-resource book shelf and 12-lesson HSK 1 roadmap, with four vocabulary prompts per lesson, original example sentences, reading / retelling routines and guided writing tasks.
- 24 guided beginner grammar patterns, with examples, common mistakes and quick checks.
- Eight original graded stories with Pinyin, English support, vocabulary links and comprehension questions, following a read / understand / retell learning loop.
- Listening practice with replay and comprehension checks.
- Speaking studio with a connected ElevenLabs Mandarin tutor agent.
- Handwriting practice canvas for mouse, touch or stylus; it records drawings but does not score stroke order or recognise finished characters.
- A sentence builder with 12 original exercises, 20 listening prompts, mini-games, four guided writing tasks and an original 40-question HSK 3.0 Level 1 practice mock (20 listening + 20 reading).
- Four learning-plan templates: four months, one year, two years and three years.
- Progress dashboard for six learning skills.
- Optional Supabase email authentication and manual progress backup / restore.

## Curriculum integrity

The vocabulary library now contains the complete **2,000-entry cumulative HSK 3.0 vocabulary list through Level 4**, following the November 2025 examination syllabus: 300 Level 1 entries, 200 Level 2 entries, 500 Level 3 entries and 1,000 Level 4 entries. The dataset preserves the syllabus entry IDs, levels, Pinyin, source part-of-speech labels (normalized for display), and source-page references.

The syllabus does not provide English or Arabic translations. English glosses are learner aids adapted from a separate CC BY-SA 4.0 dataset; they are not official CTI translations. Arabic glosses, usage notes and example sentences are currently available for the 48 original curated starter words. Other vocabulary entries show their English gloss and do not pretend to have a verified example sentence. See [data/HSK-VOCABULARY-SOURCES.md](data/HSK-VOCABULARY-SOURCES.md) for attribution and license details.

The nine-level HSK 3.0 framework is distinct from legacy HSK 2.0. This branch currently loads the new HSK 3.0 vocabulary only. The official 2,000-entry list is versioned separately from the original lesson content.

## Uploaded book material

The user-provided SayMei PDFs are used as learning references. Their teaching structures are adapted into new, interactive practice rather than copying complete pages, worksheets or story chapters. The app includes: tone training based on the HSK 1 course and workbook pronunciation sections; 214 radicals with 50 priority entries highlighted; a 12-lesson HSK 1 roadmap; 24 beginner grammar patterns; 198 distinct character cards from the two 100-character component sets; and eight original graded stories inspired by the readers' read-with-Pinyin / read-without-Pinyin / comprehension / retell routine.

The 200-character workbook's two sets contain two overlapping characters, leaving 198 distinct cards. The 27-story anthology (99 chapters) and printable worksheets remain in the uploaded PDFs; the app does not reproduce those full resources. The app now includes a newly written 40-question HSK 3.0 Level 1 practice mock (20 listening + 20 reading), following the broad structure of the separate HSK 1 mock-test PDF without copying its questions. Results are learning feedback, not an official score. The 1,000 most-common-words book is a frequency-ranked reference; the app's 2,000-word library is HSK-ranked and is not the same frequency list. TOCFL Band A remains a separate Traditional Chinese / Taiwan resource, not merged into the Simplified HSK curriculum. The 1,000 most-common-words book is a frequency-ranked reference; the app's 2,000-word library is HSK-ranked and is not the same frequency list. TOCFL Band A remains a separate Traditional Chinese / Taiwan resource, not merged into the Simplified HSK curriculum.

See [data/CHARACTER-PRACTICE-SOURCES.md](data/CHARACTER-PRACTICE-SOURCES.md) and [data/HSK-VOCABULARY-SOURCES.md](data/HSK-VOCABULARY-SOURCES.md) for data scope and attribution. Grammar examples and story passages written for the app are original practice material, not official test content or a score predictor.

## Integrations and current boundaries

| Feature | Current state |
|---|---|
| Navigation, learning modules and exercises | Implemented in this branch |
| Vocabulary | Full cumulative HSK 3.0 Levels 1–4 list (2,000 syllabus entries); 48 words have curated Arabic, notes and examples |
| Stories | Eight original graded stories; anthology chapters remain in the uploaded PDF |\n| Grammar | 24 guided beginner patterns with original examples |\n| Pronunciation | Interactive tones lab with listening and quiz |\n| Radicals | All 214 entries; top 50 highlighted |\n| Character practice | 198 unique cards; writing canvas has no stroke-order scoring |
| Learner progress | Saved in browser localStorage |
| Spaced review | Local scheduler implemented |
| Mandarin tutor | Real ElevenLabs conversational agent configured |
| Vocabulary TTS | Browser speech fallback; server-side ElevenLabs TTS route is ready when credentials are configured |
| Supabase authentication | UI and client integration prepared; requires project URL and publishable key |
| Cloud progress backup | Requires Supabase project and the included SQL schema |
| Handwriting | Drawing canvas and 198 character cards; no automatic character recognition or stroke-order scoring |
| Pronunciation assessment | Not enabled; no automated pronunciation score is claimed |
| Offline downloads | Not implemented |
| AI tutor memory of learner progress | Not yet connected to learner database |
| Official HSK question bank / simulator | Not included; current quiz is original short practice |\n| TOCFL Band A | Reference only; no dedicated TOCFL test module |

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
