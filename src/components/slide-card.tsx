
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Slide } from "@/lib/types";
import { Button } from "./ui/button";
import { RefreshCw } from "lucide-react";
import { useState } from "react";

type SlideCardProps = {
  slide: Slide;
  layout: "image-left" | "image-right";
  seed: number;
  onRegenerate: () => Promise<void>;
};

export function SlideCard({ slide, layout, seed, onRegenerate }: SlideCardProps) {
  const [isRegenerating, setIsRegenerating] = useState(false);

  const handleRegenerateClick = async () => {
    setIsRegenerating(true);
    await onRegenerate();
    setIsRegenerating(false);
  };
  
  const image = (
    <div className="w-full md:w-1/2 flex-shrink-0 group relative">
      <div className="aspect-video relative bg-muted rounded-lg overflow-hidden">
        <Image
          src={slide.imageUrl ?? `https://picsum.photos/seed/${seed + 1}/800/450`}
          alt={slide.imageDescription}
          fill
          className="object-cover"
          data-ai-hint={slide.imageDescription.split(" ").slice(0, 2).join(" ")}
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button 
              size="sm" 
              onClick={handleRegenerateClick} 
              disabled={isRegenerating}
            >
                <RefreshCw className={cn("mr-2 h-4 w-4", isRegenerating && "animate-spin")} />
                {isRegenerating ? "Regenerating..." : "Regenerate Image"}
            </Button>
        </div>
      </div>
    </div>
  );

  const textContent = (
    <div className="w-full md:w-1/2 flex flex-col justify-center">
      <h3 className="font-headline text-3xl font-bold mb-4">{slide.title}</h3>
      <p className="text-foreground/80 text-lg">{slide.content}</p>
    </div>
  );

  return (
    <div
      className={cn(
        "flex flex-col md:flex-row gap-6 md:gap-8 w-full h-full",
        layout === "image-right" && "md:flex-row-reverse"
      )}
    >
      {image}
      {textContent}
    </div>
  );
}

    