import { create } from 'zustand'
import { Member, RegistrationFormData } from '@/types'
import { MOCK_MEMBERS } from '@/lib/data'
import { generateRefNumber, formatDate } from '@/lib/utils'
import { addMonths } from 'date-fns'

interface MemberState {
  members: Member[]
  addMember: (data: RegistrationFormData) => Member
  updateMember: (id: string, data: Partial<Member>) => void
  deleteMember: (id: string) => void
  getMemberById: (id: string) => Member | undefined
}

export const useMemberStore = create<MemberState>()((set, get) => ({
  members: MOCK_MEMBERS,
  addMember: (data: RegistrationFormData) => {
    const startDate = new Date()
    const months = parseInt(data.duration)
    const endDate = addMonths(startDate, months)
    const newMember: Member = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      birthDate: data.birthDate,
      gender: data.gender,
      address: data.address,
      plan: data.plan,
      duration: data.duration,
      status: 'pending',
      registeredAt: startDate.toISOString().split('T')[0],
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
      referenceNumber: generateRefNumber(),
    }
    set((state) => ({ members: [newMember, ...state.members] }))
    return newMember
  },
  updateMember: (id: string, data: Partial<Member>) => {
    set((state) => ({
      members: state.members.map((m) => (m.id === id ? { ...m, ...data } : m)),
    }))
  },
  deleteMember: (id: string) => {
    set((state) => ({
      members: state.members.filter((m) => m.id !== id),
    }))
  },
  getMemberById: (id: string) => {
    return get().members.find((m) => m.id === id)
  },
}))
