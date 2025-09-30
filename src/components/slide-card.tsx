import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Slide } from "@/lib/types";

type SlideCardProps = {
  slide: Slide;
  layout: "image-left" | "image-right";
  seed: number;
};

export function SlideCard({ slide, layout }: SlideCardProps) {
  const image = (
    <div className="w-full md:w-1/2 flex-shrink-0">
      <div className="aspect-video relative bg-muted rounded-lg overflow-hidden">
        <Image
          src={slide.imageUrl ?? `https://picsum.photos/seed/${seed + 1}/800/450`}
          alt={slide.imageDescription}
          fill
          className="object-cover"
          data-ai-hint={slide.imageDescription.split(" ").slice(0, 2).join(" ")}
        />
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