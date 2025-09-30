'use server';
/**
 * @fileOverview Flow to automatically search for and incorporate relevant images into presentation slides.
 *
 * - automaticallyIncorporateRelevantImages - A function that handles the image incorporation process.
 * - AutomaticallyIncorporateRelevantImagesInput - The input type for the automaticallyIncorporateRelevantImages function.
 * - AutomaticallyIncorporateRelevantImagesOutput - The return type for the automaticallyIncorporateRelevantImages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomaticallyIncorporateRelevantImagesInputSchema = z.object({
  slideContent: z.string().describe('The text content of the slide.'),
  topic: z.string().describe('The topic of the presentation.'),
});
export type AutomaticallyIncorporateRelevantImagesInput = z.infer<typeof AutomaticallyIncorporateRelevantImagesInputSchema>;

const AutomaticallyIncorporateRelevantImagesOutputSchema = z.object({
  slideContentWithImage: z.string().describe('The slide content with an incorporated image.'),
  imageUri: z.string().describe('The data URI of the incorporated image.'),
});
export type AutomaticallyIncorporateRelevantImagesOutput = z.infer<typeof AutomaticallyIncorporateRelevantImagesOutputSchema>;

export async function automaticallyIncorporateRelevantImages(
  input: AutomaticallyIncorporateRelevantImagesInput
): Promise<AutomaticallyIncorporateRelevantImagesOutput> {
  return automaticallyIncorporateRelevantImagesFlow(input);
}

const imageSearchPrompt = ai.definePrompt({
  name: 'imageSearchPrompt',
  input: {
    schema: AutomaticallyIncorporateRelevantImagesInputSchema,
  },
  output: z.object({
    imageDescription: z.string().describe('A description of an image related to the slide content and presentation topic.'),
  }),
  prompt: `Find a relevant image description based on the following slide content for a presentation about {{topic}}:\n\nSlide Content: {{slideContent}}\n\nImage Description: `,
});


const automaticallyIncorporateRelevantImagesFlow = ai.defineFlow(
  {
    name: 'automaticallyIncorporateRelevantImagesFlow',
    inputSchema: AutomaticallyIncorporateRelevantImagesInputSchema,
    outputSchema: AutomaticallyIncorporateRelevantImagesOutputSchema,
  },
  async input => {
    const {output: imageSearchOutput} = await imageSearchPrompt(input);
    const imageDescription = imageSearchOutput!.imageDescription;

    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate an image based on the following description:\n\nImage Description: ${imageDescription}`,
    });
    
    const imageUri = media.url!;

    return {
      slideContentWithImage: input.slideContent, // Not modifying content for now
      imageUri,
    };
  }
);