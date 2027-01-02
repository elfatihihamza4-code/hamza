"use client";

import { useState, type CSSProperties } from "react";

type View = "Tones" | "Radicals" | "Vocabulary" | "Stories" | "AI teacher";
type Props = { onNavigate: (view: View) => void };

type Landmark = {
  id: string; name: string; hanzi: string; subtitle: string; view: View;
  x: number; y: number; art: "stone" | "book" | "market" | "temple" | "bell";
  accent: string; lesson: string;
};

const landmarks: Landmark[] = [
  { id:"tones",name:"Sound garden",hanzi:"声",subtitle:"Tones & pronunciation",view:"Tones",x:17,y:48,art:"bell",accent:"#ffd36e",lesson:"Hear and master the four tones" },
  { id:"radicals",name:"Radical forest",hanzi:"部",subtitle:"214 character roots",view:"Radicals",x:76,y:40,art:"stone",accent:"#9ce4a9",lesson:"Discover how Chinese characters are built" },
  { id:"market",name:"Word market",hanzi:"词",subtitle:"Everyday vocabulary",view:"Vocabulary",x:17,y:72,art:"market",accent:"#ffb27f",lesson:"Collect words for real-life situations" },
  { id:"library",name:"Story library",hanzi:"书",subtitle:"Stories & reading",view:"Stories",x:78,y:72,art:"book",accent:"#c5a7ff",lesson:"Open a story and learn in context" },
  { id:"temple",name:"Panda academy",hanzi:"学",subtitle:"Your AI teacher",view:"AI teacher",x:51,y:24,art:"temple",accent:"#8bd9ff",lesson:"Practise Mandarin with your panda tutor" },
];

function LandmarkArt({kind, accent}:{kind:Landmark["art"];accent:string}) {
  const common={stroke:"#79543a",strokeWidth:3,strokeLinejoin:"round" as const};
  if(kind==="bell") return <svg viewBox="0 0 150 130" aria-hidden="true"><ellipse cx="75" cy="116" rx="62" ry="10" fill="#234b3c" opacity=".2"/><path d="M39 67Q43 24 75 20Q107 24 111 67L121 91H29Z" fill={accent} {...common}/><path d="M48 66Q75 47 102 66" fill="none" stroke="#fff3c0" strokeWidth="6"/><path d="M75 91V105" stroke="#79543a" strokeWidth="6"/><circle cx="75" cy="108" r="8" fill="#fff0b2" stroke="#79543a" strokeWidth="3"/><path d="M30 88H120" stroke="#a86b42" strokeWidth="6" strokeLinecap="round"/></svg>;
  if(kind==="stone") return <svg viewBox="0 0 150 130" aria-hidden="true"><ellipse cx="75" cy="116" rx="62" ry="10" fill="#234b3c" opacity=".2"/><path d="M24 100L34 54L58 36L91 29L119 53L128 100Z" fill="#8a9b83" {...common}/><path d="M38 58L59 42L90 37L110 57L97 73L56 76Z" fill="#b8c9a5"/><path d="M54 100L60 79L91 77L101 100Z" fill="#6c806b"/><path d="M48 91L62 84M91 53L108 63" stroke="#e4e9c9" strokeWidth="4" strokeLinecap="round"/></svg>;
  if(kind==="market") return <svg viewBox="0 0 150 130" aria-hidden="true"><ellipse cx="75" cy="116" rx="62" ry="10" fill="#234b3c" opacity=".2"/><path d="M26 50L38 24H112L124 50Z" fill="#f3c778" {...common}/><path d="M26 50Q44 68 61 50Q75 68 89 50Q106 68 124 50" fill="#c65f4b" stroke="#79543a" strokeWidth="3"/><rect x="34" y="51" width="82" height="56" rx="7" fill="#a96d49" {...common}/><rect x="45" y="64" width="60" height="29" rx="4" fill="#f8d99b"/><circle cx="56" cy="81" r="8" fill="#ed7853"/><circle cx="76" cy="79" r="9" fill="#82b66d"/><circle cx="94" cy="82" r="8" fill="#e6a34f"/></svg>;
  if(kind==="book") return <svg viewBox="0 0 150 130" aria-hidden="true"><ellipse cx="75" cy="116" rx="62" ry="10" fill="#234b3c" opacity=".2"/><path d="M17 38Q48 23 75 43Q102 23 133 38V101Q102 86 75 105Q48 86 17 101Z" fill="#f9e8c6" stroke="#8a5c3e" strokeWidth="4" strokeLinejoin="round"/><path d="M75 43V105" stroke="#bd986b" strokeWidth="4"/><path d="M30 53Q51 46 65 56M30 68Q51 61 65 71M85 56Q104 46 120 53M85 71Q104 61 120 68" fill="none" stroke="#c6a77e" strokeWidth="3" strokeLinecap="round"/><path d="M21 39Q47 26 75 44Q102 26 129 39" fill="none" stroke={accent} strokeWidth="5"/></svg>;
  return <svg viewBox="0 0 150 130" aria-hidden="true"><ellipse cx="75" cy="116" rx="62" ry="10" fill="#234b3c" opacity=".2"/><path d="M31 105V47H119V105Z" fill="#e8c58d" {...common}/><path d="M20 48Q75 10 130 48L118 55H32Z" fill="#b85c4b" stroke="#754a37" strokeWidth="3"/><path d="M43 47Q75 22 107 47" fill="none" stroke="#f6d68d" strokeWidth="5"/><path d="M57 105V70Q75 50 93 70V105Z" fill="#704b42"/><path d="M75 16V5" stroke="#f7d68d" strokeWidth="4"/></svg>;
}

export default function HomeWorld({ onNavigate }: Props) {
  const [active, setActive] = useState<Landmark | null>(null);
  const [pandaTalk, setPandaTalk] = useState("Pick a place. Every landmark teaches you something!");
  const [completed, setCompleted] = useState<string[]>([]);

  const enter = (place: Landmark) => {
    setActive(place);
    setPandaTalk(place.lesson);
  };

  return (
    <section className="home-world-shell home-world-game layered-home" aria-label="Panda's interactive Mandarin world">
      <div className="home-world-stage layered-home-stage">
        <div className="world-sky-layer" aria-hidden="true" />
        <div className="world-sun-layer" aria-hidden="true" />
        <div className="world-mountain-layer mountain-back" aria-hidden="true"><i/><i/><i/></div>
        <div className="world-mountain-layer mountain-front" aria-hidden="true"><i/><i/><i/></div>
        <div className="world-cloud cloud-one" aria-hidden="true"/><div className="world-cloud cloud-two" aria-hidden="true"/>
        <div className="world-waterfall-layer" aria-hidden="true"><span/><span/><span/></div>
        <div className="world-bridge-layer" aria-hidden="true"><span/><span/><span/></div>
        <div className="world-tree-layer tree-left" aria-hidden="true"><i/><i/><i/></div>
        <div className="world-tree-layer tree-right" aria-hidden="true"><i/><i/><i/></div>
        <div className="world-path-layer" aria-hidden="true"/>
        <div className="world-petal-layer" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/></div>

        <header className="layered-home-header">
          <div className="layered-home-brand"><span>🐼</span><span>HANZI <b>WORLD</b></span></div>
          <div className="layered-home-stats"><span>🔥 7 day streak</span><span>⭐ 120 XP</span></div>
        </header>

        <div className="layered-world-title"><small>YOUR MANDARIN ADVENTURE</small><strong>Explore & learn</strong><span>Tap any landmark to begin a lesson</span></div>

        {landmarks.map((place) => (
          <button key={place.id} className={`world-landmark landmark-${place.id} ${active?.id===place.id?"landmark-selected":""} ${completed.includes(place.id)?"landmark-complete":""}`}
            style={{left:`${place.x}%`,top:`${place.y}%`, "--landmark-accent":place.accent} as CSSProperties}
            onClick={()=>enter(place)} aria-label={`${place.name}: ${place.subtitle}`}>
            <span className="landmark-art"><LandmarkArt kind={place.art} accent={place.accent}/></span>
            <span className="landmark-marker">{place.hanzi}</span>
            <span className="landmark-name">{place.name}</span>
            <span className="landmark-subtitle">{place.subtitle}</span>
            {completed.includes(place.id)&&<span className="landmark-check">✓</span>}
          </button>
        ))}

        <button className="layered-panda" onClick={()=>{setPandaTalk("你好！Ready for a little Mandarin adventure? Tap a place and let's learn!");setActive(landmarks[4]);}} aria-label="Talk to your panda teacher">
          <span className="panda-shadow"/><span className="panda-body">🐼</span><span className="panda-scarf">〰</span>
        </button>
        <div className="panda-speech"><span>🐼</span>{pandaTalk}</div>

        {active&&<div className="landmark-panel" role="dialog" aria-modal="false" aria-label={active.name}>
          <button className="landmark-close" onClick={()=>setActive(null)} aria-label="Close">×</button>
          <div className="landmark-panel-icon" style={{background:active.accent}}>{active.hanzi}</div>
          <div className="landmark-panel-copy"><small>DISCOVER THIS PLACE</small><strong>{active.name}</strong><span>{active.lesson}</span></div>
          <button className="landmark-enter" onClick={()=>onNavigate(active.view)}>Enter lesson <span>→</span></button>
          <button className="landmark-done" onClick={()=>setCompleted(v=>v.includes(active.id)?v.filter(x=>x!==active.id):[...v,active.id])}>{completed.includes(active.id)?"Undo completion":"Mark as explored ✓"}</button>
        </div>}

        <div className="layered-home-footer"><span>✦ Every place is a new skill ✦</span><span>Drag-free · Tap to explore</span></div>
      </div>
    </section>
  );
}
