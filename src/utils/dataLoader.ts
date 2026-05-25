import type { BaseEquipment, CompletedEquipment } from '@/types/equipment'
import type { Team } from '@/types/team'
import type { Rune } from '@/types/rune'

import equipmentData from '../../data/equipment.json'
import teamsData from '../../data/teams.json'
import runesData from '../../data/runes.json'
import championsData from '../../data/champions.json'

export interface ChampionData {
  id: string
  name: string
  cost: number
  traits: string[]
}

export function getBaseItems(): BaseEquipment[] {
  return equipmentData.baseItems as BaseEquipment[]
}

export function getCompletedItems(): CompletedEquipment[] {
  return equipmentData.completedItems as CompletedEquipment[]
}

export function getTeams(): Team[] {
  return teamsData.teams as Team[]
}

export function getRunes(): Rune[] {
  return runesData.runes as Rune[]
}

export function getChampions(): ChampionData[] {
  return championsData.champions as ChampionData[]
}

export function getChampionById(id: string): ChampionData | undefined {
  return getChampions().find((c) => c.id === id)
}

export function getDataVersion(): string {
  return teamsData.version as string
}
