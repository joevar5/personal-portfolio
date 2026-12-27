import { Doors, Hero, Nav, Week } from "@/components/opening";
import { About, Brands, Contact, Footer, Resources, Work } from "@/components/sections";
import { Motion } from "@/components/motion";

export default function Home() {
  return (
    <>
      <Nav />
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
      <Footer />
      <Motion />
    </>
  );
}
