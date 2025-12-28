"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

export function MainNav({
    className,
    ...props
}: React.HTMLAttributes<HTMLElement>) {
    const pathname = usePathname()

    return (
        <nav
            className={cn("flex items-center space-x-4 lg:space-x-6", className)}
            {...props}
        >
            <Link
                href="/"
                className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    pathname === "/" ? "text-primary" : "text-muted-foreground"
                )}
            >
                Overview
            </Link>
            <Link
                href="/savings"
                className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    pathname === "/savings" ? "text-primary" : "text-muted-foreground"
                )}
            >
                Savings
            </Link>
            <Link
                href="/bonds"
                className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    pathname === "/bonds" ? "text-primary" : "text-muted-foreground"
                )}
            >
                Bonds
            </Link>
            <Link
                href="/index-funds"
                className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    pathname === "/index-funds" ? "text-primary" : "text-muted-foreground"
                )}
            >
                Index Funds
            </Link>
            <Link
                href="/crypto"
                className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    pathname === "/crypto" ? "text-primary" : "text-muted-foreground"
                )}
            >
                Crypto
            </Link>
        </nav>
    )
}
