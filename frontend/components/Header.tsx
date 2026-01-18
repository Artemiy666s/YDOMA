'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { FiMenu, FiX } from 'react-icons/fi'

const navItems = [
  { href: '/about', label: 'О нас' },
  { href: '/promotions', label: 'Акции' },
  { href: '/stores', label: 'Магазины' },
  { href: '/contacts', label: 'Контакты' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    const intervalId = window.setInterval(handleScroll, 200)

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      window.clearInterval(intervalId)
    }
  }, [pathname])

  const isHome = pathname === '/'
  const isTransparent = isHome && !scrolled
  const isSolid = !isHome || scrolled

  return (
    <header 
      className="fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300"
      style={{
        backgroundColor: isTransparent ? 'transparent' : 'rgba(255,255,255,0.95)',
        boxShadow: isTransparent ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.08)',
        backdropFilter: isTransparent ? 'none' : 'blur(8px)',
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-md group-hover:shadow-glow group-hover:scale-110 transition-all duration-300 overflow-hidden p-0.5">
              {!logoError ? (
                <Image
                  src="/images/logo.png"
                  alt="УДОМА"
                  width={36}
                  height={36}
                  className="object-contain group-hover:scale-110 transition-transform duration-300"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="text-white text-xl group-hover:scale-110 transition-transform duration-300">🏠</span>
              )}
            </div>
            <span className={`text-2xl font-bold group-hover:text-primary transition-colors duration-300 ${
              isTransparent ? 'text-white' : 'text-text-primary'
            }`}>УДОМА</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href === '/about' && pathname === '/')
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-medium transition-all duration-300 relative group ${
                    isActive
                      ? isTransparent ? 'text-white' : 'text-primary'
                      : isTransparent ? 'text-white hover:text-primary' : 'text-text-primary hover:text-primary'
                  }`}
                >
                  {item.label}
                  <span className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                    isActive ? 'w-full' : 'w-0'
                  } ${isTransparent ? 'bg-white' : 'bg-primary'}`}></span>
                </Link>
              )
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-lg transition-all duration-300 ${
              isTransparent ? 'hover:bg-white/10' : 'hover:bg-gray-100'
            }`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <FiX className={`w-6 h-6 transition-transform duration-300 rotate-0 ${
                isTransparent ? 'text-white' : 'text-text-primary'
              }`} />
            ) : (
              <FiMenu className={`w-6 h-6 transition-transform duration-300 ${
                isTransparent ? 'text-white' : 'text-text-primary'
              }`} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`md:hidden pb-4 animate-fade-in-down ${
            isTransparent ? 'bg-black/20 backdrop-blur-sm rounded-lg' : ''
          }`}>
            <nav className="flex flex-col gap-4">
              {navItems.map((item, index) => {
                const isActive = pathname === item.href || (item.href === '/about' && pathname === '/')
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`font-medium py-2 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 ${
                      isActive
                        ? isTransparent 
                          ? 'bg-white/20 text-white shadow-sm' 
                          : 'bg-primary/10 text-primary shadow-sm'
                        : isTransparent
                        ? 'text-white hover:bg-white/10 hover:shadow-sm'
                        : 'text-text-primary hover:bg-gray-50 hover:shadow-sm'
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
