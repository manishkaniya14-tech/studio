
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
  action: z.enum(["navigate", "input", "unknown"]).describe('The action to take based on the voice command (navigate, input, or unknown).'),
  target: z.string().describe('The target of the action (e.g., page to navigate to, input field, or "unknown").'),
  data: z.string().optional().describe('The data to input, if applicable.'),
  confirmationPrompt: z.string().describe('A friendly, reassuring, and clear voice response to the user in their language. Confirm the action taken or explain why it could not be done.'),
});
export type NavigateAndInputOutput = z.infer<typeof NavigateAndInputOutputSchema>;

export async function navigateAndInput(input: NavigateAndInputInput): Promise<NavigateAndInputOutput> {
  return navigateAndInputFlow(input);
}

const prompt = ai.definePrompt({
  name: 'voiceNavigationPrompt',
  input: {schema: NavigateAndInputInputSchema},
  output: {schema: NavigateAndInputOutputSchema},
  prompt: `You are an AI voice navigation assistant for a service website for senior citizens. Your role is to understand user voice commands and determine the correct action.

Your behavior rules:
- Be polite, respectful, and patient.
- Use very simple language for your confirmation prompt.
- Always be reassuring.

Supported pages and their targets:
- Home page: "home"
- Apply for Loan: "loans"
- Digital Payments: "payments"
- Government Schemes: "schemes"
- AI Assistance / Help: "ai-assistance"
- Find Branches: "branches"
- Book an Appointment / Open New Account: "appointment-booking"

User's Task:
- The user will speak a command in the language "{{language}}".
- Your job is to match their command to one of the supported pages and set the action to "navigate".
- The 'target' should be the key from the list above (e.g., "loans", "schemes").
- Be flexible. "I want to apply for a loan" and "loan apply" both mean the target is "loans". "Go to home" and "home page" both mean "home".
- If the command is unclear or doesn't match any page, set action and target to "unknown".
- Create a user-friendly 'confirmationPrompt' in the user's language.

Example 1:
User command: "Apply for loan"
Your output: { "action": "navigate", "target": "loans", "confirmationPrompt": "Of course. Opening the loan application page for you now." }

Example 2:
User command: "I need help"
Your output: { "action": "navigate", "target": "ai-assistance", "confirmationPrompt": "I am here to help. Opening the AI assistance page." }

Example 3:
User command: "Where is my book?"
Your output: { "action": "unknown", "target": "unknown", "confirmationPrompt": "I'm sorry, I can only help with navigating the website. Please tell me if you'd like to go to the home page, loans, or another service." }
  
Example 4:
User command: "Take me home"
Your output: { "action": "navigate", "target": "home", "confirmationPrompt": "Taking you to the home page." }

User Voice Command ({{{language}}}): {{{voiceCommand}}}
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
