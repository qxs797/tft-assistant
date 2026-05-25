import { clearStatsCache as clearEquipmentCache } from '@/services/equipmentService'
import { clearStatsCache as clearRuneCache } from '@/services/runeService'

const VERSION_CHECK_URL = 'https://api.metatft.com/version'
const CHECK_INTERVAL = 1000 * 60 * 60 * 12 // 12 hours

let lastCheck = 0
let currentVersion = '14.1'

export function getCurrentVersion(): string {
  return currentVersion
}

export async function checkForUpdates(): Promise<boolean> {
  const now = Date.now()
  if (now - lastCheck < CHECK_INTERVAL) {
    return false
  }

  lastCheck = now

  try {
    const response = await fetch(VERSION_CHECK_URL, {
      signal: AbortSignal.timeout(5000),
    })

    if (!response.ok) return false

    const data = await response.json()
    const latestVersion = data.version

    if (latestVersion && latestVersion !== currentVersion) {
      currentVersion = latestVersion
      // Clear caches to force fresh data
      clearEquipmentCache()
      clearRuneCache()
      return true
    }

    return false
  } catch {
    return false
  }
}

// Auto-check on module load
checkForUpdates()

// Periodic check
setInterval(checkForUpdates, CHECK_INTERVAL)
