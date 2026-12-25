"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { List, X } from "@phosphor-icons/react";
import { navLinks } from "@/lib/site";
import { BookButton, Logo } from "./ui";

/** The nav link whose section is crossing the middle of the screen, if any. */
function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const href = `/#${e.target.id}`;
          setActive((prev) => (e.isIntersecting ? href : prev === href ? null : prev));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    for (const { id } of navLinks) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

/** True once the page has moved away from the very top. */
function useScrolled() {
  const sentinel = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!sentinel.current) return;
    const observer = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  return { sentinel, scrolled };
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { sentinel, scrolled } = useScrolled();
  const solid = scrolled || open;
  // Frosted while scrolling so the section colours show through, opaque behind the open menu
  const surface = open
    ? "border-ink/10 bg-paper text-ink"
    : scrolled
      ? "border-ink/10 bg-paper/65 text-ink backdrop-blur-lg backdrop-saturate-200 [@media(prefers-reduced-transparency:reduce)]:bg-paper"
      : "on-violet border-white/15 text-white";
  const booking = usePathname() === "/book";

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="absolute top-0 h-3 w-px" />
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-300 ${surface}`}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      >
        <div className="shell flex h-[75px] items-center justify-between gap-6">
          <Link href="/" aria-label="SecondEmployee home" className="rounded-lg">
            <Logo inverse={!solid} />
          </Link>

          <div className="hidden h-full items-center gap-9 md:flex">
            <nav aria-label="Main" className="flex h-full items-center gap-8">
              {navLinks.map((l) => {
                const isActive = active === l.href;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={isActive ? "location" : undefined}
                    className="group relative flex h-11 items-center whitespace-nowrap rounded-md font-medium"
                  >
                    {l.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-1.5 h-0.5 origin-left bg-current transition-transform duration-300 ease-out-soft group-hover:scale-x-100 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>
            {!booking && <BookButton tone={solid ? "violet" : "white"} className="min-h-11" />}
          </div>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="-mr-3 grid size-12 place-items-center rounded-full transition-opacity hover:opacity-70 md:hidden"
          >
            {open ? <X size={26} aria-hidden /> : <List size={26} aria-hidden />}
          </button>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          hidden={!open}
          className="absolute inset-x-0 top-full border-b border-ink/10 bg-paper px-5 pb-6 pt-2 shadow-[0_24px_40px_-24px_rgb(27_21_48/0.35)] md:hidden"
        >
          <ul className="divide-y divide-ink/10">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md py-4 text-lg font-medium transition-colors hover:text-violet"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {!booking && <BookButton className="mt-4 w-full" />}
        </nav>
      </header>
    </>
  );
}
