import { useEffect, useState, type Dispatch, type SetStateAction } from 'react'
import { clearPendingFiles, currentPendingToken, peekPendingFiles } from './fileHandoff'

export function usePendingFiles(
  match: (file: File) => boolean,
): [File[], Dispatch<SetStateAction<File[]>>] {
  const [files, setFiles] = useState<File[]>(() => peekPendingFiles().filter(match))

  useEffect(() => {
    const pending = peekPendingFiles().filter(match)
    if (pending.length) setFiles(pending)
    const token = currentPendingToken()
    const timer = window.setTimeout(() => clearPendingFiles(token), 40)
    return () => window.clearTimeout(timer)
  }, [match])

  return [files, setFiles]
}

export function usePendingText(onText: (text: string) => void): void {
  useEffect(() => {
    const file = peekPendingFiles().find(
      (item) => item.type.startsWith('text/') || /\.(txt|md|csv)$/i.test(item.name),
    )
    if (!file) return
    void file.text().then(onText)
    const token = currentPendingToken()
    const timer = window.setTimeout(() => clearPendingFiles(token), 40)
    return () => window.clearTimeout(timer)
  }, [onText])
}
