// 'use client'

// import { useEffect, useRef, useState } from 'react'
// import { useParams, useRouter } from 'next/navigation'
// import { Button } from '@/components/ui/button'
// import { Loader2 } from 'lucide-react'
// import { useImages } from '@/context/ImageContext'
// import dynamic from 'next/dynamic'
// import { exportBinaryMaskFromLines } from '@/lib/exportBinaryMaskFromLines'

// const AnnotationCanvas = dynamic(() => import('@/components/AnnotationCanvas'), { ssr: false })

// export default function AnnotateApiKeyImagePage() {
//   const { key } = useParams() // This gets sk-anyseg-xxxx from the URL
//   const router = useRouter()
//   const { images } = useImages()

//   const [selectedImage, setSelectedImage] = useState<{ name: string, url: string } | null>(null)
//   const [lines, setLines] = useState<any[]>([])
//   const [loading, setLoading] = useState(true)
//   const [submitting, setSubmitting] = useState(false)

//   const imageRef = useRef<HTMLImageElement | null>(null)

//   useEffect(() => {
//     if (images.length > 0) {
//       setSelectedImage(images[0])
//       setLoading(false)
//     }
//   }, [images])

//   async function handleSubmit() {
//     if (!selectedImage || !key || !imageRef.current) return
//     setSubmitting(true)
  
//     try {
//       const imageBlob = await fetch(selectedImage.url).then(res => res.blob())
//       const { naturalWidth, naturalHeight } = imageRef.current
//       const maskBlob = await exportBinaryMaskFromLines(lines, naturalWidth, naturalHeight)
  
//       const formData = new FormData()
//       formData.append('keyId', key as string)
//       formData.append('image', imageBlob, 'example.jpg')
//       formData.append('mask', maskBlob, 'example-mask.jpg')
  
//       const res = await fetch('/api/upload-example', {
//         method: 'POST',
//         body: formData,
//       })
  
//       if (!res.ok) {
//         const err = await res.json()
//         console.error('❌ Upload failed:', err)
//         alert('Upload failed. See console for details.')
//         setSubmitting(false)
//         return
//       }
  
//       // ✅ Optionally handle success
//       router.push('/success')
//     } catch (err) {
//       console.error('❌ Unexpected error:', err)
//       alert('Unexpected error occurred.')
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   if (loading) {
//     return (
//       <main className="min-h-screen flex items-center justify-center">
//         <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
//         <span className="ml-2 text-gray-700">Loading image...</span>
//       </main>
//     )
//   }

//   return (
//     <main className="min-h-screen bg-white px-6 py-10 text-black">
//       <div className="text-center mb-6">
//         <h1 className="text-3xl font-bold">Upload Prompt for API Key</h1>
//         <p className="text-sm text-gray-600">Draw the segmentation mask for your example input.</p>
//       </div>

//       {selectedImage && (
//         <div className="max-w-2xl mx-auto">
//           <img
//             ref={imageRef}
//             src={selectedImage.url}
//             alt="Example"
//             className="w-full max-h-[60vh] object-contain rounded border mb-4"
//           />

//           <div className="relative -mt-[60vh]">
//             <AnnotationCanvas
//               width={imageRef.current?.naturalWidth || 800}
//               height={imageRef.current?.naturalHeight || 600}
//               lines={lines}
//               onMouseDown={(e) => {
//                 const pos = e.target.getStage().getPointerPosition()
//                 setLines(prev => [...prev, { points: [pos.x, pos.y], stroke: '#fff', strokeWidth: 12 }])
//               }}
//               onMouseMove={(e) => {
//                 const pos = e.target.getStage().getPointerPosition()
//                 setLines(prev => {
//                   const last = prev[prev.length - 1]
//                   if (!last) return prev
//                   const updated = { ...last, points: [...last.points, pos.x, pos.y] }
//                   return [...prev.slice(0, -1), updated]
//                 })
//               }}
//               onMouseUp={() => {}}
//             />
//           </div>

//           <div className="mt-6 flex justify-center">
//             <Button onClick={handleSubmit} disabled={submitting}>
//               {submitting ? (
//                 <>
//                   <Loader2 className="w-4 h-4 animate-spin mr-2" />
//                   Uploading...
//                 </>
//               ) : (
//                 'Continue'
//               )}
//             </Button>
//           </div>
//         </div>
//       )}
//     </main>
//   )
// }
'use client'

import { useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Loader2, Pencil, Square, Undo2, ArrowRight } from 'lucide-react'
import dynamic from 'next/dynamic'
import { exportBinaryMaskFromLines } from '@/lib/exportBinaryMaskFromLines'

const AnnotationCanvas = dynamic(() => import('@/components/AnnotationCanvas'), { ssr: false })

export default function AnnotateKeyPage() {
  const params = useParams()
  const key = Array.isArray(params.key) ? params.key[0] : params.key
  const router = useRouter()

  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [lines, setLines] = useState<any[]>([])
  const [overlayUrl, setOverlayUrl] = useState<string | null>(null)
  const [mode, setMode] = useState<'box' | 'draw'>('box')
  const [isDrawing, setIsDrawing] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [loading, setLoading] = useState(true)
  const [isBoxSegmenting, setIsBoxSegmenting] = useState(false)

  const imageRef = useRef<HTMLImageElement | null>(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })
  const [startPoint, setStartPoint] = useState<{ x: number; y: number } | null>(null)
  const [endPoint, setEndPoint] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    if (!key) return
    const url = `https://yyottaeychcvqyncijjt.supabase.co/storage/v1/object/public/examples/keys/${key}/image.jpg`
    setImageUrl(url)
    setLoading(false)
  }, [key])

  function handleImageLoad() {
    if (!imageRef.current) return
    const { width, height } = imageRef.current.getBoundingClientRect()
    setDimensions({ width, height })
  }

  function handleDrawMouseDown(e: any) {
    if (mode !== 'draw') return
    setIsDrawing(true)
    const pos = e.target.getStage().getPointerPosition()
    setLines(prev => [...prev, { points: [pos.x, pos.y], stroke: '#fff', strokeWidth: 12 }])
  }

  function handleDrawMouseMove(e: any) {
    if (!isDrawing || mode !== 'draw') return
    const pos = e.target.getStage().getPointerPosition()
    setLines(prev => {
      const last = prev[prev.length - 1]
      if (!last) return prev
      const updated = { ...last, points: [...last.points, pos.x, pos.y] }
      return [...prev.slice(0, -1), updated]
    })
  }

  function handleDrawMouseUp() {
    setIsDrawing(false)
  }

  function handleBoxMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    if (mode !== 'box') return
    setStartPoint({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY })
    setEndPoint({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY })
  }

  function handleBoxMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!startPoint || mode !== 'box') return
    setEndPoint({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY })
  }

  async function handleBoxMouseUp() {
    if (!startPoint || !endPoint || !imageRef.current) return
    setIsBoxSegmenting(true)
    const rect = imageRef.current.getBoundingClientRect()
    const scaleX = imageRef.current.naturalWidth / rect.width
    const scaleY = imageRef.current.naturalHeight / rect.height

    const x1 = Math.round(startPoint.x * scaleX)
    const y1 = Math.round(startPoint.y * scaleY)
    const x2 = Math.round(endPoint.x * scaleX)
    const y2 = Math.round(endPoint.y * scaleY)

    const imgBlob = await fetch(imageUrl!).then(r => r.blob())
    const formData = new FormData()
    formData.append('file', imgBlob, 'input.jpg')
    formData.append('x1', x1.toString())
    formData.append('y1', y1.toString())
    formData.append('x2', x2.toString())
    formData.append('y2', y2.toString())

    try {
      const res = await fetch('http://localhost:8000/segment', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      setOverlayUrl(`data:image/png;base64,${data.mask}`)
    } catch (err) {
      console.error('❌ Box segmentation failed', err)
    } finally {
      setIsBoxSegmenting(false)
    }
  }

//   async function handleSubmit() {
//   if (!imageRef.current || !key) return
//   setSubmitting(true)

//   const { naturalWidth, naturalHeight } = imageRef.current
//   const maskBlob = overlayUrl
//     ? await fetch(overlayUrl).then(r => r.blob())
//     : await exportBinaryMaskFromLines(lines, naturalWidth, naturalHeight)

//   const formData = new FormData()
//   formData.append('keyId', key)
//   formData.append('mask', maskBlob, 'mask.png')

//   const res = await fetch('/api/upload-mask', {
//     method: 'POST',
//     body: formData,
//   })

//   if (!res.ok) {
//     const errorText = await res.text()
//     console.error('❌ Upload failed:', errorText)
//     alert('Upload failed. See console for details.')
//     setSubmitting(false)
//     return
//   }

//   // ✅ Redirect to success page
//   router.push('/success')
// }

async function handleSubmit() {
  if (!imageRef.current || !key) return
  setSubmitting(true)

  const { naturalWidth, naturalHeight } = imageRef.current
  const maskBlob = overlayUrl
    ? await fetch(overlayUrl).then(r => r.blob())
    : await exportBinaryMaskFromLines(lines, naturalWidth, naturalHeight)

  const formData = new FormData()
  formData.append('keyId', key)
  formData.append('mask', maskBlob, 'mask.png')

  const res = await fetch('/api/upload-mask', {
    method: 'POST',
    body: formData,
  })

  if (!res.ok) {
    const errorText = await res.text()
    console.error('❌ Upload failed:', errorText)
    alert('Upload failed. See console for details.')
    setSubmitting(false)
    return
  }

  // ✅ Redirect to success page
  router.push('/success')
}


  if (loading || !imageUrl) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
        <span className="ml-2 text-gray-700">Loading image...</span>
      </main>
    )
  }

  const boxStyles = startPoint && endPoint ? {
    left: Math.min(startPoint.x, endPoint.x),
    top: Math.min(startPoint.y, endPoint.y),
    width: Math.abs(startPoint.x - endPoint.x),
    height: Math.abs(startPoint.y - endPoint.y),
  } : {}

  return (
    <main className="min-h-screen bg-white text-black p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold">Annotate Key Example</h1>
          <p className="text-sm text-gray-600">
            {mode === 'box' ? 'Click and drag to box a region for SAM' : 'Draw directly on the image'}
          </p>
        </div>

        <div className="relative w-fit mx-auto">
          <img
            ref={imageRef}
            src={imageUrl}
            alt="To annotate"
            onLoad={handleImageLoad}
            className="max-h-[60vh] object-contain rounded border"
          />

          {mode === 'box' && (
            <div
              className="absolute top-0 left-0 w-full h-full z-10"
              onMouseDown={handleBoxMouseDown}
              onMouseMove={handleBoxMouseMove}
              onMouseUp={handleBoxMouseUp}
            >
              {startPoint && endPoint && (
                <div className="absolute border-2 border-dashed border-white" style={boxStyles} />
              )}
            </div>
          )}

          {mode === 'draw' && (
            <div className="absolute top-0 left-0 z-10">
              <AnnotationCanvas
                width={dimensions.width}
                height={dimensions.height}
                lines={lines}
                onMouseDown={handleDrawMouseDown}
                onMouseMove={handleDrawMouseMove}
                onMouseUp={handleDrawMouseUp}
              />
            </div>
          )}

          {overlayUrl && (
            <img
              src={overlayUrl}
              alt="Overlay"
              className="absolute top-0 left-0 z-20 opacity-70 pointer-events-none"
              style={{ width: dimensions.width, height: dimensions.height }}
            />
          )}

          {isBoxSegmenting && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-30">
              <Loader2 className="w-6 h-6 animate-spin text-gray-600" />
              <span className="ml-2 text-sm text-gray-700">Processing...</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center gap-4 mt-6">
          <Button
            variant={mode === 'box' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setMode('box')}
          >
            <Square className="w-5 h-5" />
          </Button>
          <Button
            variant={mode === 'draw' ? 'default' : 'outline'}
            size="icon"
            onClick={() => setMode('draw')}
          >
            <Pencil className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setLines(prev => prev.slice(0, -1))}
          >
            <Undo2 className="w-5 h-5" />
          </Button>
        </div>

        <div className="mt-6 flex justify-center">
          <Button onClick={handleSubmit} disabled={submitting} className="flex items-center gap-2">
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
            {submitting ? 'Uploading...' : 'Submit'}
          </Button>
        </div>
      </div>
    </main>
  )
}