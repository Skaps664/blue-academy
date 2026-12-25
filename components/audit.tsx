import { ArrowRight } from "@phosphor-icons/react/ssr";
import type { Verdict } from "@/lib/site";
import { Arches, Arcs, Checker, Petals } from "./patterns";
import { VerdictPill } from "./ui";

function Copy({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <h3 className="text-2xl font-bold leading-tight tracking-[-0.02em] lg:text-[1.75rem]">{title}</h3>
      <p className="mt-2.5 max-w-[40ch] leading-relaxed">{children}</p>
    </div>
  );
}

const tools = ["WhatsApp", "Google Sheets", "Email", "Paper forms"];
const journey = ["Enquiry", "Quote", "Job", "Paid"];
const scores: { task: string; why: string; verdict: Verdict; offset: string }[] = [
  { task: "Invoice reminders", why: "Same steps every time", verdict: "rule", offset: "lg:mr-10" },
  { task: "Sorting enquiries", why: "Messy wording, low risk", verdict: "ai", offset: "lg:ml-10" },
  { task: "Setting prices", why: "Needs your judgement", verdict: "human", offset: "lg:mr-10" },
];

const panel = "lit relative isolate overflow-clip rounded-panel p-7 sm:p-9";
const sheet = "paper relative text-ink";

export function Audit() {
  return (
    <section id="how-it-works" className="shell py-20 lg:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] lg:text-6xl">
          The automation audit, <span className="text-blue">start to finish.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[48ch] text-lg leading-relaxed text-muted">
          Five steps from “where does our time go?” to a clear verdict on every repetitive task.
        </p>
      </div>

      <ol className="mt-14 grid gap-5 lg:grid-cols-2">
        <li className={`${panel} flex min-h-[420px] flex-col bg-coral [--tint:var(--color-coral)]`}>
          <Arches className="absolute -top-2 right-0 w-36 text-white/30 max-sm:w-24" />
          <Copy title="Share how you run" className="pr-20 sm:pr-32">
            A 15-minute intake form maps your tools and the repetitive tasks eating your week.
          </Copy>
          <div className={`${sheet} paper-stack -mb-9 mt-auto rounded-t-tile p-6 pb-10 sm:mx-4`}>
            <p className="font-semibold">Which tools do you use?</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {tools.map((t) => (
                <li key={t} className="rounded-full bg-peach px-4 py-2 text-[15px] font-medium shadow-[inset_0_0_0_1.5px_rgb(240_122_80/0.45)]">{t}</li>
              ))}
            </ul>
          </div>
        </li>

        <li className={`${panel} flex min-h-[420px] flex-col bg-marigold [--tint:var(--color-marigold)]`}>
          <Petals className="absolute -right-5 -top-5 w-40 text-white/30 max-sm:w-28" />
          <Copy title="Map your workflow" className="pr-20 sm:pr-32">
            A 45-minute discovery call follows your customer journey from first enquiry to getting paid.
          </Copy>
          <div className={`${sheet} paper-stack -mb-9 mt-auto rounded-t-tile p-6 pb-14 sm:mx-4`}>
            <p className="font-semibold">Your customer journey</p>
            <ul className="mt-4 flex flex-wrap items-center gap-2">
              {journey.map((j, i) => (
                <li key={j} className="flex items-center gap-2 text-[15px] font-medium">
                  {i > 0 && <ArrowRight size={16} weight="bold" aria-hidden />}
                  <span className="rounded-[10px] bg-marigold-soft px-3.5 py-2 shadow-[inset_0_0_0_1.5px_rgb(224_156_10/0.5)]">{j}</span>
                </li>
              ))}
            </ul>
          </div>
        </li>

        <li className={`${panel} grid items-center gap-10 bg-blue text-white [--tint:var(--color-blue)] [--fade:7%] [--dots:20%] lg:col-span-2 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:p-14`}>
          <Checker className="absolute -bottom-10 -left-6 w-52 text-white/10" />
          <ul className="relative grid gap-3 lg:gap-0">
            {scores.map((s, i) => (
              <li
                key={s.task}
                className={`${sheet} flex flex-wrap items-center justify-between gap-3 rounded-tile p-5 ${s.offset} ${
                  i === 1 ? "z-10 lg:-my-2 lg:py-7" : ""
                }`}
              >
                <span>
                  <span className="block text-lg font-semibold">{s.task}</span>
                  <span className="text-[15px] text-muted">{s.why}</span>
                </span>
                <VerdictPill verdict={s.verdict} />
              </li>
            ))}
          </ul>
          <Copy title="We score every task" className="max-lg:order-first">
            Each repetitive task is scored on time, rules, data and risk to set its verdict.
          </Copy>
        </li>

        <li className={`${panel} flex min-h-[420px] flex-col bg-lilac [--tint:#9b74ee]`}>
          <Arcs className="absolute -right-8 -top-8 w-40 text-violet max-sm:w-28" />
          <Copy title="Get a clear verdict" className="pr-20 sm:pr-32">
            A two-page report ranks your top automation fixes and what to leave human.
          </Copy>
          <div className="relative -mb-9 mt-auto h-52 sm:mx-4">
            <div className={`${sheet} absolute inset-x-6 top-0 h-full rotate-2 rounded-t-tile`} style={{ position: "absolute" }} />
            <div className={`${sheet} -rotate-1 rounded-t-tile p-6`} style={{ position: "absolute", inset: "14px 0 -20px" }}>
              <p className="font-semibold">Fix first</p>
              <ol className="mt-3 grid gap-2 text-[15px]">
                <li className="flex items-center justify-between gap-3">Invoice reminders <VerdictPill verdict="rule" /></li>
                <li className="flex items-center justify-between gap-3">Sorting enquiries <VerdictPill verdict="ai" /></li>
              </ol>
            </div>
          </div>
        </li>

        <li className={`${panel} flex min-h-[420px] flex-col bg-violet text-white`}>
          <Petals className="absolute -right-5 -top-5 w-40 text-white/15 max-sm:w-28" />
          <Copy title="Decide what’s next" className="pr-20 sm:pr-32">
            A review call agrees the next move for each task. Doing nothing is a real option.
          </Copy>
          <ul className="relative mt-auto grid gap-2.5 pt-10 font-display text-xl font-semibold text-ink">
            <li className="rounded-tile bg-marigold px-5 py-3.5">Automate it</li>
            <li className="rounded-tile bg-sky px-5 py-3.5 sm:mr-12">Make a quick fix</li>
            <li className="rounded-tile bg-peach px-5 py-3.5 sm:mr-24">Keep it human</li>
          </ul>
        </li>
      </ol>
    </section>
  );
}
