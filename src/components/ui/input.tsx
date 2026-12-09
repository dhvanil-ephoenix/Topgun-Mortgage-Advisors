import * as React from "react"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-[var(--radius-control)] well border border-transparent focus-visible:border-gold-500/60 focus-visible:shadow-[inset_3px_3px_8px_var(--sh-dark),inset_-3px_-3px_8px_var(--sh-light),0_0_0_3px_rgb(227_176_75/0.18)] px-4 py-1 text-base transition-[border-color,box-shadow] outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/70 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
