import { cn } from "@/lib/utils";

export function H1({ children, className, ...props }) {
  return (
    <h1
      className={cn(
        "scroll-m-20 text-4xl font-extrabold tracking-tight text-balance w-full",
        className
      )}
      {...props}
    >
      {children}
    </h1>
  );
}
