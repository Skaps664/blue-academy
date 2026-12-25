import { About } from "@/components/about";
import { Answers } from "@/components/answers";
import { Audit } from "@/components/audit";
import { ClosingCta, Footer } from "@/components/closing";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Pockets } from "@/components/pockets";
import { Problem } from "@/components/problem";
import { SkipLink } from "@/components/ui";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Nav />
      <main id="main" className="drift">
        <Hero />
        <Problem />
        <Pockets />
        <Answers />
        <Audit />
        <About />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
