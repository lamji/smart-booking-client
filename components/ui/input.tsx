import * as React from "react"

import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string
}

function Input({ className, type, error, ...props }: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 ring-0 transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus:border-emerald-500 focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50 mt-1 mb-2",
        error ? "border-red-500 focus:border-red-500" : "",
        className
      )}
      {...props}
    />
  )
}

export { Input }
