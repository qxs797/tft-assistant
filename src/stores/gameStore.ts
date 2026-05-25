import { create } from 'zustand'
import type { GameState, EconomyState, GameStage } from '@/types/game'

export interface GameStore extends GameState {
  setBaseItems: (items: string[]) => void
  toggleBaseItem: (itemId: string) => void
  addChampion: (championId: string) => void
  removeChampion: (championId: string) => void
  setCompletedItems: (items: string[]) => void
  setAvailableRunes: (runes: string[]) => void
  setEconomy: (economy: Partial<EconomyState>) => void
  setStage: (stage: GameStage) => void
  resetGame: () => void
}

const defaultEconomy: EconomyState = {
  gold: 0,
  level: 1,
  exp: 0,
  health: 100,
  streak: 0,
  stage: 'early',
}

const initialState: GameState = {
  baseItems: [],
  ownedChampions: [],
  completedItems: [],
  availableRunes: [],
  economy: { ...defaultEconomy },
  stage: 'early',
}

export const useGameStore = create<GameStore>((set) => ({
  ...initialState,

  setBaseItems: (items) => set({ baseItems: items }),

  toggleBaseItem: (itemId) =>
    set((state) => ({
      baseItems: state.baseItems.includes(itemId)
        ? state.baseItems.filter((id) => id !== itemId)
        : [...state.baseItems, itemId],
    })),

  addChampion: (championId) =>
    set((state) => ({
      ownedChampions: state.ownedChampions.includes(championId)
        ? state.ownedChampions
        : [...state.ownedChampions, championId],
    })),

  removeChampion: (championId) =>
    set((state) => ({
      ownedChampions: state.ownedChampions.filter((id) => id !== championId),
    })),

  setCompletedItems: (items) => set({ completedItems: items }),

  setAvailableRunes: (runes) => set({ availableRunes: runes }),

  setEconomy: (economy) =>
    set((state) => ({
      economy: { ...state.economy, ...economy },
    })),

  setStage: (stage) => set({ stage }),

  resetGame: () => set(initialState),
}))
