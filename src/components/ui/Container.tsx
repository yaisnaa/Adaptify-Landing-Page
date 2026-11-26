import { cn } from "@/lib/utils";

/** Lebar konten maksimum + padding horizontal responsif. */
export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}
