# HSK vocabulary data sources and attribution

## Scope

`data/hsk30-level1-4.json` contains the 2,000 numbered cumulative vocabulary entries for HSK 3.0 Levels 1–4 (300 + 200 + 500 + 1,000). It preserves the source entry ID, level, Chinese headword, Pinyin, source part-of-speech information (normalized to English labels), original entry label, and physical PDF page reference. Repeated written forms and distinct readings are retained as separate syllabus entries where the source does so.

## Syllabus transcription

- Source: [HSK 3.0 Vocabulary Dataset](https://github.com/uranbekanarbaev/hsk-3.0-vocabulary-dataset)
- Underlying source: 《HSK 考试大纲》, November 2025 edition, published by the Center for Language Education and Cooperation.
- The source repository identifies the supplied syllabus PDF as the source and records the edition and source-page references.
- The original syllabus remains the property of its respective rights holders. This project is an independent learning aid and is not affiliated with or endorsed by Chinese Testing International or the syllabus publisher.

## English glosses

- Source: [HSK 3.0 vocabulary lists by bezlant](https://github.com/bezlant/hsk-3-vocabulary)
- License: [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/)
- The English definitions are learner-facing dictionary glosses, not official translations from the HSK syllabus.
- The source data was adapted by matching English glosses to the syllabus headwords and combining them with the official-syllabus entry metadata. One missing gloss (差点儿) was supplied as a brief learner gloss. The 48 original curated entries also retain their pre-existing Arabic glosses, notes and example sentences.

## License for the adapted vocabulary data

The adapted vocabulary data file `data/hsk30-level1-4.json` is provided under **CC BY-SA 4.0**, in accordance with the ShareAlike condition for the adapted English-gloss dataset. If you redistribute or adapt that data file, provide attribution, indicate changes, link the license, and share adaptations under the same license.

This attribution applies to the vocabulary data file, not automatically to the rest of the application source code.