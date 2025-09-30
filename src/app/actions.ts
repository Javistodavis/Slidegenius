"use server";

import { 
  generatePresentationFromTopic, 
  type GeneratePresentationFromTopicInput 
} from "@/ai/flows/generate-presentation-from-topic";
import { automaticallyIncorporateRelevantImages } from "@/ai/flows/automatically-incorporate-relevant-images";
import type { Presentation } from "@/lib/types";

export async function generatePresentationAction(input: GeneratePresentationFromTopicInput): Promise<{ success: boolean; data?: Presentation; error?: string }> {
  try {
    const presentationContent = await generatePresentationFromTopic(input);
    const slidesWithImages = await Promise.all(
      presentationContent.slides.map(async (slide) => {
        const imageResult = await automaticallyIncorporateRelevantImages({
          slideContent: slide.content,
          topic: input.topic,
        });
        return { ...slide, imageUrl: imageResult.imageUri };
      })
    );
    const presentation: Presentation = { slides: slidesWithImages };
    return { success: true, data: presentation };
  } catch (error) {
    console.error("Error in generatePresentationAction:", error);
    return { success: false, error: "Failed to generate presentation due to an internal error." };
  }
}