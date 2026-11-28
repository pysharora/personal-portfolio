"use client";

import { useEffect, useState } from "react";
import { useMode } from "@/context/ModeContext";
import { REQUEST_QUEST_START_EVENT } from "@/lib/mode";

/**
 * A full-screen "press any key to start" beat between tapping the wordmark
 * and the quest theme actually applying. `PrintThemeName` dispatches the
 * request event instead of toggling the theme itself; this is what commits
 * it, once the screen is dismissed by a keypress or a click/tap.
 */
const QuestStartScreen = () => {
  const { togglePrint } = useMode();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleRequest = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        togglePrint();
        return;
      }
      setVisible(true);
    };

    window.addEventListener(REQUEST_QUEST_START_EVENT, handleRequest);
    return () =>
      window.removeEventListener(REQUEST_QUEST_START_EVENT, handleRequest);
  }, [togglePrint]);

  useEffect(() => {
    if (!visible) return;
    document.body.classList.add("quest-starting");
    return () => document.body.classList.remove("quest-starting");
  }, [visible]);

  useEffect(() => {
    if (!visible) return;

    const dismiss = () => {
      setVisible(false);
      togglePrint();
    };

    window.addEventListener("keydown", dismiss);
    window.addEventListener("pointerdown", dismiss);

    return () => {
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("pointerdown", dismiss);
    };
  }, [visible, togglePrint]);

  if (!visible) return null;

  return (
    <div className="quest-start" aria-hidden="true">
      <div>
        <b>Piyush Arora</b>
        Quest mode unlocked
        <br />
        <span className="quest-start-blink">Press any key to start</span>
      </div>
    </div>
  );
};

export { QuestStartScreen };
