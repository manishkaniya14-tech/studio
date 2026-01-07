'use server';
/**
 * @fileOverview Converts speech to text using a Genkit flow.
 *
 * - speechToText - A function that takes audio and returns the transcribed text.
 * - SpeechToTextInput - The input type for the speechToText function.
 * - SpeechToTextOutput - The return type for the speechToText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SpeechToTextInputSchema = z.object({
    audio: z.string().describe('The base64 encoded audio data URI to convert to text.'),
});
export type SpeechToTextInput = z.infer<typeof SpeechToTextInputSchema>;

const SpeechToTextOutputSchema = z.string().describe('The transcribed text.');
export type SpeechToTextOutput = z.infer<typeof SpeechToTextOutputSchema>;


export async function speechToText(input: SpeechToTextInput): Promise<SpeechToTextOutput> {
    return speechToTextFlow(input);
}

const speechToTextFlow = ai.defineFlow(
    {
        name: 'speechToTextFlow',
        inputSchema: SpeechToTextInputSchema,
        outputSchema: SpeechToTextOutputSchema,
    },
    async ({ audio }) => {
        const { text } = await ai.generate({
            model: 'googleai/gemini-2.5-flash',
            prompt: [{
                media: {
                    url: audio,
                    contentType: 'audio/webm',
                }
            }, {
                text: "Transcribe the provided audio. Respond only with the transcribed text and nothing else."
            }]
        });

        return text;
    }
);
