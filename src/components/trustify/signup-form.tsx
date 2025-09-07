'use client';

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import { signupAction, type SignUpState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { countries } from "@/lib/countries";
import { Loader2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import Link from "next/link";

const initialState: SignUpState = {};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/30">
        {pending ? (
            <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating Account...
            </>
        ) : (
            'Create Account'
        )}
        </Button>
    );
}

export default function SignupForm() {
    const [state, formAction] = useActionState(signupAction, initialState);
    const [selectedCountry, setSelectedCountry] = useState<string | undefined>(undefined);
    const { toast } = useToast();

    const countryCode = countries.find(c => c.value === selectedCountry)?.phone;

    useEffect(() => {
        if (state.error) {
            toast({
                title: "Signup Error",
                description: state.error,
                variant: "destructive",
            });
        }
    }, [state, toast]);
    
    if (state.success) {
        return (
             <Alert className="border-green-500">
                <CheckCircle className="h-4 w-4 !text-green-500" />
                <AlertTitle className="text-green-500">Account Created!</AlertTitle>
                <AlertDescription>
                    Your account has been successfully created. You can now sign in.
                    <Button asChild className="w-full mt-4">
                        <Link href="/login">Go to Sign In</Link>
                    </Button>
                </AlertDescription>
            </Alert>
        )
    }

    return (
        <form action={formAction} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" name="firstName" placeholder="John" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="middleName">Middle Name (Optional)</Label>
                    <Input id="middleName" name="middleName" placeholder="Fitzgerald" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" name="lastName" placeholder="Doe" required />
                </div>
            </div>

            <div className="space-y-2">
                 <Label htmlFor="country">Country</Label>
                <Select name="country" onValueChange={setSelectedCountry} required>
                    <SelectTrigger>
                        <SelectValue placeholder="Select your country" />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                        {countries.map(country => (
                            <SelectItem key={country.value} value={country.value}>
                                {country.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" placeholder="name@example.com" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="flex items-center gap-2">
                        {countryCode && <span className="text-sm text-muted-foreground p-2 bg-secondary rounded-md">{countryCode}</span>}
                        <Input id="phone" name="phone" type="tel" placeholder="123-456-7890" required className="flex-1" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" name="password" type="password" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <Input id="confirmPassword" name="confirmPassword" type="password" required />
                </div>
            </div>
            
            <div className="space-y-2 pt-4">
                <div className="text-center text-xs text-muted-foreground p-4 border rounded-lg">
                    <p>This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.</p>
                    <p className="font-bold mt-2">(Note: reCAPTCHA functionality is not live in this prototype.)</p>
                </div>
            </div>

            <SubmitButton />
        </form>
    );
}
