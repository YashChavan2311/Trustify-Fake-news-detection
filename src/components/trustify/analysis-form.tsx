'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeArticleAction, type AnalysisState } from '@/app/actions';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Textarea } from '../ui/textarea';
import { useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Bot, Check, Loader2, Send } from 'lucide-react';
import AnalysisResults from './analysis-results';

const initialState: AnalysisState = {
  result: null,
  error: null,
  timestamp: Date.now(),
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto shadow-primary/20 shadow-lg">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Send className="mr-2 h-4 w-4" />
          Check Article
        </>
      )}
    </Button>
  );
}

export default function AnalysisForm() {
  const [state, formAction] = useActionState(analyzeArticleAction, initialState);
  const [showResult, setShowResult] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  useEffect(() => {
    if (state.error) {
      setShowResult(false);
    } else if (state.result) {
      toast({
        title: 'Analysis Complete',
        description: 'The article has been successfully analyzed.',
        action: (
          <div className='p-1 bg-green-500 rounded-full'>
            <Check className="h-4 w-4 text-white" />
          </div>
        ),
      });
      setShowResult(true);
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <div className='space-y-8'>
      <Card className="shadow-2xl border-primary/20 bg-secondary/30">
        <form action={formAction} ref={formRef}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Bot />
              AI Analyzer
            </CardTitle>
            <CardDescription>
              Paste the full content of an article below. Our AI will analyze it for common indicators of fake news.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              name="articleContent"
              placeholder="Start by pasting the article content here. For best results, use content that is at least 200 characters long."
              className="min-h-[200px] text-base bg-background/50 focus:bg-background"
              required
            />
             {state.error && <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>}
          </CardContent>
          <CardFooter className="flex flex-col sm:flex-row items-center justify-between gap-4">
             <p className="text-xs text-muted-foreground text-center sm:text-left">
              Results are AI-generated and should be used as a guide, not a definitive judgment.
            </p>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>
      
      {showResult && state.result && (
         <div key={state.timestamp} className="animate-in fade-in-0 slide-in-from-bottom-10 duration-500">
            <AnalysisResults result={state.result} />
        </div>
      )}
    </div>
  );
}
