export type MembershipPlan = 'basic' | 'regular' | 'premium'
export type MemberStatus = 'active' | 'pending' | 'expired'
export type MembershipDuration = '1' | '3' | '6' | '12'
export type Gender = 'male' | 'female'

export interface Member {
  id: string
  name: string
  email: string
  phone: string
  birthDate: string
  gender: Gender
  address: string
  plan: MembershipPlan
  duration: MembershipDuration
  status: MemberStatus
  registeredAt: string
  startDate: string
  endDate: string
  referenceNumber: string
}

export interface PlanDetail {
  id: MembershipPlan
  name: string
  price: {
    '1': number
    '3': number
    '6': number
    '12': number
  }
  features: string[]
  popular?: boolean
  color: string
}

export interface RegistrationFormData {
  // Step 1
  name: string
  email: string
  phone: string
  birthDate: string
  gender: Gender
  address: string
  // Step 2
  plan: MembershipPlan
  duration: MembershipDuration
  // Step 3
  agreeTerms: boolean
}

export interface AdminUser {
  email: string
  name: string
  role: string
}

export interface DashboardStats {
  totalMembers: number
  thisMonthRegistrations: number
  activeMembers: number
  monthlyRevenue: number
}

export interface ChartData {
  month: string
  registrations: number
  revenue: number
}
