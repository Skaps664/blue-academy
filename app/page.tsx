import { About } from "@/components/about";
import { Audit } from "@/components/audit";
import { ClosingCta, Footer } from "@/components/closing";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Pockets } from "@/components/pockets";
import { Problem } from "@/components/problem";
import { SpreadsheetRule } from "@/components/spreadsheet-rule";
import { SkipLink } from "@/components/ui";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Nav />
      <main id="main">
        <Hero />
        <Problem />
        <Pockets />
        <SpreadsheetRule />
        <Audit />
        <About />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
