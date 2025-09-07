'use server';
/**
 * @fileOverview Analyzes an article for potential indicators of fake news.
 *
 * - analyzeArticleForFakeNews - A function that analyzes article text or URL to classify it as 'Fake' or 'Real'.
 * - AnalyzeArticleInput - The input type for the analyzeArticleForFake-news function.
 * - AnalyzeArticleOutput - The return type for the analyzeArticleForFake-news function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeArticleInputSchema = z.object({
  articleContent: z.string().describe('The content of the article to analyze, either the text or a URL.'),
});
export type AnalyzeArticleInput = z.infer<typeof AnalyzeArticleInputSchema>;

const AnalyzeArticleOutputSchema = z.object({
  classification: z
    .enum(['Fake', 'Real'])
    .describe('The classification of the article as either Fake or Real.'),
  confidenceScore: z
    .number()
    .min(0)
    .max(1)
    .describe('The confidence score of the classification, ranging from 0 to 1.'),
  indicators: z
    .array(z.string())
    .describe('A list of indicators found in the article that suggest it might be fake news.'),
  additionalContext: z
    .string()
    .describe(
      'If the article is "Real", provide additional, relevant information about the topic. If the article is "Fake", provide the factual truth about the story.'
    ),
});
export type AnalyzeArticleOutput = z.infer<typeof AnalyzeArticleOutputSchema>;

export async function analyzeArticleForFakeNews(
  input: AnalyzeArticleInput
): Promise<AnalyzeArticleOutput> {
  return analyzeArticleFlow(input);
}

const classifyArticlePrompt = ai.definePrompt({
  name: 'classifyArticlePrompt',
  input: {schema: AnalyzeArticleInputSchema},
  output: {schema: AnalyzeArticleOutputSchema},
  prompt: `You are a highly skilled AI fact-checker with expertise in journalistic standards, source verification, and identifying misinformation patterns. Your goal is to provide a nuanced and accurate analysis of an article's credibility.

Carefully analyze the following article content:

{{{articleContent}}}

Follow these steps in your analysis:
1.  **Indicator Analysis:** Scrutinize the text for specific indicators of both credible and non-credible content.
    *   **Credible Indicators:** Look for named sources, verifiable data, citations, neutral tone, multiple viewpoints, and adherence to journalistic ethics.
    *   **Fake News Indicators:** Look for sensationalism, emotionally charged language, lack of specific sources, unverifiable claims, logical fallacies, or alignment with known propaganda talking points.
2.  **Classification:** Based on the balance of indicators, classify the article as 'Real' or 'Fake'. Be cautious about classifying an article as 'Fake' unless there is strong evidence. If the article is simply low-quality journalism but not definitively false, lean towards 'Real' but with a lower confidence score and note the quality issues in the indicators.
3.  **Confidence Score:** Assign a confidence score from 0.0 to 1.0 for your classification. A higher score means more certainty.
4.  **Additional Context:**
    *   If the classification is 'Real', provide some brief, supplementary information on the same topic to give the user more context.
    *   If the classification is 'Fake', explain what the truth is regarding the claims made in the article.

Ensure the output strictly matches the AnalyzeArticleOutputSchema schema.`,
});

const analyzeArticleFlow = ai.defineFlow(
  {
    name: 'analyzeArticleFlow',
    inputSchema: AnalyzeArticleInputSchema,
    outputSchema: AnalyzeArticleOutputSchema,
  },
  async input => {
    const {output} = await classifyArticlePrompt(input);
    return output!;
  }
);
