'use server';

import { analyzeArticleForFakeNews, type AnalyzeArticleOutput } from '@/ai/flows/analyze-article-for-fake-news';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';

// --- Authentication Actions ---

export async function loginAction() {
  // In a real app, you'd validate user credentials here
  cookies().set('session', 'true', { 
    httpOnly: true, 
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7 // One week
  });
  redirect('/analyzer');
}

export async function logoutAction() {
  cookies().delete('session');
  redirect('/login');
}

const SignUpFormSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters."),
  lastName: z.string().min(2, "Last name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  country: z.string().min(1, "Please select a country."),
  password: z.string().min(8, "Password must be at least 8 characters long."),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords do not match.",
  path: ["confirmPassword"],
});

export type SignUpState = {
  error?: string | null;
  success?: boolean;
  timestamp?: number;
}

export async function signupAction(prevState: SignUpState, formData: FormData) {
  const validatedFields = SignUpFormSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      error: Object.entries(validatedFields.error.flatten().fieldErrors).map(([key, value]) => `${key}: ${value}`).join(', '),
      timestamp: Date.now(),
    };
  }

  // Placeholder for actual signup logic (e.g., Firebase Auth)
  console.log("Signup data:", validatedFields.data);

  // For now, we'll just return a success message
  // In a real app, you would redirect after successful signup
  // redirect('/analyzer');
  
  return { success: true, timestamp: Date.now() };
}


// --- Article Analysis Action ---

const FormSchema = z.object({
  articleContent: z.string({
    required_error: "Article content is required.",
  }).min(200, "Article content must be at least 200 characters long to provide an accurate analysis."),
});

export type AnalysisState = {
  result?: AnalyzeArticleOutput | null;
  error?: string | null;
  timestamp?: number;
};

export async function analyzeArticleAction(prevState: AnalysisState, formData: FormData): Promise<AnalysisState> {
  const validatedFields = FormSchema.safeParse({
    articleContent: formData.get('articleContent'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.articleContent?.join(', '),
      timestamp: Date.now(),
    };
  }

  try {
    const result = await analyzeArticleForFakeNews({ articleContent: validatedFields.data.articleContent });
    return { result, timestamp: Date.now() };
  } catch (e) {
    console.error(e);
    return { 
      error: 'An unexpected error occurred during analysis. Please try again later.',
      timestamp: Date.now(),
    };
  }
}
