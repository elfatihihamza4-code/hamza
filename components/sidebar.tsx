"use client";
import { BookOpen, ChartNoAxesCombined, GraduationCap, Home, MessageCircle, Sparkles, Languages } from "lucide-react";
const items = [
  [Home, "Overview"], [BookOpen, "Vocabulary"], [GraduationCap, "Lessons"],
  [MessageCircle, "AI Teacher"], [ChartNoAxesCombined, "Progress"]
] as const;
export function Sidebar({ active, onSelect }: { active: string; onSelect: (s: string) => void }) {
  return <aside className="hidden lg:flex w-[248px] shrink-0 flex-col border-r border-slate-100 bg-white px-5 py-7">
    <div className="mb-10 flex items-center gap-3 px-2"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-100 text-2xl">🐼</div><div><div className="font-extrabold tracking-tight">Hanzi<span className="text-brand">.</span></div><div className="text-xs text-muted">YOUR CHINESE JOURNEY</div></div></div>
    <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Learning space</div>
    <nav className="space-y-1">{items.map(([Icon, label]) => <button key={label} onClick={() => onSelect(label)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${active === label ? "bg-violet-50 text-brand" : "text-slate-500 hover:bg-slate-50 hover:text-ink"}`}><Icon size={18}/>{label}</button>)}</nav>
    <div className="mt-auto rounded-2xl bg-[#F2F0FF] p-4"><div className="mb-2 flex items-center gap-2 text-sm font-bold text-brand"><Sparkles size={16}/> Little reminder</div><p className="text-xs leading-5 text-slate-600">Ten focused minutes every day beat one long study session once a week.</p></div>
    <div className="mt-5 flex items-center gap-2 px-2 text-xs text-slate-400"><Languages size={15}/> English · 简体中文</div>
  </aside>;
}
