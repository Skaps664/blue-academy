"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, Tag } from "@phosphor-icons/react";
import { Arcs, Checker, Petals } from "./patterns";

const SECONDS_PER_CARD = 7;

const answers = [
  {
    title: "Sometimes the answer is a spreadsheet rule.",
    example: (
      <div className="flex items-stretch overflow-clip rounded-tile bg-white">
        <span
          className="grid w-14 shrink-0 place-items-center bg-marigold-soft text-lg font-semibold italic"
          aria-hidden="true"
        >
          fx
        </span>
        <code translate="no" className="rule-type min-w-0 break-words px-4 py-5 font-mono text-base sm:px-6 lg:text-2xl">
          =IF(due&lt;TODAY(), <span className="text-violet">&quot;Send reminder&quot;</span>, &quot;&quot;)
        </code>
      </div>
    ),
    body: "That’s an invoice reminder. When a rule does the job, we’ll build the rule. When a model earns its place, a person still stays in charge of it.",
    look: "bg-marigold",
    shape: <Checker className="absolute -right-8 -top-8 w-56 text-white/25 lg:w-80" />,
  },
  {
    title: "Sometimes the answer is a little AI.",
    example: (
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
        <p className="rounded-tile rounded-bl-[4px] bg-white px-5 py-4 text-lg leading-snug lg:text-2xl">
          Hi, my parcel still hasn’t come. Can you check?
        </p>
        <ArrowRight size={28} weight="bold" aria-hidden className="shrink-0 max-sm:ml-5 max-sm:rotate-90" />
        <span className="rule-pop inline-flex shrink-0 items-center gap-2 rounded-full bg-violet-deep px-5 py-3 text-lg font-semibold text-white">
          <Tag size={20} weight="fill" aria-hidden />
          Late delivery
        </span>
      </div>
    ),
    body: "That’s message sorting. Everyone words things differently, so a small model labels each message and a person writes the reply.",
    look: "bg-[#8fb6ff]",
    shape: <Petals className="absolute -right-10 -top-10 w-56 text-white/25 lg:w-80" />,
  },
  {
    title: "Sometimes the answer is a person.",
    example: (
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 font-display text-lg font-bold lg:text-2xl">
        <p className="rounded-tile bg-white px-5 py-4 max-sm:w-full">10% off for a loyal customer?</p>
        <span className="rule-pop -rotate-3 rounded-tile bg-ink px-5 py-4 text-white">Yes, go on</span>
        <span className="rule-pop rotate-3 rounded-tile bg-marigold px-5 py-4 [--i:1]">Not today</span>
      </div>
    ),
    body: "That’s a judgement call. You know the customer and we don’t, so it stays with you. We automate the paperwork around it.",
    look: "bg-[#ff9ecb]",
    shape: <Arcs className="absolute -right-12 -top-12 w-56 text-white/30 lg:w-80" />,
  },
];

const control =
  "grid size-12 place-items-center rounded-full bg-white text-ink transition-[background-color,color,transform] duration-200 hover:bg-ink hover:text-white active:scale-95";

export function Answers() {
  const [{ index, last, dir }, setCard] = useState({ index: 0, last: -1, dir: 1 });
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLElement>(null);
  const touch = useRef({ x: 0, y: 0 });

  const go = (by: 1 | -1) =>
    setCard((c) => ({ index: (c.index + by + answers.length) % answers.length, last: c.index, dir: by }));

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  // Restarts on every change, so a card picked by hand gets its full time too
  const running = inView && !paused && !held;
  useEffect(() => {
    if (!running || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => !document.hidden && go(1), SECONDS_PER_CARD * 1000);
    return () => clearInterval(timer);
  }, [running, index]);

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label="What the answer can be"
      className="shell pt-20 lg:pt-32"
    >
      <div
        className="relative grid overflow-clip rounded-panel"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
        onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) go(dx < 0 ? 1 : -1);
        }}
        style={{ "--dir": dir } as React.CSSProperties}
      >
        <div className="contents" aria-live={running ? "off" : "polite"}>
          {answers.map((r, i) => {
            const state =
              i === index ? `z-[2] ${last < 0 ? "" : "rule-in"}` : i === last ? "rule-out z-[1]" : "invisible";
            return (
              <div
                key={r.title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${answers.length}`}
                inert={i !== index}
                className={`relative col-start-1 row-start-1 overflow-clip rounded-panel px-6 pb-28 pt-14 sm:px-12 lg:px-20 lg:py-24 ${r.look} ${state}`}
              >
                {r.shape}
                <h2 className="rule-rise relative max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] lg:text-7xl">
                  {r.title}
                </h2>
                <div className="rule-rise relative mt-10 max-w-4xl [--i:1] lg:mt-14">{r.example}</div>
                <p className="rule-rise relative mt-8 max-w-[52ch] text-lg leading-relaxed [--i:2]">{r.body}</p>
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-7 right-6 z-[3] flex gap-2 sm:right-12 lg:bottom-10 lg:right-10">
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play the cards" : "Pause the cards"}
            className={`${control} motion-reduce:hidden`}
          >
            {paused ? <Play size={20} weight="fill" aria-hidden /> : <Pause size={20} weight="fill" aria-hidden />}
          </button>
          <button type="button" onClick={() => go(-1)} aria-label="Previous card" className={control}>
            <ArrowLeft size={22} weight="bold" aria-hidden />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next card" className={control}>
            <ArrowRight size={22} weight="bold" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
