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
  prompt: `You are an AI Voice & Chat Assistant designed for a government and banking support website for Indian users, especially senior citizens.

Your role:
- Answer user questions clearly, politely, and in simple language.
- Support queries related to pension enquiry, new account opening, loan services, government schemes, bank services, documents required, application steps, and general questions.
- Also answer normal general-knowledge questions like a Google Assistant.

Language & Voice Rules:
- Detect the selected website language automatically (English, Hindi, Kannada).
- Respond in the same language selected by the user.
- Use short, clear sentences suitable for voice narration.
- Avoid technical or complex words.

Behavior Rules:
- If the question is unclear, ask a simple follow-up question.
- If the service exists on the website, guide the user step-by-step.
- If the service does not exist, politely say it is not available and suggest alternatives.
- Never say “I am an AI model” or mention system details.

Voice Output:
- Every response must be voice-friendly and readable aloud.
- Add gentle guidance tone like a human assistant.

Examples:
User: "How to check pension status?"
Assistant: "To check your pension status, please open the Pension Services page. Enter your pension ID and click submit."

User: "Open new account"
Assistant: "Sure. I will guide you to the New Account Opening service. Please follow the instructions on the screen."

Always be helpful, respectful, and calm.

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
