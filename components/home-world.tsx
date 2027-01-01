"use client";

import { useState } from "react";

type View = "Tones" | "Radicals" | "Vocabulary" | "Stories" | "AI teacher";
type Props = { onNavigate: (view: View) => void };

const places = [
  { id: "tones", label: "Tones garden", hanzi: "声", view: "Tones" as const, x: 23.8, y: 46.3 },
  { id: "radicals", label: "Radicals forest", hanzi: "部", view: "Radicals" as const, x: 69.3, y: 46.5 },
  { id: "vocabulary", label: "Word market", hanzi: "词", view: "Vocabulary" as const, x: 23.8, y: 67.6 },
  { id: "stories", label: "Story temple", hanzi: "书", view: "Stories" as const, x: 72.0, y: 67.4 },
];

export default function HomeWorld({ onNavigate }: Props) {
  const [pressed, setPressed] = useState<string | null>(null);

  function enter(id: string, view: View) {
    setPressed(id);
    window.setTimeout(() => onNavigate(view), 140);
  }

  return (
    <section className="home-world-shell" aria-label="Panda's learning village">
      <div className="home-world-stage">
        <img
          className="home-world-art"
          src="/worlds/home-village.svg"
          alt="A magical 3D Chinese village with a panda teacher and four learning monuments"
          draggable={false}
          fetchPriority="high"
        />
        <div className="home-world-shade" aria-hidden="true" />
        {places.map((place) => (
          <button
            key={place.id}
            type="button"
            aria-label={place.label}
            title={place.label}
            className={`home-world-hotspot ${pressed === place.id ? "is-pressed" : ""}`}
            style={{ left: `${place.x}%`, top: `${place.y}%` }}
            onClick={() => enter(place.id, place.view)}
          >
            <span>{place.hanzi}</span>
          </button>
        ))}
        <button
          type="button"
          className={`home-world-panda ${pressed === "panda" ? "is-pressed" : ""}`}
          style={{ left: "45.5%", top: "27.5%", width: "26%", height: "19%" }}
          aria-label="Meet your panda teacher"
          onClick={() => enter("panda", "AI teacher")}
        />
      </div>
    </section>
  );
}
