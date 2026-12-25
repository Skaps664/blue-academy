import { Check, HandPalm } from "@phosphor-icons/react/ssr";
import { Arcs, Arches, Petals } from "./patterns";

function StepRow({ children, waiting = false }: { children: React.ReactNode; waiting?: boolean }) {
  return (
    <li className="flex items-center gap-2.5 rounded-[10px] bg-white px-3 py-2.5 text-[15px] font-medium">
      {waiting ? (
        <HandPalm size={18} weight="fill" className="shrink-0 text-coral-deep" aria-hidden />
      ) : (
        <Check size={18} weight="bold" className="shrink-0 text-violet" aria-hidden />
      )}
      {children}
    </li>
  );
}

const pockets = [
  {
    title: "No AI, just good plumbing",
    body: "Syncing your tools, form-to-database intake, automated reports, reminders, WhatsApp alerts and spreadsheet cleanup.",
    front: "bg-marigold text-ink",
    back: "bg-marigold-soft text-marigold",
    card: "bg-[#fff3cd] -rotate-3",
    pattern: <Petals className="absolute -right-4 -top-4 w-36" />,
    content: (
      <>
        <p className="font-semibold">New order form</p>
        <ul className="mt-3 grid gap-2">
          <StepRow>Row added to your sheet</StepRow>
          <StepRow>Stock count updated</StepRow>
          <StepRow>WhatsApp alert sent</StepRow>
        </ul>
      </>
    ),
  },
  {
    title: "Light AI, inside the rules",
    body: "Extracting fields from documents, routing messages, summarising, translating and drafting replies. One narrow job, and a person decides.",
    front: "bg-lilac text-violet-deep",
    back: "bg-lilac-wash text-lilac",
    card: "bg-[#eee3ff] rotate-3",
    pattern: <Arcs className="absolute -right-8 -top-10 w-40" />,
    content: (
      <>
        <p className="ml-auto w-fit max-w-[85%] rounded-[10px] bg-white px-3 py-2.5 text-[15px]">
          Is the blue one still in stock?
        </p>
        <div className="mt-3 rounded-[10px] bg-lilac p-3 text-[15px]">
          <p className="font-semibold">Suggested reply</p>
          <p className="mt-1">Yes, we have it in medium and large. Shall I hold one for you?</p>
        </div>
      </>
    ),
  },
  {
    title: "Agentic, only when needed",
    body: "Multi-step workflows with human approval points and a defined failure path, built only when the job genuinely calls for it.",
    front: "bg-blue text-white",
    back: "bg-sky text-[#a9c9fb]",
    card: "bg-[#e6f0ff] -rotate-2",
    pattern: <Arches className="absolute -top-3 right-5 w-36" />,
    content: (
      <>
        <p className="font-semibold">Refund request</p>
        <ul className="mt-3 grid gap-2">
          <StepRow>Order found and checked</StepRow>
          <StepRow>Refund prepared</StepRow>
          <StepRow waiting>Waiting for your approval</StepRow>
        </ul>
      </>
    ),
  },
];

export function Pockets() {
  return (
    <section id="what" className="overflow-x-clip bg-lilac-wash py-20 lg:py-28">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] lg:text-6xl">
            The <span className="text-violet">smallest tool</span> that works.
          </h2>
          <p className="mx-auto mt-5 max-w-[48ch] text-lg leading-relaxed text-muted">
            Rules before models, small models before big ones. It’s cheaper, faster and more reliable.
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-md gap-10 lg:max-w-none lg:grid-cols-3 lg:gap-8">
          {pockets.map((p) => (
            <article key={p.title} className="relative h-[590px] rounded-panel bg-violet-deep">
              <div className={`stitched absolute inset-x-2 top-2 h-44 overflow-clip rounded-[20px] ${p.back}`}>{p.pattern}</div>
              <div className={`pocket-card absolute -inset-x-1 top-16 h-[330px] rounded-tile border-4 border-white p-5 shadow-[0_18px_40px_-16px_rgb(27_21_48/0.6)] sm:-inset-x-2 ${p.card}`}>
                {p.content}
              </div>
              <div className={`stitched absolute inset-x-2 bottom-2 flex h-[270px] flex-col justify-center rounded-[20px] px-6 sm:px-8 ${p.front}`}>
                <h3 className="text-2xl font-bold leading-[1.1] tracking-[-0.02em] sm:text-[1.75rem]">{p.title}</h3>
                <p className="mt-3 leading-relaxed">{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
