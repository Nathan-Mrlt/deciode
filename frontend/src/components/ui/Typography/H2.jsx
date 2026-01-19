import { cn } from "@/lib/utils";

export function H2({ children, className, ...props }) {
  return (
    <h2
      className={cn(
        "scroll-m-20 pb-2 text-2xl font-semibold tracking-tight first:mt-0 w-full",
        className
      )}
      {...props}
    >
      {children}
    </h2>
  );
}
