"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const slides = [
  { time: "0:00–2:00", title: "Start with the analyst", body: "An analyst needs comparable U.S. and non-U.S. revenue from a 10-K. FilingTrace returns fiscal-period values, non-U.S. share, and a page reference for every supported answer.", cue: "Start with what goes into the tool and what comes out." },
  { time: "2:00–5:00", title: "Define the fields", body: "Respect issuer geography, report the stated currency in millions, and key results by actual fiscal period end. Compute share only from compatible inputs that partition consolidated revenue.", cue: "Use Alphabet’s separate hedging gains as the example of an unanswerable share." },
  { time: "5:00–8:00", title: "Trace the pipeline", body: "Parse the PDF’s text layer, locate and rank geographic pages, extract amounts with their year columns, and normalize precision and provenance. An unsupported value becomes an explicit abstention.", cue: "Show one result beside the cited source page." },
  { time: "8:00–12:00", title: "Defend the operating point", body: "The 1-, 4-, and 12-page limits recovered 67.5%, 92.3%, and 100% of answerable fields. Twelve pages reached 11.81 seconds p95 with zero runtime model tokens. All three missed the initial 10-second target.", cue: "Open both plots. Explain why parsing still costs time when the shortlist gets smaller." },
  { time: "12:00–15:00", title: "Use failures to refine", body: "The last frozen three-filing holdout found all cited pages and recovered zero of 27 expected values. The repairs addressed year rows, mixed asset columns, and nested geographic headings. The revised system scored 297 of 297 on the known corpus.", cue: "Separate the frozen first encounter from the rerun after repair." },
  { time: "15:00–19:00", title: "Show the live controls", body: "Select Alphabet and compare one and twelve candidate pages. Open p. 70, read the two FY2024 revenue figures, and explain why share stays blank. Switch to Caterpillar to demonstrate a valid share.", cue: "If the interviewer changes the budget, compare four and twelve pages on Caterpillar." },
  { time: "19:00–20:00", title: "Close and handle a change", body: "State what changed, which evidence supports it, and what still needs to be tested. When a requirement changes, update the spec, make one targeted change, and rerun the same labels wherever the definitions still apply.", cue: "For a hard latency cap, measure parsing changes before promising a result." },
];

export function InterviewPresentation() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];
  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3 text-xs font-medium text-muted-foreground">
        <span>{slide.time}</span><span>{index + 1} of {slides.length}</span>
      </div>
      <div className="mt-4 min-h-44 sm:min-h-36" aria-live="polite">
        <h4 className="font-heading text-2xl font-semibold">{slide.title}</h4>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">{slide.body}</p>
        <p className="mt-3 text-sm font-medium">{slide.cue}</p>
      </div>
      <div className="mt-5 flex items-center gap-2">
        <Button type="button" size="sm" variant="outline" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</Button>
        <Button type="button" size="sm" disabled={index === slides.length - 1} onClick={() => setIndex(index + 1)}>Next</Button>
      </div>
    </div>
  );
}
