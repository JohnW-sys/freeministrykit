import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'

function legacyKey(key: string): string {
  return key.startsWith('freeministrykit:') ? key.replace('freeministrykit:', 'shepherdkit:') : key
}

export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key) ?? localStorage.getItem(legacyKey(key))
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function usePersistentState<T>(
  key: string,
  initial: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => readStorage(key, initial))

  useEffect(() => {
    writeStorage(key, value)
  }, [key, value])

  return [value, setValue]
}

export const FAVORITES_KEY = 'freeministrykit:favorites'
