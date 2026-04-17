import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AdminUser } from '@/types'

interface AuthState {
  user: AdminUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000))
        if (email === 'admin@gymcemerlang.com' && password === 'admin123') {
          set({
            user: {
              email,
              name: 'Admin Gym',
              role: 'Super Admin',
            },
            isAuthenticated: true,
          })
          return true
        }
        return false
      },
      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
    }),
    {
      name: 'gym-auth',
    }
  )
)
