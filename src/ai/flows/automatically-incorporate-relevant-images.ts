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

const imageGenerationPrompt = ai.definePrompt({
  name: 'imageGenerationPrompt',
  input: z.object({
    imageDescription: z.string().describe('A description of an image to generate.'),
  }),
  output: z.object({
    imageUri: z.string().describe('The data URI of the generated image.'),
  }),
  prompt: `Generate an image based on the following description:\n\nImage Description: {{imageDescription}}`,
});

const incorporateImagePrompt = ai.definePrompt({
  name: 'incorporateImagePrompt',
  input: z.object({
    slideContent: z.string().describe('The text content of the slide.'),
    imageUri: z.string().describe('The data URI of the image to incorporate.'),
  }),
  output: z.object({
    slideContentWithImage: z.string().describe('The slide content with the incorporated image.'),
  }),
  prompt: `Incorporate the following image into the slide content.  Return only the slide content with the image incorporated.  Do not return any other text.\n\nSlide Content: {{slideContent}}\nImage: {{media url=imageUri}}`,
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

    const {output: imageGenerationOutput} = await imageGenerationPrompt({imageDescription});
    const imageUri = imageGenerationOutput!.imageUri;

    const {output: incorporateImageOutput} = await incorporateImagePrompt({
      slideContent: input.slideContent,
      imageUri,
    });

    return {
      slideContentWithImage: incorporateImageOutput!.slideContentWithImage,
      imageUri,
    };
  }
);
