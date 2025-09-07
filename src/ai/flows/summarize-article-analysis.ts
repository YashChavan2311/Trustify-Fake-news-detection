// Summarize the analysis results of an article to highlight key indicators of potential fake news.

'use server';

/**
 * @fileOverview Summarizes the analysis results of an article.
 *
 * - summarizeArticleAnalysis - A function that summarizes the article analysis results.
 * - SummarizeArticleAnalysisInput - The input type for the summarizeArticleAnalysis function.
 * - SummarizeArticleAnalysisOutput - The return type for the summarizeArticleAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeArticleAnalysisInputSchema = z.object({
  classification: z
    .string()
    .describe('The classification result of the article (Fake or Real).'),
  confidenceScore: z.number().describe('The confidence score of the classification.'),
  indicators: z
    .array(z.string())
    .describe('A list of indicators found in the article analysis.'),
});
export type SummarizeArticleAnalysisInput = z.infer<
  typeof SummarizeArticleAnalysisInputSchema
>;

const SummarizeArticleAnalysisOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the analysis results.'),
});
export type SummarizeArticleAnalysisOutput = z.infer<
  typeof SummarizeArticleAnalysisOutputSchema
>;

export async function summarizeArticleAnalysis(
  input: SummarizeArticleAnalysisInput
): Promise<SummarizeArticleAnalysisOutput> {
  return summarizeArticleAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeArticleAnalysisPrompt',
  input: {schema: SummarizeArticleAnalysisInputSchema},
  output: {schema: SummarizeArticleAnalysisOutputSchema},
  prompt: `You are an expert in identifying fake news. Based on the analysis of an article, you will provide a concise summary of the findings.

Classification: {{{classification}}}
Confidence Score: {{{confidenceScore}}}
Indicators: {{#if indicators.length}}{{#each indicators}}- {{{this}}}\n{{/each}}{{else}}No indicators found.{{/if}}

Summarize the analysis results, highlighting the key indicators of potential fake news found in the article. Focus on explaining the reasoning behind the classification in a way that is easy to understand for a general audience.
`,
});

const summarizeArticleAnalysisFlow = ai.defineFlow(
  {
    name: 'summarizeArticleAnalysisFlow',
    inputSchema: SummarizeArticleAnalysisInputSchema,
    outputSchema: SummarizeArticleAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      return { summary: "Could not generate a summary." };
    }
    return output;
  }
);
