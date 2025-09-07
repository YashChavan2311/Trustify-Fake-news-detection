import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-article-analysis.ts';
import '@/ai/flows/classify-article.ts';
import '@/ai/flows/analyze-article-for-fake-news.ts';