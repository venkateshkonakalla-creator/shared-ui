import * as React from "react"
import { cn } from "../lib/utils"

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {}

export function Navbar({ className, children, ...props }: NavbarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className
      )}
      {...props}
    >
      <div className="container flex h-14 items-center gap-4 px-4">
        {children}
      </div>
    </header>
  )
}

export function NavbarBrand({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center gap-2 font-semibold", className)}
      {...props}
    />
  )
}

export function NavbarContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-1 items-center gap-4", className)}
      {...props}
    />
  )
}

export function NavbarActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("ml-auto flex items-center gap-2", className)}
      {...props}
    />
  )
}
