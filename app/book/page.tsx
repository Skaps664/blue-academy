import type { Metadata } from "next";
import { ChatsCircle, ClipboardText, Signpost } from "@phosphor-icons/react/ssr";
import { Calendar } from "@/components/calendar";
import { Footer } from "@/components/closing";
import { Nav } from "@/components/nav";
import { Arcs, Petals } from "@/components/patterns";
import { SkipLink } from "@/components/ui";
import { site } from "@/lib/site";

const title = "Book an automation audit | Second Employee";
const description =
  "Pick a 30-minute slot. Tell us about the repetitive work in your business and get a straight verdict on each task.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/book" },
  openGraph: { title, description, url: "/book", siteName: site.name, type: "website" },
};

const points = [
  {
    icon: ChatsCircle,
    tone: "bg-coral",
    title: "A relaxed call, founder to founder",
    body: "Tell us where your team loses time to repetitive work.",
  },
  {
    icon: ClipboardText,
    tone: "bg-marigold",
    title: "A verdict for each task",
    body: "Use a simple rule, use AI, or leave it alone.",
  },
  {
    icon: Signpost,
    tone: "bg-lilac",
    title: "A clear next step",
    body: "No pitch, and no obligation to go further.",
  },
];

export default function BookPage() {
  return (
    <>
      <SkipLink />
      <Nav />
      <main id="main" className="-mt-[76px]">
        <section className="on-violet relative isolate overflow-clip rounded-b-[36px] bg-violet pb-14 pt-32 text-white lg:pb-24 lg:pt-40">
          <Arcs className="absolute -bottom-32 -left-28 -z-10 w-72 text-white/10 lg:w-[30rem]" />
          <Petals className="absolute -right-10 -top-10 -z-10 w-48 text-white/10 lg:w-80" />

          <div className="shell grid gap-y-10 lg:grid-cols-[1fr_minmax(0,35rem)] lg:grid-rows-[auto_1fr] lg:gap-x-20 lg:gap-y-12">
            <div className="lg:pt-6">
              <h1 className="max-w-[12ch] text-[clamp(2.7rem,5vw,4.75rem)] font-bold leading-[1] tracking-[-0.04em]">
                Book your <span className="text-marigold">automation audit.</span>
              </h1>
              <p className="mt-6 max-w-[44ch] text-lg leading-relaxed lg:text-xl">
                Grab a 30-minute slot and tell us about the repetitive work in your business. We’ll map it, then give
                you a straight answer.
              </p>
            </div>

            {/* On phones the calendar comes straight after the intro; these points follow it. */}
            <div className="max-lg:order-last">
              <ul className="grid gap-6">
                {points.map(({ icon: PointIcon, tone, title, body }) => (
                  <li key={title} className="flex items-start gap-4">
                    <span className={`grid size-12 shrink-0 place-items-center rounded-tile text-ink ${tone}`}>
                      <PointIcon size={24} weight="fill" aria-hidden />
                    </span>
                    <div>
                      <h2 className="text-xl font-bold leading-tight">{title}</h2>
                      <p className="mt-1 leading-relaxed text-white/90">{body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-10 text-white/90">
                Prefer email?{" "}
                <a href={`mailto:${site.email}`} className="rounded-md font-semibold text-white underline underline-offset-4 hover:text-marigold">
                  {site.email}
                </a>
              </p>
            </div>

            <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <div className="relative isolate">
                <div aria-hidden="true" className="absolute inset-0 -z-10 rotate-2 rounded-panel bg-marigold max-sm:rotate-1" />
                <div className="rounded-panel bg-white p-1 text-ink sm:p-2 shadow-[0_30px_60px_-20px_rgb(27_21_48/0.6)]">
                  <Calendar />
                </div>
              </div>
              <p className="mt-8 text-center text-white/90">
                Calendar not loading?{" "}
                <a
                  href={site.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md font-semibold text-white underline underline-offset-4 hover:text-marigold"
                >
                  Open it in a new tab
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
