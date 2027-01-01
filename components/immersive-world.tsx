"use client";

import { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

type SceneItem = { title: string; hanzi: string; icon: string; target: string; hint: string; tone: string; audio?: string };
type Props = { view: string; title: string; onNavigate: (view: any) => void; onSpeak?: (text: string) => void };

const worlds: Record<string, { chapter: string; subtitle: string; sky: string; items: SceneItem[] }> = {
  Overview: { chapter: "THE LIVING LEARNING WORLD", subtitle: "Explore the world. Every landmark opens a real learning activity.", sky: "world-sunrise", items: [
    { title: "Tones Garden", hanzi: "声", icon: "🎐", target: "Tones", hint: "Hear the five sound patterns", tone: "coral" },
    { title: "Radical Forest", hanzi: "部", icon: "🌳", target: "Radicals", hint: "Discover character building blocks", tone: "mint" },
    { title: "Word Market", hanzi: "词", icon: "🏮", target: "Vocabulary", hint: "Collect useful everyday words", tone: "gold" },
    { title: "Story Library", hanzi: "书", icon: "📚", target: "Stories", hint: "Step inside a Mandarin story", tone: "violet" }
  ]},
  Features: { chapter: "CHOOSE YOUR ADVENTURE", subtitle: "Tap a landmark in the world to enter its learning space.", sky: "world-lavender", items: [
    { title: "Sound Garden", hanzi: "声", icon: "🎐", target: "Tones", hint: "Explore Mandarin tones", tone: "coral" },
    { title: "Radical Forest", hanzi: "部", icon: "🌿", target: "Radicals", hint: "Build characters from roots", tone: "mint" },
    { title: "Speaking Café", hanzi: "说", icon: "☕", target: "Speaking lab", hint: "Practise a conversation", tone: "gold" },
    { title: "Story Temple", hanzi: "故", icon: "🏯", target: "Stories", hint: "Read and understand stories", tone: "violet" }
  ]},
  "Learning path": { chapter: "THE MOUNTAIN OF MILESTONES", subtitle: "Each gate is a stage on your route to confident Chinese.", sky: "world-mountain", items: [
    { title: "Foundation", hanzi: "一", icon: "🌱", target: "Vocabulary", hint: "Start with useful words", tone: "mint" },
    { title: "Sound Gate", hanzi: "声", icon: "🎐", target: "Tones", hint: "Build clear pronunciation", tone: "coral" },
    { title: "Reading Gate", hanzi: "读", icon: "📖", target: "Reading lab", hint: "Read signs and short texts", tone: "gold" },
    { title: "Speaking Gate", hanzi: "说", icon: "🗣️", target: "Speaking lab", hint: "Use Chinese in conversation", tone: "violet" }
  ]},
  Tones: { chapter: "THE SOUND GARDEN", subtitle: "Touch a chime to hear and practise a Mandarin sound pattern.", sky: "world-aqua", items: [
    { title: "First tone", hanzi: "妈", icon: "〰️", target: "Tones", hint: "High and level · mā", tone: "coral", audio: "妈" },
    { title: "Second tone", hanzi: "麻", icon: "↗️", target: "Tones", hint: "Rising · má", tone: "mint", audio: "麻" },
    { title: "Third tone", hanzi: "马", icon: "〽️", target: "Tones", hint: "Low then rising · mǎ", tone: "gold", audio: "马" },
    { title: "Fourth tone", hanzi: "骂", icon: "↘️", target: "Tones", hint: "Falling · mà", tone: "violet", audio: "骂" }
  ]},
  Radicals: { chapter: "THE CHARACTER FOREST", subtitle: "Every glowing stone is a doorway into a family of characters.", sky: "world-forest", items: [
    { title: "Person radical", hanzi: "亻", icon: "🧑", target: "Radicals", hint: "People and actions", tone: "coral" },
    { title: "Water radical", hanzi: "氵", icon: "💧", target: "Radicals", hint: "Water and liquids", tone: "mint" },
    { title: "Heart radical", hanzi: "忄", icon: "💗", target: "Radicals", hint: "Feelings and thoughts", tone: "gold" },
    { title: "Tree radical", hanzi: "木", icon: "🌳", target: "Radicals", hint: "Trees and wooden things", tone: "violet" }
  ]},
  Vocabulary: { chapter: "THE WORD MARKET", subtitle: "Explore the market stalls to collect words for everyday life.", sky: "world-market", items: [
    { title: "Food stall", hanzi: "吃", icon: "🥟", target: "Vocabulary", hint: "Food and ordering", tone: "coral" },
    { title: "Travel stall", hanzi: "行", icon: "🚌", target: "Vocabulary", hint: "Transport and directions", tone: "mint" },
    { title: "Daily life", hanzi: "家", icon: "🏠", target: "Vocabulary", hint: "Home and routines", tone: "gold" },
    { title: "Word review", hanzi: "记", icon: "🧧", target: "Flashcards", hint: "Remember what you learned", tone: "violet" }
  ]},
  Stories: { chapter: "THE STORY KINGDOM", subtitle: "Choose a book, then step into the story world.", sky: "world-book", items: [
    { title: "Read a story", hanzi: "读", icon: "📖", target: "Stories", hint: "Graded Mandarin stories", tone: "coral" },
    { title: "Listen along", hanzi: "听", icon: "🎧", target: "Listening lab", hint: "Hear every sentence", tone: "mint" },
    { title: "New words", hanzi: "词", icon: "✨", target: "Vocabulary", hint: "Explore story vocabulary", tone: "gold" },
    { title: "Reading practice", hanzi: "练", icon: "🪶", target: "Reading lab", hint: "Check your understanding", tone: "violet" }
  ]},
  "Listening lab": { chapter: "THE LISTENING STUDIO", subtitle: "Follow the sound waves to train your ear.", sky: "world-aqua", items: [
    { title: "Listen", hanzi: "听", icon: "🎧", target: "Listening lab", hint: "Listen for meaning", tone: "coral" },
    { title: "Tones", hanzi: "声", icon: "🎐", target: "Tones", hint: "Hear pitch differences", tone: "mint" },
    { title: "Speak back", hanzi: "说", icon: "🎙️", target: "Speaking lab", hint: "Practise your reply", tone: "gold" },
    { title: "Review words", hanzi: "记", icon: "🗂️", target: "Flashcards", hint: "Keep new words fresh", tone: "violet" }
  ]},
  "Speaking lab": { chapter: "THE CONVERSATION CAFÉ", subtitle: "Choose a table and practise a real-life situation.", sky: "world-cafe", items: [
    { title: "Order a drink", hanzi: "茶", icon: "🍵", target: "Speaking lab", hint: "Order politely", tone: "coral" },
    { title: "Meet someone", hanzi: "你", icon: "👋", target: "Speaking lab", hint: "Introduce yourself", tone: "mint" },
    { title: "Ask directions", hanzi: "路", icon: "🧭", target: "Speaking lab", hint: "Find your way", tone: "gold" },
    { title: "AI conversation", hanzi: "聊", icon: "🐼", target: "AI teacher", hint: "Talk with your tutor", tone: "violet" }
  ]},
  "Writing lab": { chapter: "THE CALLIGRAPHY STUDIO", subtitle: "Each object invites you to practise a different writing skill.", sky: "world-ink", items: [
    { title: "Stroke basics", hanzi: "一", icon: "🖌️", target: "Writing lab", hint: "Learn the basic strokes", tone: "coral" },
    { title: "Character practice", hanzi: "永", icon: "📜", target: "Writing lab", hint: "Trace a character", tone: "mint" },
    { title: "Radical shapes", hanzi: "木", icon: "🌿", target: "Radicals", hint: "Study character components", tone: "gold" },
    { title: "Review", hanzi: "好", icon: "✍️", target: "Flashcards", hint: "Recall characters", tone: "violet" }
  ]}
};

const fallback: SceneItem[] = [
  { title: "Learn", hanzi: "学", icon: "📘", target: "Learning path", hint: "Continue your learning path", tone: "coral" },
  { title: "Practise", hanzi: "练", icon: "🎯", target: "Games", hint: "Try a short challenge", tone: "mint" },
  { title: "Explore", hanzi: "看", icon: "🔎", target: "Features", hint: "Discover more activities", tone: "gold" },
  { title: "Your progress", hanzi: "进", icon: "🏆", target: "Progress", hint: "See how far you have come", tone: "violet" }
];

export default function ImmersiveWorld({ view, title, onNavigate, onSpeak }: Props) {
  const scene = worlds[view] ?? { chapter: view.toUpperCase(), subtitle: "Explore this learning space through its interactive landmarks.", sky: "world-lavender", items: fallback };
  const [active, setActive] = useState<number | null>(null);
  return <section className={`immersive-world ${scene.sky}`} aria-label={title + " interactive 3D learning world"}>
    <div className="world-atmosphere" aria-hidden="true"><span className="world-sun"/><span className="world-cloud cloud-one"/><span className="world-cloud cloud-two"/><span className="world-mountain mountain-back"/><span className="world-mountain mountain-front"/><span className="world-ground"/></div>
    <div className="world-heading"><span className="world-kicker"><Sparkles size={13}/> INTERACTIVE LEARNING WORLD</span><h2>{scene.chapter}</h2><p>{scene.subtitle}</p></div>
    <div className="world-landmarks" role="group" aria-label="Interactive learning landmarks">
      {scene.items.map((item, index) => <button key={item.title} type="button" className={`world-landmark landmark-${index + 1} stone-${item.tone} ${active === index ? "is-active" : ""}`} onClick={() => { setActive(index); if (item.audio) onSpeak?.(item.audio); if (item.target !== view) onNavigate(item.target); }} aria-label={item.title + ": " + item.hint}>
        <span className="landmark-shadow"/><span className="landmark-plinth"/><span className="landmark-stone"><span className="landmark-icon">{item.icon}</span><span className="landmark-hanzi">{item.hanzi}</span><span className="landmark-name">{item.title}</span></span><span className="landmark-spark">✦</span><span className="landmark-hint">{item.hint} <ArrowUpRight size={12}/></span>
      </button>)}
    </div>
    <div className="world-panda" aria-hidden="true"><img src="/stickers/panda-teacher.svg" alt=""/></div>
    <div className="world-footnote"><span>🐼</span><span>{active === null ? "Tap any landmark to explore" : scene.items[active].title + " · " + scene.items[active].hint}</span></div>
  </section>;
}
