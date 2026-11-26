"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { navItems, site } from "@/content/site"
import { icons } from "@/lib/icons"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const closeMenu = () => {
    setIsOpen(false)
  }

  /**
   * Anchor clicks scroll natively: `scroll-behavior` and `scroll-padding-top` in globals.css
   * handle smoothness and the fixed-navbar offset (and respect reduced motion).
   * On pages without the section (e.g. /projects), go to that section on the home page.
   */
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    closeMenu()
    if (!document.getElementById(href.slice(1))) {
      e.preventDefault()
      window.location.assign(`/${href}`)
    }
  }

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-zinc-800 bg-zinc-900/60 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleSmoothScroll(e, "#home")}
              className="cursor-pointer text-xl font-bold"
            >
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                {site.shortName}
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center space-x-1 md:flex">
              {navItems.map((item) => {
                const Icon = icons[item.icon]
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleSmoothScroll(e, item.href)}
                    className="flex cursor-pointer items-center rounded-lg px-3 py-2 text-sm font-medium text-gray-300 transition-all duration-200 hover:bg-zinc-800 hover:text-white"
                  >
                    <Icon className="mr-2 h-4 w-4" aria-hidden="true" />
                    {item.name}
                  </a>
                )
              })}
              <Button asChild size="sm" className="ml-4 bg-purple-600 text-white hover:bg-purple-700">
                <a href="#contact" onClick={(e) => handleSmoothScroll(e, "#contact")}>
                  Hire Me
                </a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="rounded-lg p-2 text-gray-300 transition-colors hover:bg-zinc-800 hover:text-white md:hidden"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div id="mobile-menu" className="bg-zinc-900/98 border-t border-zinc-800 backdrop-blur-sm md:hidden">
            <div className="space-y-2 px-6 py-4">
              {navItems.map((item) => {
                const Icon = icons[item.icon]
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleSmoothScroll(e, item.href)}
                    className="flex cursor-pointer items-center rounded-lg px-3 py-3 text-base font-medium text-gray-300 transition-all duration-200 hover:bg-zinc-800 hover:text-white"
                  >
                    <Icon className="mr-3 h-5 w-5" aria-hidden="true" />
                    {item.name}
                  </a>
                )
              })}
              <div className="mt-4 border-t border-zinc-800 pt-4">
                <Button asChild className="w-full bg-purple-600 text-white hover:bg-purple-700">
                  <a href="#contact" onClick={(e) => handleSmoothScroll(e, "#contact")}>
                    Hire Me
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={closeMenu} />}
    </>
  )
}

export default Navbar
