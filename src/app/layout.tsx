import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { Inter as FontSans } from "next/font/google"
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/trustify/theme-provider';
import Spotlight from '@/components/trustify/spotlight';

export const metadata: Metadata = {
  title: 'Trustify - AI-Powered Fake News Detector',
  description: 'Analyze articles for misinformation with Trustify. Get AI-powered classification, confidence scores, and detailed indicators to verify before you trust.',
};

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased",
        fontSans.variable
      )}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Spotlight />
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
