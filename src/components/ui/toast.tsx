import * as React from "react"
import { cn } from "@/lib/utils"

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "error"
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  ({ className, variant = "default", open, onOpenChange, children, ...props }, ref) => {
    if (!open) return null
    
    const variantClasses = {
      default: "bg-background border-border",
      success: "bg-green-50 border-green-200 text-green-800",
      error: "bg-red-50 border-red-200 text-red-800",
    }
    
    return (
      <div className="fixed top-4 right-4 z-50">
        <div
          ref={ref}
          className={cn(
            "rounded-lg border p-4 shadow-lg transition-all",
            variantClasses[variant],
            className
          )}
          {...props}
        >
          {children}
        </div>
      </div>
    )
  }
)
Toast.displayName = "Toast"

export { Toast }
