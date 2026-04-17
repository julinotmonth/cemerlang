import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import {
  Dumbbell, ArrowLeft, ArrowRight, CheckCircle2, Copy, Home,
  Building2, Smartphone, Clock, ShieldCheck, AlertCircle, QrCode, Info,
  History
} from 'lucide-react'
import Stepper from '@/components/ui/Stepper'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import { PLANS } from '@/lib/data'
import { formatCurrency, formatDate } from '@/lib/utils'
import { useMemberStore } from '@/store/memberStore'
import { MembershipPlan, MembershipDuration, RegistrationFormData, Member } from '@/types'

// ── Validation ──
const step1Schema = z.object({
  name:      z.string().min(3, 'Nama minimal 3 karakter'),
  email:     z.string().email('Format email tidak valid'),
  phone:     z.string().min(10, 'Nomor HP minimal 10 digit').max(15),
  birthDate: z.string().min(1, 'Tanggal lahir wajib diisi'),
  gender:    z.enum(['male', 'female'], { required_error: 'Pilih jenis kelamin' }),
  address:   z.string().min(10, 'Alamat minimal 10 karakter'),
})
type Step1Data = z.infer<typeof step1Schema>

const STEPS = [
  { id: 1, label: 'Data Pribadi', description: 'Isi data diri' },
  { id: 2, label: 'Pilih Paket',  description: 'Pilih keanggotaan' },
  { id: 3, label: 'Pembayaran',   description: 'Metode bayar' },
  { id: 4, label: 'Konfirmasi',   description: 'Review & kirim' },
]

const DURATION_OPTIONS: { value: MembershipDuration; label: string; discount?: string }[] = [
  { value: '1',  label: '1 Bulan' },
  { value: '3',  label: '3 Bulan',  discount: 'Hemat 7%' },
  { value: '6',  label: '6 Bulan',  discount: 'Hemat 13%' },
  { value: '12', label: '1 Tahun',  discount: 'Hemat 20%' },
]

type PaymentMethod = 'transfer_bca' | 'transfer_mandiri' | 'transfer_bni' | 'qris' | 'gopay' | 'ovo'

interface PaymentOption {
  id: PaymentMethod
  label: string
  icon: React.ReactNode
  desc: string
  group: 'bank' | 'ewallet'
  accountNumber?: string
  accountName?: string
}

const PAYMENT_OPTIONS: PaymentOption[] = [
  { id: 'transfer_bca',     label: 'BCA',     icon: <Building2 className="w-5 h-5" />,   desc: 'Transfer Bank BCA',       group: 'bank',    accountNumber: '1234 5678 90',    accountName: 'GYM CEMERLANG' },
  { id: 'transfer_mandiri', label: 'Mandiri', icon: <Building2 className="w-5 h-5" />,   desc: 'Transfer Bank Mandiri',   group: 'bank',    accountNumber: '9876 5432 1011',  accountName: 'GYM CEMERLANG' },
  { id: 'transfer_bni',     label: 'BNI',     icon: <Building2 className="w-5 h-5" />,   desc: 'Transfer Bank BNI',       group: 'bank',    accountNumber: '1122 3344 5566',  accountName: 'GYM CEMERLANG' },
  { id: 'qris',             label: 'QRIS',    icon: <QrCode className="w-5 h-5" />,      desc: 'Scan QR Code',            group: 'ewallet' },
  { id: 'gopay',            label: 'GoPay',   icon: <Smartphone className="w-5 h-5" />,  desc: 'Dompet Digital GoPay',    group: 'ewallet', accountNumber: '0812 3456 7890',  accountName: 'GYM CEMERLANG' },
  { id: 'ovo',              label: 'OVO',     icon: <Smartphone className="w-5 h-5" />,  desc: 'Dompet Digital OVO',      group: 'ewallet', accountNumber: '0812 3456 7890',  accountName: 'GYM CEMERLANG' },
]

const slideVariants = {
  enter:  (dir: number) => ({ x: dir * 60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit:   (dir: number) => ({ x: dir * -60, opacity: 0 }),
}

// ══════════════════════════════════════════
// MAIN PAGE
// ══════════════════════════════════════════
const RegisterPage: React.FC = () => {
  const { addMember } = useMemberStore()

  const [currentStep,      setCurrentStep]      = useState(1)
  const [direction,        setDirection]         = useState(1)
  const [selectedPlan,     setSelectedPlan]      = useState<MembershipPlan>('regular')
  const [selectedDuration, setSelectedDuration]  = useState<MembershipDuration>('1')
  const [selectedPayment,  setSelectedPayment]   = useState<PaymentMethod | null>(null)
  const [agreeTerms,       setAgreeTerms]        = useState(false)
  const [submitting,       setSubmitting]        = useState(false)
  const [submitted,        setSubmitted]         = useState(false)
  const [newMember,        setNewMember]         = useState<Member | null>(null)
  const [step1Data,        setStep1Data]         = useState<Step1Data | null>(null)
  const [paymentProof,     setPaymentProof]      = useState('')

  const { register, handleSubmit, formState: { errors } } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
  })

  const currentPlan           = PLANS.find(p => p.id === selectedPlan)!
  const price                 = currentPlan.price[selectedDuration]
  const selectedPaymentOption = PAYMENT_OPTIONS.find(p => p.id === selectedPayment)

  const goNext = () => { setDirection(1);  setCurrentStep(s => s + 1) }
  const goPrev = () => { setDirection(-1); setCurrentStep(s => s - 1) }

  const handleStep1Submit = (data: Step1Data) => { setStep1Data(data); goNext() }

  const handleStep3Next = () => {
    if (!selectedPayment) { toast.error('Pilih metode pembayaran terlebih dahulu'); return }
    goNext()
  }

  const handleFinalSubmit = async () => {
    if (!agreeTerms) { toast.error('Anda harus menyetujui syarat & ketentuan'); return }
    if (!step1Data) return
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1500))
    const member = addMember({ ...step1Data, plan: selectedPlan, duration: selectedDuration, agreeTerms })
    setNewMember(member)
    setSubmitted(true)
    setSubmitting(false)
    toast.success('Pendaftaran berhasil!')
  }

  if (submitted && newMember) {
    return <SuccessState member={newMember} price={price} paymentMethod={selectedPaymentOption} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary py-6">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-accent rounded-xl flex items-center justify-center">
              <Dumbbell className="w-4 h-4 text-white" />
            </div>
            <span className="heading-display text-lg text-white tracking-widest">GYM CEMERLANG</span>
          </Link>
          <Link to="/" className="text-white/60 hover:text-white text-sm flex items-center gap-1 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Link>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="mb-10">
          <Stepper steps={STEPS} currentStep={currentStep} />
        </div>

        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={currentStep}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* ─── STEP 1 ─── */}
            {currentStep === 1 && (
              <form onSubmit={handleSubmit(handleStep1Submit)}>
                <div className="bg-white rounded-2xl p-7 shadow-card border border-gray-100">
                  <h2 className="text-2xl font-black text-primary mb-1">Data Pribadi</h2>
                  <p className="text-muted text-sm mb-6">Isi informasi diri Anda dengan benar dan lengkap.</p>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="sm:col-span-2">
                      <Input label="Nama Lengkap" placeholder="Masukkan nama lengkap Anda" required error={errors.name?.message} {...register('name')} />
                    </div>
                    <Input label="Email" type="email" placeholder="nama@email.com" required error={errors.email?.message} {...register('email')} />
                    <Input label="Nomor HP" placeholder="08xxxxxxxxxx" required error={errors.phone?.message} {...register('phone')} />
                    <Input label="Tanggal Lahir" type="date" required error={errors.birthDate?.message} {...register('birthDate')} />
                    <Select
                      label="Jenis Kelamin" required error={errors.gender?.message}
                      options={[{ value: 'male', label: 'Laki-laki' }, { value: 'female', label: 'Perempuan' }]}
                      placeholder="Pilih jenis kelamin"
                      {...register('gender')}
                    />
                    <div className="sm:col-span-2">
                      <Textarea label="Alamat Lengkap" placeholder="Jl. Nama Jalan No. X, Kelurahan, Kecamatan, Kota" required error={errors.address?.message} {...register('address')} />
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <Button type="submit" size="lg" className="rounded-xl gap-2">Lanjutkan <ArrowRight className="w-5 h-5" /></Button>
                </div>
              </form>
            )}

            {/* ─── STEP 2 ─── */}
            {currentStep === 2 && (
              <div>
                <div className="bg-white rounded-2xl p-7 shadow-card border border-gray-100">
                  <h2 className="text-2xl font-black text-primary mb-1">Pilih Paket Keanggotaan</h2>
                  <p className="text-muted text-sm mb-6">Pilih paket yang sesuai dengan kebutuhan Anda.</p>
                  <div className="grid sm:grid-cols-3 gap-4 mb-8">
                    {PLANS.map((plan) => (
                      <motion.button key={plan.id} type="button" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`relative rounded-2xl p-5 border-2 text-left transition-all duration-200 ${selectedPlan === plan.id ? 'border-accent bg-red-50 shadow-glow-sm' : 'border-gray-200 bg-gray-50 hover:border-gray-300'}`}
                      >
                        {plan.popular && <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold px-3 py-0.5 rounded-full">Populer</span>}
                        <p className={`font-black text-lg ${selectedPlan === plan.id ? 'text-accent' : 'text-primary'}`}>{plan.name}</p>
                        <p className="text-2xl font-black mt-1 text-primary">{formatCurrency(plan.price['1'])}</p>
                        <p className="text-xs text-muted">/bulan</p>
                        {selectedPlan === plan.id && <div className="absolute top-3 right-3"><CheckCircle2 className="w-5 h-5 text-accent" /></div>}
                      </motion.button>
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary/80 mb-3">Durasi Keanggotaan</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {DURATION_OPTIONS.map((dur) => (
                        <motion.button key={dur.value} type="button" whileTap={{ scale: 0.95 }} onClick={() => setSelectedDuration(dur.value)}
                          className={`rounded-xl p-3 border-2 text-center transition-all duration-200 ${selectedDuration === dur.value ? 'border-accent bg-red-50' : 'border-gray-200 bg-gray-50 hover:border-gray-300'}`}
                        >
                          <p className={`font-bold text-sm ${selectedDuration === dur.value ? 'text-accent' : 'text-primary'}`}>{dur.label}</p>
                          {dur.discount && <p className="text-xs text-green-600 font-semibold mt-0.5">{dur.discount}</p>}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-primary/5 rounded-xl border border-primary/10">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-muted">Paket {currentPlan.name} × {selectedDuration} bulan</span>
                      <span className="font-black text-xl text-primary">{formatCurrency(price)}</span>
                    </div>
                    <p className="text-xs text-muted mt-1">{formatCurrency(currentPlan.price['1'])}/bulan × {selectedDuration} bulan</p>
                  </div>
                </div>
                <div className="mt-6 flex justify-between">
                  <Button variant="outline" size="lg" onClick={goPrev} className="rounded-xl gap-2 border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-800"><ArrowLeft className="w-5 h-5" /> Kembali</Button>
                  <Button size="lg" onClick={goNext} className="rounded-xl gap-2">Lanjutkan <ArrowRight className="w-5 h-5" /></Button>
                </div>
              </div>
            )}

            {/* ─── STEP 3: PEMBAYARAN ─── */}
            {currentStep === 3 && (
              <div>
                <div className="bg-white rounded-2xl p-7 shadow-card border border-gray-100 space-y-6">
                  <div>
                    <h2 className="text-2xl font-black text-primary mb-1">Metode Pembayaran</h2>
                    <p className="text-muted text-sm">Pilih cara pembayaran yang paling nyaman untuk Anda.</p>
                  </div>

                  {/* Total */}
                  <div className="flex items-center justify-between bg-accent/5 border border-accent/20 rounded-xl px-5 py-4">
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wide font-semibold">Total Pembayaran</p>
                      <p className="text-3xl font-black text-accent mt-0.5">{formatCurrency(price)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted">Paket</p>
                      <p className="font-bold text-primary capitalize">{selectedPlan} · {selectedDuration} bln</p>
                    </div>
                  </div>

                  {/* Transfer Bank */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3 flex items-center gap-2">
                      <Building2 className="w-3.5 h-3.5" /> Transfer Bank
                    </p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {PAYMENT_OPTIONS.filter(p => p.group === 'bank').map(opt => (
                        <PaymentCard key={opt.id} option={opt} selected={selectedPayment === opt.id} onSelect={() => setSelectedPayment(opt.id)} />
                      ))}
                    </div>
                  </div>

                  {/* E-Wallet */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted mb-3 flex items-center gap-2">
                      <Smartphone className="w-3.5 h-3.5" /> E-Wallet / QRIS
                    </p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {PAYMENT_OPTIONS.filter(p => p.group === 'ewallet').map(opt => (
                        <PaymentCard key={opt.id} option={opt} selected={selectedPayment === opt.id} onSelect={() => setSelectedPayment(opt.id)} />
                      ))}
                    </div>
                  </div>

                  {/* Detail setelah dipilih */}
                  <AnimatePresence>
                    {selectedPaymentOption && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <PaymentDetail option={selectedPaymentOption} price={price} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Nomor referensi transfer */}
                  {selectedPayment && selectedPayment !== 'qris' && (
                    <div>
                      <label className="block text-sm font-semibold text-primary/80 mb-1.5">
                        Nomor Referensi Transfer <span className="text-muted font-normal text-xs">(opsional)</span>
                      </label>
                      <Input
                        placeholder="Contoh: TRF20240301123456"
                        value={paymentProof}
                        onChange={e => setPaymentProof(e.target.value)}
                      />
                      <p className="text-xs text-muted mt-1.5 flex items-start gap-1.5">
                        <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-blue-400" />
                        Isi nomor referensi dari bukti transfer Anda untuk mempercepat verifikasi admin.
                      </p>
                    </div>
                  )}

                  {/* Warning */}
                  <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-xl p-4">
                    <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-amber-800">
                      <p className="font-semibold mb-1">Penting!</p>
                      <p>Keanggotaan akan diaktifkan dalam <strong>1×24 jam</strong> setelah pembayaran terverifikasi oleh admin. Simpan bukti pembayaran Anda.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-between">
                  <Button variant="outline" size="lg" onClick={goPrev} className="rounded-xl gap-2 border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-800"><ArrowLeft className="w-5 h-5" /> Kembali</Button>
                  <Button size="lg" onClick={handleStep3Next} className="rounded-xl gap-2">Lanjutkan <ArrowRight className="w-5 h-5" /></Button>
                </div>
              </div>
            )}

            {/* ─── STEP 4: KONFIRMASI ─── */}
            {currentStep === 4 && step1Data && (
              <div>
                <div className="bg-white rounded-2xl p-7 shadow-card border border-gray-100">
                  <h2 className="text-2xl font-black text-primary mb-1">Konfirmasi Data</h2>
                  <p className="text-muted text-sm mb-6">Periksa kembali semua data sebelum mengirim pendaftaran.</p>
                  <div className="space-y-5">
                    {/* Personal */}
                    <SummarySection title="Data Pribadi" color="gray">
                      <div className="grid sm:grid-cols-2 gap-4">
                        {[
                          { label: 'Nama Lengkap', value: step1Data.name },
                          { label: 'Email',         value: step1Data.email },
                          { label: 'No. HP',        value: step1Data.phone },
                          { label: 'Tgl Lahir',     value: formatDate(step1Data.birthDate) },
                          { label: 'Jenis Kelamin', value: step1Data.gender === 'male' ? 'Laki-laki' : 'Perempuan' },
                          { label: 'Alamat',        value: step1Data.address },
                        ].map(({ label, value }) => (
                          <div key={label}>
                            <p className="text-xs text-muted uppercase tracking-wide mb-0.5">{label}</p>
                            <p className="text-sm font-semibold text-primary">{value}</p>
                          </div>
                        ))}
                      </div>
                    </SummarySection>

                    {/* Paket */}
                    <SummarySection title="Paket Keanggotaan" color="red">
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div><p className="text-xs text-muted uppercase tracking-wide mb-0.5">Paket</p><p className="font-bold text-primary capitalize">{selectedPlan}</p></div>
                        <div><p className="text-xs text-muted uppercase tracking-wide mb-0.5">Durasi</p><p className="font-bold text-primary">{selectedDuration} Bulan</p></div>
                        <div><p className="text-xs text-muted uppercase tracking-wide mb-0.5">Total</p><p className="text-lg font-black text-accent">{formatCurrency(price)}</p></div>
                      </div>
                    </SummarySection>

                    {/* Pembayaran */}
                    <SummarySection title="Metode Pembayaran" color="blue">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
                          {selectedPaymentOption?.icon}
                        </div>
                        <div>
                          <p className="font-bold text-primary text-sm">{selectedPaymentOption?.label}</p>
                          <p className="text-xs text-muted">{selectedPaymentOption?.desc}</p>
                        </div>
                      </div>
                    </SummarySection>
                  </div>

                  {/* Terms */}
                  <div className="mt-6 flex items-start gap-3">
                    <input type="checkbox" id="terms" checked={agreeTerms} onChange={e => setAgreeTerms(e.target.checked)} className="w-4 h-4 mt-0.5 accent-accent cursor-pointer" />
                    <label htmlFor="terms" className="text-sm text-gray-600 cursor-pointer leading-relaxed">
                      Saya menyetujui <a href="#" className="text-accent font-semibold hover:underline">Syarat & Ketentuan</a> dan <a href="#" className="text-accent font-semibold hover:underline">Kebijakan Privasi</a> Gym Cemerlang.
                    </label>
                  </div>
                </div>
                <div className="mt-6 flex justify-between">
                  <Button variant="outline" size="lg" onClick={goPrev} className="rounded-xl gap-2 border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-800"><ArrowLeft className="w-5 h-5" /> Kembali</Button>
                  <Button size="lg" onClick={handleFinalSubmit} loading={submitting} disabled={!agreeTerms} className="rounded-xl gap-2">Kirim Pendaftaran <ArrowRight className="w-5 h-5" /></Button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

// ── Helper: Summary Section ──
const SummarySection: React.FC<{ title: string; color: 'gray' | 'red' | 'blue'; children: React.ReactNode }> = ({ title, color, children }) => {
  const headerBg = { gray: 'bg-gray-50 border-gray-100', red: 'bg-accent', blue: 'bg-blue-600' }
  const headerText = { gray: 'text-primary', red: 'text-white', blue: 'text-white' }
  const borderColor = { gray: 'border-gray-100', red: 'border-accent/30', blue: 'border-blue-100' }
  const bgColor = { gray: '', red: 'bg-red-50', blue: 'bg-blue-50' }

  return (
    <div className={`rounded-xl border-2 ${borderColor[color]} overflow-hidden`}>
      <div className={`${headerBg[color]} px-5 py-3 border-b ${borderColor[color]}`}>
        <p className={`text-sm font-bold uppercase tracking-wide ${headerText[color]}`}>{title}</p>
      </div>
      <div className={`px-5 py-4 ${bgColor[color]}`}>{children}</div>
    </div>
  )
}

// ── Payment Card ──
const PaymentCard: React.FC<{ option: PaymentOption; selected: boolean; onSelect: () => void }> = ({ option, selected, onSelect }) => (
  <motion.button
    type="button"
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.97 }}
    onClick={onSelect}
    className={`relative rounded-xl p-4 border-2 text-left transition-all duration-200 w-full ${selected ? 'border-accent bg-red-50 shadow-glow-sm' : 'border-gray-200 bg-gray-50 hover:border-gray-300'}`}
  >
    <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${selected ? 'bg-accent text-white' : 'bg-white text-gray-500 border border-gray-200'}`}>
      {option.icon}
    </div>
    <p className={`font-bold text-sm ${selected ? 'text-accent' : 'text-primary'}`}>{option.label}</p>
    <p className="text-xs text-muted mt-0.5">{option.desc}</p>
    {selected && <div className="absolute top-2.5 right-2.5"><CheckCircle2 className="w-4 h-4 text-accent" /></div>}
  </motion.button>
)

// ── Payment Detail ──
const PaymentDetail: React.FC<{ option: PaymentOption; price: number }> = ({ option, price }) => {
  const copy = (text: string) => { navigator.clipboard.writeText(text); toast.success('Disalin!') }

  return (
    <div className="bg-primary/5 border border-primary/10 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="w-5 h-5 text-green-500" />
        <p className="font-bold text-primary text-sm">Detail Pembayaran — {option.label}</p>
      </div>

      {option.id === 'qris' ? (
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="w-36 h-36 bg-white border-2 border-primary rounded-xl flex items-center justify-center shadow-sm">
            <div className="grid grid-cols-7 gap-0.5 p-2 opacity-80">
              {Array.from({ length: 49 }).map((_, i) => (
                <div key={i} className={`w-3 h-3 rounded-sm ${[0,1,2,3,4,5,6,7,13,14,20,21,27,28,34,35,41,42,43,44,45,46,47,48,8,10,12,15,17,19,22,24,26,29,31,33,36,38,40].includes(i) ? 'bg-primary' : 'bg-transparent'}`} />
              ))}
            </div>
          </div>
          <p className="text-sm text-muted text-center">Scan menggunakan aplikasi bank atau e-wallet apapun</p>
          <p className="font-black text-accent text-2xl">{formatCurrency(price)}</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-100">
            <div>
              <p className="text-xs text-muted uppercase tracking-wide">Nomor Rekening / No. HP</p>
              <p className="font-black text-primary text-lg tracking-widest">{option.accountNumber}</p>
            </div>
            <button onClick={() => copy(option.accountNumber!.replace(/\s/g, ''))} className="p-2 rounded-lg bg-gray-50 hover:bg-accent hover:text-white text-gray-500 transition-all">
              <Copy className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-100">
            <div>
              <p className="text-xs text-muted uppercase tracking-wide">Atas Nama</p>
              <p className="font-bold text-primary">{option.accountName}</p>
            </div>
          </div>
          <div className="flex items-center justify-between bg-accent/10 rounded-xl px-4 py-3 border border-accent/20">
            <div>
              <p className="text-xs text-muted uppercase tracking-wide">Jumlah Transfer (tepat)</p>
              <p className="font-black text-accent text-xl">{formatCurrency(price)}</p>
            </div>
            <button onClick={() => copy(String(price))} className="p-2 rounded-lg bg-white hover:bg-accent hover:text-white text-accent transition-all">
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 mt-4 text-xs text-muted">
        <Clock className="w-3.5 h-3.5 flex-shrink-0" />
        Transfer tepat sesuai nominal untuk mempercepat verifikasi admin.
      </div>
    </div>
  )
}

// ── Success State ──
const SuccessState: React.FC<{ member: Member; price: number; paymentMethod?: PaymentOption }> = ({ member, price, paymentMethod }) => {
  const copyRef = () => { navigator.clipboard.writeText(member.referenceNumber); toast.success('Nomor referensi disalin!') }
  const parts = member.referenceNumber.split('-') // ['GYM', 'TIMESTAMP', 'RANDOM']

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white rounded-3xl shadow-card-hover border border-gray-100 max-w-lg w-full overflow-hidden"
      >
        {/* Top */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-7 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3"
          >
            <CheckCircle2 className="w-9 h-9 text-green-500" />
          </motion.div>
          <h2 className="text-2xl font-black text-white">Pendaftaran Berhasil! 🎉</h2>
          <p className="text-white/80 text-sm mt-1">Selamat datang, {member.name.split(' ')[0]}!</p>
        </div>

        <div className="p-7 space-y-5">
          {/* ── Nomor Referensi + Penjelasan Lengkap ── */}
          <div className="bg-primary/5 border border-primary/15 rounded-2xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-accent" />
              <p className="font-bold text-primary">Nomor Referensi Pendaftaran Anda</p>
            </div>

            {/* Display */}
            <div className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-200 mb-4">
              <p className="font-black text-primary text-lg tracking-widest">{member.referenceNumber}</p>
              <button onClick={copyRef} className="p-1.5 rounded-lg hover:bg-gray-100 text-muted transition-colors" title="Salin">
                <Copy className="w-4 h-4" />
              </button>
            </div>

            {/* Decode anatomy */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                { code: parts[0], label: 'Kode Gym',   desc: 'Identitas bisnis' },
                { code: parts[1], label: 'Timestamp',  desc: 'Waktu pendaftaran (Base36)' },
                { code: parts[2], label: 'Kode Unik',  desc: 'Random ID anti-duplikat' },
              ].map(item => (
                <div key={item.code} className="bg-white rounded-xl p-3 border border-gray-100 text-center">
                  <p className="font-black text-accent text-sm tracking-wider">{item.code}</p>
                  <p className="text-xs font-bold text-primary mt-1">{item.label}</p>
                  <p className="text-xs text-muted mt-0.5 leading-tight">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Gunanya apa */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-xs font-bold text-blue-800 uppercase tracking-wide mb-2">🔑 Fungsi Nomor Referensi</p>
              <ul className="text-xs text-blue-700 space-y-1.5">
                <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5 flex-shrink-0">●</span><span><strong>Identifikasi unik</strong> — setiap pendaftaran memiliki kode berbeda, tidak bisa duplikat</span></li>
                <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5 flex-shrink-0">●</span><span><strong>Konfirmasi pembayaran</strong> — kirim ke admin bersama bukti transfer agar diproses lebih cepat</span></li>
                <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5 flex-shrink-0">●</span><span><strong>Bukti resmi pendaftaran</strong> — simpan sebagai tanda terima digital pendaftaran Anda</span></li>
                <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5 flex-shrink-0">●</span><span><strong>Pelacakan status</strong> — admin menggunakan kode ini untuk melacak & mengaktifkan akun Anda</span></li>
                <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5 flex-shrink-0">●</span><span><strong>Hubungi CS</strong> — sebutkan kode ini saat tanya status atau ada kendala dengan keanggotaan</span></li>
              </ul>
            </div>
          </div>

          {/* Ringkasan */}
          <div className="rounded-xl border border-gray-100 overflow-hidden">
            <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-100">
              <p className="text-xs font-bold text-muted uppercase tracking-wide">Ringkasan</p>
            </div>
            <div className="px-4 py-3 space-y-2.5">
              {[
                { label: 'Nama',       value: member.name },
                { label: 'Paket',      value: `${member.plan.charAt(0).toUpperCase() + member.plan.slice(1)} · ${member.duration} Bulan` },
                { label: 'Total',      value: formatCurrency(price), accent: true },
                { label: 'Pembayaran', value: paymentMethod?.label ?? '-' },
                { label: 'Status',     value: 'Menunggu Verifikasi', warn: true },
              ].map(({ label, value, accent, warn }) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-muted">{label}</span>
                  <span className={`font-semibold ${accent ? 'text-accent' : warn ? 'text-amber-600' : 'text-primary'}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Langkah selanjutnya */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <p className="font-bold text-amber-800 text-sm mb-2">📋 Langkah Selanjutnya:</p>
            <ol className="text-xs text-amber-700 space-y-1.5 list-decimal list-inside">
              <li>Selesaikan pembayaran via <strong>{paymentMethod?.label}</strong></li>
              <li>Kirim bukti transfer ke WhatsApp admin atau email gym</li>
              <li>Sertakan <strong>nomor referensi</strong> di atas saat konfirmasi</li>
              <li>Keanggotaan aktif dalam <strong>1×24 jam</strong> setelah verifikasi</li>
            </ol>
          </div>

          <p className="text-xs text-muted text-center">Konfirmasi dikirim ke <strong>{member.email}</strong></p>

          <Link to="/" className="block">
            <Button size="lg" className="w-full rounded-xl gap-2">
              <Home className="w-5 h-5" /> Kembali ke Beranda
            </Button>
          </Link>

          <Link to="/riwayat" className="block">
            <Button size="lg" variant="outline" className="w-full rounded-xl gap-2 border-gray-300 text-gray-600 hover:bg-gray-100 hover:text-gray-800">
              <History className="w-5 h-5" /> Cek Status Pendaftaran
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default RegisterPage