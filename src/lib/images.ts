export async function loadImage(file: File): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    if (typeof image.decode === 'function') {
      await image.decode()
    } else {
      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve()
        image.onerror = () => reject(new Error('Could not load image'))
      })
    }
    return image
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function canvasToBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality?: number,
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Could not export image'))), type, quality)
  })
}

export async function imageFileToJpegOrPng(
  file: File,
): Promise<{ bytes: Uint8Array; type: 'jpg' | 'png' }> {
  if (file.type === 'image/png') {
    return { bytes: new Uint8Array(await file.arrayBuffer()), type: 'png' }
  }
  if (file.type === 'image/jpeg') {
    return { bytes: new Uint8Array(await file.arrayBuffer()), type: 'jpg' }
  }
  const image = await loadImage(file)
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas unavailable')
  context.drawImage(image, 0, 0)
  const blob = await canvasToBlob(canvas, 'image/jpeg', 0.92)
  return { bytes: new Uint8Array(await blob.arrayBuffer()), type: 'jpg' }
}

export async function resizeImageFile(
  file: File,
  options: { width: number; height: number; fit: 'cover' | 'contain'; type: string; quality: number },
): Promise<Blob> {
  const image = await loadImage(file)
  const canvas = document.createElement('canvas')
  canvas.width = options.width
  canvas.height = options.height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas unavailable')
  context.fillStyle = '#ffffff'
  context.fillRect(0, 0, canvas.width, canvas.height)
  const scale =
    options.fit === 'cover'
      ? Math.max(options.width / image.naturalWidth, options.height / image.naturalHeight)
      : Math.min(options.width / image.naturalWidth, options.height / image.naturalHeight)
  const width = image.naturalWidth * scale
  const height = image.naturalHeight * scale
  context.drawImage(image, (options.width - width) / 2, (options.height - height) / 2, width, height)
  return canvasToBlob(canvas, options.type, options.quality)
}

export function downloadBlob(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
