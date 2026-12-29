import { Hero } from "@/components/sections/Hero";
import { Works } from "@/components/sections/Works";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <Works />
      <Skills />
      <Journey />
      <Contact />
    </>
  );
}
