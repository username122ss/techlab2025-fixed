import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline"
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const base = "inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-medium"
  const styles = {
    default: "bg-blue-600 text-white",
    outline: "border border-blue-400 text-blue-400"
  }

  return (
    <span className={cn(base, styles[variant], className)} {...props} />
  )
}
