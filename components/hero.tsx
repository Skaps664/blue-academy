import { BellRinging, ChartBar, ChatsCircle, Package, Receipt } from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { Arcs, Petals } from "./patterns";
import { BookButton } from "./ui";

const bars = ["h-[38%]", "h-[55%]", "h-[46%]", "h-[72%]", "h-[64%]", "h-full"];

const receipt = [
  ["Shop", "Khyber Traders"],
  ["Item", "Packing tape"],
  ["Total", "Rs 2,400"],
];

type Card = { title: string; icon: Icon; tone: string; place: string; body: React.ReactNode };

// Fanned like a hand of cards. The outer two only appear once there is room.
const cards: Card[] = [
  {
    title: "Invoice reminder",
    icon: BellRinging,
    tone: "bg-coral [--tint:var(--color-coral)]",
    place: "hidden lg:block -rotate-[13deg] translate-y-20 lg:-mr-14",
    body: (
      <p className="paper rounded-tile p-4 leading-snug">
        Hi Sana, your invoice is due tomorrow. Here’s the link to pay.
      </p>
    ),
  },
  {
    title: "Sales this week",
    icon: ChartBar,
    tone: "bg-marigold [--tint:#e79a00]",
    place: "-rotate-[7deg] translate-y-7 -mr-24 sm:-mr-16 lg:-mr-12",
    body: (
      <div className="mr-20 flex h-32 items-end sm:mr-12 lg:mr-8 gap-2 paper rounded-tile p-4 lg:h-36">
        {bars.map((h, i) => (
          <span key={i} className={`flex-1 rounded-[5px] ${h} ${i === bars.length - 1 ? "bg-coral" : "bg-marigold"}`} />
        ))}
      </div>
    ),
  },
  {
    title: "Reply ready",
    icon: ChatsCircle,
    tone: "bg-lilac [--tint:#8a5fe8]",
    place: "z-10",
    body: (
      <>
        <p className="paper rounded-tile p-4 leading-snug">Yes, the blue one is in stock. Shall I hold one for you?</p>
        <div className="mt-3 flex gap-2 font-semibold">
          <span className="flex-1 rounded-full bg-violet py-2.5 text-center text-white shadow-[0_8px_16px_-6px_rgb(63_33_153/0.6)]">Approve</span>
          <span className="flex-1 rounded-full bg-white py-2.5 text-center text-violet shadow-[0_8px_16px_-8px_rgb(63_33_153/0.5)]">Edit</span>
        </div>
      </>
    ),
  },
  {
    title: "Receipt read",
    icon: Receipt,
    tone: "bg-[#8fb6ff] [--tint:var(--color-blue)] pl-24 sm:pl-16 lg:pl-14",
    place: "rotate-[7deg] translate-y-7 -ml-24 sm:-ml-16 lg:-ml-12",
    body: (
      <div className="grid gap-2.5 paper rounded-tile p-4">
        {receipt.map(([k, v]) => (
          <p key={k} className="grid grid-cols-[3rem_1fr] gap-2 whitespace-nowrap">
            <span className="text-muted">{k}</span>
            <span className="font-semibold">{v}</span>
          </p>
        ))}
      </div>
    ),
  },
  {
    title: "Stock is low",
    icon: Package,
    tone: "bg-[#ff9ecb] [--tint:#e0488f]",
    place: "hidden lg:block rotate-[13deg] translate-y-20 lg:-ml-14",
    body: (
      <p className="paper rounded-tile p-4 leading-snug">
        Only a few blue mediums left. Time to reorder from your supplier.
      </p>
    ),
  },
];

export function Hero() {
  return (
    <section id="hero" className="-mt-[76px]">
      <div className="on-violet relative isolate flex flex-col overflow-clip rounded-b-[36px] bg-violet pt-32 text-white lg:h-[calc(100svh-16px)] lg:max-h-[936px] lg:min-h-[766px] lg:pt-[calc(76px+clamp(2.25rem,6.5vh,5rem))]">
        <Arcs className="absolute -left-24 -top-28 -z-10 w-72 text-white/10 lg:w-[26rem]" />
        <Petals className="absolute -right-10 -top-10 -z-10 w-48 text-white/10 lg:w-80" />

        <div className="px-5 text-center">
          <h1 className="mx-auto max-w-[17ch] text-[clamp(2.7rem,6vw,5.75rem)] font-bold leading-[1] tracking-[-0.04em] lg:max-w-none">
            Right-sized automation <br className="hidden lg:block" />
            for <span className="text-marigold">real businesses.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[46ch] text-lg leading-relaxed lg:text-xl">
            We automate the repetitive work eating your team’s time, and tell you when you don’t need AI.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <BookButton tone="marigold" />
            <a
              href="#what"
              className="inline-flex min-h-12 items-center whitespace-nowrap rounded-full bg-violet-deep px-6 font-semibold transition-colors hover:bg-ink"
            >
              See what we build
            </a>
          </div>
        </div>

        <p className="sr-only">
          Examples of work we automate: invoice reminders, sales reports, draft replies, reading receipts and stock alerts.
        </p>
        <div aria-hidden="true" className="mt-12 flex h-[290px] justify-center text-ink lg:mt-auto lg:h-[min(360px,40vh)]">
          {cards.map((c, i) => {
            const CardIcon = c.icon;
            return (
              <div key={c.title} className={`w-60 shrink-0 sm:w-72 lg:w-[19rem] ${c.place}`}>
                <div style={{ "--i": Math.abs(i - 2) } as React.CSSProperties} className="deal">
                  <div
                    className={`lit h-[440px] rounded-panel [--dots:22%] [--fade:9%] py-5 pr-5 text-[15px] shadow-[0_20px_50px_-12px_rgb(27_21_48/0.55)] transition-transform duration-500 ease-out-soft hover:-translate-y-6 lg:py-6 lg:pr-6 lg:text-base ${c.tone} ${c.title === "Receipt read" ? "" : "pl-5 lg:pl-6"}`}
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <CardIcon size={28} weight="fill" className="shrink-0" />
                      <span className="whitespace-nowrap font-display text-xl font-bold tracking-[-0.02em] lg:text-2xl">{c.title}</span>
                    </div>
                    {c.body}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
