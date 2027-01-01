"use client";

import { useMemo, useRef, useState, type PointerEvent } from "react";
import radicals from "@/data/radicals-214.json";

type Radical = { id:number; forms:string; pinyin:string; meaning:string; strokes:number; top50:boolean; notes:string[]; examples:string };
type Status = "new" | "review" | "mastered";
const STORE = "hanzi-radical-flashcards-v1";
const cues: Record<string,{emoji:string;story:string;sentence:string;memory:string}> = {
  "氵": { emoji:"💧", story:"The full water character is 水. In many Chinese characters it becomes three small drops on the left: 氵. Think of a little stream leaving three droplets behind.", sentence:"河里有水。 — There is water in the river.", memory:"Three blue drops = a water clue." },
  "水": { emoji:"🌊", story:"水 is the character for water. Its strokes can be imagined as a flowing stream with water moving away from the centre.", sentence:"我想喝水。 — I want to drink water.", memory:"Picture a stream flowing in several directions." },
  "木": { emoji:"🌳", story:"木 means tree or wood. The vertical stroke is the trunk; the side strokes spread like branches and roots.", sentence:"这是一棵树。 — This is a tree.", memory:"A trunk with branches and roots." },
  "亻": { emoji:"🧍", story:"This is the left-side form of 人, meaning person. Imagine a person standing beside the rest of the character.", sentence:"他是我的朋友。 — He is my friend.", memory:"A tiny person on the left." },
  "口": { emoji:"👄", story:"口 means mouth. The square shape is an easy picture of an open mouth.", sentence:"我喜欢吃。 — I like eating.", memory:"A square mouth that can speak or eat." },
  "日": { emoji:"☀️", story:"日 means sun or day. The shape is a simplified picture of the sun.", sentence:"今天有太阳。 — It is sunny today.", memory:"A little window containing the sun." },
  "火": { emoji:"🔥", story:"火 means fire. Imagine flames rising and flickering from a small fire.", sentence:"火很热。 — Fire is hot.", memory:"Flames flickering upwards." },
  "艹": { emoji:"🌱", story:"This top component is associated with grass and plants. Imagine two little shoots growing above a character.", sentence:"花在这里。 — The flower is here.", memory:"Two green shoots growing at the top." },
  "心": { emoji:"❤️", story:"心 means heart. It is used in many characters connected with feelings and thoughts.", sentence:"我很开心。 — I am very happy.", memory:"A heart points to feelings." },
  "女": { emoji:"👩", story:"女 is the character for woman. Its traditional form developed from an early stylised human figure; use the modern form as your visual cue.", sentence:"她是老师。 — She is a teacher.", memory:"A person-shaped character." }
};
function getCue(r:Radical) {
  const key = r.forms.includes("氵") ? "氵" : r.forms.includes("亻") ? "亻" : r.forms.includes("艹") ? "艹" : r.forms[0];
  if (cues[key]) return cues[key];
  const meaning = r.meaning.split(",")[0];
  return { emoji:"🧩", story:`Picture “${meaning}” as a tiny visual clue attached to a larger character. This is a memory aid, not a claim about the character's historical origin.`, sentence:`Look for ${r.forms[0]} in: ${r.examples.split(";")[0]}.`, memory:`When you see ${r.forms[0]}, think “${meaning}”.` };
}
export default function RadicalFlashcards({onSpeak}:{onSpeak:(text:string)=>void}) {
 const [index,setIndex]=useState(0),[status,setStatus]=useState<Record<number,Status>>({}),[showBack,setShowBack]=useState(true),[filter,setFilter]=useState<"all"|"new"|"review"|"mastered">("all"),[top50,setTop50]=useState(true),[query,setQuery]=useState("");
 const start=useRef<{x:number;y:number}|null>(null);
 const list=radicals as Radical[];
 const visible=useMemo(()=>list.filter(r=>(!top50||r.top50)&&(filter==="all"||(status[r.id]||"new")===filter)&&(`${r.forms} ${r.pinyin} ${r.meaning} ${r.examples}`.toLowerCase().includes(query.toLowerCase()))),[list,top50,filter,status,query]);
 const current=visible.length?visible[index%visible.length]:null;
 const counts={new:list.filter(r=>(status[r.id]||"new")==="new").length,review:list.filter(r=>status[r.id]==="review").length,mastered:list.filter(r=>status[r.id]==="mastered").length};
 function move(mark:Status){if(!current)return;setStatus(s=>{const next={...s,[current.id]:mark};try{localStorage.setItem(STORE,JSON.stringify(next));}catch{}return next;});setShowBack(true);setIndex(i=>visible.length?(i+1)%visible.length:0);}
 function pointerDown(e:PointerEvent<HTMLDivElement>){start.current={x:e.clientX,y:e.clientY};}
 function pointerUp(e:PointerEvent<HTMLDivElement>){if(!start.current)return;const dx=e.clientX-start.current.x;const dy=e.clientY-start.current.y;start.current=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)){move(dx>0?"mastered":"review");}}
 return <div className="space-y-5">
  <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#FFF0E6] via-[#F0EAFE] to-[#E4F8F0] p-5 md:p-7">
   <div className="relative z-10 max-w-2xl"><span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-black tracking-widest text-violet-700">RADICAL MEMORY DECK · 214 CARDS</span><h2 className="mt-4 text-3xl font-black text-slate-900">See it. Imagine it. Remember it. ✨</h2><p className="mt-2 text-sm leading-6 text-slate-600">Swipe right when you know a radical, or left when it needs another look. Every card has a visual memory cue, Pinyin, meaning, an example and a short story.</p></div><div className="absolute -right-4 -bottom-6 text-[130px] opacity-15">🐼</div>
  </section>
  <div className="grid grid-cols-3 gap-2">{(["new","review","mastered"] as const).map(k=><button key={k} onClick={()=>{setFilter(k);setIndex(0);}} className={`rounded-2xl border p-3 text-left ${filter===k?"border-violet-300 bg-violet-50":"border-white bg-white"}`}><div className="text-[10px] font-black uppercase text-slate-400">{k==="new"?"Not sorted":k==="review"?"Review pile":"Mastered"}</div><div className="mt-1 text-2xl font-black">{counts[k]}</div></button>)}</div>
  <div className="flex flex-wrap gap-2"><button onClick={()=>{setTop50(v=>!v);setIndex(0);}} className={`rounded-xl px-4 py-2.5 text-xs font-black ${top50?"bg-emerald-600 text-white":"border bg-white"}`}>{top50?"★ Top 50 first":"All 214 radicals"}</button><button onClick={()=>{setFilter("all");setIndex(0);}} className={`rounded-xl px-4 py-2.5 text-xs font-black ${filter==="all"?"bg-violet-600 text-white":"border bg-white"}`}>All cards</button><input value={query} onChange={e=>{setQuery(e.target.value);setIndex(0);}} placeholder="Find a radical…" className="min-w-0 flex-1 rounded-xl border bg-white px-4 py-2.5 text-xs"/></div>
  {current?<div className="mx-auto max-w-2xl">
   <div className="mb-3 flex items-center justify-between text-[10px] font-black tracking-widest text-slate-400"><span>CARD {index+1} / {visible.length}</span><span>{current.strokes} STROKES · {current.top50?"TOP 50":"RADICAL LIBRARY"}</span></div>
   <div onPointerDown={pointerDown} onPointerUp={pointerUp} onClick={()=>setShowBack(v=>!v)} className="relative min-h-[490px] touch-pan-y cursor-pointer overflow-hidden rounded-[32px] border border-white bg-white p-5 text-center shadow-xl shadow-violet-100/70 md:p-8">
    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-100/70"/><div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-violet-100/60"/>
    <div className="relative"><div className="flex justify-between"><span className="rounded-full bg-violet-50 px-3 py-1 text-[10px] font-black text-violet-700">RADICAL #{current.id}</span><span className="rounded-full bg-slate-50 px-3 py-1 text-[10px] font-bold text-slate-500">{status[current.id]||"new"}</span></div>
     <div className="mt-5 text-6xl">{getCue(current).emoji}</div><div className="mt-1 text-8xl font-black tracking-tight text-slate-900">{current.forms}</div><div className="mt-3 text-lg font-black text-violet-700">{current.pinyin}</div><div className="mt-2 text-sm font-bold text-slate-600">{current.meaning}</div>
     <div className="mt-5 rounded-2xl bg-gradient-to-r from-orange-50 to-violet-50 p-4 text-left"><div className="text-[9px] font-black tracking-widest text-violet-600">VISUAL MEMORY STORY</div><p className="mt-2 text-xs leading-5 text-slate-700">{getCue(current).story}</p></div>
     <div className="mt-3 rounded-2xl bg-emerald-50 p-4 text-left"><div className="text-[9px] font-black tracking-widest text-emerald-700">EXAMPLE / HOW IT APPEARS</div><p className="mt-2 text-xs leading-5 text-emerald-950">{getCue(current).sentence}</p><p className="mt-2 text-[10px] text-emerald-700">{current.examples}</p></div>
     <div className="mt-3 rounded-2xl bg-sky-50 p-4 text-left"><div className="text-[9px] font-black tracking-widest text-sky-700">REMEMBER IT</div><p className="mt-1 text-xs text-sky-950">{getCue(current).memory}</p></div>
     <div className="mt-4 text-[10px] font-bold text-slate-400">Tap card to flip · Swipe left/right to sort</div>
    </div>
   </div>
   <div className="mt-4 grid grid-cols-2 gap-3"><button onClick={()=>move("review")} className="rounded-2xl border-2 border-rose-100 bg-rose-50 py-4 text-sm font-black text-rose-700">← Review again</button><button onClick={()=>move("mastered")} className="rounded-2xl bg-emerald-600 py-4 text-sm font-black text-white shadow-lg shadow-emerald-100">Know it ✓ →</button></div>
   <div className="mt-3 flex items-center justify-between"><button onClick={()=>{setIndex(i=>(i+visible.length-1)%visible.length);setShowBack(true);}} className="text-xs font-bold text-slate-500">← Previous</button><button onClick={()=>{setIndex(i=>(i+1)%visible.length);setShowBack(true);}} className="text-xs font-bold text-slate-500">Skip →</button><button onClick={()=>onSpeak(current.pinyin)} className="text-xs font-bold text-violet-700">🔊 Hear Pinyin</button></div>
  </div>:<div className="rounded-3xl bg-white p-10 text-center text-sm font-bold text-slate-500">No radicals match this filter. Choose another pile or search term.</div>}
  <p className="text-center text-[10px] leading-5 text-slate-400">Memory stories are learning mnemonics, not historical etymologies unless explicitly stated. Your sorting is saved in this browser.</p>
 </div>;
}
