
"use client";

import { useState } from "react";
import { AppHeader } from "@/components/app-header";
import { PresentationForm } from "@/components/presentation-form";
import { PresentationViewer } from "@/components/presentation-viewer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { generatePresentationAction, regenerateImageAction } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import type { Presentation } from "@/lib/types";
import { CustomizationPanel } from "@/components/customization-panel";
import { Wand2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [presentation, setPresentation] = useState<Presentation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [layout, setLayout] = useState<"image-left" | "image-right">(
    "image-left"
  );

  const handleGeneratePresentation = async (topic: string) => {
    if (!topic.trim()) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please enter a topic.",
      });
      return;
    }
    setIsLoading(true);
    setPresentation(null);
    const result = await generatePresentationAction({ topic });
    setIsLoading(false);

    if (result.success && result.data) {
      setPresentation(result.data);
      if (typeof window !== "undefined") {
        localStorage.setItem("presentationForPrint", JSON.stringify(result.data));
      }
      toast({
        title: "Presentation Ready!",
        description: "Your presentation has been generated.",
      });
    } else {
      toast({
        variant: "destructive",
        title: "Error Generating Presentation",
        description:
          result.error || "An unexpected error occurred. Please try again.",
      });
    }
  };

  const handleRegenerateImage = async (slideIndex: number) => {
    if (!presentation) return;

    const slide = presentation.slides[slideIndex];
    if (!slide.imageDescription) {
        toast({
            variant: "destructive",
            title: "Cannot Regenerate Image",
            description: "There is no description to generate an image from.",
        });
        return;
    }
    
    // Optimistic UI update can be done here if needed
    
    const result = await regenerateImageAction({ description: slide.imageDescription });

    if (result.success && result.imageUrl) {
        const newSlides = [...presentation.slides];
        newSlides[slideIndex] = { ...newSlides[slideIndex], imageUrl: result.imageUrl };
        const newPresentation = { ...presentation, slides: newSlides };
        setPresentation(newPresentation);
        if (typeof window !== "undefined") {
            localStorage.setItem("presentationForPrint", JSON.stringify(newPresentation));
        }
        toast({
            title: "Image Regenerated!",
            description: "The slide image has been updated.",
        });
    } else {
        toast({
            variant: "destructive",
            title: "Image Generation Failed",
            description: result.error || "Could not regenerate the image. Please try again.",
        });
    }
  };


  const startNewPresentation = () => {
    setPresentation(null);
    if (typeof window !== "undefined") {
        localStorage.removeItem("presentationForPrint");
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <AppHeader
        presentation={presentation}
        onNewPresentation={startNewPresentation}
      />
      <main className="flex flex-1 overflow-hidden">
        <aside className="w-full max-w-sm border-r p-4 lg:p-6 overflow-y-auto">
          <PresentationForm
            onSubmit={handleGeneratePresentation}
            isGenerating={isLoading}
          />
          {presentation && (
            <div className="mt-6">
              <CustomizationPanel layout={layout} onLayoutChange={setLayout} />
            </div>
          )}
        </aside>
        <div className="flex-1 p-4 lg:p-6 overflow-y-auto bg-muted/40">
          {isLoading ? (
            <div className="w-full aspect-[16/9] max-w-4xl mx-auto">
              <div className="flex flex-col items-center justify-center h-full gap-8">
                <Skeleton className="w-3/4 h-12" />
                <Skeleton className="w-full h-64" />
                <div className="w-full space-y-4">
                  <Skeleton className="w-full h-6" />
                  <Skeleton className="w-full h-6" />
                  <Skeleton className="w-5/6 h-6" />
                </div>
              </div>
            </div>
          ) : presentation ? (
            <PresentationViewer presentation={presentation} layout={layout} onRegenerateImage={handleRegenerateImage} />
          ) : (
            <div className="flex items-center justify-center h-full">
              <Card className="w-full max-w-xl text-center shadow-lg">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                    <Wand2 className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="mt-4 font-headline text-3xl">
                    Welcome to SlideGenius
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Enter a topic to magically generate a presentation.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Your generated slides, complete with content and images, will
                    appear here.
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

    