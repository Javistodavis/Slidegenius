'use server';
/**
 * @fileOverview Generates an image from a text description.
 *
 * - generateImageFromDescription - A function that generates an image from a description.
 * - GenerateImageFromDescriptionInput - The input type for the generateImageFromDescription function.
 * - GenerateImageFromDescriptionOutput - The return type for the generateImageFromDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageFromDescriptionInputSchema = z.object({
  description: z.string().describe('The description of the image to generate.'),
});
export type GenerateImageFromDescriptionInput = z.infer<
  typeof GenerateImageFromDescriptionInputSchema
>;

const GenerateImageFromDescriptionOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GenerateImageFromDescriptionOutput = z.infer<
  typeof GenerateImageFromDescriptionOutputSchema
>;

export async function generateImageFromDescription(
  input: GenerateImageFromDescriptionInput
): Promise<GenerateImageFromDescriptionOutput> {
  return generateImageFromDescriptionFlow(input);
}

const generateImageFromDescriptionFlow = ai.defineFlow(
  {
    name: 'generateImageFromDescriptionFlow',
    inputSchema: GenerateImageFromDescriptionInputSchema,
    outputSchema: GenerateImageFromDescriptionOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a high-quality, visually appealing image for a presentation slide based on the following description: ${input.description}`,
    });

    return {
      imageUrl: media.url!,
    };
  }
);
