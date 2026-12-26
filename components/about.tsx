import Image from "next/image";
import nicLogo from "@/public/nic-peshawar.png";
import { Arcs, Bloom } from "./patterns";

export function About() {
  return (
    <section id="about" className="shell grid items-center gap-12 pb-20 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:pb-32">
      {/* Swap these two tiles for founder portraits when available. */}
      <ul className="grid grid-cols-2 gap-3 sm:gap-4">
        <li className="relative flex aspect-[3/4] flex-col justify-end overflow-clip rounded-panel bg-violet p-5 text-white sm:p-7">
          <Arcs className="absolute -right-10 -top-10 w-[110%] text-lilac/60" />
          <span className="relative font-display text-2xl font-bold sm:text-3xl">Malaika</span>
          <span className="relative">Cofounder</span>
        </li>
        <li className="relative mt-12 flex aspect-[3/4] flex-col justify-end overflow-clip rounded-panel bg-coral p-5 sm:p-7">
          <Bloom className="absolute -left-10 -top-10 w-[110%] text-peach/70" />
          <span className="relative font-display text-2xl font-bold sm:text-3xl">Musa</span>
          <span className="relative">Cofounder</span>
        </li>
      </ul>
      <div>
        <h2 className="text-4xl font-bold leading-[1.05] tracking-[-0.03em] lg:text-6xl">
          Two cofounders. <span className="text-violet">One rule.</span>
        </h2>
        <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-muted">
          Malaika and Musa started SecondEmployee to use what they know about business to make it easier for
          themselves and others. The rule: use the smallest tool that works.
        </p>
        <div className="mt-8 flex max-w-[40rem] flex-col gap-5 rounded-panel bg-lilac-wash p-5 sm:flex-row sm:items-center sm:gap-7">
          <div className="grid shrink-0 place-items-center self-start rounded-tile bg-white px-6 py-5 shadow-[0_12px_28px_-14px_rgb(27_21_48/0.35)] sm:self-stretch">
            {/* The heading beside it already names NIC Peshawar. */}
            <Image src={nicLogo} alt="" sizes="152px" className="h-auto w-[9.5rem]" />
          </div>
          <div className="sm:py-2 sm:pr-2">
            <h3 className="text-xl font-bold">Incubated at NIC Peshawar</h3>
            <p className="mt-2 leading-relaxed text-muted">
              Since 2026 we’ve been building our studio at the National Incubation Centre, with guidance from its
              mentors and network.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
