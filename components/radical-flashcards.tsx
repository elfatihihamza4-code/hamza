"use client";

import { useMemo, useRef, useState } from "react";
import radicals from "@/data/radicals-214.json";

type Radical = { id:number; forms:string; pinyin:string; meaning:string; strokes:number; top50:boolean; notes:string[]; examples:string };
type Status = "new" | "review" | "mastered";
const STORE = "hanzi-radical-flashcards-v1";
const cues: Record<string,{emoji:string;story:string;sentence:string;memory:string}> = {
  "氵": { emoji:"💧", story:"The full water character is 水. In many Chinese characters it becomes three small drops on the left: 氵. Imagine a little stream leaving three droplets behind.", sentence:"河里有水。 — There is water in the river.", memory:"Three blue drops = a water clue." },
  "水": { emoji:"🌊", story:"水 means water. Imagine a flowing stream moving away from the centre.", sentence:"我想喝水。 — I want to drink water.", memory:"Picture a stream flowing in several directions." },
  "木": { emoji:"🌳", story:"木 means tree or wood. The vertical stroke is the trunk; the side strokes spread like branches and roots.", sentence:"这是一棵树。 — This is a tree.", memory:"A trunk with branches and roots." },
  "亻": { emoji:"🧍", story:"This is the left-side form of 人, meaning person. Imagine a person standing beside the rest of the character.", sentence:"他是我的朋友。 — He is my friend.", memory:"A tiny person on the left." },
  "口": { emoji:"👄", story:"口 means mouth. The square shape is an easy picture of an open mouth.", sentence:"我喜欢吃。 — I like eating.", memory:"A square mouth that can speak or eat." },
  "日": { emoji:"☀️", story:"日 means sun or day. Imagine a little window containing the sun.", sentence:"今天有太阳。 — It is sunny today.", memory:"A little window containing the sun." },
  "火": { emoji:"🔥", story:"火 means fire. Imagine flames rising and flickering from a small fire.", sentence:"火很热。 — Fire is hot.", memory:"Flames flickering upwards." },
  "艹": { emoji:"🌱", story:"This top component is associated with grass and plants. Imagine two little shoots growing above a character.", sentence:"花在这里。 — The flower is here.", memory:"Two green shoots growing at the top." },
  "心": { emoji:"❤️", story:"心 means heart. It appears in many characters connected with feelings and thoughts.", sentence:"我很开心。 — I am very happy.", memory:"A heart points to feelings." },
  "女": { emoji:"👩", story:"女 is the character for woman. Use its modern form as a visual memory cue.", sentence:"她是老师。 — She is a teacher.", memory:"A person-shaped character." }
};
function getCue(r:Radical) {
  const key = r.forms.includes("氵") ? "氵" : r.forms.includes("亻") ? "亻" : r.forms.includes("艹") ? "艹" : r.forms[0];
  if (cues[key]) return cues[key];
  const meaning = r.meaning.split(",")[0];
  return { emoji:"🧩", story:`Picture “${meaning}” as a tiny visual clue attached to a larger character. This is a memory aid, not a claim about historical origin.`, sentence:`Look for ${r.forms[0]} in: ${r.examples.split(";")[0]}.`, memory:`When you see ${r.forms[0]}, think “${meaning}”.` };
}
export default function RadicalFlashcards({onSpeak}:{onSpeak:(text:string)=>void}) {
  const [index,setIndex] = useState(0);
  const [status,setStatus] = useState<Record<number,Status>>({});
  const [filter,setFilter] = useState<"all"|"new"|"review"|"mastered">("all");
  const [top50,setTop50] = useState(true);
  const [query,setQuery] = useState("");
  const [dragX,setDragX] = useState(0);
  const pointerStart = useRef<number|null>(null);
  const list = radicals as Radical[];
  const visible = useMemo(() => list.filter(r => (!top50 || r.top50) && (filter === "all" || (status[r.id] || "new") === filter) && (r.forms+" "+r.pinyin+" "+r.meaning+" "+r.examples).toLowerCase().includes(query.toLowerCase())), [list,top50,filter,status,query]);
  const current = visible.length ? visible[index % visible.length] : null;
  const counts = { new:list.filter(r=>(status[r.id]||"new")==="new").length, review:list.filter(r=>status[r.id]==="review").length, mastered:list.filter(r=>status[r.id]==="mastered").length };
  function move(mark:Status) {
    if (!current) return;
    setStatus(old => { const next = {...old,[current.id]:mark}; try { localStorage.setItem(STORE,JSON.stringify(next)); } catch {} return next; });
    setIndex(i => visible.length ? (i+1)%visible.length : 0);
  }
  return <section className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-[32px] border border-violet-200 bg-gradient-to-br from-[#22164D] via-[#35216B] to-[#173B55] p-4 shadow-2xl sm:p-7">
    <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-fuchsia-400/15 blur-3xl"/>
    <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-cyan-300/15 blur-3xl"/>
    <div className="relative z-10 space-y-6">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-6">
        <div className="relative z-10 max-w-2xl">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-black tracking-widest text-violet-100">RADICAL MEMORY DECK · 214 CARDS</span>
          <h2 className="mt-4 text-3xl font-black text-white md:text-4xl">See it. Imagine it. Remember it. ✨</h2>
          <p className="mt-2 text-sm leading-6 text-violet-100/80">Swipe through radicals with visual memory cues, Pinyin, meanings, examples and short stories.</p>
        </div>
        <div className="absolute -bottom-8 -right-2 text-8xl opacity-25">🐼</div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(["new","review","mastered"] as const).map(k => <button key={k} onClick={()=>{setFilter(k);setIndex(0);}} className={`rounded-2xl border p-3 text-left shadow-sm transition hover:-translate-y-1 ${filter===k?"border-fuchsia-300 bg-fuchsia-100":"border-white/10 bg-white/95"}`}>
          <div className="text-[10px] font-black uppercase text-slate-400">{k==="new"?"Not sorted":k==="review"?"Review pile":"Mastered"}</div><div className="mt-1 text-2xl font-black">{counts[k]}</div>
        </button>)}
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={()=>{setTop50(v=>!v);setIndex(0);}} className={`rounded-xl px-4 py-2.5 text-xs font-black ${top50?"bg-emerald-400 text-emerald-950":"border border-white/20 bg-white/10 text-white"}`}>{top50?"★ Top 50 first":"All 214 radicals"}</button>
        <button onClick={()=>{setFilter("all");setIndex(0);}} className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-black text-white">All cards</button>
        <input value={query} onChange={e=>{setQuery(e.target.value);setIndex(0);}} placeholder="Find a radical…" className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-4 py-2.5 text-xs"/>
      </div>
      {current ? <div className="mx-auto max-w-2xl rounded-3xl border border-white/15 bg-white/10 p-3 sm:p-5">
        <div className="mb-3 flex justify-between text-[10px] font-black tracking-widest text-violet-100/70"><span>CARD {index+1} / {visible.length}</span><span>{current.strokes} STROKES</span></div>
        <div className="flash-swipe-card relative touch-pan-y select-none overflow-hidden rounded-3xl border border-white/60 bg-white/65 p-5 text-center shadow-[0_24px_70px_rgba(10,5,40,.25)] backdrop-blur-2xl md:p-8"
          style={{transform:"translateX("+dragX+"px) rotate("+(dragX/24)+"deg)",transition:dragX===0?"transform .25s ease":"none"}}
          onPointerDown={e=>{pointerStart.current=e.clientX;e.currentTarget.setPointerCapture(e.pointerId);}}
          onPointerMove={e=>{if(pointerStart.current!==null)setDragX(Math.max(-150,Math.min(150,e.clientX-pointerStart.current)));}}
          onPointerUp={()=>{const dx=dragX;pointerStart.current=null;if(dx>75){setDragX(420);window.setTimeout(()=>{move("mastered");setDragX(0);},130);}else if(dx< -75){setDragX(-420);window.setTimeout(()=>{move("review");setDragX(0);},130);}else setDragX(0);}}
          onPointerCancel={()=>{pointerStart.current=null;setDragX(0);}}>
          <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-fuchsia-300/30 blur-3xl"/>
          <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-cyan-300/30 blur-3xl"/>
          <div className="flex justify-between"><span className="rounded-full bg-violet-50 px-3 py-1 text-[10px] font-black text-violet-700">RADICAL #{current.id}</span><span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-500">{status[current.id]||"new"}</span></div>
          <div className="mx-auto mt-5 grid h-24 w-24 place-items-center rounded-3xl bg-gradient-to-br from-white to-violet-100 text-6xl shadow-lg">{getCue(current).emoji}<span className="absolute ml-20 -mt-20 text-xl">✨</span></div>
          <div className="mt-4 text-8xl font-black text-slate-900">{current.forms}</div><div className="mt-2 text-lg font-black text-violet-700">{current.pinyin}</div><div className="mt-2 text-sm font-bold text-slate-600">{current.meaning}</div>
          <div className="mt-5 rounded-2xl border border-orange-100 bg-gradient-to-r from-[#FFF1E5] to-[#F0EAFE] p-4 text-left"><div className="text-[9px] font-black tracking-widest text-violet-600">VISUAL MEMORY STORY</div><p className="mt-2 text-xs leading-5 text-slate-700">{getCue(current).story}</p></div>
          <div className="mt-3 rounded-2xl border border-emerald-100 bg-gradient-to-r from-[#E7FAF0] to-[#E7F7FF] p-4 text-left"><div className="text-[9px] font-black tracking-widest text-emerald-700">EXAMPLE</div><p className="mt-2 text-xs leading-5 text-emerald-950">{getCue(current).sentence}</p><p className="mt-2 text-[10px] text-emerald-700">{current.examples}</p></div>
          <div className="mt-3 rounded-2xl border border-sky-100 bg-gradient-to-r from-[#E8F5FF] to-[#F3EDFF] p-4 text-left"><div className="text-[9px] font-black tracking-widest text-sky-700">REMEMBER IT</div><p className="mt-1 text-xs text-sky-950">{getCue(current).memory}</p></div>
          <div className="mt-4 text-[10px] font-bold text-slate-400">Choose whether you know this radical or want to review it.</div>
        </div>
        <div className="mt-4 flex items-center justify-center gap-5"><button onClick={()=>setIndex(i=>(i+visible.length-1)%visible.length)} className="text-xs font-bold text-violet-100/80">← Previous</button><button onClick={()=>onSpeak(current.pinyin)} className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-fuchsia-100">🔊 Hear Pinyin</button><button onClick={()=>setIndex(i=>(i+1)%visible.length)} className="text-xs font-bold text-violet-100/80">Skip →</button></div>
      </div> : <div className="rounded-3xl bg-white p-10 text-center text-sm font-bold text-slate-500">No radicals match this filter. Choose another pile or search term.</div>}
      <p className="text-center text-[10px] leading-5 text-violet-100/50">Memory stories are learning mnemonics, not historical etymologies unless explicitly stated. Your sorting is saved in this browser.</p>
    </div>
  </section>;
}
