import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Values from "./components/Values";
import CTA from "./components/CTA";

export default function Home() {
  return (
    <main className="bg-white">

      <Navbar />

      <Hero />

      <Section
        title="Who We Are"
        text="We are a multidisciplinary engineering company delivering world-class projects with precision and innovation."
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e"
      />

      <Section
        title="Our Expertise"
        text="We combine technical excellence with creativity to deliver outstanding engineering solutions."
        image="https://images.unsplash.com/photo-1492724441997-5dc865305da7"
        reverse
      />

      <Values />

      <CTA />

    </main>
  );
}