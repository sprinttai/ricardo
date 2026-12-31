import { cn } from "@/lib/utils";

interface ChevProps {
  className?: string;
  /** Read aloud when the mark stands for a word, such as "to". */
  label?: string;
}

/** The double chevron from the Sprintt logo. Sized by the text around it. */
export function Chev({ className, label }: ChevProps) {
  return (
    <svg
      viewBox="0 0 109.4 100"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        "inline-block h-[0.6em] w-[0.66em] fill-current",
        className
      )}
    >
      <path d="M0 0h36.4l30.3 50-30.3 50H0l30.3-50z" />
      <path d="M42.4 0h36.4l30.3 50-30.3 50H42.4l30.3-50z" />
    </svg>
  );
}
