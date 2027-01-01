"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, BookOpen, Brain, Check, Crown, Gamepad2, Headphones, Languages, LockKeyhole, MessageCircle, Mic, Sparkles, Trophy, WalletCards, Zap } from "lucide-react";

const premiumFeatures = [
  { icon: BookOpen, title: "Complete book library", detail: "Full lessons, workbooks, graded stories and guided reading collections." },
  { icon: Brain, title: "Personal AI Mandarin tutor", detail: "Role-play, explanations, corrections and personalised practice sessions." },
  { icon: Headphones, title: "Listening studio", detail: "More audio drills, dictation, slow playback and real-life listening challenges." },
  { icon: Mic, title: "Speaking missions", detail: "Daily speaking prompts, conversation scenarios and structured feedback." },
  { icon: Languages, title: "HSK learning paths", detail: "Level-by-level vocabulary, grammar, mock exams and revision plans." },
  { icon: Gamepad2, title: "Premium games", detail: "Tone battles, character puzzles, timed quizzes, streak quests and boss rounds." },
  { icon: Trophy, title: "Progress intelligence", detail: "Skill dashboards, mastery maps, weekly reports and personal goals." },
  { icon: Sparkles, title: "Smart revision", detail: "Spaced repetition, weak-word detection and custom review sessions." },
  { icon: MessageCircle, title: "Real-life Chinese", detail: "Practical missions for shopping, transport, campus, work and social life." },
];

const paymentMethods = [
  { name: "Alipay", local: "支付宝", detail: "For learners in China", symbol: "支", style: "bg-sky-50 text-sky-700" },
  { name: "WeChat Pay", local: "微信支付", detail: "For learners in China", symbol: "微", style: "bg-emerald-50 text-emerald-700" },
  { name: "PayPal", local: "International", detail: "For international learners", symbol: "P", style: "bg-blue-50 text-blue-700" },
];

export default function PremiumPage() {
  const [annual, setAnnual] = useState(true);
  const price = annual ? "180" : "18";
  return <main className="min-h-screen bg-[#fffaf5] text-slate-900">
    <header className="sticky top-0 z-20 border-b border-orange-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-violet-700"><ArrowLeft size={17}/> Back to learning</Link>
        <div className="flex items-center gap-2 font-black"><span className="grid h-8 w-8 place-items-center rounded-xl bg-violet-100 text-violet-700"><Crown size={17}/></span>hanzi<span className="text-violet-600">.</span> Premium</div>
      </div>
    </header>
    <section className="mx-auto max-w-6xl px-5 pb-12 pt-12">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#31245F] via-[#6544A8] to-[#147F80] p-7 text-white shadow-xl md:p-12">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-extrabold tracking-wide"><Sparkles size={13}/> YOUR NEXT LEVEL STARTS HERE</span>
          <h1 className="mt-5 text-4xl font-black leading-tight md:text-6xl">Make Mandarin part of your life.</h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 md:text-base">Unlock a complete Chinese-learning platform: structured courses, books, games, an AI tutor and a smarter path from beginner to confident speaker.</p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs font-bold"><span className="rounded-xl bg-white px-4 py-3 text-violet-800">Learn without limits</span><span className="rounded-xl border border-white/30 px-4 py-3">Practise every skill</span></div>
        </div>
        <div className="pointer-events-none absolute -bottom-10 -right-3 text-[180px] opacity-20 md:text-[240px]">🐼</div>
      </div>

      <section className="mx-auto mt-10 max-w-3xl text-center">
        <div className="text-[10px] font-black tracking-[.2em] text-violet-600">SIMPLE, CLEAR PRICING</div>
        <h2 className="mt-2 text-3xl font-black">Choose your learning rhythm.</h2>
        <p className="mt-2 text-sm text-slate-500">Start free. Upgrade when you are ready for the full experience.</p>
        <div className="mt-6 inline-flex rounded-2xl border bg-white p-1.5 shadow-sm">
          <button onClick={() => setAnnual(false)} className={`rounded-xl px-5 py-2.5 text-xs font-extrabold ${!annual ? "bg-violet-600 text-white" : "text-slate-500"}`}>Monthly</button>
          <button onClick={() => setAnnual(true)} className={`rounded-xl px-5 py-2.5 text-xs font-extrabold ${annual ? "bg-violet-600 text-white" : "text-slate-500"}`}>Yearly · Save 16.7%</button>
        </div>
        <div className="mx-auto mt-5 max-w-md rounded-[28px] border border-violet-200 bg-white p-7 text-left shadow-lg shadow-violet-100/60">
          <div className="flex items-center justify-between"><span className="text-xs font-black uppercase tracking-widest text-violet-700">Premium membership</span><span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-black text-amber-800">FULL ACCESS</span></div>
          <div className="mt-5 flex items-end gap-2"><span className="text-5xl font-black">¥{price}</span><span className="pb-2 text-xs font-semibold text-slate-400">{annual ? "per year" : "per month"}</span></div>
          <p className="mt-2 text-xs text-slate-500">{annual ? "¥15 per month, billed as ¥180 once a year." : "Billed monthly. Cancel according to the applicable subscription terms."}</p>
          <div className="mt-5 space-y-2 text-xs font-semibold text-slate-600"><p><Check className="mr-2 inline text-emerald-600" size={15}/> All premium learning modules</p><p><Check className="mr-2 inline text-emerald-600" size={15}/> Complete books, games and study plans</p><p><Check className="mr-2 inline text-emerald-600" size={15}/> AI tutor and advanced practice features</p><p><Check className="mr-2 inline text-emerald-600" size={15}/> Progress insights and smart revision</p></div>
          <button disabled className="mt-7 w-full cursor-not-allowed rounded-xl bg-violet-600 py-3.5 text-xs font-black text-white opacity-70">Coming soon · Payments not connected</button>
          <p className="mt-3 text-center text-[10px] leading-5 text-slate-400">This is a pricing preview. No payment will be collected from this page.</p>
        </div>
      </section>

      <section className="mt-14">
        <div className="text-center"><div className="text-[10px] font-black tracking-[.2em] text-teal-700">THE PREMIUM EXPERIENCE</div><h2 className="mt-2 text-3xl font-black">Much more than flashcards.</h2><p className="mt-2 text-sm text-slate-500">A complete toolkit for learning, practising and using Mandarin.</p></div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{premiumFeatures.map((feature) => { const Icon = feature.icon; return <article key={feature.title} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-100 to-teal-50 text-violet-700"><Icon size={20}/></span><h3 className="mt-4 font-black">{feature.title}</h3><p className="mt-2 text-xs leading-6 text-slate-500">{feature.detail}</p></article>; })}</div>
      </section>

      <section className="mt-14 grid gap-5 lg:grid-cols-2">
        <article className="rounded-3xl border border-slate-100 bg-white p-6"><div className="flex items-center gap-2 text-sm font-black"><LockKeyhole size={17} className="text-violet-700"/> Free plan</div><p className="mt-2 text-xs leading-6 text-slate-500">A useful starter experience, with selected lessons and a limited daily practice allowance.</p><ul className="mt-4 space-y-3 text-xs text-slate-600"><li>✓ Selected beginner lessons</li><li>✓ Daily vocabulary and basic flashcards</li><li>✓ A limited number of games and quizzes</li><li>✓ Basic local progress tracking</li></ul></article>
        <article className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-teal-50 p-6"><div className="flex items-center gap-2 text-sm font-black text-violet-900"><Crown size={17}/> Premium plan</div><p className="mt-2 text-xs leading-6 text-slate-600">The full platform for learners who want a structured, immersive Mandarin journey.</p><ul className="mt-4 space-y-3 text-xs text-slate-700"><li>✓ Full curriculum and complete content library</li><li>✓ Unlimited practice within fair-use limits</li><li>✓ Advanced AI tutor and speaking missions</li><li>✓ Full analytics, review tools and study plans</li></ul></article>
      </section>

      <section className="mt-14 rounded-3xl border border-slate-100 bg-white p-6 md:p-8">
        <div className="flex items-center gap-2 text-[10px] font-black tracking-[.2em] text-slate-400"><WalletCards size={16}/> PAYMENT OPTIONS</div>
        <h2 className="mt-2 text-2xl font-black">Pay your way.</h2>
        <p className="mt-2 text-xs leading-6 text-slate-500">These are the planned payment methods. They are displayed for product planning only and are not connected to a payment processor yet.</p>
        <div className="mt-5 grid gap-3 md:grid-cols-3">{paymentMethods.map((method) => <div key={method.name} className="flex items-center gap-3 rounded-2xl border border-slate-100 p-4"><span className={`grid h-12 w-12 place-items-center rounded-xl text-lg font-black ${method.style}`}>{method.symbol}</span><div><div className="text-sm font-black">{method.name}</div><div className="text-[10px] font-semibold text-slate-400">{method.local}</div><div className="mt-1 text-[10px] text-slate-500">{method.detail}</div></div><span className="ml-auto rounded-full bg-amber-50 px-2 py-1 text-[9px] font-black text-amber-700">Planned</span></div>)}</div>
      </section>
      <footer className="mt-12 border-t border-orange-100 py-6 text-center text-[10px] text-slate-400">Hanzi Companion · Learn Mandarin with confidence.</footer>
    </section>
  </main>;
}
