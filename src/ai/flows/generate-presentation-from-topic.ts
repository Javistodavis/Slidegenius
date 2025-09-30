'use server';
/**
 * @fileOverview Generates a presentation based on a given topic.
 *
 * - generatePresentationFromTopic - A function that generates a presentation from a topic.
 * - GeneratePresentationFromTopicInput - The input type for the generatePresentationFromTopic function.
 * - GeneratePresentationFromTopicOutput - The return type for the generatePresentationFromTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePresentationFromTopicInputSchema = z.object({
  topic: z.string().describe('The topic to generate a presentation about.'),
});
export type GeneratePresentationFromTopicInput = z.infer<
  typeof GeneratePresentationFromTopicInputSchema
>;

const SlideSchema = z.object({
  title: z.string().describe('The title of the slide.'),
  content: z.string().describe('The content of the slide.'),
  imageDescription: z
    .string()
    .describe('A description of an image relevant to the slide.'),
});

const GeneratePresentationFromTopicOutputSchema = z.object({
  slides: z.array(SlideSchema).describe('The slides of the presentation.'),
});
export type GeneratePresentationFromTopicOutput = z.infer<
  typeof GeneratePresentationFromTopicOutputSchema
>;

export async function generatePresentationFromTopic(
  input: GeneratePresentationFromTopicInput
): Promise<GeneratePresentationFromTopicOutput> {
  return generatePresentationFromTopicFlow(input);
}

const generateSlidesPrompt = ai.definePrompt({
  name: 'generateSlidesPrompt',
  input: {schema: GeneratePresentationFromTopicInputSchema},
  output: {schema: GeneratePresentationFromTopicOutputSchema},
  prompt: `You are an AI presentation generator. Your task is to create a presentation about the given topic.

  The presentation should be engaging and informative.

  Topic: {{{topic}}}

  Generate a presentation with 5 to 7 slides. Each slide must have a title, content, and a description for an image relevant to the slide.

  The image descriptions will be used to generate images for each slide. Make them concise and descriptive, suitable for a text-to-image model.
  `,
  model: 'googleai/gemini-2.5-flash',
});

const generatePresentationFromTopicFlow = ai.defineFlow(
  {
    name: 'generatePresentationFromTopicFlow',
    inputSchema: GeneratePresentationFromTopicInputSchema,
    outputSchema: GeneratePresentationFromTopicOutputSchema,
  },
  async input => {
    let lastError: Error | null = null;
    for (let i = 0; i < 3; i++) {
      try {
        const {output} = await generateSlidesPrompt(input);
        if (output && output.slides && output.slides.length > 0) {
          return output;
        }
        lastError = new Error('The AI returned an empty or invalid slide structure.');
      } catch (e) {
        lastError = e instanceof Error ? e : new Error(String(e));
        console.error(`Attempt ${i + 1} failed:`, lastError);
      }
    }
    throw new Error(`Failed to generate presentation after multiple attempts. Last error: ${lastError?.message || 'Unknown error'}`);
  }
);
