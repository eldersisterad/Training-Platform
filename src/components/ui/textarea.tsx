import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const textareaVariants = cva(
  "flex min-h-[80px] w-full rounded-md border border-border-200 bg-background px-3.5 py-2 text-sm text-text placeholder:text-text-400 transition-all duration-150 ease-in-out focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(8,127,120,0.12)] hover:border-border-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-bg",
  {
    variants: {
      variant: {
        default: "",
        error: "border-destructive shadow-[0_0_0_3px_rgba(244,63,94,0.1)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "size">,
    VariantProps<typeof textareaVariants> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <textarea
        className={cn(textareaVariants({ variant, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
