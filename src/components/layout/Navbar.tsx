import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Dumbbell, Menu, X, LayoutDashboard, History } from 'lucide-react'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/#beranda', label: 'Beranda' },
  { href: '/#program', label: 'Program' },
  { href: '/#fasilitas', label: 'Fasilitas' },
  { href: '/#harga', label: 'Harga' },
  { href: '/#kontak', label: 'Kontak' },
]

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-primary/95 backdrop-blur-md shadow-2xl'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center shadow-glow-sm group-hover:shadow-glow transition-shadow duration-300">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="heading-display text-xl text-white tracking-widest">GYM CEMERLANG</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-200 uppercase tracking-wider"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Admin Login + Mobile toggle */}
          <div className="flex items-center gap-2">
            {/* Admin Login - desktop */}
            <Link to="/admin/login" className="hidden lg:flex items-center gap-1.5 text-white/60 hover:text-white text-sm font-medium px-3 py-2 rounded-xl hover:bg-white/10 transition-all duration-200 border border-white/10 hover:border-white/25">
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin</span>
            </Link>

            {/* Riwayat - desktop */}
            <Link to="/riwayat" className="hidden lg:flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-medium px-3 py-2 rounded-xl hover:bg-white/10 transition-all duration-200 border border-white/20 hover:border-white/40">
              <History className="w-4 h-4" />
              <span>Cek Status</span>
            </Link>

            <Link to="/daftar" className="hidden sm:block">
              <Button size="sm" className="rounded-full px-5">
                Daftar Sekarang
              </Button>
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-primary/98 backdrop-blur-md border-t border-white/10"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="text-white/80 hover:text-white py-3 px-4 rounded-xl hover:bg-white/10 text-sm font-medium uppercase tracking-wider transition-all"
                >
                  {link.label}
                </motion.a>
              ))}

              {/* Riwayat - mobile */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (navLinks.length + 0) * 0.06 }}
              >
                <Link
                  to="/riwayat"
                  className="flex items-center gap-2 py-3 px-4 rounded-xl text-white/80 hover:text-white hover:bg-white/10 text-sm font-medium transition-all"
                >
                  <History className="w-4 h-4 text-accent" />
                  Cek Status Pendaftaran
                </Link>
              </motion.div>

              {/* Admin Login - mobile */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (navLinks.length + 1) * 0.06 }}
              >
                <Link
                  to="/admin/login"
                  className="flex items-center gap-2 py-3 px-4 rounded-xl text-white/60 hover:text-white hover:bg-white/10 text-sm font-medium transition-all"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Login Admin Panel
                </Link>
              </motion.div>

              <div className="pt-2 pb-1 flex flex-col gap-2">
                <Link to="/daftar" className="block">
                  <Button className="w-full rounded-xl">Daftar Sekarang</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar