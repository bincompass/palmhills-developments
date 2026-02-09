import Hero from "@/features/home/components/Hero";
import Spotlight from "@/features/home/components/Spotlight";
import Badya from "@/features/home/components/Badya";
import AboutPalmHills from "@/features/home/components/AboutPalmHills";
import ExploreHills from "@/features/home/components/ExploreHills";
import ContactLanding from "@/features/home/components/ContactLanding";

export default function Home() {
  return (
    <main>
      <Hero />
      <Badya />
      <Spotlight />
      <AboutPalmHills />
      <ExploreHills />
      <ContactLanding />
    </main>
  );
}
