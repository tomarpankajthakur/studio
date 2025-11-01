'use server';

import { generateAICaption, AICaptionGeneratorInput } from '@/ai/flows/ai-caption-generator';
import { aiProfileMatcher, AiProfileMatcherInput } from '@/ai/flows/ai-profile-matcher';

export async function getAICaption(input: AICaptionGeneratorInput) {
  return await generateAICaption(input);
}

export async function getProfileMatches(input: AiProfileMatcherInput) {
  return await aiProfileMatcher(input);
}
