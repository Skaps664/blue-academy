import Link from "next/link";
import { InstagramLogo, LinkedinLogo } from "@phosphor-icons/react/ssr";
import { navLinks, site } from "@/lib/site";
import { Arcs, Checker } from "./patterns";
import { BookButton, Logo } from "./ui";

export function ClosingCta() {
  return (
    <section className="shell">
      <div className="on-violet relative overflow-clip rounded-panel bg-violet px-6 pb-32 pt-20 text-center md:pb-20 text-white lg:py-28">
        <Arcs className="absolute -left-20 -top-20 w-64 text-lilac/40 lg:w-96" />
        <Checker className="absolute -bottom-8 -right-8 w-28 text-marigold/90 md:w-48 lg:w-72" />
        <h2 className="relative mx-auto max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] lg:text-7xl">
          Not sure what to automate?
        </h2>
        <p className="relative mx-auto mt-5 max-w-[40ch] text-lg leading-relaxed">
          Start with an audit. If you don’t need AI, that’s what we’ll tell you.
        </p>
        <BookButton tone="marigold" className="relative mt-8" />
      </div>
    </section>
  );
}

const link = "rounded-md font-medium text-muted transition-colors hover:text-violet";

export function Footer() {
  return (
    <footer className="shell flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
      <div>
        <Logo />
        <p className="mt-3 text-muted">Right-sized automation. AI only where it earns its place.</p>
        <a href={`mailto:${site.email}`} className="mt-4 inline-block rounded-md py-1 text-lg font-semibold text-violet hover:underline">
          {site.email}
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        {navLinks.map((l) => (
          <Link key={l.href} href={l.href} className={link}>{l.label}</Link>
        ))}
        <a href={site.linkedin} aria-label="SecondEmployee on LinkedIn" className="grid size-11 place-items-center rounded-full bg-lilac-wash text-violet transition-colors hover:bg-lilac">
          <LinkedinLogo size={22} weight="fill" aria-hidden />
        </a>
        <a href={site.instagram} aria-label="SecondEmployee on Instagram" className="grid size-11 place-items-center rounded-full bg-lilac-wash text-violet transition-colors hover:bg-lilac">
          <InstagramLogo size={22} weight="fill" aria-hidden />
        </a>
      </div>
    </footer>
  );
}
