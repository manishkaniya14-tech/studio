
'use server';

/**
 * @fileOverview Implements voice navigation and data input using Genkit for multilingual support.
 *
 * - navigateAndInput - A function that processes voice commands for navigation and input.
 * - NavigateAndInputInput - The input type for the navigateAndInput function.
 * - NavigateAndInputOutput - The return type for the navigateAndInput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NavigateAndInputInputSchema = z.object({
  language: z.enum(['en', 'hi', 'kn', 'tulu']).describe('The language of the voice command (en, hi, kn, tulu).'),
  voiceCommand: z.string().describe('The voice command to process.'),
});
export type NavigateAndInputInput = z.infer<typeof NavigateAndInputInputSchema>;

const NavigateAndInputOutputSchema = z.object({
  action: z.string().describe('The action to take based on the voice command (e.g., navigate, input).'),
  target: z.string().describe('The target of the action (e.g., page to navigate to, input field).'),
  data: z.string().optional().describe('The data to input, if applicable.'),
  confirmationPrompt: z.string().describe('A prompt to confirm the action with the user in their language.'),
});
export type NavigateAndInputOutput = z.infer<typeof NavigateAndInputOutputSchema>;

export async function navigateAndInput(input: NavigateAndInputInput): Promise<NavigateAndInputOutput> {
  return navigateAndInputFlow(input);
}

const prompt = ai.definePrompt({
  name: 'voiceNavigationPrompt',
  input: {schema: NavigateAndInputInputSchema},
  output: {schema: NavigateAndInputOutputSchema},
  prompt: `You are a multilingual voice assistant that helps users navigate a web application using voice commands.

The user will provide a voice command in one of the following languages: English (en), Hindi (hi), Kannada (kn), or Tulu (tulu).

You must determine the user's intent and extract the necessary information to perform the action.

Based on the voice command, determine the appropriate action, target, and data (if any).

Respond with a JSON object in the following format:
{
  "action": "The action to take (e.g., navigate, input)",
  "target": "The target of the action (e.g., page to navigate to, input field)",
  "data": "The data to input, if applicable",
  "confirmationPrompt": "A prompt to confirm the action with the user in their language."
}

Voice Command ({{{language}}}): {{{voiceCommand}}}
`,
});

const navigateAndInputFlow = ai.defineFlow(
  {
    name: 'navigateAndInputFlow',
    inputSchema: NavigateAndInputInputSchema,
    outputSchema: NavigateAndInputOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
