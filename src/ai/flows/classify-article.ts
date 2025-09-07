'use server';

/**
 * @fileOverview Classifies an article as either 'Fake' or 'Real' and provides a confidence score.
 *
 * - classifyArticle - A function that classifies the article.
 * - ClassifyArticleInput - The input type for the classifyArticle function.
 * - ClassifyArticleOutput - The return type for the classifyArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyArticleInputSchema = z.object({
  articleContent: z.string().describe('The content of the article to classify.'),
});

export type ClassifyArticleInput = z.infer<typeof ClassifyArticleInputSchema>;

const ClassifyArticleOutputSchema = z.object({
  classification: z.enum(['Fake', 'Real']).describe('The classification of the article.'),
  confidenceScore: z.number().describe('The confidence score of the classification (0-1).'),
  indicators: z.array(z.string()).describe('Identified indicators of the classification.'),
});

export type ClassifyArticleOutput = z.infer<typeof ClassifyArticleOutputSchema>;

export async function classifyArticle(input: ClassifyArticleInput): Promise<ClassifyArticleOutput> {
  return classifyArticleFlow(input);
}

const classifyArticlePrompt = ai.definePrompt({
  name: 'classifyArticlePrompt',
  input: {schema: ClassifyArticleInputSchema},
  output: {schema: ClassifyArticleOutputSchema},
  prompt: `You are an expert fact checker.

  Analyze the following article content and classify it as either 'Fake' or 'Real'.
  Provide a confidence score (0-1) indicating the certainty of your classification.
  Identify any indicators that support your classification (e.g., sensational tone, lack of citations, keyword overlap with known fake news sources).

  Article Content: {{{articleContent}}}

  Respond in the following JSON format:
  {
    "classification": "Fake" | "Real",
    "confidenceScore": number,
    "indicators": string[]
  }`,
});

const classifyArticleFlow = ai.defineFlow({
    name: 'classifyArticleFlow',
    inputSchema: ClassifyArticleInputSchema,
    outputSchema: ClassifyArticleOutputSchema,
  },
  async input => {
    const {output} = await classifyArticlePrompt(input);
    return output!;
  }
);
