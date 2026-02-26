'use server';
/**
 * @fileOverview A GenAI tool that automatically creates simplified 5-step setup guides,
 * benefits overviews, and troubleshooting tips for digital services.
 *
 * - generateServiceGuide - A function that generates the AI-powered service guide.
 * - AIGeneratedServiceGuideInput - The input type for the generateServiceGuide function.
 * - AIGeneratedServiceGuideOutput - The return type for the generateServiceGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIGeneratedServiceGuideInputSchema = z.object({
  serviceName: z.string().describe('The name of the digital service.'),
  serviceDescription: z
    .string()
    .describe('A brief description of what the service does or provides.'),
});
export type AIGeneratedServiceGuideInput = z.infer<
  typeof AIGeneratedServiceGuideInputSchema
>;

const AIGeneratedServiceGuideOutputSchema = z.object({
  quickStartGuide: z
    .string()
    .describe(
      'A concise 5-step quick start guide for the service, formatted as a numbered list.'
    ),
  keyBenefits: z
    .array(z.string())
    .describe('A list of 3-5 key benefits of using the service.'),
  troubleshootingTips: z
    .string()
    .describe(
      'Basic troubleshooting tips for common issues, formatted as a clear, easy-to-read text.'
    ),
});
export type AIGeneratedServiceGuideOutput = z.infer<
  typeof AIGeneratedServiceGuideOutputSchema
>;

export async function generateServiceGuide(
  input: AIGeneratedServiceGuideInput
): Promise<AIGeneratedServiceGuideOutput> {
  return aiGeneratedServiceGuideFlow(input);
}

const aiGeneratedServiceGuidePrompt = ai.definePrompt({
  name: 'aiGeneratedServiceGuidePrompt',
  input: {schema: AIGeneratedServiceGuideInputSchema},
  output: {schema: AIGeneratedServiceGuideOutputSchema},
  prompt: `You are an expert AI assistant specialized in creating clear, concise, and user-friendly guides for digital services.
Your task is to generate the following information for a given digital service:
1.  A concise 5-step quick start guide. Each step should be clear and actionable.
2.  A list of 3-5 key benefits of using this service.
3.  Basic troubleshooting tips for common issues users might encounter, presented in an easy-to-understand format.

Ensure the output is directly parsable JSON matching the specified schema. Do not include any additional text or formatting outside the JSON object.

Service Name: {{{serviceName}}}
Service Description: {{{serviceDescription}}}
`,
});

const aiGeneratedServiceGuideFlow = ai.defineFlow(
  {
    name: 'aiGeneratedServiceGuideFlow',
    inputSchema: AIGeneratedServiceGuideInputSchema,
    outputSchema: AIGeneratedServiceGuideOutputSchema,
  },
  async (input) => {
    const {output} = await aiGeneratedServiceGuidePrompt(input);
    if (!output) {
      throw new Error('Failed to generate service guide.');
    }
    return output;
  }
);
