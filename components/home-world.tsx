"use client";

import { useRef, useState, type PointerEvent, type CSSProperties } from "react";

type View = "Tones" | "Radicals" | "Vocabulary" | "Stories" | "AI teacher";
type Props = { onNavigate: (view: View) => void };

const places = [
  { id: "tones", label: "Tones garden", hanzi: "声", view: "Tones" as const, x: 23.8, y: 46.3, tone: "amber" },
  { id: "radicals", label: "Radicals forest", hanzi: "部", view: "Radicals" as const, x: 69.3, y: 46.5, tone: "jade" },
  { id: "vocabulary", label: "Word market", hanzi: "词", view: "Vocabulary" as const, x: 23.8, y: 67.6, tone: "coral" },
  { id: "stories", label: "Story temple", hanzi: "书", view: "Stories" as const, x: 72.0, y: 67.4, tone: "violet" },
];

export default function HomeWorld({ onNavigate }: Props) {
  const [pressed, setPressed] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hint, setHint] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function moveScene(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x, y });
  }

  function resetScene() {
    setTilt({ x: 0, y: 0 });
  }

  function enter(id: string, view: View, label: string) {
    if (timer.current) clearTimeout(timer.current);
    setPressed(id);
    setHint(label);
    timer.current = setTimeout(() => onNavigate(view), 360);
  }

  const stageStyle = {
    "--scene-tilt-x": `${tilt.y * -3.5}deg`,
    "--scene-tilt-y": `${tilt.x * 4.5}deg`,
    "--scene-shift-x": `${tilt.x * -10}px`,
    "--scene-shift-y": `${tilt.y * -8}px`,
  } as CSSProperties;

  return (
    <section className="home-world-shell home-world-game" aria-label="Panda's learning village">
      <div className="home-world-stage" style={stageStyle} onPointerMove={moveScene} onPointerLeave={resetScene}>
        <div className="home-world-depth" aria-hidden="true">
          <img
            className="home-world-art"
            src="/worlds/home-village.svg"
            alt="A richly illustrated Chinese learning village with a panda teacher and four learning monuments"
            draggable={false}
            fetchPriority="high"
          />
          <div className="home-world-light-sweep" />
          <div className="home-world-atmosphere" />
          <div className="home-world-particles" />
        </div>

        <div className="home-world-shade" aria-hidden="true" />

        {places.map((place, index) => (
          <button
            key={place.id}
            type="button"
            aria-label={`Enter ${place.label}`}
            title={place.label}
            className={`home-world-hotspot home-world-gate gate-${place.tone} ${pressed === place.id ? "is-pressed" : ""}`}
            style={{ left: `${place.x}%`, top: `${place.y}%`, "--gate-delay": `${index * 180}ms` } as CSSProperties}
            onClick={() => enter(place.id, place.view, place.label)}
          >
            <span className="home-world-gate-symbol">{place.hanzi}</span>
            <span className="home-world-gate-label">{place.label}</span>
          </button>
        ))}

        <button
          type="button"
          className={`home-world-panda home-world-guide ${pressed === "panda" ? "is-pressed" : ""}`}
          style={{ left: "45.5%", top: "27.5%", width: "26%", height: "19%" }}
          aria-label="Meet your panda teacher"
          onClick={() => enter("panda", "AI teacher", "Your panda teacher")}
        >
          <span className="home-world-guide-glow" />
          <span className="home-world-guide-bubble">{hint || "Let’s explore!"}</span>
        </button>

        <div className="home-world-scene-caption" aria-hidden="true">
          <span className="home-world-caption-dot" />
          <span>YOUR LEARNING WORLD</span>
        </div>
      </div>
    </section>
  );
}
