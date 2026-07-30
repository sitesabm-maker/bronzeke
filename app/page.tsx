import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { BronzeMilhoes } from "@/components/BronzeMilhoes";
import { Benefits } from "@/components/Benefits";
import { Procedures } from "@/components/Procedures";
import { Packages } from "@/components/Packages";
import { BronzeSolidario } from "@/components/BronzeSolidario";
import { Gallery } from "@/components/Gallery";
import { Results } from "@/components/Results";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Locations } from "@/components/Locations";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <BronzeMilhoes />
        <Results />
        <Benefits />
        <Procedures />
        <Packages />
        <BronzeSolidario />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Locations />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
