import { Button } from "@/components/ui/button";

export default function HeroButtons() {
  return (
    <div className="flex gap-4">
      <Button size="lg">
        Explore
      </Button>

      <Button size="lg" variant="outline">
        Resume
      </Button>
    </div>
  );
}