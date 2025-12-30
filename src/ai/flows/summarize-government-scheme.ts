'use server';

/**
 * @fileOverview Summarizes government schemes using AI.
 *
 * - summarizeGovernmentScheme - A function that summarizes the given government scheme.
 * - SummarizeGovernmentSchemeInput - The input type for the summarizeGovernmentScheme function.
 * - SummarizeGovernmentSchemeOutput - The return type for the summarizeGovernmentScheme function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeGovernmentSchemeInputSchema = z.object({
  schemeDetails: z
    .string()
    .describe('The detailed description of the government scheme.'),
});
export type SummarizeGovernmentSchemeInput = z.infer<
  typeof SummarizeGovernmentSchemeInputSchema
>;

const SummarizeGovernmentSchemeOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the government scheme.'),
});
export type SummarizeGovernmentSchemeOutput = z.infer<
  typeof SummarizeGovernmentSchemeOutputSchema
>;

export async function summarizeGovernmentScheme(
  input: SummarizeGovernmentSchemeInput
): Promise<SummarizeGovernmentSchemeOutput> {
  return summarizeGovernmentSchemeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeGovernmentSchemePrompt',
  input: {schema: SummarizeGovernmentSchemeInputSchema},
  output: {schema: SummarizeGovernmentSchemeOutputSchema},
  prompt: `You are an AI assistant that summarizes government schemes for senior citizens to easily understand.

  Summarize the following government scheme details:
  {{schemeDetails}}`,
});

const summarizeGovernmentSchemeFlow = ai.defineFlow(
  {
    name: 'summarizeGovernmentSchemeFlow',
    inputSchema: SummarizeGovernmentSchemeInputSchema,
    outputSchema: SummarizeGovernmentSchemeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
