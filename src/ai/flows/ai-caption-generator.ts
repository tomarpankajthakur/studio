'use server';

/**
 * @fileOverview This file implements the AI-powered caption generator flow.
 *
 * It allows users to receive suggested captions and hashtags for their content uploads.
 * @module ai-caption-generator
 *
 * @typedef {object} AICaptionGeneratorInput
 * @property {string} contentDescription - A description of the content to generate captions for.
 *
 * @typedef {object} AICaptionGeneratorOutput
 * @property {string[]} captions - An array of suggested captions.
 * @property {string[]} hashtags - An array of suggested hashtags.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICaptionGeneratorInputSchema = z.object({
  contentDescription: z.string().describe('A description of the content to generate captions for.'),
});

export type AICaptionGeneratorInput = z.infer<typeof AICaptionGeneratorInputSchema>;

const AICaptionGeneratorOutputSchema = z.object({
  captions: z.array(z.string()).describe('An array of suggested captions.'),
  hashtags: z.array(z.string()).describe('An array of suggested hashtags.'),
});

export type AICaptionGeneratorOutput = z.infer<typeof AICaptionGeneratorOutputSchema>;

export async function generateAICaption(input: AICaptionGeneratorInput): Promise<AICaptionGeneratorOutput> {
  return aiCaptionGeneratorFlow(input);
}

const aiCaptionGeneratorPrompt = ai.definePrompt({
  name: 'aiCaptionGeneratorPrompt',
  input: {schema: AICaptionGeneratorInputSchema},
  output: {schema: AICaptionGeneratorOutputSchema},
  prompt: `You are an AI caption and hashtag generator. Given a description of content, you will generate several captions and hashtags appropriate for the content.

Description: {{{contentDescription}}}

Captions:
Hashtags:`,
});

const aiCaptionGeneratorFlow = ai.defineFlow(
  {
    name: 'aiCaptionGeneratorFlow',
    inputSchema: AICaptionGeneratorInputSchema,
    outputSchema: AICaptionGeneratorOutputSchema,
  },
  async input => {
    const {output} = await aiCaptionGeneratorPrompt(input);
    return output!;
  }
);
