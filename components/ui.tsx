import Link from "next/link";
import { verdicts, type Verdict } from "@/lib/site";

export function BookButton({ tone = "violet", className = "" }: { tone?: "violet" | "marigold" | "white"; className?: string }) {
  const tones = {
    violet: "bg-violet text-white hover:bg-violet-deep",
    marigold: "bg-marigold text-ink hover:bg-white",
    white: "bg-white text-violet-deep hover:bg-lilac",
  };
  return (
    <Link
      href="/book"
      className={`inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-6 font-semibold transition-[background-color,transform] duration-200 active:scale-[0.98] ${tones[tone]} ${className}`}
    >
      Get an audit
    </Link>
  );
}

export function VerdictPill({ verdict }: { verdict: Verdict }) {
  const v = verdicts[verdict];
  return (
    <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-sm font-semibold text-ink ${v.soft}`}>
      {v.label}
    </span>
  );
}

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="flex items-center gap-2.5" translate="no">
      <svg viewBox="0 0 34 26" className="h-8 w-[42px]" aria-hidden="true">
        <path d="M0 26V11a11 11 0 0 1 22 0v15z" fill="#ffc23d" />
        <path d="M12 26V11a11 11 0 0 1 22 0v15z" fill={inverse ? "#ffffff" : "#5a35d6"} />
        <path d="M12 26V11a11 11 0 0 1 5-9.2A11 11 0 0 1 22 11v15z" fill="#1b1530" />
      </svg>
      <span className="font-display text-lg font-bold leading-[0.95] tracking-tight">
        Second
        <br />
        Employee
      </span>
    </span>
  );
}

export function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed left-4 top-4 z-50 -translate-y-24 rounded-full bg-ink px-5 py-3 text-white focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}
