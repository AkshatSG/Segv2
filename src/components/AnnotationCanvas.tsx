'use client'

import { Stage, Layer, Line } from 'react-konva'
import type { LineCap } from 'konva/lib/Shape'

export type GlobalCompositeOperation =
  | 'source-over'
  | 'destination-over'
  | 'source-in'
  | 'destination-in'
  | 'source-out'
  | 'destination-out'
  | 'source-atop'
  | 'destination-atop'
  | 'lighter'
  | 'copy'
  | 'xor'
  | 'multiply'
  | 'screen'
  | 'overlay'
  | 'darken'
  | 'lighten'
  | 'color-dodge'
  | 'color-burn'
  | 'hard-light'
  | 'soft-light'
  | 'difference'
  | 'exclusion'
  | 'hue'
  | 'saturation'
  | 'color'
  | 'luminosity'

export type LineData = {
  points: number[]
  stroke: string
  strokeWidth: number
  tension: number
  lineCap: LineCap
  globalCompositeOperation: GlobalCompositeOperation
}

type Props = {
  lines: LineData[]
  onMouseDown: (e: any) => void
  onMouseMove: (e: any) => void
  onMouseUp: () => void
  width: number
  height: number
}

export default function AnnotationCanvas({
  lines,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  width,
  height,
}: Props) {
  return (
    <Stage
      width={width}
      height={height}
      className="w-full h-full"
      onMouseDown={onMouseDown}
      onMousemove={onMouseMove}
      onMouseup={onMouseUp}
      onTouchStart={onMouseDown}
      onTouchMove={onMouseMove}
      onTouchEnd={onMouseUp}
    >
      <Layer>
        {lines.map((line, i) => (
          <Line key={i} {...line} />
        ))}
      </Layer>
    </Stage>
  )
}
