import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-24 w-full rounded-[var(--radius-control)] well border border-transparent focus-visible:border-gold-500/60 focus-visible:shadow-[inset_3px_3px_8px_var(--sh-dark),inset_-3px_-3px_8px_var(--sh-light),0_0_0_3px_rgb(227_176_75/0.18)] px-4 py-3 text-base transition-[border-color,box-shadow] outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive/70 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
