"use server";

import { 
  generatePresentationFromTopic, 
  type GeneratePresentationFromTopicInput 
} from "@/ai/flows/generate-presentation-from-topic";
import type { Presentation } from "@/lib/types";
import { ai } from "@/ai/genkit";

async function generateImage(imageDescription: string): Promise<string> {
  const { media } = await ai.generate({
    model: 'googleai/imagen-4.0-fast-generate-001',
    prompt: `Generate an image based on the following description:\n\nImage Description: ${imageDescription}`,
  });
  return media.url!;
}

export async function generatePresentationAction(input: GeneratePresentationFromTopicInput): Promise<{ success: boolean; data?: Presentation; error?: string }> {
  try {
    const presentationContent = await generatePresentationFromTopic(input);
    const slidesWithImages = await Promise.all(
      presentationContent.slides.map(async (slide) => {
        const imageUrl = await generateImage(slide.imageDescription);
        return { ...slide, imageUrl };
      })
    );
    const presentation: Presentation = { slides: slidesWithImages };
    return { success: true, data: presentation };
  } catch (error) {
    console.error("Error in generatePresentationAction:", error);
    return { success: false, error: "Failed to generate presentation due to an internal error." };
  }
}
