"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { chapters } from "./deck";

const slides = chapters.flatMap(({ title, slides }) =>
  slides.map((slide) => ({ ...slide, chapter: title })),
);

export function SlideViewer() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <label className="grid min-w-0 gap-1.5 text-sm font-medium">
          Jump to a slide
          <select className="w-full max-w-md rounded-lg border border-border bg-card p-2 text-sm"
            value={index} onChange={(event) => setIndex(Number(event.currentTarget.value))}>
            {chapters.map((chapter) => (
              <optgroup key={chapter.title} label={chapter.title}>
                {slides.map((entry, number) => entry.chapter === chapter.title && (
                  <option key={entry.title} value={number}>{number + 1}. {entry.title}</option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <div className="flex items-center gap-2">
          <Button variant="outline" disabled={index === 0} onClick={() => setIndex(index - 1)}><ArrowLeft aria-hidden /> Previous</Button>
          <Button disabled={index === slides.length - 1} onClick={() => setIndex(index + 1)}>Next <ArrowRight aria-hidden /></Button>
        </div>
      </div>
      <article className="overflow-hidden rounded-2xl border border-sky-900 bg-[#10243b] text-white shadow-sm">
        <div className="h-1.5 bg-linear-to-r from-sky-400 via-cyan-300 to-emerald-300" />
        <div className="space-y-5 p-5 sm:p-8 lg:min-h-[380px] lg:p-10" aria-live="polite" aria-atomic="true">
          <div className="flex flex-wrap justify-between gap-2 text-sm font-medium text-sky-200">
            <span>{slide.chapter}</span>
            <span>{index + 1} / {slides.length}</span>
          </div>
          <h3 className="font-heading text-3xl font-semibold leading-tight sm:text-4xl">{slide.title}</h3>
          {slide.flow && (
            <ol aria-label="Pipeline sequence" className="flex flex-wrap gap-2">
              {slide.flow.map((stage, position) => (
                <li key={stage} className="flex items-center gap-2 text-sm">
                  {position > 0 && <ArrowRight className="size-4 text-sky-200" aria-hidden />}
                  <span className="rounded-lg border border-sky-300/40 bg-sky-400/15 px-3 py-1.5">{stage}</span>
                </li>
              ))}
            </ol>
          )}
          <ul className="max-w-4xl list-disc space-y-3 pl-5 text-base leading-7 text-slate-100 sm:text-lg">
            {slide.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          {slide.link && <a className="inline-block font-semibold text-sky-200 underline underline-offset-4"
            href={slide.link[1]} target="_blank" rel="noreferrer">{slide.link[0]}</a>}
        </div>
      </article>
      <aside className="rounded-xl border border-border bg-card p-4" aria-label="Presenter cue">
        <p className="text-sm font-semibold">Presenter cue</p>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">{slide.cue}</p>
      </aside>
    </div>
  );
}
