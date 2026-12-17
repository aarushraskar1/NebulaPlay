import { create } from 'zustand'

const readUser = () => {
  try { return JSON.parse(localStorage.getItem('nebulaplay-user') || 'null') } catch { return null }
}

export const useAuthStore = create((set) => ({
  token: localStorage.getItem('nebulaplay-token'),
  user: readUser(),
  setAuth: ({ token, user }) => {
    localStorage.setItem('nebulaplay-token', token)
    localStorage.setItem('nebulaplay-user', JSON.stringify(user))
    set({ token, user })
  },
  updateUser: (user) => {
    localStorage.setItem('nebulaplay-user', JSON.stringify(user))
    set({ user })
  },
  logout: () => {
    localStorage.removeItem('nebulaplay-token')
    localStorage.removeItem('nebulaplay-user')
    set({ token: null, user: null })
  },
}))
