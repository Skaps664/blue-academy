"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const CALENDLY = "https://calendly.com";
const embedUrl = `${site.calendlyUrl}?${new URLSearchParams({
  embed_type: "Inline",
  embed_domain: new URL(site.url).hostname,
  hide_gdpr_banner: "1",
  background_color: "ffffff",
  text_color: "1b1530",
  primary_color: "5a35d6",
})}`;

/** Calendly in a plain iframe. It reports its own height, so it never needs an inner scrollbar. */
export function Calendar() {
  const [height, setHeight] = useState(720);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== CALENDLY || e.data?.event !== "calendly.page_height") return;
      const next = parseInt(e.data.payload?.height, 10);
      if (next) setHeight(Math.min(Math.max(next, 640), 1600));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="relative overflow-clip rounded-[20px] bg-white" style={{ height }}>
      {/* Sits behind the iframe and shows until Calendly paints over it. */}
      <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center gap-4 px-6 pt-14">
        <div className="h-5 w-32 rounded-full bg-lilac-wash" />
        <div className="h-8 w-52 rounded-full bg-lilac-wash" />
        <p className="mt-4 text-muted">Loading the calendar…</p>
        <div className="mt-4 grid w-full max-w-xs grid-cols-7 gap-2.5">
          {Array.from({ length: 35 }, (_, i) => (
            <div key={i} className="aspect-square rounded-full bg-lilac-wash" />
          ))}
        </div>
      </div>
      <iframe src={embedUrl} title="Choose a time for your automation audit" className="relative block h-full w-full" />
    </div>
  );
}
