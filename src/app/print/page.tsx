"use client";

import { useEffect, useState } from "react";
import type { Presentation, Slide } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Printer, ArrowLeft, Loader2, ServerCrash } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AppLogo } from "@/components/app-logo";

function PrintSlide({ slide, index }: { slide: Slide; index: number }) {
  return (
    <div className="print:break-after-page w-full h-screen border-b-2 border-dashed border-gray-400 p-8 md:p-16 flex flex-col justify-center items-center text-center bg-white text-black">
      <div className="w-full max-w-5xl">
        <h2 className="text-3xl md:text-5xl font-bold font-headline mb-4 md:mb-8">
          {slide.title}
        </h2>
        <div className="my-6 md:my-10 relative w-full aspect-video max-w-3xl mx-auto rounded-lg shadow-xl overflow-hidden">
          <Image
            src={slide.imageUrl ?? `https://picsum.photos/seed/${index + 1}/1280/720`}
            alt={slide.imageDescription}
            width={1280}
            height={720}
            className="object-cover"
            data-ai-hint={slide.imageDescription.split(" ").slice(0, 2).join(" ")}
          />
        </div>
        <p className="text-lg md:text-2xl max-w-4xl mx-auto text-gray-700">
          {slide.content}
        </p>
      </div>
       <div className="absolute bottom-4 right-4 text-xs text-gray-400 print:flex items-center gap-1 hidden">
         <AppLogo className="w-3 h-3"/> SlideGenius
      </div>
      <div className="absolute bottom-4 left-4 text-sm text-gray-500 print:block hidden">
        {index + 1}
      </div>
    </div>
  );
}

export default function PrintPage() {
  const [presentation, setPresentation] = useState<Presentation | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    try {
      const saved = localStorage.getItem("presentationForPrint");
      if (saved) {
        setPresentation(JSON.parse(saved));
        setStatus("ready");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Failed to load presentation from localStorage", error);
      setStatus("error");
    }
  }, []);

  if (!isClient || status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Preparing your presentation...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex flex-col items-center justify-center h-screen text-center p-4">
        <ServerCrash className="w-16 h-16 text-destructive mb-4" />
        <h1 className="text-3xl font-bold font-headline">Could Not Load Presentation</h1>
        <p className="mt-2 text-muted-foreground max-w-md">
          There was an error loading your presentation for printing. Please go back to the editor and try exporting again.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Editor
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <div className="p-4 bg-background print:hidden flex justify-between items-center sticky top-0 z-10 border-b">
        <h1 className="text-lg font-bold font-headline">Print Preview</h1>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Editor
            </Link>
          </Button>
          <Button onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" /> Print
          </Button>
        </div>
      </div>
      <main className="bg-gray-200">
        {presentation?.slides.map((slide, index) => (
          <PrintSlide key={index} slide={slide} index={index} />
        ))}
      </main>
    </>
  );
}