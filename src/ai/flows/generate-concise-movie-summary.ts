'use server';
/**
 * @fileOverview Generates a concise summary of movie reviews and user comments.
 *
 * - generateConciseMovieSummary - A function that generates a concise summary of movie reviews and user comments.
 * - GenerateConciseMovieSummaryInput - The input type for the generateConciseMovieSummary function.
 * - GenerateConciseMovieSummaryOutput - The return type for the generateConciseMovieSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateConciseMovieSummaryInputSchema = z.object({
  reviews: z.array(z.string()).describe('An array of movie review texts.'),
  comments: z.array(z.string()).describe('An array of user comment texts.'),
});
export type GenerateConciseMovieSummaryInput = z.infer<
  typeof GenerateConciseMovieSummaryInputSchema
>;

const GenerateConciseMovieSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the movie reviews and user comments.'),
});
export type GenerateConciseMovieSummaryOutput = z.infer<
  typeof GenerateConciseMovieSummaryOutputSchema
>;

export async function generateConciseMovieSummary(
  input: GenerateConciseMovieSummaryInput
): Promise<GenerateConciseMovieSummaryOutput> {
  return generateConciseMovieSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateConciseMovieSummaryPrompt',
  input: {schema: GenerateConciseMovieSummaryInputSchema},
  output: {schema: GenerateConciseMovieSummaryOutputSchema},
  prompt: `You are an AI expert in summarization.

  Your task is to generate a concise summary of movie reviews and user comments.
  The summary should capture the general sentiment and key opinions about the movie.

  Reviews: {{{reviews}}}
  Comments: {{{comments}}}

  Concise Summary: `,
});

const generateConciseMovieSummaryFlow = ai.defineFlow(
  {
    name: 'generateConciseMovieSummaryFlow',
    inputSchema: GenerateConciseMovieSummaryInputSchema,
    outputSchema: GenerateConciseMovieSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
