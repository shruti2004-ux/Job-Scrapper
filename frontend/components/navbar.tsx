'use client'

import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/button'
import { Moon, Sun, User, LogOut } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export function Navbar() {
  const { user, logout } = useAuth()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
  }, [])

  const navItems = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/applications', label: 'Applications' },
    { href: '/bookmarks', label: 'Bookmarks' },
    { href: '/profile', label: 'Profile' },
  ]

  return (
    <nav className="border-b bg-background/80 backdrop-blur sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <span className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold group-hover:bg-primary/20 transition-colors">
            JS
          </span>
          <span className="text-xl font-semibold tracking-tight group-hover:text-primary transition-colors">
            Job Scraper
          </span>
        </Link>
        
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-1 rounded-full bg-muted/60 px-1 py-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={pathname === item.href ? 'default' : 'ghost'}
                  size="sm"
                  className="rounded-full px-3"
                >
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>

          {user && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-muted/70 border border-border/60">
              <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                {(user.fullName || user.username).charAt(0).toUpperCase()}
              </div>
              <div className="flex flex-col leading-tight max-w-[140px]">
                <span className="text-xs font-medium truncate">{user.fullName || user.username}</span>
                <span className="text-[11px] text-muted-foreground truncate">{user.email}</span>
              </div>
            </div>
          )}
          
          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          )}
          
          <Button variant="ghost" size="icon" className="rounded-full" onClick={logout}>
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </nav>
  )
}
