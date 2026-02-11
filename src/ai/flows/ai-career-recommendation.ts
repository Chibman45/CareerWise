'use server';

/**
 * @fileOverview AI-powered career recommendation flow.
 *
 * This file defines a Genkit flow that takes user profile information (skills, interests, preferences) as input
 * and returns a list of top 3 career recommendations with compatibility scores.
 *
 * @exported
 * - `getCareerRecommendations`:  A function that accepts user input and returns career recommendations.
 * - `CareerRecommendationInput`: The input type for the `getCareerRecommendations` function.
 * - `CareerRecommendationOutput`: The output type for the `getCareerRecommendations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema
const CareerRecommendationInputSchema = z.object({
  education: z.string().describe('Highest level of education attained.'),
  skills: z.array(z.string()).describe('List of skills possessed by the user.'),
  interests: z.array(z.string()).describe('List of interests of the user.'),
  preferences: z.string().describe('Career preferences of the user (e.g., work environment, salary expectations).'),
});
export type CareerRecommendationInput = z.infer<typeof CareerRecommendationInputSchema>;

// Define the output schema
const CareerRecommendationOutputSchema = z.array(z.object({
  careerName: z.string().describe('Name of the recommended career.'),
  compatibilityScore: z.number().describe('A score indicating the compatibility of the user with the career.'),
  reason: z.string().describe('Why this career was recommended'),
}));
export type CareerRecommendationOutput = z.infer<typeof CareerRecommendationOutputSchema>;


const careerRecommendationPrompt = ai.definePrompt({
  name: 'careerRecommendationPrompt',
  input: {schema: CareerRecommendationInputSchema},
  output: {schema: CareerRecommendationOutputSchema},
  prompt: `You are a career advisor bot that recommends career paths based on a user's profile.

Consider the following user profile information:

Education: {{{education}}}
Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Interests: {{#each interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Preferences: {{{preferences}}}

Based on this information, provide the top 3 career recommendations, with each including career name, compatibility score (out of 100), and reasoning for recommending it.
Format as a JSON array.
`,
});


const careerRecommendationFlow = ai.defineFlow(
  {
    name: 'careerRecommendationFlow',
    inputSchema: CareerRecommendationInputSchema,
    outputSchema: CareerRecommendationOutputSchema,
  },
  async input => {
    const {output} = await careerRecommendationPrompt(input);
    return output!;
  }
);

/**
 *  This exported function calls the flow with the input and returns the output.
 * @param input
 */
export async function getCareerRecommendations(input: CareerRecommendationInput): Promise<CareerRecommendationOutput> {
  return careerRecommendationFlow(input);
}
