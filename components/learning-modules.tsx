"use client";

import { useMemo, useState } from "react";
import radicals from "@/data/radicals-214.json";
import frequencyData from "@/data/frequency-1000.json";

type Speak = (text: string) => void;
type Award = (points: number) => void;
type Navigate = (view: "Tones" | "Radicals" | "Vocabulary" | "Frequency list" | "Reading lab" | "Worksheet pack" | "Grammar" | "Sentence builder" | "Stories" | "Writing lab" | "HSK exam center" | "Picture quiz") => void;

const tones = [
  { tone: 1, title: "First tone", contour: "High & level", pinyin: "mā", hanzi: "妈", meaning: "mum", colour: "from-rose-100 to-orange-50", ink: "#F06E62", emoji: "🛝", path: "M12 31 L140 31" },
  { tone: 2, title: "Second tone", contour: "Rising", pinyin: "má", hanzi: "麻", meaning: "hemp", colour: "from-sky-100 to-cyan-50", ink: "#2796CF", emoji: "🪁", path: "M12 68 Q55 65 140 17" },
  { tone: 3, title: "Third tone", contour: "Low dip", pinyin: "mǎ", hanzi: "马", meaning: "horse", colour: "from-violet-100 to-pink-50", ink: "#8A70D6", emoji: "🏞️", path: "M12 24 Q45 80 78 72 Q110 68 140 38" },
  { tone: 4, title: "Fourth tone", contour: "Sharp falling", pinyin: "mà", hanzi: "骂", meaning: "to scold", colour: "from-amber-100 to-yellow-50", ink: "#D99527", emoji: "🎢", path: "M12 15 L140 76" },
  { tone: 0, title: "Neutral tone", contour: "Short & light", pinyin: "ma", hanzi: "吗", meaning: "question particle", colour: "from-emerald-100 to-teal-50", ink: "#269B7B", emoji: "🪶", path: "M12 46 L82 46" }
];

const toneQuiz = [
  { hanzi: "书", pinyin: "shū", meaning: "book", emoji: "📚", tone: 1 },
  { hanzi: "天", pinyin: "tiān", meaning: "sky; day", emoji: "🌤️", tone: 1 },
  { hanzi: "茶", pinyin: "chá", meaning: "tea", emoji: "🍵", tone: 2 },
  { hanzi: "人", pinyin: "rén", meaning: "person", emoji: "🧍", tone: 2 },
  { hanzi: "忙", pinyin: "máng", meaning: "busy", emoji: "⏰", tone: 2 },
  { hanzi: "买", pinyin: "mǎi", meaning: "to buy", emoji: "🛍️", tone: 3 },
  { hanzi: "水", pinyin: "shuǐ", meaning: "water", emoji: "💧", tone: 3 },
  { hanzi: "狗", pinyin: "gǒu", meaning: "dog", emoji: "🐶", tone: 3 },
  { hanzi: "好", pinyin: "hǎo", meaning: "good", emoji: "⭐", tone: 3 },
  { hanzi: "卖", pinyin: "mài", meaning: "to sell", emoji: "🏷️", tone: 4 },
  { hanzi: "饭", pinyin: "fàn", meaning: "meal; rice", emoji: "🍚", tone: 4 },
  { hanzi: "是", pinyin: "shì", meaning: "to be", emoji: "✅", tone: 4 },
  { hanzi: "吗", pinyin: "ma", meaning: "yes/no question particle", emoji: "❓", tone: 0 },
  { hanzi: "呢", pinyin: "ne", meaning: "and you? particle", emoji: "💬", tone: 0 },
  { hanzi: "的", pinyin: "de", meaning: "possessive particle", emoji: "🔗", tone: 0 }
];

const tonePairCards = [
  { pattern: "3 + 3", hanzi: "你好", pinyin: "nǐ hǎo → ní hǎo", note: "The first third tone rises before another third tone. The written Pinyin keeps nǐ hǎo.", example: "Hello!" },
  { pattern: "1 + 2", hanzi: "中国", pinyin: "Zhōngguó", note: "Keep both tones clear: a steady high first tone, then a rising second tone.", example: "China" },
  { pattern: "2 + neutral", hanzi: "学生", pinyin: "xuésheng", note: "The second syllable is light and short. Do not give every syllable equal weight.", example: "student" },
  { pattern: "4 + neutral", hanzi: "谢谢", pinyin: "xièxie", note: "The first syllable falls clearly; the repeated second syllable is light.", example: "thank you" },
  { pattern: "不: 4 → 2", hanzi: "不对", pinyin: "bú duì", note: "不 changes from its dictionary fourth tone to a rising tone before a fourth-tone syllable.", example: "not right" },
  { pattern: "changed 一", hanzi: "一件", pinyin: "yí jiàn", note: "一 is commonly pronounced yí before a fourth-tone syllable.", example: "one item" },
  { pattern: "3 + 3", hanzi: "可以", pinyin: "kěyǐ", note: "In connected speech the first syllable takes a rising contour; the standard written Pinyin remains kěyǐ.", example: "may; can" },
  { pattern: "不 + 4", hanzi: "不是", pinyin: "bú shì", note: "Say bú before 是; let the following fourth tone fall clearly.", example: "is not" }
];

function ToneContour({ tone, ink }: { tone: number; ink: string }) {
  const path = tone === 1 ? "M10 30 L142 30" : tone === 2 ? "M10 69 Q60 64 142 17" : tone === 3 ? "M10 22 Q44 82 78 72 Q112 67 142 39" : tone === 4 ? "M10 15 L142 76" : "M10 45 L85 45";
  return <svg viewBox="0 0 152 90" className="h-20 w-full" role="img" aria-label={tone === 0 ? "Short, light neutral tone" : `Mandarin tone ${tone} contour`}>
    <path d="M10 8 V78 H145" fill="none" stroke="#D9D6E2" strokeWidth="2" strokeDasharray="3 5"/>
    <path d={path} fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx={tone === 1 ? 142 : 10} cy={tone === 1 ? 30 : tone === 2 ? 69 : tone === 3 ? 22 : tone === 4 ? 15 : 45} r="4.5" fill={ink}/>
  </svg>;
}

export function ToneLab({ onSpeak, onAward }: { onSpeak: Speak; onAward?: Award }) {
  const [quizIndex, setQuizIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const q = toneQuiz[quizIndex];
  function choose(tone: number) {
    if (choice !== null) return;
    setChoice(tone);
    if (tone === q.tone) { setScore(v => v + 1); onAward?.(2); }
  }
  function next() {
    if (quizIndex === toneQuiz.length - 1) setFinished(true);
    else { setQuizIndex(v => v + 1); setChoice(null); }
  }
  function restart() { setQuizIndex(0); setChoice(null); setScore(0); setFinished(false); }
  return <div className="space-y-6">
    <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#FFE2D4] via-[#FBE8FF] to-[#DFF7F5] p-5 md:p-7">
      <div className="relative z-10 max-w-2xl">
        <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-black tracking-widest text-[#B45A50]">PRONUNCIATION STARTER COURSE</span>
        <h2 className="mt-4 text-3xl font-black text-[#302642] md:text-4xl">Tones are the melody of Mandarin 🎵</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#65586E]">The same syllable can mean different things when its pitch changes. Learn the four tones, the neutral tone, and the everyday tone changes that make speech sound natural.</p>
        <button onClick={() => onSpeak("妈 麻 马 骂 吗")} className="mt-5 rounded-xl bg-[#302642] px-4 py-3 text-xs font-black text-white shadow-lg">🔊 Hear all five sounds</button>
      </div>
      <img src="/stickers/panda-teacher.svg" alt="Panda teacher showing a Mandarin tone card" className="pointer-events-none absolute -bottom-4 -right-5 hidden w-44 drop-shadow-xl sm:block md:w-56"/>
      <div className="absolute right-44 top-5 rotate-12 text-3xl opacity-60">✨</div>
    </section>

    <section>
      <div className="mb-3 flex items-end justify-between gap-3"><div><h3 className="text-xl font-black text-slate-900">Meet the five tones</h3><p className="mt-1 text-xs text-slate-500">Listen to the syllable and follow the pitch path.</p></div><span className="rounded-full bg-violet-50 px-3 py-1 text-[10px] font-black text-violet-700">5 sound patterns</span></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">{tones.map(t => <article key={t.tone} className={`overflow-hidden rounded-3xl border border-white bg-gradient-to-br ${t.colour} p-4 shadow-sm`}>
        <div className="flex items-center justify-between"><span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-black text-slate-600">{t.tone === 0 ? "LIGHT" : `TONE ${t.tone}`}</span><span className="text-xl">{t.emoji}</span></div>
        <div className="mt-3 flex items-baseline justify-between"><b className="text-base text-slate-800">{t.title}</b><span className="text-xs font-bold text-slate-500">{t.contour}</span></div>
        <div className="mt-2 rounded-2xl bg-white/70 p-2"><ToneContour tone={t.tone} ink={t.ink}/></div>
        <div className="mt-3 flex items-center gap-3"><div className="text-4xl font-black text-slate-900">{t.hanzi}</div><div><div className="text-xl font-black" style={{color:t.ink}}>{t.pinyin}</div><div className="text-[11px] text-slate-600">{t.meaning}</div></div><button onClick={() => onSpeak(t.hanzi)} className="ml-auto rounded-xl bg-white p-2 text-lg shadow-sm" aria-label={`Listen to ${t.pinyin}`}>🔊</button></div>
      </article>)}</div>
    </section>

    <section className="rounded-3xl border border-violet-100 bg-white p-5 shadow-sm md:p-6">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><h3 className="text-xl font-black">Two-syllable tone practice 🎶</h3><p className="mt-1 text-xs text-slate-500">The tone of a word is a rhythm, not just two separate sounds.</p></div><span className="rounded-full bg-violet-50 px-3 py-1 text-[10px] font-black text-violet-700">8 useful patterns</span></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{tonePairCards.map(card=><article key={card.hanzi} className="rounded-2xl bg-gradient-to-br from-[#FFF1E7] to-[#F3F0FF] p-4"><div className="flex items-center justify-between"><span className="rounded-full bg-white/85 px-2.5 py-1 text-[9px] font-black text-violet-700">{card.pattern}</span><button onClick={()=>onSpeak(card.hanzi)} className="rounded-lg bg-white p-2 text-sm" aria-label="Play sound">🔊</button></div><div className="mt-3 text-3xl font-black">{card.hanzi}</div><div className="mt-1 text-sm font-black text-violet-700">{card.pinyin}</div><div className="mt-1 text-[10px] font-bold text-slate-500">{card.example}</div><p className="mt-3 text-[11px] leading-5 text-slate-600">{card.note}</p></article>)}</div>
    </section>

    <section className="grid gap-4 lg:grid-cols-2">
      <article className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2"><span className="text-2xl">🪄</span><h3 className="font-black">Tone changes in real speech</h3></div>
        <div className="mt-4 space-y-3">
          <div className="rounded-2xl bg-violet-50 p-4"><div className="flex justify-between"><b className="text-sm">Two third tones together</b><span className="text-[10px] font-black text-violet-700">3 + 3</span></div><div className="mt-2 text-2xl font-black">你好</div><p className="text-xs font-bold text-violet-700">Written: nǐ hǎo · Spoken: ní hǎo</p><p className="mt-1 text-xs text-slate-600">The first third tone rises when another third tone follows. The spelling usually keeps the dictionary tone marks.</p><button onClick={() => onSpeak("你好")} className="mt-2 text-xs font-black text-violet-700">🔊 Listen</button></div>
          <div className="rounded-2xl bg-amber-50 p-4"><div className="flex justify-between"><b className="text-sm">不 (bù)</b><span className="text-[10px] font-black text-amber-700">4th-tone neighbour</span></div><div className="mt-2 text-2xl font-black">不是 · 不要</div><p className="text-xs font-bold text-amber-700">bú shì · bú yào</p><p className="mt-1 text-xs text-slate-600">不 changes to bú before a fourth-tone syllable. Before the other tones, it normally stays bù.</p><button onClick={() => onSpeak("不是，不要，不好，不忙")} className="mt-2 text-xs font-black text-amber-800">🔊 Listen</button></div>
          <div className="rounded-2xl bg-emerald-50 p-4"><div className="flex justify-between"><b className="text-sm">一 (yī)</b><span className="text-[10px] font-black text-emerald-700">changes by context</span></div><div className="mt-2 text-2xl font-black">一件 · 一杯 · 十一</div><p className="text-xs font-bold text-emerald-700">yí jiàn · yì bēi · shíyī</p><p className="mt-1 text-xs text-slate-600">一 is yí before a fourth-tone syllable, yì before first/second/third tones, and yī when read alone or in many number sequences. Learn common fixed phrases such as 一个 (yí ge) as whole chunks.</p><button onClick={() => onSpeak("一个，一杯，十一，一百")} className="mt-2 text-xs font-black text-emerald-800">🔊 Listen</button></div>          <div className="rounded-2xl bg-sky-50 p-4"><div className="flex justify-between"><b className="text-sm">The low third tone</b><span className="text-[10px] font-black text-sky-700">connected speech</span></div><div className="mt-2 text-2xl font-black">你 · 很 · 好</div><p className="mt-1 text-xs font-bold text-sky-700">nǐ · hěn · hǎo</p><p className="mt-1 text-xs text-slate-600">At the end of a phrase, the third tone can dip and rise fully. Before a non-third tone it is often a shorter low tone; before another third tone it changes to a rising tone.</p><button onClick={() => onSpeak("你好。很好。你很好。")} className="mt-2 text-xs font-black text-sky-800">🔊 Listen in phrases</button></div>

        </div>
      </article>
      <article className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2"><span className="text-2xl">👄</span><h3 className="font-black">Pinyin mouth-shape hints</h3></div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-orange-50 p-4"><div className="text-2xl font-black text-orange-700">zh · ch · sh</div><p className="mt-2 text-xs leading-5 text-slate-600">Curl the tip of your tongue slightly back. Keep the sound crisp.</p><div className="mt-2 text-xl font-black">中国 · 吃 · 书</div><button onClick={() => onSpeak("中国，吃，书")} className="mt-2 text-xs font-black text-orange-800">🔊 Hear examples</button></div>
          <div className="rounded-2xl bg-cyan-50 p-4"><div className="text-2xl font-black text-cyan-700">x · q · j</div><p className="mt-2 text-xs leading-5 text-slate-600">Keep the tongue flatter and let the lips spread into a slight smile.</p><div className="mt-2 text-xl font-black">谢谢 · 请 · 家</div><button onClick={() => onSpeak("谢谢，请，家")} className="mt-2 text-xs font-black text-cyan-800">🔊 Hear examples</button></div>
        </div>
        <div className="mt-4 rounded-2xl bg-[#F7F4FF] p-4"><b className="text-sm">Practice tip</b><p className="mt-1 text-xs leading-5 text-slate-600">Say each syllable slowly once, then use it inside a short word. Copy the pitch shape, not an English accent.</p><button onClick={() => onSpeak("他，人，你，是")} className="mt-2 rounded-lg bg-white px-3 py-2 text-xs font-black text-violet-700">Hear four tone examples</button></div>
        <img src="/stickers/panda-listening.svg" alt="Panda listening carefully" className="ml-auto mt-2 h-24 w-24 object-contain"/>
      </article>
    </section>

    <section className="rounded-3xl border border-violet-100 bg-white p-5 md:p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3"><div><span className="rounded-full bg-violet-100 px-3 py-1 text-[10px] font-black text-violet-700">QUICK CHALLENGE</span><h3 className="mt-3 text-xl font-black">Can you hear the tone?</h3><p className="mt-1 text-xs text-slate-500">Listen first, then choose the tone number.</p></div><div className="rounded-2xl bg-violet-50 px-4 py-2 text-xs font-black text-violet-700">{finished ? `${score} / ${toneQuiz.length}` : `${quizIndex+1} / ${toneQuiz.length}`}</div></div>
      {finished ? <div className="mt-5 rounded-2xl bg-gradient-to-r from-emerald-50 to-cyan-50 p-6 text-center"><div className="text-4xl">🏆</div><h4 className="mt-2 text-2xl font-black">{score >= 12 ? "Tone champion!" : score >= 9 ? "Lovely progress!" : "Keep practising!"}</h4><p className="mt-1 text-sm text-slate-600">You identified {score} of {toneQuiz.length} tones correctly, including the neutral tone.</p><button onClick={restart} className="mt-4 rounded-xl bg-violet-700 px-5 py-3 text-xs font-black text-white">Play again</button></div> : <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-center"><div className="rounded-2xl bg-[#F7F4FF] p-5 text-center"><div className="text-5xl">{q.emoji}</div><div className="mt-2 text-6xl font-black text-slate-900">{q.hanzi}</div><div className="mt-1 text-xl font-black text-violet-700">{q.pinyin}</div><div className="mt-1 text-sm text-slate-500">{q.meaning}</div><button onClick={() => onSpeak(q.hanzi)} className="mt-3 rounded-full bg-white px-4 py-2 text-xs font-black text-violet-700 shadow-sm">🔊 Play sound</button></div><div><div className="grid grid-cols-2 gap-2">{[1,2,3,4,0].map(n=><button key={n} onClick={() => choose(n)} disabled={choice!==null} className={`rounded-2xl border px-5 py-4 text-lg font-black transition ${choice===n ? (n===q.tone ? "border-emerald-400 bg-emerald-100 text-emerald-800" : "border-rose-300 bg-rose-50 text-rose-700") : choice!==null && n===q.tone ? "border-emerald-300 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50"}`}>{n===0?"Neutral":`Tone ${n}`} {choice!==null&&n===q.tone?"✓":""}</button>)}</div>{choice!==null&&<div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs"><b className={choice===q.tone?"text-emerald-700":"text-rose-700"}>{choice===q.tone?"Correct! 🎉":`Not quite — this is tone ${q.tone}.`}</b><span className="ml-1 text-slate-600">{q.hanzi} is {q.meaning}.</span><button onClick={next} className="mt-3 block w-full rounded-xl bg-slate-900 py-3 text-xs font-black text-white">{quizIndex===toneQuiz.length-1?"See results":"Next sound →"}</button></div>}</div></div>}
    </section>
  </div>;
}

type Radical = { id:number; forms:string; pinyin:string; meaning:string; strokes:number; top50:boolean; notes:string[]; examples:string };
export function RadicalExplorer({ onSpeak }: { onSpeak: Speak }) {
  const [query,setQuery]=useState("");
  const [top50,setTop50]=useState(true);
  const [stroke,setStroke]=useState("all");
  const [page,setPage]=useState(0);
  const [selected,setSelected]=useState<Radical|null>(null);
  const list=radicals as Radical[];
  const filtered=useMemo(()=>list.filter(r=>(!top50||r.top50)&&(stroke==="all"||r.strokes===Number(stroke))&&(`${r.forms} ${r.pinyin} ${r.meaning} ${r.examples} ${r.notes.join(" ")}`.toLowerCase().includes(query.toLowerCase().trim()))),[list,top50,stroke,query]);
  const pageSize=24, visible=filtered.slice(page*pageSize,(page+1)*pageSize);
  function filterTop(){setTop50(v=>!v);setPage(0);}
  return <div className="space-y-5">
    <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#E6F8EF] via-[#E6F4FF] to-[#FFF0E4] p-5 md:p-7">
      <div className="relative z-10 max-w-2xl"><span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-black tracking-widest text-emerald-800">CHARACTER DETECTIVE</span><h2 className="mt-4 text-3xl font-black text-slate-900">Find the clue inside a character 🔎</h2><p className="mt-2 text-sm leading-6 text-slate-600">Explore all 214 Kangxi radicals. Start with the top 50 highlighted in your guide, then inspect the forms, meanings and everyday character examples.</p><div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-white px-3 py-2 text-xs font-black text-emerald-800">214 radicals</span><span className="rounded-full bg-white px-3 py-2 text-xs font-black text-orange-800">50 high-priority radicals</span><span className="rounded-full bg-white px-3 py-2 text-xs font-black text-violet-800">1–17 strokes</span></div></div><img src="/stickers/panda-reading.svg" alt="Panda reading a character book" className="pointer-events-none absolute -bottom-5 -right-3 hidden w-40 drop-shadow-lg sm:block md:w-52"/>
    </section>
    <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
      <input value={query} onChange={e=>{setQuery(e.target.value);setPage(0);}} placeholder="Search a radical, Pinyin, meaning or example…" className="rounded-xl border border-violet-100 bg-white px-4 py-3 text-sm outline-none focus:border-violet-400"/>
      <button onClick={filterTop} className={`rounded-xl px-4 py-3 text-xs font-black ${top50?"bg-emerald-600 text-white":"border bg-white text-slate-600"}`}>{top50?"★ Top 50":"All 214"}</button>
      <select value={stroke} onChange={e=>{setStroke(e.target.value);setPage(0);}} className="rounded-xl border bg-white px-4 py-3 text-xs font-bold"><option value="all">All strokes</option>{Array.from({length:17},(_,i)=>i+1).map(n=><option key={n} value={n}>{n} strokes</option>)}</select>
    </div>
    <div className="flex items-center justify-between text-xs text-slate-500"><span>{filtered.length} radicals found</span><span>Page {Math.min(page+1,Math.max(1,Math.ceil(filtered.length/pageSize)))} of {Math.max(1,Math.ceil(filtered.length/pageSize))}</span></div>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{visible.map(r=><button key={r.id} onClick={()=>setSelected(r)} className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${selected?.id===r.id?"border-violet-400 bg-violet-50":"border-slate-100 bg-white"}`}>
      <div className="flex items-start justify-between"><span className="text-[10px] font-black text-slate-400">#{r.id} · {r.strokes} strokes</span>{r.top50&&<span className="rounded-full bg-amber-100 px-2 py-1 text-[9px] font-black text-amber-800">TOP 50 ★</span>}</div>
      <div className="mt-2 flex items-center gap-3"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#FFF1E7] to-[#EDE7FF] text-4xl font-black text-slate-900">{r.forms[0]}</div><div><div className="text-base font-black text-slate-800">{r.meaning}</div><div className="mt-1 text-xs font-bold text-violet-700">{r.pinyin}</div><div className="mt-1 text-[10px] text-slate-400">{r.forms}</div></div></div>
    </button>)}</div>
    {filtered.length>pageSize&&<div className="flex justify-center gap-2"><button disabled={page===0} onClick={()=>setPage(v=>v-1)} className="rounded-xl border bg-white px-4 py-2 text-xs font-black disabled:opacity-30">← Previous</button><button disabled={(page+1)*pageSize>=filtered.length} onClick={()=>setPage(v=>v+1)} className="rounded-xl border bg-white px-4 py-2 text-xs font-black disabled:opacity-30">More radicals →</button></div>}
    {selected&&<div className="rounded-3xl border-2 border-violet-100 bg-white p-5 shadow-lg md:p-7"><div className="flex items-start justify-between gap-3"><div><span className="rounded-full bg-violet-100 px-3 py-1 text-[10px] font-black text-violet-700">RADICAL #{selected.id}</span><div className="mt-3 flex items-center gap-4"><div className="text-7xl font-black text-slate-900">{selected.forms}</div><div><h3 className="text-2xl font-black">{selected.meaning}</h3><p className="mt-1 text-sm font-bold text-violet-700">{selected.pinyin} · {selected.strokes} strokes</p></div></div></div><button onClick={()=>setSelected(null)} className="rounded-full bg-slate-100 px-3 py-2 text-xs font-black">Close ✕</button></div>
      {selected.notes.length>0&&<div className="mt-4 rounded-xl bg-sky-50 p-4 text-xs leading-5 text-sky-900"><b>Forms and name</b><p className="mt-1">{selected.notes.join(" · ")}</p></div>}
      <div className="mt-4 rounded-xl bg-emerald-50 p-4"><b className="text-xs text-emerald-900">Example characters</b><p className="mt-2 text-sm leading-6 text-emerald-950">{selected.examples||"The source list does not show example characters for this entry."}</p><p className="mt-2 text-[10px] text-emerald-800">A radical is a clue to a character's meaning family, not a guaranteed definition of the whole character.</p></div>
      <div className="mt-4 flex flex-wrap gap-2"><button onClick={()=>onSpeak(selected.forms)} className="rounded-xl bg-violet-700 px-4 py-3 text-xs font-black text-white">🔊 Hear the form</button><button onClick={()=>onSpeak(selected.pinyin)} className="rounded-xl border px-4 py-3 text-xs font-black">Hear Pinyin</button></div>
    </div>}
  </div>;
}

const courseLessons = [
  {n:1,title:"Hello! What's your name?",focus:"Greetings, names, 是 and 吗",icon:"👋",example:"你好，我叫安娜。",pinyin:"Nǐ hǎo, wǒ jiào Ānnà.",english:"Hello, my name is Anna.",tip:"Use 叫 to say what someone is called."},
  {n:2,title:"Nice to meet you",focus:"Age, numbers, telephone numbers and polite replies",icon:"🤝",example:"我今年二十岁。",pinyin:"Wǒ jīnnián èrshí suì.",english:"I am twenty this year.",tip:"Use 二 for counting; use 两 before many measure words."},
  {n:3,title:"Who is this?",focus:"Family, people, pets, 有 and 的",icon:"👨‍👩‍👧",example:"这是我的朋友。",pinyin:"Zhè shì wǒ de péngyou.",english:"This is my friend.",tip:"的 links a possessor to a noun."},
  {n:4,title:"What work do you do?",focus:"Study, work, countries, languages and 在",icon:"🎓",example:"我在大学学习中文。",pinyin:"Wǒ zài dàxué xuéxí Zhōngwén.",english:"I study Chinese at university.",tip:"A place phrase usually appears before the main action."},
  {n:5,title:"What would you like to eat?",focus:"Food, drinks, preferences, 想 and measure words",icon:"🥟",example:"我想吃米饭，也想喝茶。",pinyin:"Wǒ xiǎng chī mǐfàn, yě xiǎng hē chá.",english:"I'd like rice and I would also like tea.",tip:"Use 吃 for food and 喝 for drinks."},
  {n:6,title:"Are you free tomorrow?",focus:"Days, dates, clock time and making plans",icon:"🗓️",example:"你明天有时间吗？",pinyin:"Nǐ míngtiān yǒu shíjiān ma?",english:"Do you have time tomorrow?",tip:"Put the time before the action."},
  {n:7,title:"How much is this one?",focus:"Shopping, prices, buying and comparing",icon:"🛍️",example:"这个多少钱？",pinyin:"Zhège duōshao qián?",english:"How much is this?",tip:"多少钱 asks the price; 买 is buy and 卖 is sell."},
  {n:8,title:"Where is my phone?",focus:"Objects, locations, 在 and position words",icon:"📱",example:"我的手机在桌子上。",pinyin:"Wǒ de shǒujī zài zhuōzi shàng.",english:"My phone is on the table.",tip:"Position words such as 上 and 下面 follow the place noun."},
  {n:9,title:"Finding the bookshop",focus:"Directions, asking the way and transport",icon:"🧭",example:"请问，书店在哪里？",pinyin:"Qǐngwèn, shūdiàn zài nǎlǐ?",english:"Excuse me, where is the bookshop?",tip:"Question words stay in the position where the answer belongs."},
  {n:10,title:"A busy day",focus:"Daily routines, actions happening now and time phrases",icon:"⏰",example:"我现在正在上课。",pinyin:"Wǒ xiànzài zhèngzài shàngkè.",english:"I am in class right now.",tip:"正在 highlights an action in progress."},
  {n:11,title:"After the film",focus:"Opinions, feelings, weather and simple reactions",icon:"🎬",example:"我觉得这部电影很好看。",pinyin:"Wǒ juéde zhè bù diànyǐng hěn hǎokàn.",english:"I think this movie is very good.",tip:"觉得 introduces what you think or feel."},
  {n:12,title:"Calling in sick",focus:"Health, asking permission and polite requests",icon:"☎️",example:"我不舒服，可以休息吗？",pinyin:"Wǒ bù shūfu, kěyǐ xiūxi ma?",english:"I don't feel well. May I rest?",tip:"可以 asks whether something is permitted."}
];

const lessonWordSets = [
  ["你好 nǐ hǎo · hello","名字 míngzi · name","学生 xuésheng · student","老师 lǎoshī · teacher"],
  ["零 líng · zero","岁 suì · years old","多少 duōshao · how many","手机 shǒujī · mobile phone"],
  ["家 jiā · home","妈妈 māma · mother","朋友 péngyou · friend","有 yǒu · have"],
  ["大学 dàxué · university","学习 xuéxí · study","工作 gōngzuò · work","中文 Zhōngwén · Chinese"],
  ["吃 chī · eat","喝 hē · drink","米饭 mǐfàn · cooked rice","茶 chá · tea"],
  ["今天 jīntiān · today","明天 míngtiān · tomorrow","星期 xīngqī · week","时间 shíjiān · time"],
  ["这个 zhège · this","多少钱 duōshao qián · how much","买 mǎi · buy","便宜 piányi · inexpensive"],
  ["手机 shǒujī · phone","桌子 zhuōzi · table","椅子 yǐzi · chair","下面 xiàmiàn · underneath"],
  ["请问 qǐngwèn · excuse me","哪里 nǎlǐ · where","书店 shūdiàn · bookshop","地铁 dìtiě · subway"],
  ["现在 xiànzài · now","正在 zhèngzài · in progress","上课 shàngkè · attend class","休息 xiūxi · rest"],
  ["觉得 juéde · think; feel","好看 hǎokàn · good-looking","电影 diànyǐng · movie","天气 tiānqì · weather"],
  ["不舒服 bù shūfu · unwell","可以 kěyǐ · may; can","医院 yīyuàn · hospital","休息 xiūxi · rest"]
];

const bookCards = [
  {title:"HSK 1 Course Book",subtitle:"12 lessons · 3 reviews",icon:"📘",tone:"bg-orange-50",detail:"The course starts with Pinyin and the four tones, then moves through introductions, family, study/work, food, plans, shopping, directions, daily routines, opinions and asking for help when sick.",activity:"Open the 12-lesson roadmap",target:"roadmap"},
  {title:"Complete HSK 1 Workbook Pack",subtitle:"7 workbooks · 300 HSK 1 words",icon:"🧩",tone:"bg-violet-50",detail:"Your 269-page pack contains seven workbooks: reading practice, themed vocabulary recall, guided writing, the 300-word list, 30 worksheets, a 40-question mock and flashcards. The app now has an original 30-task worksheet pack, a reading lab and an original 40-question mock.",activity:"Open 30 worksheet tasks",target:"worksheets"},
  {title:"All 214 Chinese Radicals",subtitle:"214 entries · top 50 marked",icon:"🔎",tone:"bg-emerald-50",detail:"The radical guide groups all 214 radicals by stroke count and gives Pinyin, meanings, variant forms and example characters. The top 50 are highlighted.",activity:"Explore all radicals",target:"radicals"},
  {title:"Chinese Characters Practice Book",subtitle:"200 characters · 50 radicals",icon:"✍️",tone:"bg-amber-50",detail:"The workbook covers 200 everyday characters in two component-based sets, plus 50 radicals, stroke-order rules and look-alike characters. The writing lab now includes 198 distinct character cards drawn from those two sets; two forms overlap between them.",activity:"Open handwriting lab",target:"writing"},
  {title:"Chinese Grammar Practice Book",subtitle:"24 core patterns",icon:"🧠",tone:"bg-sky-50",detail:"The grammar collection moves from identity, questions and possession to negation, modal verbs, aspect, comparisons, reason/result and suggestions.",activity:"Open grammar lessons",target:"grammar"},
  {title:"Build Mandarin Sentences",subtitle:"Who · when · where · action",icon:"🧱",tone:"bg-pink-50",detail:"Build a sentence one block at a time. Put time and location before the main action, and keep question words in their normal answer slot.",activity:"Build a sentence",target:"builder"},
  {title:"Everyday Story Club",subtitle:"8 practical graded readings",icon:"📖",tone:"bg-rose-50",detail:"Eight original stories for university life, cafés, study, problem-solving and work. Use the read-with-Pinyin, read-without-Pinyin, comprehension and retelling routine.",activity:"Read stories",target:"stories"},
  {title:"HSK 1–2 Stories & Fairy Tales",subtitle:"27 companion readings · 99 source chapters",icon:"🏮",tone:"bg-yellow-50",detail:"The app includes 27 newly written companion readings matching the anthology's reading map, with Pinyin, English, linked vocabulary and comprehension checks. The original 99 source chapters remain in your PDF and are not copied into the app.",activity:"Read 27 companion stories",target:"stories"},
  {title:"1,000 Most Common Chinese Words",subtitle:"Ranks 1–1,000 · exact frequency order",icon:"📊",tone:"bg-cyan-50",detail:"The complete uploaded frequency list is now a separate searchable track with rank, Pinyin, part of speech, source HSK label, English meaning, example phrase, audio and flashcards.",activity:"Browse frequency list",target:"frequency"},
  {title:"TOCFL Band A Practice",subtitle:"Traditional Chinese · Taiwan",icon:"🧋",tone:"bg-lime-50",detail:"The uploaded paper uses Traditional Chinese and covers 30 listening plus 34 reading questions. It is a separate Taiwan-focused resource; the app does not yet contain a dedicated TOCFL practice test.",activity:"View Taiwan-track note",target:"tocfl"},
  {title:"HSK 1 Reading Practice",subtitle:"Signs · messages · 6 micro-stories",icon:"🚪",tone:"bg-teal-50",detail:"The reading workbook teaches signs for entrances, exits, restrooms, push/pull, floor directions and short everyday notes. The app adds an original 14-item reading lab with eight sign tasks and six short messages or micro-stories.",activity:"Open reading lab",target:"readinglab"},
  {title:"HSK 1 Guided Writing Workbook",subtitle:"60+ characters · sentences · short texts",icon:"✍️",tone:"bg-fuchsia-50",detail:"The separate writing guide moves from character strokes to sentence building and a short self-introduction or message. The app connects its routine to the 198 character cards and writing canvas.",activity:"Open guided writing",target:"writing"},
  {title:"HSK 1 Workbook",subtitle:"12 lessons · 30 worksheets · 3 reviews",icon:"📝",tone:"bg-cyan-50",detail:"This pack includes seven workbooks: reading practice, themed vocabulary recall, guided writing, the 300-word list, 30 worksheets, a 40-question mock and flashcards. The app now has an original 30-task worksheet pack.",activity:"Open 30 worksheet tasks",target:"worksheets"},
  {title:"HSK 1 Mock Test",subtitle:"20 listening + 20 reading questions",icon:"⏱️",tone:"bg-rose-50",detail:"Your uploaded mock test has separate listening and reading sections with a transcript and answer key. The app now includes an original 40-question practice mock using the same broad 20 + 20 split.",activity:"Open practice centre",target:"exam"}
] as const;

export function BookLibrary({ onSpeak, onNavigate, completedLessons = [], onCompleteLesson }: { onSpeak: Speak; onNavigate: Navigate; completedLessons?: string[]; onCompleteLesson?: (lesson: number) => void }) {
  const [lesson,setLesson]=useState(0);
  const [resourceNote,setResourceNote]=useState("");
  function open(target:string) {
    if(target==="tocfl") { setResourceNote("TOCFL Band A is the Taiwan-focused Traditional Chinese paper you uploaded. It remains separate from this HSK 3.0 Simplified Chinese course; a dedicated TOCFL test module has not been added yet."); return; }
    if(target==="roadmap") { setLesson(0); document.getElementById("course-roadmap")?.scrollIntoView({behavior:"smooth",block:"start"}); return; }
    const map:Record<string,Parameters<Navigate>[0]>={radicals:"Radicals",writing:"Writing lab",grammar:"Grammar",builder:"Sentence builder",stories:"Stories",vocab:"Vocabulary",frequency:"Frequency list",readinglab:"Reading lab",worksheets:"Worksheet pack",exam:"HSK exam center"};
    const dest=map[target]; if(dest) onNavigate(dest);
  }
  return <div className="space-y-6">
    <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#FFF0DF] via-[#FFE7F0] to-[#E8F0FF] p-5 md:p-7">
      <div className="relative z-10 max-w-2xl"><span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-black tracking-widest text-[#A65C54]">YOUR UPLOADED STUDY SHELF</span><h2 className="mt-4 text-3xl font-black text-[#34243E] md:text-4xl">Turn your books into daily practice 📚</h2><p className="mt-2 max-w-xl text-sm leading-6 text-[#6D5A6F]">The app turns the themes and study methods from your books into interactive lessons, quizzes, tone practice and character activities. The original PDFs remain your reference copies.</p><div className="mt-4 flex flex-wrap gap-2"><button onClick={()=>onNavigate("Tones")} className="rounded-xl bg-[#F47762] px-4 py-3 text-xs font-black text-white">Start with tones</button><button onClick={()=>onNavigate("Radicals")} className="rounded-xl bg-white px-4 py-3 text-xs font-black text-violet-700 shadow-sm">Explore radicals</button></div></div><img src="/stickers/panda-reading.svg" alt="Panda holding an open book" className="pointer-events-none absolute -bottom-8 -right-2 hidden w-48 sm:block md:w-60"/>
    </section>
    {resourceNote&&<div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-4 text-xs leading-5 text-cyan-950">{resourceNote}</div>}
    <section><div className="mb-3 flex items-end justify-between"><div><h3 className="text-xl font-black">Your book shelf</h3><p className="mt-1 text-xs text-slate-500">{bookCards.length} learning resources, connected to app activities.</p></div><span className="rounded-full bg-violet-50 px-3 py-1 text-[10px] font-black text-violet-700">{bookCards.length} resources</span></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{bookCards.map((b,i)=><article key={b.title} className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><div className="flex items-start justify-between"><div className={`grid h-12 w-12 place-items-center rounded-2xl ${b.tone} text-2xl`}>{b.icon}</div><span className="rounded-full bg-slate-50 px-2.5 py-1 text-[9px] font-black text-slate-500">{b.subtitle}</span></div><h4 className="mt-4 text-base font-black text-slate-900">{b.title}</h4><p className="mt-2 text-xs leading-5 text-slate-500">{b.detail}</p><button onClick={()=>open(b.target)} className="mt-4 rounded-xl bg-slate-900 px-4 py-2.5 text-[10px] font-black text-white">{b.activity} →</button></article>)}</div></section>
    <section id="course-roadmap" className="rounded-3xl border border-orange-100 bg-white p-5 md:p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><span className="rounded-full bg-orange-100 px-3 py-1 text-[10px] font-black text-orange-800">HSK 1 COURSE ROADMAP</span><h3 className="mt-3 text-xl font-black">12 lessons, one practical step at a time</h3><p className="mt-1 text-xs text-slate-500">Each lesson includes a small theme, one useful phrase and a teaching tip.</p></div><img src="/stickers/panda-teacher.svg" alt="" className="h-20 w-20 object-contain"/></div>
      <div className="mt-5 grid gap-3 lg:grid-cols-[250px_1fr]"><div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">{courseLessons.map((l,i)=><button key={l.n} onClick={()=>setLesson(i)} className={`rounded-xl border p-3 text-left ${lesson===i?"border-orange-300 bg-orange-50":"border-slate-100 bg-slate-50"}`}><div className="flex items-center justify-between"><span className="text-xl">{l.icon}</span><span className="text-[9px] font-black text-slate-400">#{l.n}</span></div><b className="mt-2 block text-[11px] leading-4 text-slate-800">{l.title}</b></button>)}</div>
        <div className="rounded-2xl bg-gradient-to-br from-[#FFF6E9] to-[#F1F1FF] p-5"><span className="text-[10px] font-black tracking-widest text-orange-700">LESSON {courseLessons[lesson].n} / 12</span><h4 className="mt-2 text-xl font-black">{courseLessons[lesson].icon} {courseLessons[lesson].title}</h4><p className="mt-2 text-xs text-slate-600">{courseLessons[lesson].focus}</p><div className="mt-4 flex flex-wrap gap-2">{lessonWordSets[lesson].map(word=><span key={word} className="rounded-full border border-white bg-white/85 px-3 py-2 text-[10px] font-bold text-slate-700">{word}</span>)}</div><div className="mt-4 rounded-2xl border border-white bg-white/85 p-4"><div className="text-2xl font-black text-slate-900">{courseLessons[lesson].example}</div><div className="mt-1 text-xs font-bold text-violet-700">{courseLessons[lesson].pinyin}</div><div className="mt-1 text-xs text-slate-600">{courseLessons[lesson].english}</div><button onClick={()=>onSpeak(courseLessons[lesson].example)} className="mt-3 rounded-lg bg-violet-50 px-3 py-2 text-xs font-black text-violet-700">🔊 Listen</button></div><p className="mt-3 rounded-xl bg-white/75 p-3 text-xs leading-5 text-slate-600"><b>Teacher's tip:</b> {courseLessons[lesson].tip}</p><button onClick={()=>onCompleteLesson?.(courseLessons[lesson].n)} disabled={completedLessons.includes("book:hsk1-"+courseLessons[lesson].n)} className="mt-4 rounded-xl bg-[#F47762] px-4 py-3 text-xs font-black text-white disabled:cursor-default disabled:bg-emerald-600">{completedLessons.includes("book:hsk1-"+courseLessons[lesson].n)?"Lesson completed ✓":"Mark lesson complete · +5 XP"}</button></div></div>
    </section>
    <section className="grid gap-3 lg:grid-cols-2">
      <article className="rounded-3xl border border-rose-100 bg-gradient-to-br from-[#FFF0E9] to-[#FFEAF4] p-5"><div className="flex items-center gap-3"><img src="/stickers/panda-reading.svg" alt="" className="h-16 w-16 object-contain"/><div><span className="text-[10px] font-black text-rose-700">FROM YOUR STORY BOOKS</span><h3 className="mt-1 text-lg font-black">Read · understand · retell</h3></div></div><ol className="mt-3 space-y-2 text-xs leading-5 text-slate-700"><li>1. Look at the title and picture; predict what may happen.</li><li>2. Read once with Pinyin, then hide it and read the Hanzi again.</li><li>3. Answer a comprehension question without looking back.</li><li>4. Retell the story in five or six simple sentences.</li></ol><button onClick={()=>onNavigate("Stories")} className="mt-4 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-rose-700">Visit Story Club →</button></article>
      <article className="rounded-3xl border border-amber-100 bg-gradient-to-br from-[#FFF6E4] to-[#F3EDFF] p-5"><div className="flex items-center gap-3"><img src="/stickers/panda-writing.svg" alt="" className="h-16 w-16 object-contain"/><div><span className="text-[10px] font-black text-amber-800">FROM YOUR WRITING WORKBOOK</span><h3 className="mt-1 text-lg font-black">Learn · practise · write</h3></div></div><ol className="mt-3 space-y-2 text-xs leading-5 text-slate-700"><li>1. Notice the character's component and basic strokes.</li><li>2. Copy the character, saying its sound and meaning aloud.</li><li>3. Use it in a sentence you can say in real life.</li><li>4. Finish with a short self-introduction or message.</li></ol><button onClick={()=>onNavigate("Writing lab")} className="mt-4 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-amber-800">Visit Writing Lab →</button></article>
    </section>
    <section className="rounded-3xl border border-violet-100 bg-[#F7F3FF] p-5"><h3 className="font-black">Recommended learning order</h3><div className="mt-3 grid gap-2 md:grid-cols-4">{[{n:"01",title:"Sounds & tones",desc:"Learn Pinyin before memorising words.",target:"Tones",emoji:"🎵"},{n:"02",title:"Words & characters",desc:"Build vocabulary and notice components.",target:"Vocabulary",emoji:"🧩"},{n:"03",title:"Grammar & order",desc:"Learn patterns, then build a sentence.",target:"Grammar",emoji:"🧱"},{n:"04",title:"Stories & review",desc:"Read, listen, answer and retell.",target:"Stories",emoji:"📖"}].map(s=><button key={s.n} onClick={()=>onNavigate(s.target as Parameters<Navigate>[0])} className="rounded-2xl bg-white p-4 text-left"><span className="text-xl">{s.emoji}</span><span className="ml-2 text-[10px] font-black text-violet-700">{s.n}</span><b className="mt-2 block text-xs">{s.title}</b><p className="mt-1 text-[10px] leading-4 text-slate-500">{s.desc}</p></button>)}</div></section>
  </div>;
}

const pictureWords = [
  {emoji:"🍎",hanzi:"苹果",pinyin:"píngguǒ",meaning:"apple",category:"Fruit",options:["苹果","香蕉","西瓜"]},
  {emoji:"🐱",hanzi:"猫",pinyin:"māo",meaning:"cat",category:"Animals",options:["狗","猫","鸟"]},
  {emoji:"🐶",hanzi:"狗",pinyin:"gǒu",meaning:"dog",category:"Animals",options:["狗","猫","鱼"]},
  {emoji:"🍵",hanzi:"茶",pinyin:"chá",meaning:"tea",category:"Food & drink",options:["水","茶","咖啡"]},
  {emoji:"📱",hanzi:"手机",pinyin:"shǒujī",meaning:"mobile phone",category:"Study & tech",options:["电脑","手机","电话"]},
  {emoji:"📚",hanzi:"书",pinyin:"shū",meaning:"book",category:"Study & tech",options:["书","桌子","椅子"]},
  {emoji:"🏫",hanzi:"学校",pinyin:"xuéxiào",meaning:"school",category:"Places",options:["医院","学校","商店"]},
  {emoji:"🍚",hanzi:"米饭",pinyin:"mǐfàn",meaning:"cooked rice",category:"Food & drink",options:["面条","米饭","水果"]},
  {emoji:"🚌",hanzi:"公共汽车",pinyin:"gōnggòng qìchē",meaning:"bus",category:"Transport",options:["出租车","地铁","公共汽车"]},
  {emoji:"🏠",hanzi:"家",pinyin:"jiā",meaning:"home",category:"Places",options:["家","公司","学校"]},
  {emoji:"🍌",hanzi:"香蕉",pinyin:"xiāngjiāo",meaning:"banana",category:"Fruit",options:["苹果","香蕉","葡萄"]},
  {emoji:"🍉",hanzi:"西瓜",pinyin:"xīguā",meaning:"watermelon",category:"Fruit",options:["西瓜","香蕉","橙子"]},
  {emoji:"☕",hanzi:"咖啡",pinyin:"kāfēi",meaning:"coffee",category:"Food & drink",options:["茶","咖啡","牛奶"]},
  {emoji:"🥛",hanzi:"牛奶",pinyin:"niúnǎi",meaning:"milk",category:"Food & drink",options:["水","牛奶","果汁"]},
  {emoji:"🐟",hanzi:"鱼",pinyin:"yú",meaning:"fish",category:"Animals",options:["鸟","狗","鱼"]},
  {emoji:"🖥️",hanzi:"电脑",pinyin:"diànnǎo",meaning:"computer",category:"Study & tech",options:["电脑","手机","书"]},
  {emoji:"🏥",hanzi:"医院",pinyin:"yīyuàn",meaning:"hospital",category:"Places",options:["学校","医院","公园"]},
  {emoji:"🛍️",hanzi:"商店",pinyin:"shāngdiàn",meaning:"shop",category:"Places",options:["商店","医院","家"]},
  {emoji:"🚕",hanzi:"出租车",pinyin:"chūzūchē",meaning:"taxi",category:"Transport",options:["地铁","公共汽车","出租车"]},
  {emoji:"🚇",hanzi:"地铁",pinyin:"dìtiě",meaning:"subway",category:"Transport",options:["地铁","飞机","出租车"]},
  {emoji:"🌧️",hanzi:"雨",pinyin:"yǔ",meaning:"rain",category:"Weather & nature",options:["雪","雨","风"]},
  {emoji:"🌞",hanzi:"太阳",pinyin:"tàiyáng",meaning:"sun",category:"Weather & nature",options:["月亮","太阳","星星"]},
  {emoji:"🪑",hanzi:"椅子",pinyin:"yǐzi",meaning:"chair",category:"Home",options:["桌子","椅子","门"]},
  {emoji:"🎒",hanzi:"书包",pinyin:"shūbāo",meaning:"schoolbag",category:"Study & tech",options:["书包","手机","衣服"]},
  {emoji:"🥟",hanzi:"饺子",pinyin:"jiǎozi",meaning:"dumplings",category:"Food & drink",options:["米饭","饺子","面包"]},
  {emoji:"⚽",hanzi:"足球",pinyin:"zúqiú",meaning:"football",category:"Sports",options:["篮球","足球","电影"]},
  {emoji:"🧑‍🎓",hanzi:"学生",pinyin:"xuésheng",meaning:"student",category:"People",options:["老师","学生","朋友"]},
  {emoji:"🧑‍🏫",hanzi:"老师",pinyin:"lǎoshī",meaning:"teacher",category:"People",options:["学生","医生","老师"]},
  {emoji:"🌳",hanzi:"树",pinyin:"shù",meaning:"tree",category:"Weather & nature",options:["花","树","山"]},
  {emoji:"⛰️",hanzi:"山",pinyin:"shān",meaning:"mountain",category:"Weather & nature",options:["河","山","海"]}
];

export function PictureWordQuiz({ onSpeak, onAward }: { onSpeak: Speak; onAward?: Award }) {
  const [index,setIndex]=useState(0),[choice,setChoice]=useState<string|null>(null),[score,setScore]=useState(0),[done,setDone]=useState(false);
  const q=pictureWords[index];
  function answer(v:string){if(choice!==null)return;setChoice(v);if(v===q.hanzi){setScore(s=>s+1);onAward?.(2);}}
  function next(){if(index===pictureWords.length-1)setDone(true);else{setIndex(v=>v+1);setChoice(null);}}
  function reset(){setIndex(0);setChoice(null);setScore(0);setDone(false);}
  return <div className="space-y-5">
    <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#E3F8EF] via-[#E3F3FF] to-[#FFF0DA] p-5"><div className="relative z-10 max-w-xl"><span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-black text-emerald-800">LOOK · SAY · REMEMBER</span><h2 className="mt-3 text-3xl font-black">Picture-word match! 🎯</h2><p className="mt-2 text-sm leading-6 text-slate-600">Look at the picture, choose the Chinese word, then listen and say it back. A little visual memory goes a long way.</p></div><img src="/stickers/panda-listening.svg" alt="Panda listening" className="absolute -bottom-4 -right-2 hidden w-40 sm:block"/></section>
    {done?<div className="rounded-3xl bg-white p-8 text-center shadow-sm"><div className="text-5xl">🎉</div><h3 className="mt-3 text-2xl font-black">Round complete!</h3><div className="mt-2 text-4xl font-black text-violet-700">{score} / {pictureWords.length}</div><p className="mt-2 text-sm text-slate-500">You matched {score} pictures correctly.</p><button onClick={reset} className="mt-5 rounded-xl bg-violet-700 px-5 py-3 text-xs font-black text-white">Play again</button></div>:<div className="mx-auto max-w-2xl rounded-3xl border border-violet-100 bg-white p-5 shadow-sm md:p-8"><div className="flex items-center justify-between text-xs font-black text-slate-400"><span>PICTURE {index+1} / {pictureWords.length}</span><span>{score} correct ⭐</span><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black text-emerald-700">{q.category}</span></div><div className="mt-5 rounded-[28px] bg-gradient-to-br from-[#FFF4E8] to-[#F1EBFF] p-8 text-center"><div className="text-8xl drop-shadow-sm hanzi-float">{q.emoji}</div><p className="mt-3 text-xs font-bold text-slate-500">Which Chinese word matches this picture?</p><span className="mt-2 inline-flex rounded-full bg-white/75 px-3 py-1 text-[9px] font-black uppercase tracking-widest text-slate-400">Look · recall · choose</span></div><div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">{q.options.map(o=><button key={o} disabled={choice!==null} onClick={()=>answer(o)} className={`rounded-xl border px-3 py-4 text-lg font-black ${choice===o?(o===q.hanzi?"border-emerald-300 bg-emerald-50 text-emerald-800":"border-rose-300 bg-rose-50 text-rose-800"):choice!==null&&o===q.hanzi?"border-emerald-300 bg-emerald-50 text-emerald-800":"border-slate-100 bg-white hover:border-violet-300"}`}>{o}</button>)}</div>{choice!==null&&<div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4"><div><b className={choice===q.hanzi?"text-emerald-700":"text-rose-700"}>{choice===q.hanzi?"Correct! ✨":"Let's remember it!"}</b><div className="mt-1 text-lg font-black">{q.hanzi} <span className="text-sm font-bold text-violet-700">{q.pinyin}</span></div><p className="text-xs text-slate-500">{q.meaning}</p></div><div className="flex gap-2"><button onClick={()=>onSpeak(q.hanzi)} className="rounded-xl bg-white px-3 py-3 text-xs font-black text-violet-700">🔊 Hear</button><button onClick={next} className="rounded-xl bg-slate-900 px-4 py-3 text-xs font-black text-white">Next →</button></div></div>}</div>}
  </div>;
}


type FrequencyWord = {rank:number;hanzi:string;pinyin:string;pos:string;hsk:number|null;meaning:string;example:string};
const frequencyWords = frequencyData.words as FrequencyWord[];
const frequencyPictures:Record<string,string> = {
  "我":"🙋","的":"🔗","了":"✅","你":"🙂","是":"✔️","在":"📍","他":"👨","吗":"❓",
  "有":"🧺","不":"🚫","我们":"👫","很":"✨","去":"🚶","说":"💬","好":"🌟","她":"👩",
  "什么":"❔","要":"🎯","人":"🧍","会":"💡","都":"👥","这":"👉","就":"⚡","做":"🛠️",
  "没有":"❌","想":"💭","喜欢":"❤️","吃":"🥢","来":"👋","给":"🎁","看":"👀","上":"⬆️",
  "和":"🤝","今天":"☀️","可以":"👍","朋友":"🧑‍🤝‍🧑","明天":"🌅","茶":"🍵","书":"📚","水":"💧",
  "猫":"🐱","狗":"🐶","苹果":"🍎","学校":"🏫","手机":"📱","咖啡":"☕","电影":"🎬","地铁":"🚇",
  "老师":"🧑‍🏫","学生":"🧑‍🎓","足球":"⚽","家":"🏠","医院":"🏥","钱":"💴","工作":"💼"
};
export function FrequencyWordLibrary({onSpeak,onLearned,learnedIds=[]}:{onSpeak:Speak;onLearned?:(rank:number)=>void;learnedIds?:string[]}) {
  const [query,setQuery]=useState("");
  const [hsk,setHsk]=useState("all");
  const [range,setRange]=useState("all");
  const [page,setPage]=useState(0);
  const [mode,setMode]=useState<"browse"|"cards">("browse");
  const [cardIndex,setCardIndex]=useState(0);
  const [showAnswer,setShowAnswer]=useState(false);
  const filtered=useMemo(()=>frequencyWords.filter(w=>
    (range==="all"||w.rank<=100) &&
    (hsk==="all"||(hsk==="none"?w.hsk===null:w.hsk===Number(hsk))) &&
    (!query.trim()||`${w.rank} ${w.hanzi} ${w.pinyin} ${w.meaning} ${w.pos} ${w.example}`.toLowerCase().includes(query.trim().toLowerCase()))
  ),[query,hsk,range]);
  const pageSize=24;
  const visible=filtered.slice(page*pageSize,(page+1)*pageSize);
  const activeCard=filtered.length?filtered[cardIndex%filtered.length]:null;
  function changeFilter(fn:()=>void){fn();setPage(0);setCardIndex(0);setShowAnswer(false);}
  function nextCard(){setCardIndex(v=>(v+1)%Math.max(1,filtered.length));setShowAnswer(false);}
  return <div className="space-y-5">
    <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#FFE5D8] via-[#F5E7FF] to-[#DFF6F3] p-5 md:p-7">
      <div className="relative z-10 max-w-2xl">
        <span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-black tracking-widest text-rose-700">YOUR UPLOADED FREQUENCY BOOK</span>
        <h2 className="mt-4 text-3xl font-black text-slate-900 md:text-4xl">The 1,000 most common words 📚</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">The source book ranks everyday words from most frequent to less frequent. Start with the top 100, learn words in short phrases, and work through ten new words a day.</p>
        <div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-white/90 px-3 py-2 text-xs font-black text-violet-700">1,000 ranked words</span><span className="rounded-full bg-white/90 px-3 py-2 text-xs font-black text-emerald-700">Pinyin + examples</span><span className="rounded-full bg-white/90 px-3 py-2 text-xs font-black text-orange-700">10 words/day · 100 days</span></div>
      </div>
      <img src="/stickers/panda-reading.svg" alt="Panda reading a vocabulary book" className="pointer-events-none absolute -bottom-5 -right-4 hidden w-44 drop-shadow-xl sm:block md:w-56"/>
      <span className="absolute right-44 top-5 rotate-12 text-3xl">✨</span>
    </section>
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="rounded-2xl border border-orange-100 bg-white p-4"><div className="text-[10px] font-black text-orange-700">TOP 100</div><div className="mt-2 text-2xl font-black">50%</div><p className="mt-1 text-[10px] leading-4 text-slate-500">The book highlights how the first 100 words cover a large share of everyday text.</p></div>
      <div className="rounded-2xl border border-violet-100 bg-white p-4"><div className="text-[10px] font-black text-violet-700">SOURCE COVERAGE</div><div className="mt-2 text-2xl font-black">1–1,000</div><p className="mt-1 text-[10px] leading-4 text-slate-500">Frequency order is kept exactly as in the uploaded book.</p></div>
      <div className="rounded-2xl border border-emerald-100 bg-white p-4"><div className="text-[10px] font-black text-emerald-700">DAILY ROUTINE</div><div className="mt-2 text-2xl font-black">10/day</div><p className="mt-1 text-[10px] leading-4 text-slate-500">One hundred days to go through the whole list once.</p></div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex gap-2">
        <button onClick={()=>{setMode("browse");setPage(0);}} className={`rounded-xl px-4 py-3 text-xs font-black ${mode==="browse"?"bg-violet-700 text-white":"border bg-white text-slate-600"}`}>Browse word list</button>
        <button onClick={()=>{setMode("cards");setCardIndex(0);setShowAnswer(false);}} className={`rounded-xl px-4 py-3 text-xs font-black ${mode==="cards"?"bg-violet-700 text-white":"border bg-white text-slate-600"}`}>Flashcards 🎴</button>
      </div>
      <span className="text-xs font-bold text-slate-400">{filtered.length} words in this view</span>
    </div>
    <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto]">
      <input value={query} onChange={e=>changeFilter(()=>setQuery(e.target.value))} placeholder="Search rank, Hanzi, Pinyin, meaning or example…" className="rounded-xl border border-violet-100 bg-white px-4 py-3 text-sm outline-none focus:border-violet-400"/>
      <select value={hsk} onChange={e=>changeFilter(()=>setHsk(e.target.value))} className="rounded-xl border bg-white px-4 py-3 text-xs font-bold"><option value="all">All HSK tags</option>{[1,2,3,4,5,6].map(n=><option key={n} value={String(n)}>HSK {n}</option>)}<option value="none">No HSK tag in source</option></select>
      <select value={range} onChange={e=>changeFilter(()=>setRange(e.target.value))} className="rounded-xl border bg-white px-4 py-3 text-xs font-bold"><option value="all">All 1,000</option><option value="100">Top 100 only</option></select>
    </div>
    {mode==="cards" ? <div className="mx-auto w-full max-w-xl rounded-[30px] border border-violet-100 bg-white p-6 text-center shadow-lg shadow-violet-100/50">
      {activeCard?<><div className="flex items-center justify-between text-[10px] font-black text-slate-400"><span>FREQUENCY RANK #{activeCard.rank}</span><span>{activeCard.hsk===null?"No HSK tag":`HSK ${activeCard.hsk}`}</span></div><div className="mt-7 text-6xl">{frequencyPictures[activeCard.hanzi]||"🀄"}</div><div className="mt-3 text-7xl font-black">{activeCard.hanzi}</div>{showAnswer?<><div className="mt-3 text-xl font-black text-violet-700">{activeCard.pinyin}</div><div className="mt-2 text-base font-bold">{activeCard.meaning}</div><div className="mt-1 text-xs text-slate-400">{activeCard.pos}</div><div className="mt-4 rounded-2xl bg-emerald-50 p-3 text-left"><p className="text-xs font-bold text-emerald-900">{activeCard.example}</p></div><button onClick={()=>onSpeak(activeCard.hanzi)} className="mt-4 rounded-xl bg-white px-4 py-3 text-xs font-black text-violet-700 shadow-sm">🔊 Hear word</button></>:<p className="mt-3 text-sm text-slate-400">Try to recall the Pinyin and meaning before revealing.</p>}<div className="mt-6 flex gap-2"><button onClick={()=>setShowAnswer(v=>!v)} className="flex-1 rounded-xl bg-violet-700 py-3 text-xs font-black text-white">{showAnswer?"Hide answer":"Reveal answer"}</button><button onClick={nextCard} className="rounded-xl border px-4 py-3 text-xs font-black">Next →</button></div><button disabled={learnedIds.includes("frequency-"+activeCard.rank)} onClick={()=>onLearned?.(activeCard.rank)} className="mt-3 w-full rounded-xl bg-emerald-50 py-3 text-xs font-black text-emerald-800 disabled:opacity-50">{learnedIds.includes("frequency-"+activeCard.rank)?"Learned ✓":"Mark this word learned · +10 XP"}</button></>:<div className="py-10 text-sm text-slate-400">No words match this filter. Try another search.</div>}
    </div> : <>
      <div className="flex items-center justify-between text-xs text-slate-400"><span>Showing {filtered.length?Math.min(page*pageSize+1,filtered.length):0}–{Math.min((page+1)*pageSize,filtered.length)} of {filtered.length}</span><span>Source order · rank 1 first</span></div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{visible.map(w=>{const learned=learnedIds.includes("frequency-"+w.rank);return <article key={w.rank} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"><div className="flex items-center justify-between"><span className="rounded-full bg-orange-50 px-2.5 py-1 text-[9px] font-black text-orange-800">RANK #{w.rank}</span><span className="rounded-full bg-violet-50 px-2.5 py-1 text-[9px] font-black text-violet-700">{w.hsk===null?"HSK —":`HSK ${w.hsk}`}</span></div><div className="mt-3 flex items-center gap-3"><span className="text-3xl">{frequencyPictures[w.hanzi]||"🀄"}</span><div className="min-w-0"><div className="text-3xl font-black text-slate-900">{w.hanzi}</div><div className="text-sm font-black text-violet-700">{w.pinyin}</div></div><button onClick={()=>onSpeak(w.hanzi)} className="ml-auto rounded-xl bg-violet-50 p-2.5 text-violet-700" aria-label={`Listen to ${w.hanzi}`}>🔊</button></div><div className="mt-3 text-sm font-extrabold text-slate-800">{w.meaning}</div><div className="mt-1 text-[10px] text-slate-400">{w.pos}</div><div className="mt-3 rounded-xl bg-slate-50 p-3 text-[10px] leading-5 text-slate-600">{w.example}</div><button onClick={()=>onLearned?.(w.rank)} disabled={learned} className="mt-3 w-full rounded-lg bg-emerald-50 py-2.5 text-[10px] font-black text-emerald-800 disabled:opacity-50">{learned?"Learned ✓":"Mark learned · +10 XP"}</button></article>;})}</div>
      {filtered.length>pageSize&&<div className="flex justify-center gap-2"><button disabled={page===0} onClick={()=>setPage(v=>v-1)} className="rounded-xl border bg-white px-4 py-2.5 text-xs font-black disabled:opacity-30">← Previous</button><button disabled={(page+1)*pageSize>=filtered.length} onClick={()=>setPage(v=>v+1)} className="rounded-xl border bg-white px-4 py-2.5 text-xs font-black disabled:opacity-30">Next words →</button></div>}
    </>}
    <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4 text-[10px] leading-5 text-sky-900"><b>Source note:</b> The rank and HSK tag are kept from your uploaded frequency book. This is a separate frequency ranking, not the official HSK vocabulary sequence; HSK tags are the source's annotations.</div>
  </div>;
}

type ReadingItem = {id:string;group:"Signs"|"Messages & micro-stories";title:string;hanzi:string;pinyin:string;english:string;question:string;options:string[];answer:string;explanation:string};
const readingItems:ReadingItem[] = [
  {id:"sign-entrance",group:"Signs",title:"Station sign · 入口",hanzi:"入口",pinyin:"rùkǒu",english:"Entrance",question:"Which sign tells you where to enter?",options:["入口","出口","洗手间"],answer:"入口",explanation:"入 means enter and 口 means opening: 入口 is the entrance."},
  {id:"sign-exit",group:"Signs",title:"Station sign · 出口",hanzi:"出口",pinyin:"chūkǒu",english:"Exit",question:"You want to leave the station. Which sign do you follow?",options:["入口","出口","请进"],answer:"出口",explanation:"出 means go out, so 出口 is the exit."},
  {id:"sign-restroom",group:"Signs",title:"Door sign · 洗手间",hanzi:"洗手间",pinyin:"xǐshǒujiān",english:"Restroom",question:"What place does this sign name?",options:["Restroom","Library","Bookshop"],answer:"Restroom",explanation:"洗手间 is the common word for restroom."},
  {id:"sign-push",group:"Signs",title:"Door instruction · 推",hanzi:"推",pinyin:"tuī",english:"Push",question:"The door says 推. What should you do?",options:["Push the door","Pull the door","Knock three times"],answer:"Push the door",explanation:"推 means push; 拉 means pull."},
  {id:"sign-please",group:"Signs",title:"Polite instruction · 请进",hanzi:"请进",pinyin:"qǐng jìn",english:"Please come in",question:"What does the sign ask you to do?",options:["Please come in","Please wait outside","Do not speak"],answer:"Please come in",explanation:"请 makes the instruction polite; 进 means enter."},
  {id:"sign-silence",group:"Signs",title:"Library rule · 不要说话",hanzi:"不要说话",pinyin:"bú yào shuōhuà",english:"No talking, please",question:"Which behaviour is not allowed?",options:["Talking","Reading","Writing"],answer:"Talking",explanation:"不要说话 means do not talk."},
  {id:"sign-direction",group:"Signs",title:"Direction arrow · ← 洗手间",hanzi:"洗手间在左边。",pinyin:"Xǐshǒujiān zài zuǒbian.",english:"The restroom is on the left.",question:"Which direction should you go?",options:["Left","Right","Upstairs"],answer:"Left",explanation:"左边 means the left side."},
  {id:"sign-floor",group:"Signs",title:"Mall board · 楼层",hanzi:"一楼：商店。二楼：饭店。三楼：书店。",pinyin:"Yī lóu: shāngdiàn. Èr lóu: fàndiàn. Sān lóu: shūdiàn.",english:"First floor: shop. Second floor: restaurant. Third floor: bookshop.",question:"Which floor has the bookshop?",options:["First floor","Second floor","Third floor"],answer:"Third floor",explanation:"三楼 means the third floor."},
  {id:"micro-push-pull",group:"Messages & micro-stories",title:"Micro-story · Push or pull?",hanzi:"林浩在火车站。他想去洗手间。门上写着“推”。他拉门，门不开。他推门，门开了！",pinyin:"Lín Hào zài huǒchēzhàn. Tā xiǎng qù xǐshǒujiān. Mén shàng xiězhe “tuī”. Tā lā mén, mén bù kāi. Tā tuī mén, mén kāi le!",english:"Lin Hao is at the train station and wants the restroom. The door says “push”. He pulls it, but it does not open. He pushes it, and it opens!",question:"What finally opens the door?",options:["He pushes it","He pulls it","He walks away"],answer:"He pushes it",explanation:"他推门，门开了 means he pushes the door and it opens."},
  {id:"micro-bookshop",group:"Messages & micro-stories",title:"Micro-story · Which floor?",hanzi:"小雨想买中文书。一楼没有书店。她看到牌子：“书店：三楼”。她去三楼，在右边买了两本书。",pinyin:"Xiǎoyǔ xiǎng mǎi Zhōngwén shū. Yī lóu méiyǒu shūdiàn. Tā kàndào páizi: “Shūdiàn: sān lóu”. Tā qù sān lóu, zài yòubian mǎi le liǎng běn shū.",english:"Xiaoyu wants a Chinese book. There is no bookshop on the first floor. She sees a sign saying third floor, goes upstairs and buys two books on the right.",question:"How many books does Xiaoyu buy?",options:["One","Two","Three"],answer:"Two",explanation:"两本书 means two books."},
  {id:"message-meeting",group:"Messages & micro-stories",title:"Text message · Meet at the park",hanzi:"小雨：明天下午三点见，好吗？林浩：好！我们在公园入口见。",pinyin:"Xiǎoyǔ: Míngtiān xiàwǔ sān diǎn jiàn, hǎo ma? Lín Hào: Hǎo! Wǒmen zài gōngyuán rùkǒu jiàn.",english:"Xiaoyu: Shall we meet tomorrow at 3 p.m.? Lin Hao: Sure! Let's meet at the park entrance.",question:"Where will they meet?",options:["At the park entrance","At the school gate","At the bookshop"],answer:"At the park entrance",explanation:"公园入口 means the park entrance."},
  {id:"message-price",group:"Messages & micro-stories",title:"Price tag · A cup of tea",hanzi:"茶：五块。咖啡：十二块。小雨买了一杯茶。",pinyin:"Chá: wǔ kuài. Kāfēi: shí'èr kuài. Xiǎoyǔ mǎi le yì bēi chá.",english:"Tea: 5 yuan. Coffee: 12 yuan. Xiaoyu buys a cup of tea.",question:"How much is the tea?",options:["Five yuan","Twelve yuan","Twenty yuan"],answer:"Five yuan",explanation:"五块 means five yuan."},
  {id:"micro-rain",group:"Messages & micro-stories",title:"Micro-story · A rainy morning",hanzi:"今天早上下雨。小明没有伞，所以他坐公共汽车去学校。",pinyin:"Jīntiān zǎoshang xiàyǔ. Xiǎomíng méiyǒu sǎn, suǒyǐ tā zuò gōnggòng qìchē qù xuéxiào.",english:"It rains this morning. Xiaoming has no umbrella, so he takes the bus to school.",question:"Why does Xiaoming take the bus?",options:["Because it is raining and he has no umbrella","Because he wants to go shopping","Because he is meeting a friend"],answer:"Because it is raining and he has no umbrella",explanation:"没有伞 means he has no umbrella; 所以 introduces the result."},
  {id:"message-note",group:"Messages & micro-stories",title:"Short note · At home",hanzi:"妈妈，我今天在家学习。下午我想去图书馆。晚上七点回来。",pinyin:"Māma, wǒ jīntiān zài jiā xuéxí. Xiàwǔ wǒ xiǎng qù túshūguǎn. Wǎnshang qī diǎn huílái.",english:"Mum, I am studying at home today. In the afternoon I want to go to the library. I will come back at seven in the evening.",question:"What time will the writer return?",options:["At five","At seven","At nine"],answer:"At seven",explanation:"晚上七点 means seven in the evening."}
];

export function ReadingPracticeLab({onSpeak}:{onSpeak:Speak}) {
  const [group,setGroup]=useState<"All"|"Signs"|"Messages & micro-stories">("All");
  const [index,setIndex]=useState(0);
  const [choice,setChoice]=useState<string|null>(null);
  const [showPin,setShowPin]=useState(true);
  const [showEnglish,setShowEnglish]=useState(false);
  const [score,setScore]=useState(0);
  const [finished,setFinished]=useState(false);
  const items=useMemo(()=>readingItems.filter(x=>group==="All"||x.group===group),[group]);
  const q=items[index%Math.max(1,items.length)];
  function changeGroup(v:"All"|"Signs"|"Messages & micro-stories"){setGroup(v);setIndex(0);setChoice(null);setScore(0);setFinished(false);}
  function next(){if(index===items.length-1){setFinished(true);return;}setIndex(v=>v+1);setChoice(null);}
  function restart(){setIndex(0);setChoice(null);setScore(0);setFinished(false);}
  function answer(v:string){if(choice!==null)return;setChoice(v);if(v===q.answer)setScore(vv=>vv+1);}
  return <div className="space-y-5">
    <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#E4F7ED] via-[#E7F3FF] to-[#FFF0E1] p-5 md:p-7"><div className="relative z-10 max-w-2xl"><span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-black tracking-widest text-emerald-800">HSK 1 READING PRACTICE</span><h2 className="mt-3 text-3xl font-black">Read the signs around you. 🧭</h2><p className="mt-2 text-sm leading-6 text-slate-600">Use the reading workbook's routine: look at the Hanzi first, hide Pinyin on your second read, then answer from memory.</p></div><img src="/stickers/panda-reading.svg" alt="" className="absolute -bottom-4 -right-3 hidden w-44 sm:block"/></section>
    <div className="flex flex-wrap items-center gap-2">{(["All","Signs","Messages & micro-stories"] as const).map(v=><button key={v} onClick={()=>changeGroup(v)} className={`rounded-full px-4 py-2.5 text-xs font-black ${group===v?"bg-violet-700 text-white":"border bg-white text-slate-600"}`}>{v}</button>)}</div>
    {finished?<div className="rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-sm"><div className="text-5xl">📖</div><h3 className="mt-3 text-2xl font-black">Reading round complete!</h3><div className="mt-2 text-4xl font-black text-emerald-700">{score} / {items.length}</div><p className="mt-2 text-xs text-slate-500">Read the missed items again, hide the Pinyin, and try once more.</p><button onClick={restart} className="mt-5 rounded-xl bg-violet-700 px-5 py-3 text-xs font-black text-white">Read again</button></div>:<div className="mx-auto max-w-3xl rounded-3xl border border-violet-100 bg-white p-5 shadow-sm md:p-7">
      <div className="flex items-center justify-between text-xs font-black text-slate-400"><span>{q.group.toUpperCase()}</span><span>{index+1} / {items.length}</span></div>
      <h3 className="mt-3 text-lg font-black">{q.title}</h3>
      <div className="mt-4 rounded-[26px] bg-gradient-to-br from-[#FFF4E8] to-[#F2ECFF] p-5">
        <div className="whitespace-pre-line text-2xl font-black leading-relaxed text-slate-900">{q.hanzi}</div>
        {showPin&&<p className="mt-3 whitespace-pre-line text-xs leading-6 text-violet-700">{q.pinyin}</p>}
        {showEnglish&&<p className="mt-3 whitespace-pre-line border-t border-white pt-3 text-xs leading-5 text-slate-600">{q.english}</p>}
        <div className="mt-4 flex flex-wrap gap-2"><button onClick={()=>setShowPin(v=>!v)} className="rounded-lg bg-white px-3 py-2 text-[10px] font-black text-violet-700">{showPin?"Hide Pinyin":"Show Pinyin"}</button><button onClick={()=>setShowEnglish(v=>!v)} className="rounded-lg bg-white px-3 py-2 text-[10px] font-black text-violet-700">{showEnglish?"Hide English":"Reveal English"}</button><button onClick={()=>onSpeak(q.hanzi)} className="rounded-lg bg-white px-3 py-2 text-[10px] font-black text-violet-700">🔊 Listen</button></div>
      </div>
      <h4 className="mt-5 text-sm font-black">{q.question}</h4><div className="mt-3 grid gap-2 sm:grid-cols-3">{q.options.map(o=><button key={o} disabled={choice!==null} onClick={()=>answer(o)} className={`rounded-xl border px-3 py-3 text-xs font-bold ${choice===o?(o===q.answer?"border-emerald-300 bg-emerald-50 text-emerald-800":"border-rose-300 bg-rose-50 text-rose-700"):choice!==null&&o===q.answer?"border-emerald-300 bg-emerald-50 text-emerald-800":"border-slate-100 bg-white hover:border-violet-300"}`}>{o}</button>)}</div>
      {choice!==null&&<div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3"><span className="text-xs font-bold">{choice===q.answer?"Correct! ✨":"Not quite. "+q.explanation}</span><button onClick={next} className="rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-black text-white">Next →</button></div>}
    </div>}
  </div>;
}

type WorksheetQuestion={id:number;part:string;prompt:string;options:string[];answer:string;explanation:string;reading?:string;hanzi?:string;pinyin?:string};
const worksheetQuestions:WorksheetQuestion[] = [
 {id:1,part:"Vocabulary",prompt:"What does 今天 mean?",hanzi:"今天",pinyin:"jīntiān",options:["Today","Tomorrow","Yesterday"],answer:"Today",explanation:"今天 means today."},
 {id:2,part:"Vocabulary",prompt:"Choose the word for “friend”.",hanzi:"朋友",pinyin:"péngyou",options:["朋友","老师","学生"],answer:"朋友",explanation:"朋友 means friend."},
 {id:3,part:"Vocabulary",prompt:"What does 多少钱 ask?",hanzi:"多少钱",pinyin:"duōshao qián",options:["How much does it cost?","Where is it?","What time is it?"],answer:"How much does it cost?",explanation:"多少钱 is the common way to ask a price."},
 {id:4,part:"Vocabulary",prompt:"Which character means tea?",hanzi:"茶",pinyin:"chá",options:["水","茶","米"],answer:"茶",explanation:"茶 means tea; 水 means water."},
 {id:5,part:"Vocabulary",prompt:"Which sign means “entrance”?",hanzi:"入口",pinyin:"rùkǒu",options:["入口","出口","门口"],answer:"入口",explanation:"入口 is the entrance; 出口 is the exit."},
 {id:6,part:"Vocabulary",prompt:"Choose the phrase “my book”.",options:["我的书","书我的","我书的"],answer:"我的书",explanation:"Use 的 after the possessor: 我的书."},
 {id:7,part:"Grammar",prompt:"Add the yes/no question particle: 你是学生___？",hanzi:"吗",pinyin:"ma",options:["吗","呢","吧"],answer:"吗",explanation:"吗 turns a statement into a yes/no question."},
 {id:8,part:"Grammar",prompt:"Choose “I am not a teacher.”",options:["我不是老师。","我不老师。","我没有老师。"],answer:"我不是老师。",explanation:"Put 不 before 是 to negate identity."},
 {id:9,part:"Grammar",prompt:"Choose “I have one friend.”",options:["我有一个朋友。","我一个朋友有。","我是不朋友。"],answer:"我有一个朋友。",explanation:"有 expresses possession; one uses the measure word 个."},
 {id:10,part:"Grammar",prompt:"How do you say “I am busy” naturally?",options:["我很忙。","我是忙。","我忙是。"],answer:"我很忙。",explanation:"Adjectives normally do not need 是 before them."},
 {id:11,part:"Grammar",prompt:"Choose “I read at home today.”",options:["我今天在家看书。","我看书在家今天。","今天我看在家书。"],answer:"我今天在家看书。",explanation:"Time and location normally appear before the main action."},
 {id:12,part:"Grammar",prompt:"Choose the correct measure word for two books.",options:["两本书","两个书","两书本"],answer:"两本书",explanation:"本 is the measure word for books."},
 {id:13,part:"Word order",prompt:"Arrange the words into “I study Chinese every day.”",options:["我每天学习中文。","我学习每天中文。","每天我中文学习了。"],answer:"我每天学习中文。",explanation:"The time phrase 每天 comes before the verb 学习."},
 {id:14,part:"Word order",prompt:"Arrange the words into “She studies at home today.”",options:["她今天在家学习。","她学习今天在家。","今天在家她学习吗。"],answer:"她今天在家学习。",explanation:"今天 and 在家 appear before 学习."},
 {id:15,part:"Word order",prompt:"Arrange the words into “My phone is on the table.”",options:["我的手机在桌子上。","我的手机桌子在上。","在桌子上我的手机吗。"],answer:"我的手机在桌子上。",explanation:"Place 在 before the location, with 上 after 桌子."},
 {id:16,part:"Word order",prompt:"Arrange the words into “Tomorrow I go to school.”",options:["我明天去学校。","我去学校明天。","明天学校我去吗。"],answer:"我明天去学校。",explanation:"明天 is placed before the action 去学校."},
 {id:17,part:"Word order",prompt:"Choose “First I eat, then I go to class.”",options:["我先吃饭，再去上课。","我再吃饭，先去上课。","我吃饭先去再上课。"],answer:"我先吃饭，再去上课。",explanation:"先 introduces the first action and 再 introduces the next one."},
 {id:18,part:"Word order",prompt:"Choose “Where do you study?”",options:["你在哪儿学习？","哪儿你学习吗？","你学习在哪儿吗？"],answer:"你在哪儿学习？",explanation:"Question words stay in their normal sentence position."},
 {id:19,part:"Translation",prompt:"Translate “Please come in.”",options:["请进。","请出。","不要进。"],answer:"请进。",explanation:"请进 is a polite invitation to enter."},
 {id:20,part:"Translation",prompt:"Translate “Where is the restroom?”",options:["洗手间在哪里？","洗手间多少钱？","洗手间是谁？"],answer:"洗手间在哪里？",explanation:"哪里 asks where something is."},
 {id:21,part:"Translation",prompt:"Translate “How much is this?”",options:["这个多少钱？","这个几点？","这个在哪儿？"],answer:"这个多少钱？",explanation:"多少钱 asks how much something costs."},
 {id:22,part:"Translation",prompt:"Translate “I want to drink water.”",options:["我想喝水。","我喝想水。","我想吃水。"],answer:"我想喝水。",explanation:"想 comes before the verb; 喝 is used for drinks."},
 {id:23,part:"Translation",prompt:"Translate “We are going together.”",options:["我们一起去。","我们去一起吗。","一起我们是去。"],answer:"我们一起去。",explanation:"一起 means together."},
 {id:24,part:"Translation",prompt:"Translate “He is busy today.”",options:["他今天很忙。","他忙今天是。","他今天不忙吗。"],answer:"他今天很忙。",explanation:"今天 gives the time; 很忙 describes him."},
 {id:25,part:"Mini-reading",prompt:"Read the sign and choose its meaning.",reading:"入口   →   出口",hanzi:"入口",pinyin:"rùkǒu",options:["Entrance","Exit","Restroom"],answer:"Entrance",explanation:"入口 means entrance; 出口 means exit."},
 {id:26,part:"Mini-reading",prompt:"When will Lin Hao meet Xiaoyu?",reading:"小雨：明天下午三点见。林浩：好！",hanzi:"明天下午三点见。",pinyin:"Míngtiān xiàwǔ sān diǎn jiàn.",options:["Tomorrow at 3 p.m.","Today at 3 p.m.","Tomorrow at 5 p.m."],answer:"Tomorrow at 3 p.m.",explanation:"明天下午三点 means tomorrow at three in the afternoon."},
 {id:27,part:"Mini-reading",prompt:"How many books does Xiaoyu buy?",reading:"小雨去书店。她买了两本书。",hanzi:"她买了两本书。",pinyin:"Tā mǎi le liǎng běn shū.",options:["One","Two","Three"],answer:"Two",explanation:"两本书 means two books."},
 {id:28,part:"Mini-reading",prompt:"Where does the father work?",reading:"我爸爸是医生，在医院工作。",hanzi:"我爸爸是医生，在医院工作。",pinyin:"Wǒ bàba shì yīshēng, zài yīyuàn gōngzuò.",options:["At a hospital","At a shop","At a school"],answer:"At a hospital",explanation:"医院 means hospital."},
 {id:29,part:"Mini-reading",prompt:"Why does Xiaoming take the bus?",reading:"今天下雨。小明没有伞，所以他坐公共汽车。",hanzi:"今天下雨。小明没有伞，所以他坐公共汽车。",pinyin:"Jīntiān xiàyǔ. Xiǎomíng méiyǒu sǎn, suǒyǐ tā zuò gōnggòng qìchē.",options:["It is raining and he has no umbrella","He wants to buy a car","He is going to a football game"],answer:"It is raining and he has no umbrella",explanation:"The note says it is raining and he has no umbrella."},
 {id:30,part:"Mini-reading",prompt:"What does the note say the student will do at 7 p.m.?",reading:"妈妈，我下午去图书馆。晚上七点回来。",hanzi:"晚上七点回来。",pinyin:"Wǎnshang qī diǎn huílái.",options:["Come back","Go to the library","Eat dinner with a friend"],answer:"Come back",explanation:"回来 means return or come back."}
];

export function WorksheetPack() {
  const [index,setIndex]=useState(0);
  const [choice,setChoice]=useState<string|null>(null);
  const [score,setScore]=useState(0);
  const [done,setDone]=useState(false);
  const q=worksheetQuestions[index];
  function answer(v:string){if(choice!==null)return;setChoice(v);if(v===q.answer)setScore(s=>s+1);}
  function next(){if(index===worksheetQuestions.length-1){setDone(true);return;}setIndex(v=>v+1);setChoice(null);}
  function restart(){setIndex(0);setChoice(null);setScore(0);setDone(false);}
  return <div className="space-y-5">
    <section className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#FFF0E3] via-[#F4ECFF] to-[#DFF5EE] p-5 md:p-7"><div className="relative z-10 max-w-2xl"><span className="rounded-full bg-white/85 px-3 py-1 text-[10px] font-black tracking-widest text-orange-800">HSK 1 WORKBOOK · 30 PRACTICE TASKS</span><h2 className="mt-3 text-3xl font-black">Little exercises, steady progress. 🧩</h2><p className="mt-2 text-sm leading-6 text-slate-600">A new set of original practice inspired by the workbook's matching, gap-fill, word-order, translation and short-reading sections.</p></div><img src="/stickers/panda-teacher.svg" alt="" className="absolute -bottom-4 -right-3 hidden w-44 sm:block"/></section>
    {done?<div className="rounded-3xl border border-emerald-100 bg-white p-8 text-center"><div className="text-5xl">🏆</div><h3 className="mt-3 text-2xl font-black">Worksheet pack complete!</h3><div className="mt-2 text-4xl font-black text-violet-700">{score} / {worksheetQuestions.length}</div><p className="mt-2 text-xs text-slate-500">Review any mistakes, then repeat the pack when you are ready.</p><button onClick={restart} className="mt-5 rounded-xl bg-violet-700 px-5 py-3 text-xs font-black text-white">Try again</button></div>:<div className="mx-auto max-w-3xl rounded-3xl border border-violet-100 bg-white p-5 shadow-sm md:p-7">
      <div className="flex items-center justify-between gap-3"><span className="rounded-full bg-violet-50 px-3 py-1.5 text-[10px] font-black text-violet-700">{q.part}</span><span className="text-xs font-black text-slate-400">TASK {index+1} / {worksheetQuestions.length}</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-violet-500" style={{width:((index+1)/worksheetQuestions.length*100)+"%"}}/></div>
      {q.reading&&<div className="mt-5 rounded-2xl bg-gradient-to-br from-[#FFF4E7] to-[#F0EBFF] p-5"><p className="whitespace-pre-line text-lg font-black leading-7 text-slate-900">{q.reading}</p>{q.pinyin&&<p className="mt-2 text-xs leading-5 text-violet-700">{q.pinyin}</p>}</div>}
      <h3 className="mt-6 text-lg font-black">{q.prompt}</h3>{q.hanzi&&<div className="mt-4 rounded-2xl bg-violet-50 p-5 text-center"><div className="text-4xl font-black">{q.hanzi}</div>{q.pinyin&&<div className="mt-1 text-xs font-bold text-violet-700">{q.pinyin}</div>}</div>}
      <div className="mt-5 grid gap-2 sm:grid-cols-2">{q.options.map((o,i)=><button key={o} disabled={choice!==null} onClick={()=>answer(o)} className={`rounded-xl border p-4 text-left text-sm font-bold ${choice===o?(o===q.answer?"border-emerald-300 bg-emerald-50 text-emerald-800":"border-rose-300 bg-rose-50 text-rose-800"):choice!==null&&o===q.answer?"border-emerald-300 bg-emerald-50 text-emerald-800":"border-slate-100 bg-white hover:border-violet-300"}`}><span className="mr-2 text-[10px] text-slate-400">{String.fromCharCode(65+i)}</span>{o}</button>)}</div>
      {choice!==null&&<div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"><div><b className={choice===q.answer?"text-emerald-700":"text-rose-700"}>{choice===q.answer?"Correct! ✨":"Not quite."}</b><p className="mt-1 text-xs leading-5 text-slate-600">{q.explanation}</p></div><button onClick={next} className="rounded-xl bg-slate-900 px-4 py-3 text-xs font-black text-white">{index===worksheetQuestions.length-1?"See result":"Next task →"}</button></div>}
    </div>}
  </div>;
}
