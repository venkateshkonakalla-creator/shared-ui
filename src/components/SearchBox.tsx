import * as React from "react"
import { Search as SearchIcon, X } from "lucide-react"
import { cn } from "../lib/utils"
import { Input } from "../forms/Input"
import { Button } from "../components/Button"

export interface SearchBoxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void
  isLoading?: boolean
}

export const SearchBox = React.forwardRef<HTMLInputElement, SearchBoxProps>(
  ({ className, onClear, isLoading, value, onChange, ...props }, ref) => {
    const showClear = value && value.toString().length > 0 && onClear

    return (
      <div className={cn("relative flex w-full items-center", className)}>
        <SearchIcon className="absolute left-3 h-4 w-4 text-muted-foreground" />
        <Input
          ref={ref}
          value={value}
          onChange={onChange}
          className="pl-9 pr-9"
          {...props}
        />
        <div className="absolute right-3 flex items-center gap-1">
          {isLoading && (
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          )}
          {showClear && !isLoading && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-6 w-6 hover:bg-transparent"
              onClick={onClear}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Clear search</span>
            </Button>
          )}
        </div>
      </div>
    )
  }
)
SearchBox.displayName = "SearchBox"
