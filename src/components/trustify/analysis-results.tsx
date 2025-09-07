'use client';
import type { AnalyzeArticleOutput } from "@/ai/flows/analyze-article-for-fake-news";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { AlertTriangle, CheckCircle2, Flame, Scale, FileText, Info, Bot, Newspaper } from 'lucide-react';
import { cn } from "@/lib/utils";
import { summarizeArticleAnalysis } from "@/ai/flows/summarize-article-analysis";
import { useEffect, useState } from "react";
import { Skeleton } from "../ui/skeleton";

type AnalysisResultsProps = {
  result: AnalyzeArticleOutput;
};

const indicatorIcons: { [key: string]: React.ElementType } = {
  "sensational tone": Flame,
  "emotional language": Flame,
  "lack of citations": FileText,
  "contradicts established facts": Scale,
  "default": Info,
};

const ResultHeader = ({ classification, confidenceScore }: { classification: 'Fake' | 'Real', confidenceScore: number }) => {
  const isFake = classification === 'Fake';
  const Icon = isFake ? AlertTriangle : CheckCircle2;
  const colorClass = isFake ? 'text-destructive' : 'text-success';

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <Icon className={cn("w-12 h-12", colorClass)} />
      <div>
        <h2 className="text-3xl font-bold">
          Classification: <span className={colorClass}>{classification}</span>
        </h2>
        <p className="text-muted-foreground">Based on our AI analysis</p>
      </div>
      <Badge variant={isFake ? 'destructive' : 'default'} className={cn("ml-auto text-lg", !isFake && "bg-success hover:bg-success/90")}>
        Confidence: {(confidenceScore * 100).toFixed(0)}%
      </Badge>
    </div>
  );
};


function Summary({ result }: { result: AnalyzeArticleOutput }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      setLoading(true);
      try {
        const summaryResult = await summarizeArticleAnalysis(result);
        if (summaryResult) {
          setSummary(summaryResult.summary);
        } else {
           setSummary("Could not generate a summary at this time.");
        }
      } catch (error) {
        console.error("Failed to fetch summary:", error);
        setSummary("Could not generate a summary at this time.");
      }
      setLoading(false);
    }
    fetchSummary();
  }, [result]);

  return (
    <Card className="bg-background/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Bot />
          AI Summary
        </CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ) : (
          <p className="text-foreground/90">{summary}</p>
        )}
      </CardContent>
    </Card>
  );
}


export default function AnalysisResults({ result }: AnalysisResultsProps) {
  const isFake = result.classification === 'Fake';

  return (
    <Card className={cn(
      "shadow-2xl transition-all duration-300 border-2",
      isFake ? "border-destructive/50 bg-destructive/10" : "border-success/50 bg-success/10"
    )}>
      <CardHeader>
        <ResultHeader classification={result.classification} confidenceScore={result.confidenceScore} />
        <Progress value={result.confidenceScore * 100} className={cn("w-full mt-4 h-3", isFake ? "[&>div]:bg-destructive" : "[&>div]:bg-success")} />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <Summary result={result} />
          
          {result.additionalContext && (
            <Card className="bg-background/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Newspaper />
                  {isFake ? "The Truth" : "More Context"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/90">{result.additionalContext}</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Key Indicators Found</h3>
          {result.indicators.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {result.indicators.map((indicator, index) => {
                const Icon = Object.entries(indicatorIcons).find(([key]) => indicator.toLowerCase().includes(key))?.[1] || indicatorIcons.default;
                return (
                  <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-background/30 border">
                    <div className={cn("p-2 rounded-full", isFake ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success")}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{indicator}</h4>
                      <p className="text-sm text-muted-foreground">This pattern was detected in the article.</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
             <div className="flex items-center justify-center p-8 rounded-lg bg-background/30 border-dashed border">
                <p className="text-muted-foreground italic">No specific negative indicators were found by our AI.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
