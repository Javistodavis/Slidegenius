"use server";

import { 
  generatePresentationFromTopic, 
  type GeneratePresentationFromTopicInput 
} from "@/ai/flows/generate-presentation-from-topic";
import type { Presentation } from "@/lib/types";

export async function generatePresentationAction(input: GeneratePresentationFromTopicInput): Promise<{ success: boolean; data?: Presentation; error?: string }> {
  try {
    const presentationContent = await generatePresentationFromTopic(input);
    if (!presentationContent || !presentationContent.slides || presentationContent.slides.length === 0) {
      return { success: false, error: "The AI failed to generate any slides. Please try a different topic." };
    }
    
    // Using placeholder images instead of generating them to avoid billing errors.
    const slidesWithPlaceholders = presentationContent.slides.map((slide, index) => ({
      ...slide,
      imageUrl: `https://picsum.photos/seed/${index + Math.random()}/1280/720`,
    }));

    const presentation: Presentation = { slides: slidesWithPlaceholders };
    return { success: true, data: presentation };
  } catch (error) {
    console.error("Error in generatePresentationAction:", error);
    let errorMessage = "An unknown error occurred while generating the presentation.";
    if (error instanceof Error) {
      // Be more specific about the error if possible
      if (error.message.includes("BILLING")) {
         errorMessage = "Could not generate images as this requires a billed account. Using placeholders instead.";
      } else {
        errorMessage = error.message;
      }
    }
    
    // In case of error, we can still try to return content without images
    return { success: false, error: `Failed to generate presentation: ${errorMessage}` };
  }
}
