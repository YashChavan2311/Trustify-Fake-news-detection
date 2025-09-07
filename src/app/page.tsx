import { Button } from "@/components/ui/button";
import Logo from "@/components/trustify/logo";
import { ThemeToggle } from "@/components/trustify/theme-toggle";
import { Check, Info, ShieldAlert } from "lucide-react";
import Link from "next/link";

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex flex-col items-center p-6 text-center bg-card rounded-lg shadow-lg border-primary/10 transition-all duration-300 hover:shadow-2xl hover:border-primary/30 hover:-translate-y-2">
      <div className="p-4 rounded-full bg-primary/10 mb-4 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  )
}

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2">
             <ThemeToggle />
            <Button asChild className="transition-all hover:scale-105">
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-20 md:py-32 text-center relative overflow-hidden">
           <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 -space-x-52 opacity-40 transition-opacity duration-500 group-hover:opacity-100 dark:opacity-20"
          >
            <div className="h-56 bg-gradient-to-br from-primary to-purple-400 blur-[106px] dark:from-purple-700"></div>
            <div className="h-32 bg-gradient-to-r from-cyan-400 to-sky-300 blur-[106px] dark:to-indigo-600"></div>
          </div>
          <div className="container relative">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground mb-4">
              Fighting Misinformation with AI
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-foreground">
              Empowering Truth in the Digital Age
            </h1>
            <p className="max-w-3xl mx-auto mt-6 text-lg md:text-xl text-muted-foreground">
              Trustify is a free tool that uses advanced AI to help you detect potential fake news and misinformation. Analyze articles, identify misleading indicators, and get the real story.
            </p>
            <div className="mt-8">
              <Button size="lg" asChild className="transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/40">
                <Link href="/analyzer">Get Started for Free</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="about" className="py-20 md:py-24 bg-secondary/50">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold">The Problem of Fake News</h2>
              <p className="mt-4 text-muted-foreground text-lg">
                Misinformation spreads like wildfire, influencing opinions, shaping narratives, and sometimes causing real-world harm. It's designed to be believable, making it harder than ever to distinguish fact from fiction.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <FeatureCard 
                icon={<ShieldAlert size={32} />}
                title="Deceptive Tactics"
                description="Fake news often uses sensational headlines, emotional language, and manipulated images to grab your attention and bypass your critical thinking."
              />
              <FeatureCard 
                icon={<Info size={32} />}
                title="Lack of Verification"
                description="Many misleading articles lack proper sources, quote fake experts, or present opinions as facts, making them seem credible at a glance."
              />
              <FeatureCard 
                icon={<Check size={32} />}
                title="Why It Matters"
                description="A well-informed public is essential for a functioning society. Fighting fake news helps protect our communities and our democracy."
              />
            </div>
             <div className="text-center mt-12">
                <h3 className="text-2xl font-bold">Trustify is your first line of defense.</h3>
                <p className="text-muted-foreground mt-2">By pasting an article, you empower yourself with an AI-driven analysis to see through the deception.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 border-t bg-secondary/50">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <Logo />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Trustify. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Button variant="link" asChild><Link href="#about" className="text-muted-foreground hover:text-primary">About</Link></Button>
            <Button variant="link" asChild><Link href="/login" className="text-muted-foreground hover:text-primary">Sign In</Link></Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
