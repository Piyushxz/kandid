import { create } from 'zustand'

interface UIState {
  // Sidebar state
  sidebarCollapsed: boolean
  setSidebarCollapsed: (collapsed: boolean) => void
  toggleSidebar: () => void

  // Auth modal state
  authModalOpen: boolean
  setAuthModalOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  // Sidebar state
  sidebarCollapsed: false,
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  // Auth modal state
  authModalOpen: false,
  setAuthModalOpen: (open) => set({ authModalOpen: open }),
}))
