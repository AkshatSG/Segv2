'use client'

import Konva from 'konva'
import type { LineData } from '@/components/AnnotationCanvas'

export async function exportBinaryMaskFromLines(
  lines: LineData[],
  width: number,
  height: number
): Promise<Blob> {
  return new Promise((resolve) => {
    const stage = new Konva.Stage({ width, height })
    const layer = new Konva.Layer()

    lines.forEach((line) => {
      const konvaLine = new Konva.Line({
        ...line,
        stroke: '#ffffff',
        strokeWidth: line.strokeWidth || 2,
        globalCompositeOperation: 'source-over',
      })
      layer.add(konvaLine)
    })

    stage.add(layer)
    layer.draw()

    const blackCanvas = document.createElement('canvas')
    blackCanvas.width = width
    blackCanvas.height = height

    const ctx = blackCanvas.getContext('2d')!
    ctx.fillStyle = 'black'
    ctx.fillRect(0, 0, width, height)

    const overlay = new Image()
    overlay.onload = () => {
      ctx.drawImage(overlay, 0, 0)
      blackCanvas.toBlob((blob) => resolve(blob!), 'image/jpeg', 1.0)
    }
    overlay.src = stage.toDataURL()
  })
}
