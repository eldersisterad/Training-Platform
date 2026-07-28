import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-150 ease-out",
  {
    variants: {
      variant: {
        default: "bg-primary-50 text-primary-700",
        secondary: "bg-secondary text-secondary-foreground",
        destructive: "bg-rose-50 text-rose-600",
        success: "bg-emerald-50 text-emerald-600",
        warning: "bg-amber-50 text-amber-600",
        info: "bg-blue-50 text-blue-600",
        outline: "border border-border text-foreground",
      },
      size: {
        default: "",
        sm: "px-2 py-0.5 text-[9px]",
        lg: "px-4 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  showDot?: boolean
}

function Badge({ className, variant, size, showDot, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props}>
      {showDot && (
        <span className={cn(
          "w-1.5 h-1.5 rounded-full flex-shrink-0",
          variant === "success" && "bg-emerald-500",
          variant === "warning" && "bg-amber-500",
          variant === "destructive" && "bg-rose-500",
          variant === "info" && "bg-blue-500",
          variant === "default" && "bg-primary",
          (variant === "secondary" || variant === "outline") && "bg-border"
        )} />
      )}
      {props.children}
    </div>
  )
}

export { Badge, badgeVariants }
