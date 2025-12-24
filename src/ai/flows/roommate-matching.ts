'use server';

/**
 * @fileOverview A roommate matching AI agent.
 *
 * - roommateMatch - A function that handles the roommate matching process.
 * - RoommateMatchInput - The input type for the roommateMatch function.
 * - RoommateMatchOutput - The return type for the roommateMatch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RoommateMatchInputSchema = z.object({
  budget: z.string().describe('The student\'s budget range.'),
  lifestyle: z.string().describe('The student\'s lifestyle preferences (e.g., quiet, social).'),
  preferences: z.string().describe('The student\'s other preferences for a roommate.'),
  gender: z.string().describe('The student\'s gender identity.'),
  location: z.string().describe('The student\'s preferred location.'),
});
export type RoommateMatchInput = z.infer<typeof RoommateMatchInputSchema>;

const RoommateMatchOutputSchema = z.object({
  matches: z.array(
    z.object({
      name: z.string().describe('The name of the potential roommate.'),
      profile: z.string().describe('A short profile of the potential roommate.'),
      compatibilityScore: z.number().describe('A score indicating how compatible the two students are (0-100).'),
    })
  ).describe('A list of potential roommates.'),
});
export type RoommateMatchOutput = z.infer<typeof RoommateMatchOutputSchema>;

export async function roommateMatch(input: RoommateMatchInput): Promise<RoommateMatchOutput> {
  return roommateMatchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'roommateMatchPrompt',
  input: {schema: RoommateMatchInputSchema},
  output: {schema: RoommateMatchOutputSchema},
  prompt: `You are an AI roommate matching service. A student will provide you with their budget, lifestyle, preferences, gender identity, and preferred location.

You will return a list of potential roommates, with a short profile of each, and a compatibility score (0-100).

Student Budget: {{{budget}}}
Student Lifestyle: {{{lifestyle}}}
Student Preferences: {{{preferences}}}
Student Gender: {{{gender}}}
Student Location: {{{location}}}

Return the results as a JSON array of matches.  Each match should include the name, profile and compatibilityScore.
`,
});

const roommateMatchFlow = ai.defineFlow(
  {
    name: 'roommateMatchFlow',
    inputSchema: RoommateMatchInputSchema,
    outputSchema: RoommateMatchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
