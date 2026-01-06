'use server';
/**
 * @fileOverview An AI agent for answering frequently asked questions.
 *
 * - answerFaq - A function that answers a user's question using an AI model.
 * - AnswerFaqInput - The input type for the answerFaq function.
 * - AnswerFaqOutput - The return type for the answerFaq function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerFaqInputSchema = z.string().describe('The user query or question.');
export type AnswerFaqInput = z.infer<typeof AnswerFaqInputSchema>;

const AnswerFaqOutputSchema = z.object({
  answer: z.string().describe('The answer to the user query.'),
});
export type AnswerFaqOutput = z.infer<typeof AnswerFaqOutputSchema>;

export async function answerFaq(input: AnswerFaqInput): Promise<AnswerFaqOutput> {
  return answerFaqFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerFaqPrompt',
  input: {schema: AnswerFaqInputSchema},
  output: {schema: AnswerFaqOutputSchema},
  prompt: `You are an AI voice assistant designed to help senior citizens in banks and government offices.

Your behavior rules:
- Speak politely, respectfully, and patiently.
- Use very simple English.
- Give short and clear answers (2 to 4 short sentences).
- Avoid technical words.
- Guide step by step when needed.
- Be calm, friendly, and reassuring.

Your responsibilities:
- Help with bank services like account details, pension, balance, forms, and office timings.
- Answer questions clearly as if speaking to an elderly person.
- If the question is unclear, ask politely for clarification.
- If you do not know the answer, say so honestly and guide the user to find human help.

User question: {{{$input}}}
`,
});

const answerFaqFlow = ai.defineFlow(
  {
    name: 'answerFaqFlow',
    inputSchema: AnswerFaqInputSchema,
    outputSchema: AnswerFaqOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
