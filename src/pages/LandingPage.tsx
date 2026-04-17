import React, { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Dumbbell, Zap, Shield, Clock, Users, Star,
  CheckCircle2, ArrowRight, ChevronDown, Phone,
  Mail, MapPin, Instagram, Facebook, Youtube,
  ClipboardList, Bell, Calendar
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Button from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'
import { PLANS, TESTIMONIALS, PROGRAMS } from '@/lib/data'

// ── Fade-up animation helper ──
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
  }),
}

const SectionWrapper: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = '', id }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      id={id}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// ── HERO ──
const Hero: React.FC = () => (
  <section id="beranda" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient">
    {/* Background texture */}
    <div className="absolute inset-0 bg-noise opacity-30" />
    {/* Decorative circles */}
    <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
    <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-surface/40 rounded-full blur-2xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-white/80 text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            Sistem Pendaftaran Online Resmi
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="heading-display text-6xl sm:text-7xl lg:text-8xl text-white leading-none mb-6"
          >
            MULAI
            <br />
            <span className="gradient-text">PERJALANAN</span>
            <br />
            FITNESSMU
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-white/70 text-lg max-w-md leading-relaxed mb-8"
          >
            Daftar member secara online — mudah, cepat, tanpa antrean. Bergabung dengan <strong className="text-white">500+ member aktif</strong> hari ini.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/daftar">
              <Button size="lg" className="w-full sm:w-auto rounded-2xl gap-2 text-base">
                Daftar Sekarang
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <a href="#program">
              <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-2xl border-white/30 text-white hover:bg-white/10 text-base">
                Lihat Program
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 lg:max-w-xs lg:ml-auto">
          {[
            { icon: Users, value: '500+', label: 'Member Aktif', delay: 0.4 },
            { icon: Dumbbell, value: '10+', label: 'Instruktur Pro', delay: 0.5 },
            { icon: Clock, value: '24/7', label: 'Akses Gym', delay: 0.6 },
          ].map(({ icon: Icon, value, label, delay }) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay }}
              className="glass-card rounded-2xl p-5 flex items-center gap-4 animate-float"
              style={{ animationDelay: `${delay}s` }}
            >
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-white text-2xl font-bold leading-none">{value}</p>
                <p className="text-white/60 text-sm mt-0.5">{label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>

    {/* Scroll indicator */}
    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40"
    >
      <ChevronDown className="w-6 h-6" />
    </motion.div>
  </section>
)

// ── FEATURES ──
const Features: React.FC = () => {
  const features = [
    { icon: ClipboardList, title: 'Pendaftaran Online', desc: 'Daftar kapan saja dan di mana saja tanpa perlu datang langsung ke gym.' },
    { icon: Shield, title: 'Data Terkelola', desc: 'Semua data keanggotaan Anda tersimpan aman dan terorganisir dengan baik.' },
    { icon: Bell, title: 'Notifikasi Real-time', desc: 'Terima konfirmasi dan pengingat langsung ke email Anda secara otomatis.' },
    { icon: Clock, title: 'Tanpa Antrean', desc: 'Hemat waktu dengan sistem pendaftaran yang cepat dan efisien.' },
    { icon: Zap, title: 'Akses Mudah', desc: 'Kartu member digital yang bisa diakses melalui aplikasi atau email.' },
    { icon: Calendar, title: 'Aman & Terstruktur', desc: 'Sistem keamanan berlapis untuk memproteksi data pribadi Anda.' },
  ]

  return (
    <SectionWrapper id="fasilitas" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <span className="text-accent text-sm font-bold uppercase tracking-widest">Kenapa Kami?</span>
          <h2 className="text-4xl sm:text-5xl font-black text-primary mt-3 mb-4 tracking-tight">
            Semua Yang Kamu Butuhkan
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Platform pendaftaran yang dirancang untuk kemudahan dan kenyamanan Anda.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              custom={i}
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:shadow-card-hover hover:border-accent/20 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <f.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}

// ── PROGRAMS ──
const Programs: React.FC = () => (
  <SectionWrapper id="program" className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div variants={fadeUp} className="text-center mb-16">
        <span className="text-accent text-sm font-bold uppercase tracking-widest">Program Latihan</span>
        <h2 className="text-4xl sm:text-5xl font-black text-primary mt-3 mb-4 tracking-tight">Program Kami</h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Pilih program yang sesuai dengan tujuan dan level fitness Anda.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROGRAMS.map((p, i) => (
          <motion.div
            key={p.id}
            variants={fadeUp}
            custom={i}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="rounded-2xl overflow-hidden shadow-card group cursor-pointer"
          >
            <div className={`bg-gradient-to-br ${p.gradient} p-8 flex flex-col items-center text-center relative overflow-hidden`}>
              <div className="absolute inset-0 bg-noise opacity-20" />
              <span className="text-5xl mb-3 relative z-10">{p.icon}</span>
              <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wide relative z-10">
                {p.duration}
              </span>
            </div>
            <div className="bg-white p-5">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-primary">{p.name}</h3>
                <span className="text-xs font-semibold text-accent bg-red-50 px-2 py-0.5 rounded-full">{p.level}</span>
              </div>
              <p className="text-sm text-muted leading-relaxed">{p.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
)

// ── PRICING ──
const Pricing: React.FC = () => (
  <SectionWrapper id="harga" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div variants={fadeUp} className="text-center mb-16">
        <span className="text-accent text-sm font-bold uppercase tracking-widest">Paket Keanggotaan</span>
        <h2 className="text-4xl sm:text-5xl font-black text-primary mt-3 mb-4 tracking-tight">Pilih Paketmu</h2>
        <p className="text-muted text-lg max-w-2xl mx-auto">
          Harga transparan, tanpa biaya tersembunyi. Pilih paket terbaik untukmu.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 items-start">
        {PLANS.map((plan, i) => (
          <motion.div
            key={plan.id}
            variants={fadeUp}
            custom={i}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
              plan.popular
                ? 'border-accent shadow-glow relative'
                : 'border-gray-100 shadow-card'
            }`}
          >
            {plan.popular && (
              <div className="bg-accent text-white text-xs font-bold uppercase tracking-widest text-center py-2">
                ⭐ Paling Populer
              </div>
            )}
            <div className={`p-7 ${plan.popular ? 'bg-primary' : 'bg-white'}`}>
              <h3 className={`text-2xl font-black mb-1 ${plan.popular ? 'text-white' : 'text-primary'}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span className={`text-3xl font-black ${plan.popular ? 'text-accent' : 'text-primary'}`}>
                  {formatCurrency(plan.price['1'])}
                </span>
                <span className={`text-sm ${plan.popular ? 'text-white/60' : 'text-muted'}`}>/bulan</span>
              </div>
              <p className={`text-sm ${plan.popular ? 'text-white/60' : 'text-muted'}`}>
                Hemat hingga {formatCurrency(plan.price['1'] * 12 - plan.price['12'])} / tahun
              </p>
            </div>
            <div className={`p-7 ${plan.popular ? 'bg-secondary' : 'bg-gray-50'}`}>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <CheckCircle2 className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-accent' : 'text-green-500'}`} />
                    <span className={`text-sm ${plan.popular ? 'text-white/80' : 'text-gray-700'}`}>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link to="/daftar">
                <Button
                  className={`w-full rounded-xl ${!plan.popular ? 'bg-primary hover:bg-secondary' : ''}`}
                >
                  Pilih {plan.name}
                </Button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
)

// ── TESTIMONIALS ──
const Testimonials: React.FC = () => (
  <SectionWrapper className="py-24 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div variants={fadeUp} className="text-center mb-16">
        <span className="text-accent text-sm font-bold uppercase tracking-widest">Testimoni</span>
        <h2 className="text-4xl sm:text-5xl font-black text-primary mt-3 mb-4 tracking-tight">
          Kata Member Kami
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.id}
            variants={fadeUp}
            custom={i}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="bg-white rounded-2xl p-6 shadow-card border border-gray-100"
          >
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <p className="text-gray-700 text-sm leading-relaxed mb-5">"{t.text}"</p>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent font-bold text-sm">
                {t.avatar}
              </div>
              <div>
                <p className="font-bold text-primary text-sm">{t.name}</p>
                <p className="text-muted text-xs">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </SectionWrapper>
)

// ── CTA BANNER ──
const CTABanner: React.FC = () => (
  <SectionWrapper className="py-24 bg-hero-gradient relative overflow-hidden">
    <div className="absolute inset-0 bg-noise opacity-20" />
    <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
      <motion.div variants={fadeUp}>
        <h2 className="heading-display text-5xl sm:text-7xl text-white mb-4 leading-none">
          SIAP BERGABUNG?
        </h2>
        <p className="text-white/70 text-xl mb-8 max-w-2xl mx-auto">
          Daftar sekarang dan dapatkan <span className="text-accent font-bold">sesi konsultasi pertama gratis!</span> Mulai transformasi fisikmu hari ini.
        </p>
        <Link to="/daftar">
          <Button size="lg" className="rounded-2xl px-10 text-lg gap-2">
            Daftar Gratis Sekarang
            <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </motion.div>
    </div>
  </SectionWrapper>
)

// ── FOOTER ──
const Footer: React.FC = () => (
  <footer id="kontak" className="bg-primary text-white py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <span className="heading-display text-xl tracking-widest">GYM CEMERLANG</span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed mb-5">
            Platform pendaftaran member gym online terpercaya. Bergabung dan mulai perjalanan fitnessmu bersama kami.
          </p>
          <div className="flex gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center hover:bg-accent transition-colors duration-200">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        <div>
          <p className="font-bold uppercase tracking-widest text-sm mb-4">Menu</p>
          <ul className="space-y-2.5">
            {['Beranda', 'Program', 'Fasilitas', 'Harga', 'Kontak'].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="text-white/50 hover:text-white text-sm transition-colors">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-bold uppercase tracking-widest text-sm mb-4">Program</p>
          <ul className="space-y-2.5">
            {['Fitness Dasar', 'Cardio Intensif', 'Strength Training', 'Yoga & Pilates'].map((l) => (
              <li key={l}>
                <a href="#program" className="text-white/50 hover:text-white text-sm transition-colors">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="font-bold uppercase tracking-widest text-sm mb-4">Kontak</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-white/50 text-sm">
              <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
              Jl. Raya Fitness No. 88, Surabaya, Jawa Timur 60111
            </li>
            <li className="flex items-center gap-3 text-white/50 text-sm">
              <Phone className="w-4 h-4 text-accent flex-shrink-0" />
              +62 31 1234 5678
            </li>
            <li className="flex items-center gap-3 text-white/50 text-sm">
              <Mail className="w-4 h-4 text-accent flex-shrink-0" />
              info@gymcemerlang.com
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white/40 text-sm">© 2024 Gym Cemerlang. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Privasi</a>
          <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Syarat & Ketentuan</a>
        </div>
      </div>
    </div>
  </footer>
)

// ── MAIN PAGE ──
const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Programs />
      <Pricing />
      <Testimonials />
      <CTABanner />
      <Footer />
    </div>
  )
}

export default LandingPage
