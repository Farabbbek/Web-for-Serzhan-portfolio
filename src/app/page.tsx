import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import SelectedWork from "@/components/SelectedWork";
import About from "@/components/About";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-text overflow-x-hidden selection:bg-accent selection:text-foreground">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <SelectedWork />
      <Marquee />
      <About />
      <Process />
      <Pricing />
      <Contact />
    </main>
  );
}
