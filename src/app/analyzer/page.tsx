import Header from '@/components/trustify/header';
import AnalysisForm from '@/components/trustify/analysis-form';

export default function AnalyzerPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="text-center space-y-4">
             <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">
              AI-Powered Analysis
            </div>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-foreground">
              Verify Before You Trust
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl">
              In an age of information overload, separating fact from fiction is crucial. 
              Paste an article's content below to analyze it for potential signs of misinformation using our powerful AI.
            </p>
          </div>
          <AnalysisForm />
        </div>
      </main>
      <footer className="py-6 border-t">
        <div className="container text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Trustify. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
