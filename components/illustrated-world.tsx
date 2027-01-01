"use client";

import { useEffect, useState } from "react";
import { Home, Compass, Layers, Zap, BarChart3, UserRound, Volume2, Sparkles } from "lucide-react";

type Props = { view: string; title: string; onNavigate: (view: any) => void; onSpeak?: (text: string) => void };
type Landmark = { label: string; hanzi: string; kind: "stone"|"tree"|"bell"|"pagoda"|"book"|"market"|"cup"|"brush"|"headphones"|"mountain"|"chest"|"lantern"; target: string; audio?: string; x: number; y: number; scale?: number; hint?: string };
type Scene = { chapter: string; subtitle: string; palette: string; landmarks: Landmark[] };

const scenes: Record<string, Scene> = {
  Overview: { chapter:"THE PANDA'S MANDARIN VALLEY", subtitle:"A living world. Every landmark is a place to learn.", palette:"sunrise", landmarks:[
    {label:"Tones Garden",hanzi:"声",kind:"bell",target:"Tones",x:190,y:390,hint:"Hear the four tones"},
    {label:"Radical Forest",hanzi:"部",kind:"tree",target:"Radicals",x:385,y:345,hint:"Discover character roots"},
    {label:"Word Market",hanzi:"词",kind:"market",target:"Vocabulary",x:620,y:390,hint:"Collect useful words"},
    {label:"Story Temple",hanzi:"书",kind:"book",target:"Stories",x:820,y:345,hint:"Step into a story"},
    {label:"Your journey",hanzi:"学",kind:"pagoda",target:"Learning path",x:505,y:185,hint:"Continue your path"}
  ]},
  Features:{chapter:"CHOOSE YOUR ADVENTURE",subtitle:"Explore the places hidden across your Mandarin world.",palette:"dream",landmarks:[
    {label:"Sound Garden",hanzi:"声",kind:"bell",target:"Tones",x:170,y:390},{label:"Radical Forest",hanzi:"部",kind:"tree",target:"Radicals",x:380,y:345},{label:"Speaking Café",hanzi:"说",kind:"cup",target:"Speaking lab",x:620,y:390},{label:"Story Temple",hanzi:"故",kind:"pagoda",target:"Stories",x:830,y:345},{label:"Writing Studio",hanzi:"写",kind:"brush",target:"Writing lab",x:500,y:190}
  ]},
  "Learning path":{chapter:"THE MOUNTAIN OF MILESTONES",subtitle:"Climb from your first words to confident conversations.",palette:"mountain",landmarks:[
    {label:"First steps",hanzi:"一",kind:"stone",target:"Vocabulary",x:170,y:420},{label:"Sound gate",hanzi:"声",kind:"bell",target:"Tones",x:355,y:355},{label:"Reading gate",hanzi:"读",kind:"book",target:"Reading lab",x:560,y:285},{label:"Speaking gate",hanzi:"说",kind:"cup",target:"Speaking lab",x:760,y:215},{label:"HSK summit",hanzi:"考",kind:"pagoda",target:"HSK exam center",x:875,y:135}
  ]},
  Tones:{chapter:"THE SOUND GARDEN",subtitle:"Touch a chime. Listen closely. Feel the melody.",palette:"aqua",landmarks:[
    {label:"First tone · mā",hanzi:"妈",kind:"bell",target:"Tones",audio:"妈",x:170,y:365},{label:"Second tone · má",hanzi:"麻",kind:"bell",target:"Tones",audio:"麻",x:390,y:300},{label:"Third tone · mǎ",hanzi:"马",kind:"bell",target:"Tones",audio:"马",x:610,y:365},{label:"Fourth tone · mà",hanzi:"骂",kind:"bell",target:"Tones",audio:"骂",x:830,y:300}
  ]},
  Radicals:{chapter:"THE ENCHANTED CHARACTER FOREST",subtitle:"Every tree hides a clue to how Chinese characters grow.",palette:"forest",landmarks:[
    {label:"Person",hanzi:"亻",kind:"tree",target:"Radicals",x:175,y:370},{label:"Water",hanzi:"氵",kind:"tree",target:"Radicals",x:390,y:315},{label:"Heart",hanzi:"忄",kind:"tree",target:"Radicals",x:610,y:365},{label:"Wood",hanzi:"木",kind:"tree",target:"Radicals",x:825,y:315}
  ]},
  Vocabulary:{chapter:"THE LANTERN STREET MARKET",subtitle:"Tap a stall or an object to collect words for daily life.",palette:"market",landmarks:[
    {label:"Food stall",hanzi:"吃",kind:"market",target:"Vocabulary",x:170,y:365},{label:"Travel stall",hanzi:"行",kind:"market",target:"Vocabulary",x:390,y:315},{label:"Home words",hanzi:"家",kind:"lantern",target:"Vocabulary",x:610,y:365},{label:"Word wallet",hanzi:"记",kind:"chest",target:"Flashcards",x:830,y:315}
  ]},
  Stories:{chapter:"THE KINGDOM INSIDE A BOOK",subtitle:"Choose a glowing book and enter a Mandarin story.",palette:"book",landmarks:[
    {label:"Read a story",hanzi:"读",kind:"book",target:"Stories",x:180,y:365},{label:"Listen along",hanzi:"听",kind:"headphones",target:"Listening lab",x:395,y:315},{label:"New words",hanzi:"词",kind:"lantern",target:"Vocabulary",x:610,y:365},{label:"Reading quest",hanzi:"练",kind:"pagoda",target:"Reading lab",x:825,y:315}
  ]},
  "Listening lab":{chapter:"THE LISTENING LIGHTHOUSE",subtitle:"Follow the sound waves and train your ear.",palette:"aqua",landmarks:[
    {label:"Listen",hanzi:"听",kind:"headphones",target:"Listening lab",x:180,y:360},{label:"Tone patterns",hanzi:"声",kind:"bell",target:"Tones",x:395,y:310},{label:"Speak back",hanzi:"说",kind:"cup",target:"Speaking lab",x:610,y:360},{label:"Review words",hanzi:"记",kind:"chest",target:"Flashcards",x:825,y:310}
  ]},
  "Speaking lab":{chapter:"THE LITTLE MANDARIN CAFÉ",subtitle:"Take a seat, choose a situation and start speaking.",palette:"cafe",landmarks:[
    {label:"Order tea",hanzi:"茶",kind:"cup",target:"Speaking lab",x:180,y:360},{label:"Meet a friend",hanzi:"你",kind:"lantern",target:"Speaking lab",x:395,y:310},{label:"Ask directions",hanzi:"路",kind:"stone",target:"Reading lab",x:610,y:360},{label:"AI conversation",hanzi:"聊",kind:"pagoda",target:"AI teacher",x:825,y:310}
  ]},
  "Writing lab":{chapter:"THE CALLIGRAPHY PAVILION",subtitle:"A quiet studio where every brushstroke becomes a discovery.",palette:"ink",landmarks:[
    {label:"Basic strokes",hanzi:"一",kind:"brush",target:"Writing lab",x:180,y:360},{label:"Trace a character",hanzi:"永",kind:"book",target:"Writing lab",x:395,y:310},{label:"Radical shapes",hanzi:"木",kind:"tree",target:"Radicals",x:610,y:360},{label:"Character cards",hanzi:"好",kind:"stone",target:"Flashcards",x:825,y:310}
  ]},
  "Book library":{chapter:"THE FLOATING BOOK LIBRARY",subtitle:"Open a book to turn your course material into practice.",palette:"book",landmarks:[{label:"HSK workbook",hanzi:"练",kind:"book",target:"Worksheet pack",x:220,y:360},{label:"Radical guide",hanzi:"部",kind:"book",target:"Radicals",x:500,y:310},{label:"Story collection",hanzi:"故",kind:"book",target:"Stories",x:780,y:360}]},
  "Frequency list":{chapter:"THE WORDS OF THE WORLD",subtitle:"The most useful words are waiting along this street.",palette:"market",landmarks:[{label:"Everyday words",hanzi:"常",kind:"market",target:"Frequency list",x:220,y:360},{label:"Useful phrases",hanzi:"句",kind:"lantern",target:"Vocabulary",x:500,y:310},{label:"Saved words",hanzi:"记",kind:"chest",target:"Flashcards",x:780,y:360}]},
  "Reading lab":{chapter:"THE READING GARDEN",subtitle:"Read the signs, open the scrolls and discover meaning.",palette:"forest",landmarks:[{label:"Street signs",hanzi:"路",kind:"stone",target:"Reading lab",x:220,y:360},{label:"Short stories",hanzi:"书",kind:"book",target:"Stories",x:500,y:310},{label:"New vocabulary",hanzi:"词",kind:"lantern",target:"Vocabulary",x:780,y:360}]},
  "Picture quiz":{chapter:"THE PICTURE DISCOVERY PARK",subtitle:"Find the object, touch it and say its Chinese name.",palette:"dream",landmarks:[{label:"Food pictures",hanzi:"吃",kind:"market",target:"Picture quiz",x:220,y:360},{label:"Daily objects",hanzi:"用",kind:"chest",target:"Picture quiz",x:500,y:310},{label:"Animal words",hanzi:"猫",kind:"tree",target:"Picture quiz",x:780,y:360}]},
  "Grammar":{chapter:"THE SENTENCE WORKSHOP",subtitle:"Connect the pieces and watch a Chinese sentence take shape.",palette:"ink",landmarks:[{label:"Word order",hanzi:"序",kind:"stone",target:"Grammar",x:220,y:360},{label:"Sentence patterns",hanzi:"句",kind:"book",target:"Sentence builder",x:500,y:310},{label:"Practice",hanzi:"练",kind:"chest",target:"Worksheet pack",x:780,y:360}]},
  "Sentence builder":{chapter:"THE SENTENCE BRIDGE",subtitle:"Choose the pieces and build a natural Mandarin sentence.",palette:"market",landmarks:[{label:"Build a phrase",hanzi:"词",kind:"stone",target:"Sentence builder",x:220,y:360},{label:"Grammar guide",hanzi:"法",kind:"book",target:"Grammar",x:500,y:310},{label:"Try a challenge",hanzi:"玩",kind:"chest",target:"Games",x:780,y:360}]},
  Games:{chapter:"THE PANDA PLAYGROUND",subtitle:"Every little challenge earns you another discovery.",palette:"dream",landmarks:[{label:"Memory sprint",hanzi:"记",kind:"chest",target:"Flashcards",x:180,y:360},{label:"Sound detective",hanzi:"听",kind:"bell",target:"Tones",x:395,y:310},{label:"Picture match",hanzi:"看",kind:"market",target:"Picture quiz",x:610,y:360},{label:"Word puzzle",hanzi:"词",kind:"book",target:"Sentence builder",x:825,y:310}]},
  "HSK exam center":{chapter:"THE HSK SUMMIT TEMPLE",subtitle:"Prepare for each level one clear step at a time.",palette:"mountain",landmarks:[{label:"HSK 1",hanzi:"一",kind:"pagoda",target:"Learning path",x:220,y:360},{label:"HSK 2–3",hanzi:"二",kind:"pagoda",target:"Learning path",x:500,y:310},{label:"Mock exam",hanzi:"考",kind:"chest",target:"HSK exam center",x:780,y:360}]},
  "Study plans":{chapter:"YOUR DAILY JOURNEY",subtitle:"Choose a pace and let the path unfold at your rhythm.",palette:"sunrise",landmarks:[{label:"Quick daily path",hanzi:"日",kind:"lantern",target:"Study plans",x:220,y:360},{label:"Steady journey",hanzi:"月",kind:"stone",target:"Study plans",x:500,y:310},{label:"Long adventure",hanzi:"年",kind:"mountain",target:"Study plans",x:780,y:360}]},
  Progress:{chapter:"THE MOUNTAIN OF YOUR PROGRESS",subtitle:"Every word learned is another lantern lit along the way.",palette:"mountain",landmarks:[{label:"Words collected",hanzi:"词",kind:"chest",target:"Vocabulary",x:220,y:360},{label:"Skills growing",hanzi:"进",kind:"mountain",target:"Progress",x:500,y:310},{label:"Your achievements",hanzi:"星",kind:"lantern",target:"Progress",x:780,y:360}]},
  "AI teacher":{chapter:"THE PANDA TEACHER'S STUDIO",subtitle:"Meet your Mandarin guide and practise a real conversation.",palette:"cafe",landmarks:[{label:"Start speaking",hanzi:"说",kind:"cup",target:"Speaking lab",x:220,y:360},{label:"Ask your teacher",hanzi:"问",kind:"pagoda",target:"AI teacher",x:500,y:310},{label:"Review a lesson",hanzi:"学",kind:"book",target:"Learning path",x:780,y:360}]},
  Settings:{chapter:"YOUR LITTLE LEARNING HOME",subtitle:"Make this world feel like yours.",palette:"dream",landmarks:[{label:"Learning level",hanzi:"级",kind:"pagoda",target:"Settings",x:220,y:360},{label:"Study rhythm",hanzi:"时",kind:"lantern",target:"Study plans",x:500,y:310},{label:"Your progress",hanzi:"我",kind:"chest",target:"Progress",x:780,y:360}]},
  "Worksheet pack":{chapter:"THE WORKSHEET GARDEN",subtitle:"Small exercises grow into strong foundations.",palette:"ink",landmarks:[{label:"Word practice",hanzi:"词",kind:"book",target:"Vocabulary",x:220,y:360},{label:"Grammar practice",hanzi:"法",kind:"stone",target:"Grammar",x:500,y:310},{label:"Reading practice",hanzi:"读",kind:"book",target:"Reading lab",x:780,y:360}]}
};

function ObjectArt({item, onClick, active}:{item:Landmark;onClick:()=>void;active:boolean}) {
  const x=item.x,y=item.y,s=item.scale||1;
  return <g transform={`translate(${x} ${y}) scale(${s})`} className="world-object" role="button" tabIndex={0} aria-label={item.label} onClick={onClick} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onClick();}}}>
    <ellipse cx="0" cy="73" rx="78" ry="17" fill="#142f35" opacity=".28"/>
    <ellipse cx="0" cy="60" rx="66" ry="15" fill="#f9e5b8" opacity=".3"/>
    {item.kind==="tree"&&<><path d="M-8 45 L-4 -25 L14 -25 L18 45Z" fill="url(#wood)"/><ellipse cx="-18" cy="-42" rx="38" ry="43" fill="url(#leaf)"/><ellipse cx="20" cy="-55" rx="38" ry="43" fill="url(#leaf2)"/><ellipse cx="0" cy="-79" rx="31" ry="36" fill="#b8d88e"/><circle cx="-12" cy="-88" r="6" fill="#fff4bf" opacity=".7"/></>}
    {item.kind==="bell"&&<><path d="M-38 -7 Q0 -55 38 -7" fill="none" stroke="#7c5032" strokeWidth="9" strokeLinecap="round"/><path d="M-34 -8 Q-31 25 -48 34 L48 34 Q31 25 34 -8Z" fill="url(#gold)"/><ellipse cy="34" rx="48" ry="8" fill="#a76a37"/><path d="M0 35V53" stroke="#6f482e" strokeWidth="5"/><circle cy="55" r="8" fill="#f5c46d"/></>}
    {item.kind==="pagoda"&&<><path d="M-52 42 L-45 20 L45 20 L52 42Z" fill="#e7b46e"/><path d="M-48 18 Q0 -5 48 18 L38 25 L-38 25Z" fill="#9d4e43"/><path d="M-38 0 L-31 -22 L31 -22 L38 0Z" fill="#e7b46e"/><path d="M-43 -23 Q0 -43 43 -23 L34 -16 L-34 -16Z" fill="#b65e4d"/><path d="M-25 -44 L-20 -61 L20 -61 L25 -44Z" fill="#e7b46e"/><path d="M-29 -62 Q0 -78 29 -62 L20 -56 L-20 -56Z" fill="#b65e4d"/><path d="M0 -79V-92" stroke="#f9dc9a" strokeWidth="4"/></>}
    {item.kind==="book"&&<><path d="M-62 -38 Q-25 -53 0 -33 Q25 -53 62 -38 L62 42 Q25 24 0 43 Q-25 24 -62 42Z" fill="url(#paper)" stroke="#9c7455" strokeWidth="3"/><path d="M0 -33V43" stroke="#b28c66" strokeWidth="3"/><path d="M-47 -18Q-22 -26 -9 -16 M-47 0Q-22 -8 -9 2 M10 -16Q27 -26 47 -18 M10 2Q27 -8 47 0" fill="none" stroke="#d2b48b" strokeWidth="3" strokeLinecap="round"/><path d="M-68 43Q-28 28 0 49Q28 28 68 43" fill="none" stroke="#9c7455" strokeWidth="5"/></>}
    {item.kind==="market"&&<><path d="M-57 -22 L-47 -57 L47 -57 L57 -22Z" fill="#f4c778"/><path d="M-57 -22 Q-30 -5 0 -22 Q30 -5 57 -22" fill="none" stroke="#b85d4b" strokeWidth="13"/><rect x="-48" y="-20" width="96" height="70" rx="8" fill="url(#wood)"/><rect x="-36" y="-7" width="24" height="28" rx="6" fill="#e9a55f"/><rect x="10" y="-7" width="24" height="28" rx="6" fill="#d97c58"/><path d="M-50 50H50" stroke="#714b38" strokeWidth="7"/></>}
    {item.kind==="cup"&&<><path d="M-38 -15 H34 L26 40 Q0 57 -27 40Z" fill="url(#paper)" stroke="#a66e50" strokeWidth="4"/><path d="M34 -4 Q68 -12 56 24 Q48 39 28 30" fill="none" stroke="#e8c79b" strokeWidth="8"/><path d="M-14 -31 Q-26 -49 -12 -63 M8 -31 Q-4 -49 10 -63" fill="none" stroke="#fff2d5" strokeWidth="4" strokeLinecap="round"/></>}
    {item.kind==="brush"&&<><g transform="rotate(28)"><rect x="-10" y="-64" width="20" height="95" rx="8" fill="url(#wood)"/><path d="M-10 31 L10 31 L0 61Z" fill="#292b36"/><path d="M-8 -48H8" stroke="#f5d7a2" strokeWidth="4"/></g><path d="M-47 49Q0 28 47 49" fill="none" stroke="#e8d5b4" strokeWidth="9" strokeLinecap="round"/></>}
    {item.kind==="headphones"&&<><path d="M-48 15V-8 Q-48 -59 0 -59 Q48 -59 48 -8V15" fill="none" stroke="#e7c68d" strokeWidth="13"/><rect x="-58" y="4" width="22" height="48" rx="10" fill="#4d7886"/><rect x="36" y="4" width="22" height="48" rx="10" fill="#4d7886"/><path d="M-68 -18Q-85 0 -68 20 M68 -18Q85 0 68 20" fill="none" stroke="#fff2c9" strokeWidth="4" opacity=".8"/></>}
    {item.kind==="mountain"&&<><path d="M-72 53 L-12 -50 L18 -2 L48 -37 L78 53Z" fill="url(#mountain)"/><path d="M-12 -50L4 -23L-8 -27L-19 -12L-29 -22Z" fill="#fff5df"/><path d="M48 -37L58 -17L47 -21L38 -8L31 -19Z" fill="#fff5df"/></>}
    {item.kind==="chest"&&<><rect x="-53" y="-25" width="106" height="75" rx="12" fill="url(#wood)"/><path d="M-53 -25Q0 -66 53 -25V-8H-53Z" fill="#e4b46c" stroke="#8d5c3b" strokeWidth="4"/><rect x="-8" y="0" width="16" height="23" rx="4" fill="#f8db93"/><circle cy="12" r="4" fill="#8b5b37"/></>}
    {item.kind==="lantern"&&<><path d="M0 -78V-57" stroke="#815537" strokeWidth="4"/><path d="M-30 -54 Q0 -69 30 -54 L24 19 Q0 39 -24 19Z" fill="url(#gold)" stroke="#9b6037" strokeWidth="3"/><path d="M-28 -45H28 M-26 14H26" stroke="#fff0bd" strokeWidth="4" opacity=".8"/><path d="M0 37V58" stroke="#9b6037" strokeWidth="4"/><path d="M-9 57H9" stroke="#9b6037" strokeWidth="4"/></>}
    {item.kind==="stone"&&<><path d="M-52 48 L-46 -37 Q-35 -58 0 -58 Q35 -58 46 -37 L52 48Z" fill="url(#stone)" stroke="#d9d7bd" strokeWidth="3"/><path d="M-35 -26Q0 -45 35 -26" fill="none" stroke="#fff" strokeWidth="5" opacity=".25"/><path d="M-28 52H28" stroke="#c9ad7b" strokeWidth="8" strokeLinecap="round"/></>}
    <text y="13" textAnchor="middle" fontSize="32" fontWeight="900" fill="#fff8dc" stroke="#73543a" strokeWidth="1.5" paintOrder="stroke" fontFamily="serif">{item.hanzi}</text>
    <rect x="-67" y="62" width="134" height="25" rx="12.5" fill={active?"#fff0b7":"#284f4d"} stroke="#fff8df" strokeWidth="1.5"/>
    <text y="79" textAnchor="middle" fontSize="11" fontWeight="800" fill={active?"#59412c":"#fff"}>{item.label}</text>
    <circle cx="57" cy="-55" r="9" fill="#fff2bd" opacity={active?"1":".0"}/><circle cx="57" cy="-55" r="17" fill="#fff2bd" opacity={active?".22":"0"}/>
  </g>;
}

export default function IllustratedWorld({view,title,onNavigate,onSpeak}:Props){
  const scene=scenes[view]||scenes.Features;
  const [active,setActive]=useState<number|null>(null);
  const [mobile,setMobile]=useState(false);
  useEffect(()=>{const check=()=>setMobile(window.innerWidth<=680);check();window.addEventListener("resize",check);return()=>window.removeEventListener("resize",check);},[]);
  const mobilePositions=scene.landmarks.map((item,i)=>({...item,x:scene.landmarks.length<=3?[350,500,650][i]:[370,630,370,630,500][i%5],y:scene.landmarks.length<=3?[340,340,340][i]:[315,315,455,455,540][i%5],scale:scene.landmarks.length<=3?.82:.68}));
  const displayLandmarks=mobile?mobilePositions:scene.landmarks;
  const [navOpen,setNavOpen]=useState(false);
  const palette=scene.palette;
  const nav=[{label:"Home",view:"Overview",icon:Home},{label:"Explore",view:"Features",icon:Compass},{label:"Cards",view:"Flashcards",icon:Layers},{label:"Play",view:"Games",icon:Zap},{label:"Progress",view:"Progress",icon:BarChart3}];
  return <section className={`illustrated-world world-${palette}`} aria-label={title+" interactive illustrated world"}>
    <svg className="world-painting" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" role="img" aria-label={scene.chapter}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f8c9a6"/><stop offset=".55" stopColor="#a7c7c1"/><stop offset="1" stopColor="#76a68a"/></linearGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f1c88b"/><stop offset=".5" stopColor="#9c6846"/><stop offset="1" stopColor="#654638"/></linearGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d4eaa2"/><stop offset="1" stopColor="#4c8c67"/></linearGradient>
        <linearGradient id="leaf2" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#b7d78b"/><stop offset="1" stopColor="#39745e"/></linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0b0"/><stop offset=".5" stopColor="#e5a94f"/><stop offset="1" stopColor="#a9623e"/></linearGradient>
        <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff8df"/><stop offset="1" stopColor="#d9bd92"/></linearGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f2e6c9"/><stop offset=".5" stopColor="#9caa9c"/><stop offset="1" stopColor="#536f70"/></linearGradient>
        <linearGradient id="mountain" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e8f1d2"/><stop offset=".45" stopColor="#729d8b"/><stop offset="1" stopColor="#345f59"/></linearGradient>
        <radialGradient id="sun"><stop stopColor="#fff8d9"/><stop offset=".75" stopColor="#ffe0a9"/><stop offset="1" stopColor="#f8c58f" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="1000" height="620" fill="url(#sky)"/>
      <circle cx="790" cy="105" r="112" fill="url(#sun)"/>
      <path d="M0 340L115 190L210 292L340 145L475 325L620 165L760 320L875 180L1000 340V620H0Z" fill="#789b91" opacity=".52"/>
      <path d="M0 390L150 275L270 365L420 235L560 385L720 255L880 370L1000 290V620H0Z" fill="#456f69" opacity=".72"/>
      <path d="M0 430Q180 360 340 420T680 405T1000 420V620H0Z" fill="#6d9b76"/>
      <path d="M0 510Q190 445 360 510T700 480T1000 515V620H0Z" fill="#9cbd7c"/>
      <path d="M-20 610Q180 470 370 550T700 520T1020 570" fill="none" stroke="#e7c78f" strokeWidth="70" strokeLinecap="round"/>
      <path d="M-20 610Q180 470 370 550T700 520T1020 570" fill="none" stroke="#f8e5b7" strokeWidth="48" strokeLinecap="round"/>
      <path d="M0 570Q200 520 320 585T650 570T1000 590" fill="none" stroke="#4d9fa2" strokeWidth="22" opacity=".85"/>
      <g opacity=".9"><path d="M75 450L95 340L115 450Z" fill="#5e453b"/><circle cx="96" cy="330" r="48" fill="#5f9a70"/><circle cx="65" cy="350" r="32" fill="#80b77b"/><path d="M915 440L935 310L955 440Z" fill="#604637"/><circle cx="936" cy="300" r="55" fill="#4f8a68"/><circle cx="900" cy="325" r="34" fill="#8bbd7e"/></g>
      <g opacity=".7" fill="#fff0d0"><circle cx="180" cy="115" r="4"/><circle cx="210" cy="145" r="3"/><circle cx="570" cy="100" r="4"/><circle cx="620" cy="130" r="3"/><circle cx="870" cy="230" r="4"/></g>
      <g transform="translate(80 210) scale(.75)" opacity=".9"><path d="M-70 40V-30H70V40Z" fill="#b76b4f"/><path d="M-85 -30L0 -90L85 -30Z" fill="#8c4d42"/><path d="M-95 -30Q0 -70 95 -30" fill="none" stroke="#f0c88c" strokeWidth="12"/><rect x="-12" y="-5" width="24" height="45" fill="#e8c48b"/></g>
      <g transform="translate(885 210) scale(.7)" opacity=".75"><path d="M-70 40V-30H70V40Z" fill="#b76b4f"/><path d="M-85 -30L0 -90L85 -30Z" fill="#8c4d42"/><path d="M-95 -30Q0 -70 95 -30" fill="none" stroke="#f0c88c" strokeWidth="12"/></g>
      {displayLandmarks.map((item,i)=><ObjectArt key={item.label} item={item} active={active===i} onClick={()=>{setActive(i);if(item.audio)onSpeak?.(item.audio);if(item.target!==view)onNavigate(item.target);else window.setTimeout(()=>document.getElementById("learning-activities")?.scrollIntoView({behavior:"smooth",block:"start"}),160);}}/>)}
      <g className="world-butterflies" fill="#fff0c6"><path d="M305 195q-25 -30 -35 0q15 22 35 0q25 -30 35 0q-15 22 -35 0Z"/><path d="M710 270q-18 -22 -27 0q12 17 27 0q18 -22 27 0q-12 17 -27 0Z"/></g>
      <g transform={mobile?"translate(500 595) scale(.55)":"translate(500 515) scale(.78)"} role="button" tabIndex={0} aria-label="Meet your panda teacher" onClick={()=>onNavigate("AI teacher")} onKeyDown={e=>{if(e.key==="Enter"){onNavigate("AI teacher")}}} className="world-panda-figure">
        <ellipse cx="0" cy="78" rx="70" ry="15" fill="#23443d" opacity=".28"/><ellipse cx="0" cy="35" rx="52" ry="62" fill="#fffaf0"/><ellipse cx="-39" cy="3" rx="20" ry="25" fill="#242d31"/><ellipse cx="39" cy="3" rx="20" ry="25" fill="#242d31"/><ellipse cx="0" cy="0" rx="56" ry="51" fill="#fffaf0"/><ellipse cx="-51" cy="-42" rx="18" ry="21" fill="#242d31"/><ellipse cx="51" cy="-42" rx="18" ry="21" fill="#242d31"/><ellipse cx="-22" cy="-1" rx="15" ry="21" fill="#242d31" transform="rotate(22 -22 -1)"/><ellipse cx="22" cy="-1" rx="15" ry="21" fill="#242d31" transform="rotate(-22 22 -1)"/><circle cx="-20" cy="-4" r="5" fill="#fff"/><circle cx="20" cy="-4" r="5" fill="#fff"/><ellipse cy="13" rx="8" ry="6" fill="#242d31"/><path d="M-8 22Q0 31 8 22" fill="none" stroke="#7d4b42" strokeWidth="3" strokeLinecap="round"/><path d="M-45 39Q0 63 45 39L38 59Q0 81 -38 59Z" fill="#398b85"/><path d="M-24 48L-8 75L7 51" fill="none" stroke="#f5d28d" strokeWidth="6"/><path d="M-49 74Q-65 91 -46 101L-20 93L-17 70Z M49 74Q65 91 46 101L20 93L17 70Z" fill="#242d31"/><path d="M-43 105Q0 116 43 105" fill="none" stroke="#fffaf0" strokeWidth="8"/>
      </g>
    </svg>
    <div className="world-vignette"/>
    <div className="world-topline"><button className="world-brand" onClick={()=>onNavigate("Overview")}><span className="brand-panda">🐼</span><span>hanzi<span className="brand-dot">.</span></span></button><div className="world-xp"><Sparkles size={14}/> YOUR MANDARIN WORLD</div><button className="world-menu" onClick={()=>setNavOpen(v=>!v)} aria-label="Open navigation">☰</button></div>
    <div className="world-title"><span>✦ {scene.chapter} ✦</span><h1>{view==="Overview"?"Welcome to your Chinese world":title}</h1><p>{scene.subtitle}</p></div>
    <div className="world-guide"><img src="/stickers/panda-teacher.svg" alt="Panda teacher"/><div><b>{active===null?"Hello, explorer!":scene.landmarks[active]?.label}</b><span>{active===null?"Tap a place in the world to begin.":scene.landmarks[active]?.hint||"Your next learning adventure is ready."}</span></div></div>
    <div className="world-instruction"><span>◉</span> TAP THE WORLD TO EXPLORE</div>
    <nav className="world-dock" aria-label="Main navigation">{nav.map(n=>{const I=n.icon;return <button key={n.view} onClick={()=>onNavigate(n.view)} className={view===n.view?"dock-active":""}><I size={19}/><span>{n.label}</span></button>})}<button onClick={()=>onNavigate("Settings")}><UserRound size={19}/><span>Me</span></button></nav>
    {navOpen&&<div className="world-menu-panel">{[{label:"Learning path",view:"Learning path"},{label:"Book library",view:"Book library"},{label:"Vocabulary",view:"Vocabulary"},{label:"Stories",view:"Stories"},{label:"Listening",view:"Listening lab"},{label:"Speaking",view:"Speaking lab"},{label:"Writing",view:"Writing lab"},{label:"AI Teacher",view:"AI teacher"},{label:"Progress",view:"Progress"},{label:"Premium",view:"Premium"}].map(x=><button key={x.view} onClick={()=>{if(x.view==="/premium")window.location.href="/premium";else onNavigate(x.view);setNavOpen(false)}}>{x.label}<span>↗</span></button>)}</div>}
  </section>;
}
