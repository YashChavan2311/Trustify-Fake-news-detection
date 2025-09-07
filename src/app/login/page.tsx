import { loginAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Logo from "@/components/trustify/logo";
import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-secondary/30 p-4">
      <Card className="w-full max-w-sm shadow-2xl bg-card/80 backdrop-blur-sm border-primary/20 transition-all hover:shadow-primary/20">
        <form action={loginAction}>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4">
              <Logo />
            </div>
            <CardTitle className="text-2xl">Welcome Back</CardTitle>
            <CardDescription>Sign in to access Trustify</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="name@example.com" required defaultValue="demo@user.com" className="bg-background/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required defaultValue="password" className="bg-background/50" />
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button className="w-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/30" type="submit">Sign In</Button>
            <div className="text-sm text-center">
                Don't have an account? <Button variant="link" asChild className="p-0"><Link href="/signup">Create one</Link></Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
