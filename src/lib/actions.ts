'use server';

import { generateConciseMovieSummary } from '@/ai/flows/generate-concise-movie-summary';

export async function getAiSummary({ reviews, comments }: { reviews: string[]; comments: string[] }) {
  try {
    // Add a delay to simulate network latency for loading states
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const result = await generateConciseMovieSummary({ reviews, comments });
    return result.summary;
  } catch (error) {
    console.error('AI summary generation failed:', error);
    return 'Could not generate an AI summary at this time. Please try again later.';
  }
}
