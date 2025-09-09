import { create } from 'zustand'

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  campaignName: string;
  status: "Pending" | "Contacted" | "Responded" | "Converted";
  lastContactDate: string;
  phone?: string;
  position?: string;
  source?: string;
}

interface UIState {
  // Sidebar state
  sidebarCollapsed: boolean
  setSidebarCollapsed: (collapsed: boolean) => void
  toggleSidebar: () => void

  // Auth modal state
  authModalOpen: boolean
  setAuthModalOpen: (open: boolean) => void

  // Lead detail sheet state
  selectedLead: Lead | null
  isLeadSheetOpen: boolean
  setSelectedLead: (lead: Lead | null) => void
  setIsLeadSheetOpen: (open: boolean) => void
  openLeadSheet: (lead: Lead) => void
  closeLeadSheet: () => void
}

export const useUIStore = create<UIState>((set) => ({
  // Sidebar state
  sidebarCollapsed: false,
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  // Auth modal state
  authModalOpen: false,
  setAuthModalOpen: (open) => set({ authModalOpen: open }),

  // Lead detail sheet state
  selectedLead: null,
  isLeadSheetOpen: false,
  setSelectedLead: (lead) => set({ selectedLead: lead }),
  setIsLeadSheetOpen: (open) => set({ isLeadSheetOpen: open }),
  openLeadSheet: (lead) => set({ selectedLead: lead, isLeadSheetOpen: true }),
  closeLeadSheet: () => set({ selectedLead: null, isLeadSheetOpen: false }),
}))
