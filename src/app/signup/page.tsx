import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Logo from "@/components/trustify/logo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import SignupForm from "@/components/trustify/signup-form";

export default function SignupPage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-secondary/30 p-4">
      <Card className="w-full max-w-2xl shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20">
        <CardHeader className="text-center">
            <div className="mx-auto mb-4">
                <Logo />
            </div>
            <CardTitle className="text-2xl">Create an Account</CardTitle>
            <CardDescription>Join Trustify and start fighting misinformation today.</CardDescription>
        </CardHeader>
        <CardContent>
            <SignupForm />
        </CardContent>
        <div className="text-sm text-center pb-6">
            Already have an account? <Button variant="link" asChild className="p-0"><Link href="/login">Sign In</Link></Button>
        </div>
      </Card>
    </main>
  );
}
