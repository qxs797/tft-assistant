import { create } from 'zustand'

type ActiveTab = 'equipment' | 'team' | 'rune' | 'economy' | 'settings'

interface UIStore {
  isExpanded: boolean
  activeTab: ActiveTab
  opacity: number
  isScreenshotting: boolean
  toggleExpand: () => void
  setExpanded: (expanded: boolean) => void
  setActiveTab: (tab: ActiveTab) => void
  setOpacity: (opacity: number) => void
  setScreenshotting: (val: boolean) => void
}

export const useUIStore = create<UIStore>((set) => ({
  isExpanded: false,
  activeTab: 'equipment',
  opacity: 0.92,
  isScreenshotting: false,

  toggleExpand: () => set((state) => ({ isExpanded: !state.isExpanded })),

  setExpanded: (expanded) => set({ isExpanded: expanded }),

  setActiveTab: (tab) => set({ activeTab: tab }),

  setOpacity: (opacity) => set({ opacity }),

  setScreenshotting: (val) => set({ isScreenshotting: val }),
}))
