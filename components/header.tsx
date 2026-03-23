"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Search, Mountain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "ΑΡΧΙΚΗ" },
  { href: "/nea", label: "ΝΕΑ" },
  { href: "/ai-markos", label: "Ο ΑΙ-ΜΑΡΚΟΣ" },
  { href: "/axiotheata", label: "ΑΞΙΟΘΕΑΤΑ" },
  { href: "/fotografies", label: "ΦΩΤΟΓΡΑΦΙΕΣ" },
  { href: "/drastiriotites", label: "ΔΡΑΣΤΗΡΙΟΤΗΤΕΣ" },
  { href: "/diamoni", label: "ΔΙΑΜΟΝΗ-ΕΣΤΙΑΣΗ" },
  { href: "/epikoinonia", label: "ΕΠΙΚΟΙΝΩΝΙΑ" },
  { href: "/xartis", label: "ΧΑΡΤΗΣ" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className={cn(
              "flex items-center justify-center w-10 h-10 rounded-full transition-colors",
              isScrolled ? "bg-amber-700" : "bg-amber-700/80"
            )}>
              <Mountain className={cn(
                "w-5 h-5",
                "text-white"
              )} />
            </div>
            <span className={cn(
              "font-serif text-xl font-bold tracking-wide transition-colors",
              isScrolled ? "text-amber-900" : "text-amber-900"
            )}>
              Μελισσουργοί
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium tracking-wide transition-colors rounded-md hover:bg-amber-100",
                  isScrolled
                    ? "text-amber-900 hover:text-amber-700"
                    : "text-amber-900 hover:text-amber-700 hover:bg-amber-100/50"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                "lg:hidden",
                isScrolled
                  ? "text-amber-900 hover:bg-amber-100"
                  : "text-amber-900 hover:bg-amber-100/50"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
              <span className="sr-only">Μενού</span>
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-300",
            isSearchOpen ? "max-h-16 mt-4" : "max-h-0"
          )}
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Αναζήτηση στον ιστότοπο..."
              className={cn(
                "w-full px-4 py-3 rounded-lg border transition-colors",
                isScrolled
                  ? "bg-amber-50 border-amber-200 text-amber-900 placeholder:text-amber-600"
                  : "bg-amber-50/80 border-amber-200/50 text-amber-900 placeholder:text-amber-600/80"
              )}
            />
            <Search className={cn(
              "absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5",
              "text-amber-600"
            )} />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-[72px] bg-amber-50 z-40 transition-transform duration-300",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="container mx-auto px-4 py-8">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-4 py-3 text-lg font-medium text-amber-900 hover:bg-amber-100 hover:text-amber-700 rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  )
}
