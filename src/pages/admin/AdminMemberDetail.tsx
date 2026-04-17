import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import {
  ArrowLeft, Mail, Phone, MapPin, Calendar, Package,
  Clock, Shield, Edit2, RefreshCw, User
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { useMemberStore } from '@/store/memberStore'
import { formatDate, formatCurrency } from '@/lib/utils'
import { MemberStatus, MembershipPlan } from '@/types'
import { PLANS } from '@/lib/data'

const statusLabel: Record<MemberStatus, string> = { active: 'Aktif', pending: 'Pending', expired: 'Kedaluwarsa' }
const planLabel: Record<MembershipPlan, string> = { basic: 'Basic', regular: 'Regular', premium: 'Premium' }

const AdminMemberDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getMemberById, updateMember } = useMemberStore()

  const member = getMemberById(id!)

  if (!member) {
    return (
      <div className="flex flex-col items-center justify-center min-h-96 text-center">
        <p className="text-2xl font-black text-primary mb-2">Member tidak ditemukan</p>
        <p className="text-muted mb-6">Member dengan ID "{id}" tidak ada dalam sistem.</p>
        <Link to="/admin/members">
          <Button>Kembali ke Daftar</Button>
        </Link>
      </div>
    )
  }

  const plan = PLANS.find(p => p.id === member.plan)!

  const handleActivate = () => {
    updateMember(member.id, { status: 'active' })
    toast.success('Status member berhasil diubah menjadi Aktif.')
  }

  const handleRenew = () => {
    toast.success('Fitur perpanjang keanggotaan akan segera tersedia.')
  }

  const infoItems = [
    { icon: Mail, label: 'Email', value: member.email },
    { icon: Phone, label: 'No. HP', value: member.phone },
    { icon: Calendar, label: 'Tanggal Lahir', value: formatDate(member.birthDate) },
    { icon: User, label: 'Jenis Kelamin', value: member.gender === 'male' ? 'Laki-laki' : 'Perempuan' },
    { icon: MapPin, label: 'Alamat', value: member.address },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-3xl font-black text-primary tracking-tight">Detail Member</h1>
          <p className="text-muted text-sm mt-0.5">Ref: {member.referenceNumber}</p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
        >
          {/* Avatar */}
          <div className="flex flex-col items-center text-center mb-6 pb-6 border-b border-gray-100">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-red-700 flex items-center justify-center text-white text-3xl font-black mb-4 shadow-glow">
              {member.name.charAt(0)}
            </div>
            <h2 className="text-xl font-black text-primary">{member.name}</h2>
            <Badge variant={member.status} className="mt-2">{statusLabel[member.status]}</Badge>
          </div>

          {/* Info list */}
          <div className="space-y-4">
            {infoItems.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-muted" />
                </div>
                <div>
                  <p className="text-xs text-muted uppercase tracking-wide font-semibold">{label}</p>
                  <p className="text-sm font-semibold text-primary mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-6 pt-6 border-t border-gray-100 space-y-2">
            <Button className="w-full rounded-xl gap-2" size="sm">
              <Edit2 className="w-4 h-4" />
              Edit Data Member
            </Button>
            <Button
              variant="secondary"
              className="w-full rounded-xl gap-2"
              size="sm"
              onClick={handleRenew}
            >
              <RefreshCw className="w-4 h-4" />
              Perpanjang Keanggotaan
            </Button>
            {member.status === 'pending' && (
              <Button
                variant="outline"
                className="w-full rounded-xl gap-2 border-green-400 text-green-600 hover:bg-green-50 hover:text-green-700"
                size="sm"
                onClick={handleActivate}
              >
                <Shield className="w-4 h-4" />
                Aktifkan Member
              </Button>
            )}
          </div>
        </motion.div>

        {/* Right Side */}
        <div className="lg:col-span-2 space-y-5">
          {/* Membership Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
          >
            <h3 className="font-bold text-primary mb-5 flex items-center gap-2">
              <Package className="w-5 h-5 text-accent" />
              Informasi Keanggotaan
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                { label: 'Paket', value: planLabel[member.plan], badge: true, badgeVariant: member.plan },
                { label: 'Durasi', value: `${member.duration} Bulan` },
                { label: 'Total Bayar', value: formatCurrency(plan.price[member.duration]) },
                { label: 'Tanggal Daftar', value: formatDate(member.registeredAt) },
                { label: 'Mulai Aktif', value: formatDate(member.startDate) },
                { label: 'Berakhir', value: formatDate(member.endDate) },
              ].map(({ label, value, badge, badgeVariant }) => (
                <div key={label} className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs text-muted uppercase tracking-wide font-semibold mb-1.5">{label}</p>
                  {badge ? (
                    <Badge variant={badgeVariant as MembershipPlan}>{value}</Badge>
                  ) : (
                    <p className="font-bold text-primary">{value}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
          >
            <h3 className="font-bold text-primary mb-5 flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent" />
              Fitur Paket {planLabel[member.plan]}
            </h3>
            <ul className="space-y-2.5">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-center gap-3 text-sm text-gray-700">
                  <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-green-600 text-xs">✓</span>
                  </div>
                  {feat}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Activity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-white rounded-2xl shadow-card border border-gray-100 p-6"
          >
            <h3 className="font-bold text-primary mb-5 flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" />
              Riwayat Aktivitas
            </h3>
            <div className="space-y-4">
              {[
                { action: 'Pendaftaran berhasil', time: formatDate(member.registeredAt), color: 'bg-green-400' },
                { action: `Paket ${planLabel[member.plan]} diaktifkan`, time: formatDate(member.startDate), color: 'bg-accent' },
                { action: 'Konfirmasi email terkirim', time: formatDate(member.registeredAt), color: 'bg-blue-400' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.color} mt-1.5 flex-shrink-0`} />
                  <div>
                    <p className="text-sm font-semibold text-primary">{item.action}</p>
                    <p className="text-xs text-muted mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default AdminMemberDetail
