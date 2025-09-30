import type { GeneratePresentationFromTopicOutput } from "@/ai/flows/generate-presentation-from-topic";

export type Slide = GeneratePresentationFromTopicOutput['slides'][0] & { imageUrl?: string };
export type Presentation = { slides: Slide[] };