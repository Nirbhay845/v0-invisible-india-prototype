"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { HelpCircle, Mail, Globe, Phone } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-white/5 bg-black/60 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Globe className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold tracking-tighter text-white">Invisible India</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Button variant={pathname === "/" ? "secondary" : "ghost"} size="sm" asChild className="rounded-full">
              <Link href="/">Home</Link>
            </Button>
            <Button
              variant={pathname === "/dashboard" ? "secondary" : "ghost"}
              size="sm"
              asChild
              className="rounded-full"
            >
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button
              variant={pathname === "/government" ? "secondary" : "ghost"}
              size="sm"
              asChild
              className="rounded-full"
            >
              <Link href="/government">Government</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-full text-white/70 hover:text-white">
              <HelpCircle className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full text-white/70 hover:text-white">
              <Mail className="h-5 w-5" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="rounded-full text-white/70 hover:text-white gap-2">
                  <Globe className="h-4 w-4" />
                  EN
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-black border-white/10">
                <DropdownMenuItem className="text-white hover:bg-white/10">English</DropdownMenuItem>
                <DropdownMenuItem className="text-white hover:bg-white/10">हिन्दी (Hindi)</DropdownMenuItem>
                <DropdownMenuItem className="text-white hover:bg-white/10">বাংলা (Bengali)</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-white/10 text-white hover:bg-white/5 gap-2 bg-transparent"
            >
              <Phone className="h-4 w-4" />
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
