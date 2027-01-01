"use client";

import { useState } from "react";

type Props = { onNavigate: (view: string) => void };

const places = [
  { id: "tones", label: "Tones garden", hanzi: "声", view: "Tones", x: 13.2, y: 43.9 },
  { id: "radicals", label: "Radical forest", hanzi: "部", view: "Radicals", x: 62.0, y: 43.9 },
  { id: "vocabulary", label: "Word market", hanzi: "词", view: "Vocabulary", x: 13.8, y: 66.4 },
  { id: "stories", label: "Story temple", hanzi: "书", view: "Stories", x: 76.0, y: 61.3 },
];

export default function HomeWorld({ onNavigate }: Props) {
  const [pressed, setPressed] = useState<string | null>(null);

  function enter(id: string, view: string) {
    setPressed(id);
    window.setTimeout(() => onNavigate(view), 180);
  }

  return (
    <main className="home-world-shell">
      <section className="home-world-stage" aria-label="Panda's learning village">
        <img
          className="home-world-art"
          src="/worlds/home-village.webp"
          alt="A 3D fantasy Chinese learning village with a panda teacher and four stone learning monuments"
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
          aria-label="Meet your panda teacher"
          onClick={() => enter("panda", "AI teacher")}
        />

        <div className="home-world-brand" aria-label="Hanzi Companion">
          <span className="home-world-brand-panda">🐼</span>
          <span>hanzi<span>.</span></span>
        </div>
      </section>
    </main>
  );
}
