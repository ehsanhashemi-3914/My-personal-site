import { Hero } from "@/components/sections/Hero";
import { Works } from "@/components/sections/Works";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";

/** Order follows what a client needs: the work and its price, then who made it. */
export default function Page() {
  return (
    <>
      <Hero />
      <Works />
      <About />
      <Skills />
      <Journey />
      <Contact />
    </>
  );
}
