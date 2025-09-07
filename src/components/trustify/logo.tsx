import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 group", className)}>
      <ShieldCheck className="h-7 w-7 text-primary transition-all duration-300 group-hover:scale-110 group-hover:animate-pulse" />
      <span className="text-xl font-bold tracking-tighter transition-colors group-hover:text-primary">
        Trustify
      </span>
    </Link>
  );
}
