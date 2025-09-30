"use server";

import { 
  generatePresentationFromTopic, 
  type GeneratePresentationFromTopicInput 
} from "@/ai/flows/generate-presentation-from-topic";

export async function generatePresentationAction(input: GeneratePresentationFromTopicInput) {
  try {
    const presentation = await generatePresentationFromTopic(input);
    return { success: true, data: presentation };
  } catch (error) {
    console.error("Error in generatePresentationAction:", error);
    // It's better to return a generic error message to the client
    // and log the detailed error on the server.
    return { success: false, error: "Failed to generate presentation due to an internal error." };
  }
}
