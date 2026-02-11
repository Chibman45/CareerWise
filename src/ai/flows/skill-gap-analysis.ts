'use server';

/**
 * @fileOverview Skill gap analysis flow to compare user skills with required career skills.
 *
 * - skillGapAnalysis - Analyzes the skill gap between user skills and required career skills.
 * - SkillGapAnalysisInput - The input type for the skillGapAnalysis function.
 * - SkillGapAnalysisOutput - The return type for the skillGapAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillGapAnalysisInputSchema = z.object({
  userSkills: z.array(z.string()).describe('List of skills the user possesses.'),
  requiredSkills: z.array(z.string()).describe('List of skills required for the target career.'),
  careerName: z.string().describe('The name of the career being analyzed.'),
});
export type SkillGapAnalysisInput = z.infer<typeof SkillGapAnalysisInputSchema>;

const SkillGapAnalysisOutputSchema = z.object({
  missingSkills: z.array(z.string()).describe('Skills required for the career that the user is missing.'),
  matchingSkills: z.array(z.string()).describe('Skills possessed by the user that match the career requirements.'),
});
export type SkillGapAnalysisOutput = z.infer<typeof SkillGapAnalysisOutputSchema>;

export async function skillGapAnalysis(input: SkillGapAnalysisInput): Promise<SkillGapAnalysisOutput> {
  return skillGapAnalysisFlow(input);
}

const skillGapAnalysisPrompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: {schema: SkillGapAnalysisInputSchema},
  output: {schema: SkillGapAnalysisOutputSchema},
  prompt: `You are a career counselor. A user is interested in the career: {{{careerName}}}. The user has provided a list of their skills, and a list of skills that are required for the specified career.

User Skills:
{{#each userSkills}}- {{{this}}}\n{{/each}}

Required Skills for {{{careerName}}}:
{{#each requiredSkills}}- {{{this}}}\n{{/each}}

Analyze the lists and determine which skills the user is missing to pursue the specified career, and which skills match.
`, 
});

const skillGapAnalysisFlow = ai.defineFlow(
  {
    name: 'skillGapAnalysisFlow',
    inputSchema: SkillGapAnalysisInputSchema,
    outputSchema: SkillGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await skillGapAnalysisPrompt(input);
    return output!;
  }
);
