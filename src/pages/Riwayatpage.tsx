import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  Search, Dumbbell, ArrowLeft, CheckCircle2, Clock, XCircle,
  User, Mail, Phone, Calendar, Package, CreditCard, ShieldCheck,
  RefreshCw, AlertCircle, History, ChevronDown, ChevronUp,
  Copy, MapPin, Zap
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import Input from '@/components/ui/Input'
import { useMemberStore } from '@/store/memberStore'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Member, MemberStatus, MembershipPlan } from '@/types'
import { PLANS } from '@/lib/data'

// ── Status config ──
const STATUS_CONFIG: Record<MemberStatus, {
  label: string
  icon: React.ReactNode
  color: string
  bg: string
  border: string
  desc: string
  step: number
}> = {
  pending: {
    label: 'Menunggu Verifikasi',
    icon: <Clock className="w-6 h-6" />,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    desc: 'Pembayaran Anda sedang menunggu verifikasi oleh admin. Proses ini membutuhkan hingga 1×24 jam.',
    step: 1,
  },
  active: {
    label: 'Keanggotaan Aktif',
    icon: <CheckCircle2 className="w-6 h-6" />,
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
    desc: 'Keanggotaan Anda telah aktif! Anda sudah bisa menggunakan semua fasilitas gym sesuai paket.',
    step: 3,
  },
  expired: {
    label: 'Keanggotaan Kedaluwarsa',
    icon: <XCircle className="w-6 h-6" />,
    color: 'text-gray-500',
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    desc: 'Masa keanggotaan Anda telah berakhir. Silakan perpanjang untuk kembali menikmati fasilitas gym.',
    step: 4,
  },
}

const PLAN_LABEL: Record<MembershipPlan, string> = {
  basic: 'Basic',
  regular: 'Regular',
  premium: 'Premium',
}

// ── Progress Steps ──
const PROGRESS_STEPS = [
  { id: 1, label: 'Pendaftaran Diterima', desc: 'Data tersimpan di sistem' },
  { id: 2, label: 'Verifikasi Pembayaran', desc: 'Admin memproses pembayaran' },
  { id: 3, label: 'Keanggotaan Aktif',   desc: 'Akses gym terbuka' },
]

// ══════════════════════════════════════════
const RiwayatPage: React.FC = () => {
  const { members } = useMemberStore()
  const [query,     setQuery]     = useState('')
  const [results,   setResults]   = useState<Member[] | null>(null)
  const [searching, setSearching] = useState(false)
  const [searched,  setSearched]  = useState(false)

  const handleSearch = async () => {
    const q = query.trim()
    if (!q) { toast.error('Masukkan nomor referensi atau email terlebih dahulu'); return }

    setSearching(true)
    // Simulasi delay jaringan
    await new Promise(r => setTimeout(r, 900))

    const found = members.filter(m =>
      m.referenceNumber.toLowerCase() === q.toLowerCase() ||
      m.email.toLowerCase() === q.toLowerCase()
    )
    setResults(found)
    setSearched(true)
    setSearching(false)

    if (found.length === 0) toast.error('Data tidak ditemukan. Periksa kembali nomor referensi atau email Anda.')
    else toast.success(`${found.length} data pendaftaran ditemukan!`)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-accent rounded-xl flex items-center justify-center">
              <Dumbbell className="w-4 h-4 text-white" />
            </div>
            <span className="heading-display text-lg text-white tracking-widest">GYM CEMERLANG</span>
          </Link>
          <Link to="/" className="text-white/60 hover:text-white text-sm flex items-center gap-1.5 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Beranda
          </Link>
        </div>

        {/* Page title */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-10 pt-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-14 h-14 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <History className="w-7 h-7 text-accent" />
            </div>
            <h1 className="heading-display text-4xl text-white tracking-widest mb-2">CEK STATUS PENDAFTARAN</h1>
            <p className="text-white/60 text-sm max-w-md mx-auto">
              Masukkan <strong className="text-white/80">nomor referensi</strong> atau <strong className="text-white/80">alamat email</strong> yang digunakan saat mendaftar.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Search Card */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-white rounded-2xl shadow-card-hover border border-gray-100 p-6"
        >
          <div className="flex gap-3">
            <div className="flex-1">
              <Input
                placeholder="Contoh: GYM-MO1GLM9Y-HE0E  atau  email@gmail.com"
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                icon={<Search className="w-4 h-4" />}
              />
            </div>
            <Button
              onClick={handleSearch}
              loading={searching}
              className="rounded-xl px-6 flex-shrink-0"
            >
              Cari
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-xs text-muted">Coba contoh:</span>
            {members.slice(0, 3).map(m => (
              <button
                key={m.id}
                onClick={() => setQuery(m.referenceNumber)}
                className="text-xs text-accent hover:underline font-medium bg-red-50 px-2 py-1 rounded-lg border border-red-100 transition-colors hover:bg-red-100"
              >
                {m.referenceNumber}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Results */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-5">
        <AnimatePresence mode="wait">
          {/* Empty / not searched */}
          {!searched && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
                  {[
                    { icon: Search, label: 'Masukkan kode / email' },
                    { icon: Zap,    label: 'Sistem mencari data' },
                    { icon: CheckCircle2, label: 'Lihat status real-time' },
                  ].map(({ icon: Icon, label }, i) => (
                    <div key={label} className="text-center">
                      <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-2">
                        <Icon className="w-6 h-6 text-muted" />
                      </div>
                      <p className="text-xs text-muted leading-tight">{label}</p>
                    </div>
                  ))}
                </div>
                <p className="text-muted text-sm mt-6">Masukkan nomor referensi atau email Anda untuk melihat status pendaftaran.</p>
              </div>
            </motion.div>
          )}

          {/* No results */}
          {searched && results?.length === 0 && (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-white rounded-2xl p-10 shadow-card border border-gray-100 text-center"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-black text-primary text-xl mb-2">Data Tidak Ditemukan</h3>
              <p className="text-muted text-sm max-w-xs mx-auto mb-6">
                Nomor referensi atau email yang Anda masukkan tidak terdaftar. Pastikan penulisannya benar.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-left max-w-sm mx-auto">
                <p className="text-xs font-bold text-amber-700 mb-2">Tips pencarian:</p>
                <ul className="text-xs text-amber-600 space-y-1">
                  <li>• Nomor referensi format: <strong>GYM-XXXXXXXX-XXXX</strong></li>
                  <li>• Gunakan email yang didaftarkan saat mendaftar</li>
                  <li>• Huruf kapital <strong>tidak</strong> berpengaruh</li>
                  <li>• Periksa inbox email untuk nomor referensi</li>
                </ul>
              </div>
              <button
                onClick={() => { setQuery(''); setSearched(false); setResults(null) }}
                className="mt-4 text-sm text-accent hover:underline font-semibold flex items-center gap-1.5 mx-auto"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Cari Ulang
              </button>
            </motion.div>
          )}

          {/* Results found */}
          {searched && results && results.length > 0 && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold text-primary">
                  {results.length} pendaftaran ditemukan
                </p>
                <button
                  onClick={() => { setQuery(''); setSearched(false); setResults(null) }}
                  className="text-xs text-accent hover:underline font-semibold flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Cari lagi
                </button>
              </div>

              {results.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <MemberStatusCard member={member} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer note */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-12 text-center">
        <p className="text-xs text-muted">
          Butuh bantuan?{' '}
          <a href="/#kontak" className="text-accent font-semibold hover:underline">Hubungi admin</a>
          {' '}atau WhatsApp{' '}
          <a href="https://wa.me/6231123456789" className="text-accent font-semibold hover:underline">+62 31 1234 5678</a>
        </p>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════
// Member Status Card
// ══════════════════════════════════════════
const MemberStatusCard: React.FC<{ member: Member }> = ({ member }) => {
  const [expanded, setExpanded] = useState(true)
  const cfg     = STATUS_CONFIG[member.status]
  const plan    = PLANS.find(p => p.id === member.plan)!
  const price   = plan.price[member.duration]

  const copyRef = () => {
    navigator.clipboard.writeText(member.referenceNumber)
    toast.success('Nomor referensi disalin!')
  }

  // Hitung sisa hari (jika aktif)
  const today    = new Date()
  const endDate  = new Date(member.endDate)
  const daysLeft = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className={`bg-white rounded-2xl shadow-card border-2 ${cfg.border} overflow-hidden`}>
      {/* Status Header */}
      <div className={`${cfg.bg} px-6 py-5 border-b ${cfg.border}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl ${cfg.bg} border-2 ${cfg.border} flex items-center justify-center ${cfg.color} flex-shrink-0`}>
              {cfg.icon}
            </div>
            <div>
              <p className={`font-black text-lg ${cfg.color}`}>{cfg.label}</p>
              <p className="text-gray-600 text-sm mt-0.5 max-w-xs">{cfg.desc}</p>
            </div>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0 mt-1"
          >
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>

        {/* Sisa hari jika aktif */}
        {member.status === 'active' && daysLeft > 0 && (
          <div className="mt-4 flex items-center gap-2 bg-white/70 rounded-xl px-4 py-2.5 border border-green-100 w-fit">
            <Calendar className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span className="text-sm text-green-700">
              Aktif hingga <strong>{formatDate(member.endDate)}</strong>
              {' — '}
              <span className={daysLeft <= 7 ? 'text-red-600 font-bold' : 'font-semibold'}>
                {daysLeft > 0 ? `${daysLeft} hari lagi` : 'Hari ini berakhir'}
              </span>
            </span>
          </div>
        )}

        {/* Expired call to action */}
        {member.status === 'expired' && (
          <div className="mt-4">
            <Link to="/daftar">
              <Button size="sm" className="rounded-xl gap-2">
                <RefreshCw className="w-4 h-4" />
                Perpanjang Keanggotaan
              </Button>
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 py-5 space-y-5">

              {/* Progress timeline */}
              <ProgressTimeline status={member.status} />

              {/* Nomor Referensi */}
              <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
                <p className="text-xs text-muted uppercase tracking-wide font-semibold mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                  Nomor Referensi
                </p>
                <div className="flex items-center justify-between bg-white rounded-lg px-3 py-2.5 border border-gray-200">
                  <span className="font-black text-primary tracking-widest text-sm">{member.referenceNumber}</span>
                  <button onClick={copyRef} className="p-1.5 rounded-lg hover:bg-gray-100 text-muted transition-colors" title="Salin">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Info grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Data Diri */}
                <div className="space-y-3">
                  <p className="text-xs font-bold text-muted uppercase tracking-wide">Data Pendaftar</p>
                  {[
                    { icon: User,     label: 'Nama',        value: member.name },
                    { icon: Mail,     label: 'Email',       value: member.email },
                    { icon: Phone,    label: 'No. HP',      value: member.phone },
                    { icon: MapPin,   label: 'Alamat',      value: member.address },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-2.5">
                      <div className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5 text-muted" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-muted">{label}</p>
                        <p className="text-sm font-semibold text-primary break-words">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Keanggotaan */}
                <div className="space-y-3">
                  <p className="text-xs font-bold text-muted uppercase tracking-wide">Detail Keanggotaan</p>
                  {[
                    { icon: Package,     label: 'Paket',          value: PLAN_LABEL[member.plan] },
                    { icon: Calendar,    label: 'Durasi',         value: `${member.duration} Bulan` },
                    { icon: CreditCard,  label: 'Total Bayar',    value: formatCurrency(price) },
                    { icon: Clock,       label: 'Tgl Daftar',     value: formatDate(member.registeredAt) },
                    { icon: CheckCircle2,label: 'Mulai Aktif',    value: formatDate(member.startDate) },
                    { icon: XCircle,     label: 'Berakhir',       value: formatDate(member.endDate) },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-2.5">
                      <div className="w-7 h-7 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-3.5 h-3.5 text-muted" />
                      </div>
                      <div>
                        <p className="text-xs text-muted">{label}</p>
                        <p className="text-sm font-semibold text-primary">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fitur paket */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <p className="text-xs font-bold text-muted uppercase tracking-wide mb-3">
                  Fitur Paket {PLAN_LABEL[member.plan]}
                </p>
                <ul className="grid sm:grid-cols-2 gap-1.5">
                  {plan.features.map(feat => (
                    <li key={feat} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Catatan pending */}
              {member.status === 'pending' && (
                <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-amber-800 mb-1">Belum dikonfirmasi</p>
                    <p className="text-amber-700 text-xs leading-relaxed">
                      Jika Anda sudah melakukan pembayaran namun status masih <em>Menunggu Verifikasi</em> lebih dari 24 jam,
                      hubungi admin dengan menyertakan <strong>nomor referensi</strong> dan <strong>bukti transfer</strong> Anda.
                    </p>
                    <div className="flex gap-2 mt-3">
                      <a href="https://wa.me/6231123456789" target="_blank" rel="noopener noreferrer">
                        <Button size="sm" className="rounded-lg gap-1.5 text-xs px-3 py-2">
                          WhatsApp Admin
                        </Button>
                      </a>
                      <a href="mailto:admin@gymcemerlang.com">
                        <Button size="sm" variant="outline" className="rounded-lg gap-1.5 text-xs px-3 py-2 border-amber-300 text-amber-700 hover:bg-amber-100">
                          Kirim Email
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Progress Timeline ──
const ProgressTimeline: React.FC<{ status: MemberStatus }> = ({ status }) => {
  const activeStep = STATUS_CONFIG[status].step

  return (
    <div className="relative">
      <p className="text-xs font-bold text-muted uppercase tracking-wide mb-4">Progress Pendaftaran</p>
      <div className="flex items-start gap-0">
        {PROGRESS_STEPS.map((step, i) => {
          const done    = activeStep > step.id
          const current = activeStep === step.id || (status === 'active' && step.id === 3) || (status === 'expired' && step.id === 3)
          const isLast  = i === PROGRESS_STEPS.length - 1

          return (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center flex-shrink-0">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                    done || current
                      ? 'bg-accent border-accent text-white shadow-glow-sm'
                      : 'bg-white border-gray-200 text-gray-300'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <span className="text-xs font-black">{step.id}</span>
                  )}
                </motion.div>
                <div className="text-center mt-2 max-w-[80px]">
                  <p className={`text-xs font-bold leading-tight ${done || current ? 'text-primary' : 'text-gray-300'}`}>{step.label}</p>
                  <p className={`text-xs mt-0.5 leading-tight hidden sm:block ${done || current ? 'text-muted' : 'text-gray-200'}`}>{step.desc}</p>
                </div>
              </div>
              {!isLast && (
                <div className="flex-1 mt-4 mx-1">
                  <div className="h-0.5 w-full bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: done ? '100%' : '0%' }}
                      transition={{ duration: 0.6, delay: i * 0.2 }}
                      className="h-full bg-accent rounded-full"
                    />
                  </div>
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}

export default RiwayatPage