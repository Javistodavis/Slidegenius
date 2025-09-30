"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { SlideCard } from "./slide-card";
import type { Presentation } from "@/lib/types";

type PresentationViewerProps = {
  presentation: Presentation;
  layout: "image-left" | "image-right";
};

export function PresentationViewer({
  presentation,
  layout,
}: PresentationViewerProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <Carousel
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
                    <SlideCard slide={slide} layout={layout} seed={index} />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-left-4 md:-left-12" />
        <CarouselNext className="-right-4 md:-right-12" />
      </Carousel>
      <p className="text-center text-muted-foreground mt-4 text-sm">
        Use the arrow keys or click the buttons to navigate through the slides.
      </p>
    </div>
  );
}
