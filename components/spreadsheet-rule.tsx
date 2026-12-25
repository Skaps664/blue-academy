import { Checker } from "./patterns";

export function SpreadsheetRule() {
  return (
    <section className="shell pt-20 lg:pt-32">
      <div className="relative overflow-clip rounded-panel bg-marigold px-6 py-14 sm:px-12 lg:px-20 lg:py-24">
        <Checker className="absolute -right-8 -top-8 w-56 text-white/25 lg:w-80" />
        <h2 className="relative max-w-4xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] lg:text-7xl">
          Sometimes the answer is a spreadsheet rule.
        </h2>
        <div className="relative mt-10 flex max-w-4xl items-stretch overflow-clip rounded-tile bg-white lg:mt-14">
          <span className="grid w-14 shrink-0 place-items-center bg-marigold-soft text-lg font-semibold italic" aria-hidden="true">
            fx
          </span>
          <code translate="no" className="min-w-0 break-words px-4 py-5 font-mono text-base sm:px-6 lg:text-2xl">
            =IF(due&lt;TODAY(), <span className="text-violet">&quot;Send reminder&quot;</span>, &quot;&quot;)
          </code>
        </div>
        <p className="relative mt-8 max-w-[52ch] text-lg leading-relaxed">
          That’s an invoice reminder. When a rule does the job, we’ll build the rule. When a model earns its place, a
          person still stays in charge of it.
        </p>
      </div>
    </section>
  );
}
