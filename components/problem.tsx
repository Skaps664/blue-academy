import { Arches, Petals } from "./patterns";

const pile = [
  { text: "AI agent platform", look: "bg-violet text-white -rotate-6" },
  { text: "Monthly licence", look: "bg-white rotate-[5deg]" },
  { text: "Prompt tuning", look: "bg-lilac rotate-[8deg]" },
  { text: "Vector database", look: "bg-ink text-white -rotate-[4deg]" },
  { text: "Three more logins", look: "bg-marigold -rotate-[9deg]" },
  { text: "A dashboard for the agent", look: "bg-sky rotate-3" },
];

export function Problem() {
  return (
    <section className="shell py-20 lg:py-32">
      <h2 className="mx-auto max-w-4xl text-center text-4xl font-bold leading-[1.05] tracking-[-0.03em] lg:text-6xl">
        Most “AI automation” is <span className="whitespace-nowrap">no-code</span> with a <span className="text-coral-deep">new sticker.</span>
      </h2>

      <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[1.45fr_1fr]">
        <div className="relative flex flex-col lg:min-h-[520px] overflow-clip rounded-panel bg-coral p-7 sm:p-10">
          <h3 className="text-3xl font-bold tracking-[-0.03em] lg:text-4xl">What you get pitched</h3>
          <p className="mt-3 max-w-[44ch] text-lg leading-relaxed">
            Slower, pricier and more fragile than the plain fix would have been.
          </p>
          <ul className="mt-10 flex flex-1 flex-wrap content-center justify-center gap-x-1 gap-y-2 sm:gap-y-0">
            {pile.map((p) => (
              <li
                key={p.text}
                className={`rounded-tile px-5 py-3.5 font-display text-lg font-bold leading-tight shadow-[0_14px_30px_-12px_rgb(27_21_48/0.55)] sm:px-8 sm:py-6 sm:text-3xl ${p.look}`}
              >
                {p.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex flex-col lg:min-h-[520px] overflow-clip rounded-panel bg-marigold p-7 sm:p-10">
          <Petals className="absolute -bottom-14 -right-14 w-64 text-white/30" />
          <h3 className="text-3xl font-bold tracking-[-0.03em] lg:text-4xl">What the job needed</h3>
          <p className="mt-3 text-lg leading-relaxed">One rule that runs every morning.</p>
          <p className="relative my-10 paper rounded-tile [--dots:22%] [--fade:9%] [--tint:#e79a00] lg:my-auto p-6 font-display text-2xl font-bold leading-snug tracking-[-0.02em] sm:p-8 lg:text-3xl">
            If an invoice is due tomorrow, send a reminder.
          </p>
        </div>

        <div className="relative overflow-clip rounded-panel bg-lilac px-7 py-12 text-violet-deep sm:px-10 lg:col-span-2 lg:py-16">
          <Arches className="absolute -top-2 right-6 w-52 text-white/60 max-md:hidden lg:right-16 lg:w-72" />
          <p className="relative max-w-[22ch] font-display text-3xl font-bold leading-[1.1] tracking-[-0.03em] lg:text-5xl">
            So we start by asking: do you even need a model here?
          </p>
        </div>
      </div>
    </section>
  );
}
