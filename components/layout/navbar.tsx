"use client"

import { useEffect, useState, type MouseEvent } from "react"
import { Menu, X } from "lucide-react"
import { navItems, site } from "@/content/site"
import { icons } from "@/lib/icons"
import { cn } from "@/lib/utils"
import { useActiveSection } from "@/hooks/use-active-section"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/layout/theme-toggle"

const sectionIds = navItems.map((item) => item.href.slice(1))

/**
 * Anchor clicks scroll natively: `scroll-behavior` and `scroll-padding-top` in globals.css
 * handle smoothness and the fixed-navbar offset (and respect reduced motion).
 * On pages without the section (e.g. /projects), go to that section on the home page.
 */
function goToSection(e: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!document.getElementById(href.slice(1))) {
    e.preventDefault()
    window.location.assign(`/${href}`)
  }
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isOpen])

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    setIsOpen(false)
    goToSection(e, href)
  }

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-background/70 backdrop-blur-md">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#home" onClick={(e) => handleNav(e, "#home")} className="text-xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
              {site.shortName}
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const Icon = icons[item.icon]
              const isActive = active === item.href.slice(1)
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.href)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200",
                    isActive
                      ? "bg-primary/10 text-brand"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  <Icon className="mr-2 h-4 w-4" aria-hidden="true" />
                  {item.name}
                </a>
              )
            })}
            <ThemeToggle />
            <Button asChild size="sm" className="ml-2 rounded-full px-4">
              <a
                href="#contact"
                onClick={(e) => handleNav(e, "#contact")}
                data-track="cta_start_project"
                data-track-label="navbar"
              >
                Start a Project
              </a>
            </Button>
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen((open) => !open)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </nav>

        {isOpen && (
          <div id="mobile-menu" className="border-t border-border bg-background/95 backdrop-blur-md md:hidden">
            <div className="space-y-1 px-4 py-4">
              {navItems.map((item) => {
                const Icon = icons[item.icon]
                const isActive = active === item.href.slice(1)
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNav(e, item.href)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors",
                      isActive ? "bg-primary/10 text-brand" : "text-foreground/80 hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <Icon className="mr-3 h-5 w-5" aria-hidden="true" />
                    {item.name}
                  </a>
                )
              })}
              <div className="mt-3 border-t border-border pt-4">
                <Button asChild className="h-11 w-full rounded-full">
                  <a
                    href="#contact"
                    onClick={(e) => handleNav(e, "#contact")}
                    data-track="cta_start_project"
                    data-track-label="navbar"
                  >
                    Start a Project
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setIsOpen(false)} aria-hidden="true" />
      )}
    </>
  )
}
