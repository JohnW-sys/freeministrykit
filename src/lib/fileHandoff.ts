let pendingFiles: File[] = []
let pendingToken = 0

export function setPendingFiles(files: File[]): void {
  pendingFiles = files
  pendingToken += 1
}

export function peekPendingFiles(): File[] {
  return pendingFiles
}

export function currentPendingToken(): number {
  return pendingToken
}

export function takePendingFiles(): File[] {
  const files = pendingFiles
  pendingFiles = []
  pendingToken += 1
  return files
}

export function clearPendingFiles(token: number): void {
  if (token === pendingToken) {
    pendingFiles = []
    pendingToken += 1
  }
}

export const RECENT_KEY = 'freeministrykit:recent'

export function rememberRecent(slug: string): void {
  try {
    const current = JSON.parse(
      localStorage.getItem(RECENT_KEY) || localStorage.getItem('shepherdkit:recent') || '[]',
    ) as string[]
    const next = [slug, ...current.filter((item) => item !== slug)].slice(0, 8)
    localStorage.setItem(RECENT_KEY, JSON.stringify(next))
  } catch {
    localStorage.setItem(RECENT_KEY, JSON.stringify([slug]))
  }
}

export function readRecent(): string[] {
  try {
    return JSON.parse(
      localStorage.getItem(RECENT_KEY) || localStorage.getItem('shepherdkit:recent') || '[]',
    ) as string[]
  } catch {
    return []
  }
}
