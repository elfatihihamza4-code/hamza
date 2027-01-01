"use client";

import { useRef, useState, type PointerEvent, type KeyboardEvent } from "react";
import { Volume2 } from "lucide-react";
import type { VocabularyWord } from "@/lib/curriculum";
import type { ReviewRating } from "@/lib/progress";

type Props = {
  word: VocabularyWord;
  reveal: boolean;
  onReveal: () => void;
  onSpeak: () => void;
  onRate: (rating: ReviewRating) => void;
  notice: string;
};

export default function FlashcardsExperience({ word, reveal, onReveal, onSpeak, onRate, notice }: Props) {
  const startX = useRef<number | null>(null);
  const suppressTap = useRef(false);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);

  function pointerDown(event: PointerEvent<HTMLElement>) {
    startX.current = event.clientX;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pointerMove(event: PointerEvent<HTMLElement>) {
    if (startX.current === null) return;
    setDragX(Math.max(-132, Math.min(132, event.clientX - startX.current)));
  }

  function pointerUp(event: PointerEvent<HTMLElement>) {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    setDragging(false);
    if (Math.abs(distance) > 72) {
      suppressTap.current = true;
      setDragX(distance > 0 ? 440 : -440);
      window.setTimeout(() => {
        setDragX(0);
        onRate(distance > 0 ? "good" : "again");
      }, 145);
      return;
    }
    setDragX(0);
  }

  function pointerCancel() {
    startX.current = null;
    setDragging(false);
    setDragX(0);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onReveal();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      onRate("good");
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      onRate("again");
    }
  }

  function handleTap() {
    if (suppressTap.current) {
      suppressTap.current = false;
      return;
    }
    onReveal();
  }

  return (
    <div className="flashcard-experience">
      <section
        className={`flashcard-glass-card ${dragging ? "is-dragging" : ""}`}
        style={{
          transform: `translate3d(${dragX}px,0,0) rotate(${dragX / 34}deg)`,
          transition: dragging ? "none" : "transform 260ms cubic-bezier(.2,.8,.2,1)",
        }}
        onPointerDown={pointerDown}
        onPointerMove={pointerMove}
        onPointerUp={pointerUp}
        onPointerCancel={pointerCancel}
        aria-label="Flashcard. Swipe right to save, left to review."
      >
        <button
          type="button"
          className="flashcard-tap-zone"
          onClick={handleTap}
          onKeyDown={handleKeyDown}
          aria-label={reveal ? "Hide the meaning" : "Reveal the meaning"}
        >
          <span className="flashcard-character">{word.hanzi}</span>
          {reveal ? (
            <span className="flashcard-answer">
              <span className="flashcard-pinyin">{word.pinyin}</span>
              <span className="flashcard-meaning">{word.meaning}</span>
              {word.arabic ? <span className="flashcard-arabic">{word.arabic}</span> : null}
            </span>
          ) : null}
        </button>
        <button
          type="button"
          className="flashcard-audio"
          aria-label="Hear pronunciation"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            onSpeak();
          }}
        >
          <Volume2 size={27} strokeWidth={1.8} />
        </button>
      </section>
      {notice ? <div className="flashcard-toast" role="status">{notice}</div> : null}
    </div>
  );
}
