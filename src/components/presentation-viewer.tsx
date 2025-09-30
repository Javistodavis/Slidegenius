
"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { SlideCard } from "./slide-card";
import type { Presentation } from "@/lib/types";
import { useState, useEffect } from "react";

type PresentationViewerProps = {
  presentation: Presentation;
  layout: "image-left" | "image-right";
  onRegenerateImage: (slideIndex: number) => void;
};

export function PresentationViewer({
  presentation,
  layout,
  onRegenerateImage,
}: PresentationViewerProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {presentation.slides.map((slide, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card className="shadow-lg">
                  <CardContent className="flex aspect-[16/9] items-center justify-center p-6">
                    <SlideCard 
                      slide={slide} 
                      layout={layout} 
                      seed={index} 
                      onRegenerate={() => onRegenerateImage(index)}
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-4 md:-left-12" />
        <CarouselNext className="-right-4 md:-right-12" />
      </Carousel>
      <div className="py-2 text-center text-sm text-muted-foreground">
        Slide {current} of {count}
      </div>
      <p className="text-center text-muted-foreground mt-2 text-sm">
        Use the arrow keys or click the buttons to navigate through the slides.
      </p>
    </div>
  );
}

    