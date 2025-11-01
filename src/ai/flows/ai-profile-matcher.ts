'use server';

/**
 * @fileOverview A flow for suggesting user profiles based on AI matching.
 *
 * - aiProfileMatcher - A function that suggests user profiles.
 * - AiProfileMatcherInput - The input type for the aiProfileMatcher function.
 * - AiProfileMatcherOutput - The return type for the aiProfileMatcher function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiProfileMatcherInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The user profile information, including interests and skills.'),
  userActivity: z
    .string()
    .describe('The user activity within the app, such as posts and interactions.'),
});
export type AiProfileMatcherInput = z.infer<typeof AiProfileMatcherInputSchema>;

const AiProfileMatcherOutputSchema = z.array(z.object({
  profileId: z.string().describe('The ID of the suggested user profile.'),
  reason: z.string().describe('The reason why this user profile was suggested.'),
}));
export type AiProfileMatcherOutput = z.infer<typeof AiProfileMatcherOutputSchema>;

export async function aiProfileMatcher(input: AiProfileMatcherInput): Promise<AiProfileMatcherOutput> {
  return aiProfileMatcherFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiProfileMatcherPrompt',
  input: {schema: AiProfileMatcherInputSchema},
  output: {schema: AiProfileMatcherOutputSchema},
  prompt: `You are an AI assistant designed to suggest user profiles for connection.

  Given a user profile and their recent activity, identify other users who might be a good match for friendship, collaboration, or job opportunities.

  Provide a list of profile IDs and a brief explanation of why each user was suggested. Keep the explanation to one sentence.

  User Profile:
  {{userProfile}}

  User Activity:
  {{userActivity}}`,
});

const aiProfileMatcherFlow = ai.defineFlow(
  {
    name: 'aiProfileMatcherFlow',
    inputSchema: AiProfileMatcherInputSchema,
    outputSchema: AiProfileMatcherOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
