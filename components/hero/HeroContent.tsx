import HeroButtons from "./HeroButtons";

export default function HeroContent() {
  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
      <h1 className="font-sans text-7xl md:text-9xl font-bold tracking-tight">
        SUBHAM BISWAS
      </h1>

      <p className="mt-6 max-w-2xl text-lg md:text-xl text-gray-400">
        Building digital experiences through design and engineering.
      </p>

      <div className="mt-10">
        <HeroButtons />
      </div>

      <div className="absolute bottom-10 text-sm text-gray-500 animate-bounce">
        Scroll ↓
      </div>
    </div>
  );
}
