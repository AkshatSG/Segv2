import { LineData } from '@/components/AnnotationCanvas'

export async function exportBinaryMaskFromLines(
  lines: LineData[],
  width: number,
  height: number
): Promise<Blob> {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  if (!ctx) throw new Error('Failed to get canvas context')

  // Fill canvas with black
  ctx.fillStyle = 'black'
  ctx.fillRect(0, 0, width, height)

  // Draw all lines in white
  ctx.strokeStyle = 'white'
  for (const line of lines) {
    ctx.beginPath()
    for (let i = 0; i < line.points.length - 2; i += 2) {
      const x = line.points[i]
      const y = line.points[i + 1]
      const nextX = line.points[i + 2]
      const nextY = line.points[i + 3]
      ctx.moveTo(x, y)
      ctx.lineTo(nextX, nextY)
    }
    ctx.lineWidth = line.strokeWidth
    ctx.lineCap = line.lineCap
    ctx.stroke()
  }

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
    }, 'image/jpeg')
  })
}
