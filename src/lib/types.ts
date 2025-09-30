import type { GeneratePresentationFromTopicOutput } from "@/ai/flows/generate-presentation-from-topic";

export type Presentation = GeneratePresentationFromTopicOutput;
export type Slide = Presentation['slides'][0];
