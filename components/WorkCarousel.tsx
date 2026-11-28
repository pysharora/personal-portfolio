"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import type { WorkSample } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

type WorkCarouselProps = {
  samples: readonly WorkSample[];
};

/**
 * Cards sit in a CSS grid on wide screens. Below 900px they become a
 * scroll-snap row; the arrows and live count below make it visible that
 * there is more than one card, instead of relying on the trailing sliver of
 * the next card to hint at it.
 */
const WorkCarousel = ({ samples }: WorkCarouselProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const activeIndexRef = useRef(activeIndex);
  const isAtEndRef = useRef(isAtEnd);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    isAtEndRef.current = isAtEnd;
  }, [isAtEnd]);

  const syncPosition = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const nearest = cards.findIndex(
      (card) => card.offsetLeft >= track.scrollLeft - 8,
    );

    setActiveIndex(nearest < 0 ? Math.max(0, cards.length - 1) : nearest);
    setIsAtEnd(track.scrollLeft + track.clientWidth >= track.scrollWidth - 8);
  }, []);

  useEffect(() => {
    syncPosition();
    window.addEventListener("resize", syncPosition);
    return () => window.removeEventListener("resize", syncPosition);
  }, [syncPosition]);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.children[index] as HTMLElement | undefined;
    if (!card) return;

    track.scrollTo({
      left: card.offsetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, []);

  const goNext = useCallback(() => {
    scrollToIndex(isAtEndRef.current ? 0 : activeIndexRef.current + 1);
  }, [scrollToIndex]);

  const goPrev = useCallback(() => {
    scrollToIndex(
      activeIndexRef.current === 0
        ? samples.length - 1
        : activeIndexRef.current - 1,
    );
  }, [scrollToIndex, samples.length]);

  return (
    <div className="work-carousel">
      <div
        className="work-cards"
        ref={trackRef}
        onScroll={syncPosition}
        tabIndex={0}
        role="region"
        aria-label="Things I've built, scrollable"
      >
        {samples.map((sample) => (
          <TiltCard className="work-card reveal" key={sample.id}>
            <div className="work-art" aria-hidden="true">
              <span>
                {sample.poster.map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 ? <br /> : null}
                    {line}
                  </Fragment>
                ))}
              </span>
            </div>

            <div className="work-text">
              <small>{sample.eyebrow}</small>
              <h3>{sample.title}</h3>
              <p data-only="eng">{sample.description.engineer}</p>
              <p data-only="pm">{sample.description.pm}</p>
              {sample.href ? (
                <a
                  className="work-link"
                  href={sample.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {sample.linkLabel ?? "Visit site"}
                  <span aria-hidden="true">{" ↗︎"}</span>
                </a>
              ) : null}
            </div>
          </TiltCard>
        ))}
      </div>

      <div className="work-controls">
        <button
          type="button"
          className="work-arrow"
          onClick={goPrev}
          aria-label="Previous project"
        >
          <span aria-hidden="true">{"←"}</span>
        </button>
        <button
          type="button"
          className="work-arrow"
          onClick={goNext}
          aria-label="Next project"
        >
          <span aria-hidden="true">{"→"}</span>
        </button>
        <p className="work-count" aria-live="polite">
          {activeIndex + 1} / {samples.length}
        </p>
      </div>
    </div>
  );
};

export { WorkCarousel };
