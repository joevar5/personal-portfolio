import { Doors, Hero, Week } from "@/components/opening";
import { About, Brands, Contact, Resources, Work } from "@/components/sections";
import { Motion } from "@/components/motion";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Week />
        <Doors />
        <Work />
        <Brands />
        <About />
        <Resources />
        <Contact />
      </main>
      <Motion />
    </>
  );
}
