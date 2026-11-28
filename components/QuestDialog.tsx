"use client";

import { useEffect, useRef, useState } from "react";
import { useMode } from "@/context/ModeContext";
import type { Mode } from "@/lib/mode";
import { testimonials } from "@/data/testimonials";

const TYPE_INTERVAL_MS = 28;

const dialogueLines: Record<Mode, readonly string[]> = {
  engineer: [
    "Piyush used SHIP IT! The release went out on time.",
    "Piyush knows REACT, NEXT.JS, NODE and POSTGRES.",
    `Reviews from ${testimonials.length} party members unlocked. Scroll down!`,
    "Tip: tap the name 3 times to leave quest mode.",
  ],
  pm: [
    "Piyush used ROADMAP! Everyone knows what is next.",
    "Piyush earned an MBA with distinction.",
    `Reviews from ${testimonials.length} party members unlocked. Scroll down!`,
    "Tip: tap the name 3 times to leave quest mode.",
  ],
};

/** Fixed RPG-style dialogue box, shown only in the hidden quest theme. */
const QuestDialog = () => {
  const { isPrint, mode } = useMode();
  const [lineIndex, setLineIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [resetKey, setResetKey] = useState(`${isPrint}-${mode}`);
  const intervalRef = useRef<number | null>(null);

  // Adjusting state in response to a prop change (React's sanctioned
  // alternative to an effect here): entering quest mode, or switching
  // engineer/PM while already in it, restarts the dialogue from line one.
  const key = `${isPrint}-${mode}`;
  if (key !== resetKey) {
    setResetKey(key);
    setLineIndex(0);
  }

  useEffect(() => {
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    if (!isPrint) return undefined;

    const lines = dialogueLines[mode];
    const text = lines[lineIndex % lines.length];
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const step = reduced ? text.length : 1;

    let shown = 0;
    intervalRef.current = window.setInterval(
      () => {
        shown += step;
        setTypedText(text.slice(0, shown));
        if (shown >= text.length && intervalRef.current) {
          window.clearInterval(intervalRef.current);
        }
      },
      reduced ? 0 : TYPE_INTERVAL_MS,
    );

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [isPrint, mode, lineIndex]);

  if (!isPrint) return null;

  return (
    <div className="quest-dialog" role="status" aria-live="polite">
      <span>{typedText}</span>
      <span className="quest-dialog-arrow" aria-hidden="true">
        {"▼"}
      </span>
      <button
        type="button"
        className="quest-dialog-next"
        onClick={() => setLineIndex((index) => index + 1)}
        aria-label="Next message"
      >
        {"▶"}
      </button>
    </div>
  );
};

export { QuestDialog };
