import Header from "@/components/trustify/header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileClock, Pencil } from "lucide-react";

function HistoryPlaceholder() {
  return (
    <div className="text-center border-2 border-dashed rounded-lg p-12">
        <FileClock className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold">No History Yet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
            Your article analysis history will appear here once you start checking articles.
        </p>
    </div>
  )
}


export default function ProfilePage() {
    return (
        <div className="flex flex-col min-h-dvh bg-background">
            <Header />
            <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                <div className="space-y-8">
                    <h1 className="text-3xl font-bold">Your Profile</h1>
                    <div className="grid gap-8 md:grid-cols-3">
                        <div className="md:col-span-1">
                            <Card>
                                <CardHeader className="items-center">
                                    <Avatar className="h-24 w-24 mb-4">
                                        <AvatarImage src="/avatars/01.png" alt="User Avatar" />
                                        <AvatarFallback>U</AvatarFallback>
                                    </Avatar>
                                    <CardTitle>Demo User</CardTitle>
                                    <CardDescription>demo@user.com</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button variant="outline" className="w-full">
                                        <Pencil className="mr-2 h-4 w-4" /> Edit Profile
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                        <div className="md:col-span-2">
                             <Card>
                                <CardHeader>
                                    <CardTitle>Analysis History</CardTitle>
                                    <CardDescription>
                                        Here are the articles you have analyzed in the past.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <HistoryPlaceholder />
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
