import * as React from "react"
import { Loader2 } from "lucide-react"
import { cn } from "../lib/utils"

export interface LoadingSpinnerProps extends React.SVGAttributes<SVGSVGElement> {
  size?: number
}

export function LoadingSpinner({ className, size = 24, ...props }: LoadingSpinnerProps) {
  return (
    <Loader2
      size={size}
      className={cn("animate-spin text-muted-foreground", className)}
      {...props}
    />
  )
}
