import * as React from "react"
import { cn } from "../lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../data-display/Card"

interface ChartsContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  footer?: React.ReactNode
}

export function ChartsContainer({
  title,
  description,
  footer,
  children,
  className,
  ...props
}: ChartsContainerProps) {
  return (
    <Card className={cn("w-full", className)} {...props}>
      {(title || description) && (
        <CardHeader>
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
      )}
      <CardContent className="min-h-[300px]">
        {children}
      </CardContent>
      {footer && (
        <div className="flex items-center p-6 pt-0 text-sm text-muted-foreground border-t mt-4 py-4">
          {footer}
        </div>
      )}
    </Card>
  )
}
