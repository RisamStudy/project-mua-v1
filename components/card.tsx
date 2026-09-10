import type React from "react"
export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`bg-surface-dark border border-border-dark rounded-lg ${className}`}>{children}</div>
}
