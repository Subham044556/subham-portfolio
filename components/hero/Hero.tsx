import HeroCanvas from "../three/HeroCanvas";
import HeroContent from "./HeroContent";
import HeroScene from "./HeroScene";

export default function Hero() {
  return (
    <section className="relative h-screen w-full">
      <HeroScene />
 
  <HeroContent />
</section>
  );
}