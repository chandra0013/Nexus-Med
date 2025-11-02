'use server';
/**
 * @fileOverview Finds the most affordable options for a given medication.
 *
 * - medicationAffordabilityFinder - A function that searches for cost-saving options.
 * - MedicationAffordabilityFinderInput - The input type for the function.
 * - MedicationAffordabilityFinderOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MedicationAffordabilityFinderInputSchema = z.object({
  medication: z.string().describe('The name of the medication.'),
  dosage: z.string().optional().describe('The dosage of the medication.'),
});
export type MedicationAffordabilityFinderInput = z.infer<
  typeof MedicationAffordabilityFinderInputSchema
>;

const MedicationAffordabilityFinderOutputSchema = z.object({
  results: z.array(
    z.object({
      pharmacy: z.string().describe('The name of the pharmacy or provider.'),
      distance: z.string().optional().describe('The distance if it is a local pharmacy.'),
      price: z.string().describe('The price for the brand name medication.'),
      genericAlternative: z.object({
        name: z.string(),
        price: z.string(),
      }).optional().describe('Information about a cheaper, generic alternative.'),
      coupon: z.string().optional().describe('Any available coupon or discount.'),
    })
  ).describe('A list of savings opportunities for the medication.'),
});
export type MedicationAffordabilityFinderOutput = z.infer<
  typeof MedicationAffordabilityFinderOutputSchema
>;

export async function medicationAffordabilityFinder(
  input: MedicationAffordabilityFinderInput
): Promise<MedicationAffordabilityFinderOutput> {
  return medicationAffordabilityFinderFlow(input);
}

const prompt = ai.definePrompt({
  name: 'medicationAffordabilityFinderPrompt',
  input: { schema: MedicationAffordabilityFinderInputSchema },
  output: { schema: MedicationAffordabilityFinderOutputSchema },
  prompt: `You are an AI assistant that finds the most affordable options for medications.
  For the medication "{{medication}}" (dosage: {{dosage}}), search for prices across local pharmacies, online pharmacies, and find generic alternatives.
  Also, find any relevant coupons or patient assistance programs.
  Return a structured list of the best options.`,
});

const medicationAffordabilityFinderFlow = ai.defineFlow(
  {
    name: 'medicationAffordabilityFinderFlow',
    inputSchema: MedicationAffordabilityFinderInputSchema,
    outputSchema: MedicationAffordabilityFinderOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
