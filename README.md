# Hanzi Companion

A colourful, mobile-first Mandarin learning workspace built with Next.js 15, React 19, TypeScript and Tailwind CSS.

This branch expands the original learning app with a dedicated tones course, picture-led practice, the uploaded frequency list, 27 anthology companion readings, HSK 1 reading exercises, a 30-task worksheet pack, and character-writing guidance.

## Learning modules

- **Dashboard and learning path:** XP, streaks, weekly activity, skill indicators and a four-band HSK learning route.
- **HSK 3.0 vocabulary:** the cumulative 2,000-entry HSK 3.0 Levels 1–4 syllabus list, with Pinyin, HSK band, English gloss, search, saved words and spaced review. The original 48 curated starter words also include Arabic glosses, notes and examples.
- **Frequency list:** a separate searchable library of all 1,000 ranked words from the uploaded *1,000 Most Common Chinese Words* book. It preserves source rank, Pinyin, part of speech, HSK tag, gloss and example phrase, and includes picture cues, audio and flashcards.
- **Tones course:** first, second, third, fourth and neutral tones; pitch-contour diagrams; 8 tone-pair examples; third-tone sandhi; 一 and 不 tone changes; articulation tips; and a 15-question identification quiz.
- **Picture vocabulary:** a 30-word visual matching round plus emoji picture cues on vocabulary cards and flashcards.
- **Panda stickers and colourful UI:** four custom panda mascots for teaching, listening, reading and writing; pastel gradients, friendly cards and subtle motion.
- **Book library:** a 14-resource shelf linking the uploaded course books and practice activities.
- **HSK 1 course roadmap:** 12 practical lessons, each with a phrase, teaching tip and four useful vocabulary prompts.
- **Stories:** 35 readings in total — 8 everyday-life stories and 27 original companion readings based on the title map of the uploaded HSK 1–2 anthology. They include Hanzi, Pinyin, English support, linked vocabulary and comprehension questions. The anthology's original 99 chapters remain in the PDF and are not reproduced in the app.
- **Reading Lab:** 14 original sign, direction, note and micro-story tasks, with show/hide Pinyin and English, audio and comprehension checks.
- **Worksheet Pack:** 30 original HSK 1 tasks covering vocabulary, grammar, word order, translation and short reading.
- **Grammar:** 24 guided beginner patterns with examples, common mistakes and quick checks.
- **Character practice:** 198 unique character cards adapted from the two 100-character component sets, plus 8 basic-stroke reference cards, 5 stroke-order rules and 14 visual comparison cards for commonly confused forms.
- **Writing Lab:** mouse, touch or stylus canvas plus guided character-to-word, sentence, self-introduction and message tasks.
- **Listening Lab:** 20 original listening prompts with audio playback and comprehension checks.
- **Speaking Studio / AI Teacher:** a connected ElevenLabs conversational Mandarin tutor.
- **Sentence Builder:** 12 original word-order exercises.
- **HSK practice centre:** an original 40-question HSK 3.0 Level 1 mock-style practice set with 20 listening and 20 reading questions. It is not an official test paper or an official score.
- **Games, study plans and progress:** quick learning challenges, four study-plan templates and six skill indicators.
- **Local progress:** review scheduling, study sessions and learner progress are saved in browser localStorage.

## Uploaded book material and source boundaries

The uploaded SayMei PDFs are used as learning references. Their teaching structures and study routines are adapted into new interactive activities; complete worksheets, answer keys and story chapters are not copied wholesale.

The source frequency ranking is deliberately separate from the official HSK syllabus. The frequency dataset is stored in `data/frequency-1000.json`; its rank sequence is preserved from the book. Rank 471 (成) has no HSK tag in the source, so its tag is recorded as `null` rather than guessed.

The anthology companion data is stored in `data/story-anthology-27.json`. It contains 27 newly written short readings keyed to the anthology's 27-story map; it does not contain all 99 original anthology chapters or the book's full audio.

The character workbook's two 100-character sets overlap by two entries, leaving 198 distinct practice cards. The visual comparison cards are teaching aids; they do not establish character history or replace a dictionary. The Writing Lab records drawing strokes but does not recognise finished handwriting or automatically grade canonical stroke order.

The HSK 3.0 vocabulary file contains syllabus entries through Level 4. English glosses are learner aids, not official CTI translations. Arabic notes and examples are currently curated for the original 48 starter terms. See [data/HSK-VOCABULARY-SOURCES.md](data/HSK-VOCABULARY-SOURCES.md) and [data/CHARACTER-PRACTICE-SOURCES.md](data/CHARACTER-PRACTICE-SOURCES.md) for attribution and data scope.

TOCFL Band A remains a separate Taiwan-focused Traditional Chinese resource. It is not merged into the Simplified Chinese HSK learning path, and a dedicated TOCFL test module is not included.

## Integrations and limitations

| Feature | Current state |
|---|---|
| HSK 3.0 vocabulary | 2,000 cumulative entries through Level 4 |
| Frequency vocabulary | 1,000 ranked source entries, kept separate from HSK order |
| Tones | Five tone categories, tone pairs and interactive quiz |
| Radical library | 214 radicals, with the source's top 50 highlighted |
| Character practice | 198 distinct cards; visual comparison and stroke guidance |
| Reading and story practice | 35 readings and a 14-item sign/message reading lab |
| Worksheet practice | 30 original tasks |
| Mock-style practice | 40 original HSK 3.0 Level 1 questions, 20 listening + 20 reading |
| Audio | Browser Chinese speech fallback; server-side ElevenLabs TTS route is ready when server credentials are configured |
| Conversational tutor | ElevenLabs agent configured and embedded |
| Learner progress | Browser localStorage |
| Spaced review | Local scheduler implemented |
| Supabase authentication and cloud backup | UI and schema prepared; requires a Supabase project URL, publishable key and schema setup |
| Automated pronunciation scoring | Not enabled |
| Handwriting recognition / stroke-order scoring | Not enabled |
| Offline downloads | Not implemented |
| Tutor access to learner progress | Not connected to the learner database |
| Official HSK question bank | Not included; in-app mock questions are original practice |

## Supabase setup

1. Create a Supabase project.
2. Add the project URL and publishable key to Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
3. Run `supabase/schema.sql` in the Supabase SQL editor.
4. Redeploy the preview or production branch.
5. In **Settings → Account & cloud backup**, sign in and choose **Save this browser to cloud**.

The schema enables Row Level Security and limits learner rows to `auth.uid()`. Only the publishable key belongs in browser code. Never expose a Supabase service-role or secret key through a `NEXT_PUBLIC_*` variable.

## ElevenLabs setup

The conversational tutor agent is already configured and embedded in the app using:

- `NEXT_PUBLIC_ELEVENLABS_AGENT_ID`

For ElevenLabs text-to-speech in vocabulary and listening modules, set these server-only Vercel variables:

- `ELEVENLABS_API_KEY`
- `ELEVENLABS_VOICE_ID=1VjciV5L1TXN7zzKteQK`
- `ELEVENLABS_TTS_MODEL=eleven_multilingual_v2`

Without the server-side TTS secret, the app uses the browser's Chinese voice.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Branch and deployment

This expanded implementation is on `feature/full-hanzi-platform`. The existing production `main` branch remains unchanged until the preview has been reviewed and explicitly approved for promotion.
