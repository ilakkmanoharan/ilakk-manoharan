"use client";

import { useEffect, useState } from "react";
import type { Interest } from "./interests";

export function InterestAnimation({ interest }: { interest: Interest }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (active === interest.cards.length - 1) {
        setPlaying(false);
      } else {
        setActive(active + 1);
      }
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [active, interest.cards.length, playing]);

  return (
    <section aria-label={interest.visualLabel} className="rounded-3xl bg-[#e9ede4] p-4 text-[#1e3029] sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-2xl font-semibold">See it in four steps</h2>
        <button
          type="button"
          className="rounded-full bg-[#23372e] px-4 py-2 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-4"
          onClick={() => {
            if (!playing && active === interest.cards.length - 1) setActive(0);
            setPlaying(!playing);
          }}
        >
          {playing ? "Pause animation" : active === interest.cards.length - 1 ? "Replay animation" : "Play animation"}
        </button>
      </div>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        {interest.cards.map((card, index) => (
          <li key={card.title}>
            <button
              type="button"
              aria-pressed={index === active}
              onClick={() => { setPlaying(false); setActive(index); }}
              className="h-full w-full rounded-2xl border border-transparent bg-[#fafbf7] p-4 text-left aria-pressed:border-[#466654] aria-pressed:ring-2 aria-pressed:ring-[#466654] focus-visible:outline-2 focus-visible:outline-offset-4 sm:p-5"
            >
              <span className="block font-heading text-lg font-semibold">{card.title}</span>
              <span className="flex min-h-20 flex-wrap content-center items-center gap-2 py-3">
                {card.visual.map((item, token) => (
                  <span
                    key={item}
                    className={`rounded-lg px-2.5 py-1.5 font-mono text-sm sm:text-base ${index % 2 === 0 ? "bg-[#e6dff4]" : "bg-[#dcead8]"} ${index === active ? "motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-500 motion-safe:fill-mode-both" : ""}`}
                    style={{ animationDelay: `${token * 140}ms` }}
                  >
                    {item}
                  </span>
                ))}
              </span>
              <span className="block text-sm leading-relaxed text-[#3e5349]">{card.caption}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
