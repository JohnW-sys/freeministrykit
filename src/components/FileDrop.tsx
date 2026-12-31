import { useRef, useState, type DragEvent } from 'react'

export function FileDrop({
  accept,
  multiple = false,
  label,
  hint,
  onFiles,
}: {
  accept: string
  multiple?: boolean
  label: string
  hint: string
  onFiles: (files: File[]) => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [active, setActive] = useState(false)

  function handleFiles(list: FileList | null) {
    if (!list?.length) return
    onFiles([...list])
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setActive(false)
    handleFiles(event.dataTransfer.files)
  }

  return (
    <div
      className={active ? 'dropzone active' : 'dropzone'}
      onDragOver={(event) => {
        event.preventDefault()
        setActive(true)
      }}
      onDragLeave={() => setActive(false)}
      onDrop={onDrop}
    >
      <p className="dropzone-title">{label}</p>
      <p className="muted">{hint}</p>
      <button type="button" className="btn primary" onClick={() => inputRef.current?.click()}>
        Choose file{multiple ? 's' : ''}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        hidden
        onChange={(event) => handleFiles(event.target.files)}
      />
    </div>
  )
}
