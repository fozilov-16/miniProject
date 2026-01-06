import { create } from "zustand"
import { persist } from "zustand/middleware"
import { Login, updatedBalance } from "../api/api"

interface Agent {
  id: number
  name: string
  level: string
  balance: number
}

interface AppState {
  agent: Agent | null
  isLoggedIn: boolean
  login: (name: string, password: string) => Promise<void>
  logout: () => void

  balance: number
  steal: (amount: number) => void
  gift: (amount: number) => void
  resetBalance: () => void

  notifications: string[]
  addNotification: (note: string) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      agent: null,
      isLoggedIn: false,

      login: async (name, password) => {
        try {
          const agent = await Login(name, password)
          set({ agent, isLoggedIn: true, balance: agent.balance })
          get().addNotification(`Logged in as ${agent.name}`)
        } catch (err) {
          get().addNotification("Login failed")
          throw err
        }
      },

      logout: () => {
        set({ agent: null, isLoggedIn: false, balance: 0 })
        get().addNotification("Logged out")
      },

      balance: 0,

      steal: (amount) => {
        const { agent, balance } = get()
        if (!agent) return
        const newBalance = balance + amount
        if (newBalance < 0) return get().addNotification("Not enough balance")
        set({ balance: newBalance })
        updatedBalance(agent.id, newBalance)
        get().addNotification(`${amount > 0 ? "Stole" : "Lost"} $${Math.abs(amount)}`)
      },

      gift: (amount) => {
        const { agent, balance } = get()
        if (!agent) return
        const newBalance = balance + amount
        set({ balance: newBalance })
        updatedBalance(agent.id, newBalance)
        get().addNotification(`Gifted $${amount}`)
      },

      resetBalance: () => {
        const { agent } = get()
        if (!agent) return
        set({ balance: 0 })
        updatedBalance(agent.id, 0)
        get().addNotification("Balance reset")
      },

      notifications: [],
      addNotification: (note) =>
        set((state) => ({
          notifications: [...state.notifications, note],
        })),
    }),
    {
      name: "app-storage",
      partialize: (state) => ({
        agent: state.agent,
        isLoggedIn: state.isLoggedIn,
        balance: state.balance,
      }),
    }
  )
)
