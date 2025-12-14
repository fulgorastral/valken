"use client"

import { useState } from "react"
import Image from "next/image"
import { Menu, X, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="relative h-16 w-auto transition-opacity hover:opacity-80">
              <Image
                src="/logo.png"
                alt="Valken Logo"
                width={200}
                height={80}
                className="h-full w-auto object-contain"
                priority
              />
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/producto" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Producto
            </a>
            <a href="/tecnologia" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Tecnología
            </a>
            <a href="/especificaciones" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Especificaciones
            </a>
            <a href="/contacto" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Contacto
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Cambiar tema"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <Button className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white">
              Reservar Ahora
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-4">
              <a href="/producto" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Producto
              </a>
              <a href="/tecnologia" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Tecnología
              </a>
              <a href="/especificaciones" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Especificaciones
              </a>
              <a href="/contacto" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Contacto
              </a>
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="w-4 h-4" /> Modo Claro
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4" /> Modo Oscuro
                  </>
                )}
              </button>
              <Button className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white w-full mt-2">
                Reservar Ahora
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
