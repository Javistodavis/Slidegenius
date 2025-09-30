
"use server";

import { 
  generatePresentationFromTopic, 
  type GeneratePresentationFromTopicInput 
} from "@/ai/flows/generate-presentation-from-topic";
import { generateImageFromDescription } from "@/ai/flows/generate-image-from-description";
import type { Presentation } from "@/lib/types";

export async function generatePresentationAction(input: GeneratePresentationFromTopicInput): Promise<{ success: boolean; data?: Presentation; error?: string }> {
  try {
    const presentationContent = await generatePresentationFromTopic(input);
    if (!presentationContent || !presentationContent.slides || presentationContent.slides.length === 0) {
      return { success: false, error: "The AI failed to generate any slides. Please try a different topic." };
    }
    
    const slidesWithImages = await Promise.all(
      presentationContent.slides.map(async (slide) => {
        try {
          const imageResult = await generateImageFromDescription({ description: slide.imageDescription });
          return {
            ...slide,
            imageUrl: imageResult.imageUrl,
          };
        } catch (imageError) {
           console.error("Error generating image for a slide:", imageError);
           let errorMessage = "An unknown error occurred while generating an image.";
           if (imageError instanceof Error) {
             if (imageError.message.includes("BILLING")) {
               errorMessage = "Could not generate images as this requires a billed account. Using placeholders instead.";
             } else if (imageError.message.includes("SAFETY")) {
                errorMessage = "An image could not be generated due to safety settings. Using a placeholder.";
             } else {
               errorMessage = imageError.message;
             }
           }
          // In case of an error generating an image, use a placeholder and maybe log the specific slide error.
          return {
            ...slide,
            imageUrl: `https://picsum.photos/seed/${Math.random()}/1280/720`,
            // Optionally, you can add the error to the slide data to inform the user.
            error: errorMessage
          };
        }
      })
    );

    const presentation: Presentation = { slides: slidesWithImages };
    return { success: true, data: presentation };
  } catch (error) {
    console.error("Error in generatePresentationAction:", error);
    let errorMessage = "An unknown error occurred while generating the presentation.";
    if (error instanceof Error) {
        errorMessage = error.message;
    }
    
    return { success: false, error: `Failed to generate presentation: ${errorMessage}` };
  }
}

export async function regenerateImageAction({ description }: { description: string }): Promise<{ success: boolean; imageUrl?: string; error?: string }> {
  try {
    const imageResult = await generateImageFromDescription({ description });
    if (imageResult.imageUrl) {
      return { success: true, imageUrl: imageResult.imageUrl };
    }
    return { success: false, error: "Failed to get image URL from the generation service." };
  } catch (error) {
    console.error("Error in regenerateImageAction:", error);
    let errorMessage = "An unknown error occurred while regenerating the image.";
    if (error instanceof Error) {
      if (error.message.includes("BILLING")) {
        errorMessage = "Could not generate images as this requires a billed account.";
      } else if (error.message.includes("SAFETY")) {
        errorMessage = "An image could not be generated due to safety settings.";
      } else {
        errorMessage = error.message;
      }
    }
    return { success: false, error: errorMessage };
  }
}

    