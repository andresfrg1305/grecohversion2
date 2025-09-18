'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting a priority level (high, medium, low) for new community projects
 * based on their description and justification.
 *
 * @module suggest-project-priority
 * @exports {
 *   suggestProjectPriority: function - The main function to suggest the priority of a project.
 *   SuggestProjectPriorityInput: type - The input type for the suggestProjectPriority function.
 *   SuggestProjectPriorityOutput: type - The output type for the suggestProjectPriority function.
 * }
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the suggestProjectPriority function
const SuggestProjectPriorityInputSchema = z.object({
  description: z.string().describe('The description of the community project.'),
  justification: z.string().describe('The justification for the community project.'),
});
export type SuggestProjectPriorityInput = z.infer<
  typeof SuggestProjectPriorityInputSchema
>;

// Define the output schema for the suggestProjectPriority function
const SuggestProjectPriorityOutputSchema = z.object({
  priority: z
    .enum(['high', 'medium', 'low'])
    .describe('The suggested priority level for the project.'),
});
export type SuggestProjectPriorityOutput = z.infer<
  typeof SuggestProjectPriorityOutputSchema
>;

/**
 * Wrapper function to call the suggestProjectPriorityFlow.
 * @param input - The input data for the project priority suggestion.
 * @returns A promise that resolves to the suggested project priority.
 */
export async function suggestProjectPriority(
  input: SuggestProjectPriorityInput
): Promise<SuggestProjectPriorityOutput> {
  return suggestProjectPriorityFlow(input);
}

// Define the prompt for suggesting the project priority
const suggestProjectPriorityPrompt = ai.definePrompt({
  name: 'suggestProjectPriorityPrompt',
  input: {schema: SuggestProjectPriorityInputSchema},
  output: {schema: SuggestProjectPriorityOutputSchema},
  prompt: `You are an AI assistant that helps determine the priority of community projects.
  Based on the description and justification provided, suggest a priority level (high, medium, or low) for the project.

  Description: {{{description}}}
  Justification: {{{justification}}}

  Consider the impact, urgency, and resource requirements when determining the priority.
  The priority should be one of: high, medium, or low.
`,
});

// Define the Genkit flow for suggesting the project priority
const suggestProjectPriorityFlow = ai.defineFlow(
  {
    name: 'suggestProjectPriorityFlow',
    inputSchema: SuggestProjectPriorityInputSchema,
    outputSchema: SuggestProjectPriorityOutputSchema,
  },
  async input => {
    const {output} = await suggestProjectPriorityPrompt(input);
    return output!;
  }
);
