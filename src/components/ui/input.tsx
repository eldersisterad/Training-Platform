import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const inputVariants = cva(
  "flex w-full rounded-md border border-border-200 bg-background px-3.5 py-2 text-sm text-text placeholder:text-text-400 transition-all duration-150 ease-in-out focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(8,127,120,0.12)] hover:border-border-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-bg",
  {
    variants: {
      variant: {
        default: "",
        error: "border-destructive shadow-[0_0_0_3px_rgba(244,63,94,0.1)]",
      },
      size: {
        default: "",
        sm: "px-2.5 py-1 text-xs",
        lg: "px-4.5 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface InputProps
  extends Omit<React.ComponentProps<"input">, "size">,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, size, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(inputVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
