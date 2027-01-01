import Link from "next/link";
import { Crown, Sparkles } from "lucide-react";
import LearningApp from "@/components/learning-app";

export default function HomePage() {
  return <div>
    <div className="sticky top-0 z-40 flex justify-end border-b border-violet-100 bg-white/95 px-4 py-2 backdrop-blur">
      <Link href="/premium" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-xs font-black text-white shadow-md shadow-violet-200">
        <Crown size={14} /> Explore Premium <Sparkles size={13} />
      </Link>
    </div>
    <LearningApp />
  </div>;
}
