// // 'use client'

// // import { useEffect, useRef, useState } from 'react'
// // import { motion, AnimatePresence } from 'framer-motion'
// // import dynamic from 'next/dynamic'


// // import JSZip from 'jszip'
// // import { exportBinaryMaskFromLines } from '@/lib/exportBinaryMaskFromLines'
// // import {
// //   Loader2,
// //   Pencil,
// //   Eraser,
// //   Undo2,
// //   Redo2,
// //   RefreshCw,
// //   ArrowRight,
// //   HelpCircle,
// //   X,
// // } from 'lucide-react'
// // import { useImages } from '@/context/ImageContext'
// // import { Button } from '@/components/ui/button'
// // import type { LineData } from '@/components/AnnotationCanvas'
// // import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
// // import { useRouter } from 'next/navigation'

// // const AnnotationCanvas = dynamic(() => import('@/components/AnnotationCanvas'), { ssr: false })

// // export default function AnnotatePage() {
// //     const [isSegmenting, setIsSegmenting] = useState(false)
// //     const { images } = useImages()
// //   const router = useRouter()

// //   const [loading, setLoading] = useState(true)
// //   const [selectedImage, setSelectedImage] = useState<{ name: string; url: string } | null>(null)
// //   const [imageIndex, setImageIndex] = useState<number | null>(null)
// //   const [fadeKey, setFadeKey] = useState<number>(0)
// //   const [lines, setLines] = useState<LineData[]>([])
// //   const [isDrawing, setIsDrawing] = useState(false)

// //   const imageRef = useRef<HTMLImageElement | null>(null)
// //   const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 })

// //   useEffect(() => {
// //     if (images.length === 0) return
// //     const timeout = setTimeout(() => {
// //       pickRandomImage()
// //       setLoading(false)
// //     }, 1000)
// //     return () => clearTimeout(timeout)
// //   }, [images])

// //   function pickRandomImage() {
// //     const availableIndexes = images.map((_, i) => i).filter(i => i !== imageIndex)
// //     const random = availableIndexes[Math.floor(Math.random() * availableIndexes.length)]
// //     setImageIndex(random)
// //     setSelectedImage(images[random])
// //     setFadeKey(prev => prev + 1)
// //     setLines([])
// //   }

// //   function handleImageLoad() {
// //     if (!imageRef.current) return
// //     const { width, height } = imageRef.current.getBoundingClientRect()
// //     setDimensions({ width, height })
// //   }

// //   function handleMouseDown(e: any) {
// //     setIsDrawing(true)
// //     const pos = e.target.getStage().getPointerPosition()
// //     setLines(prev => [
// //       ...prev,
// //       {
// //         points: [pos.x, pos.y],
// //         stroke: '#FFFFFF',
// //         strokeWidth: 12,
// //         tension: 0.5,
// //         lineCap: 'round',
// //         globalCompositeOperation: 'source-over',
// //       },
// //     ])
// //   }

// //   function handleMouseMove(e: any) {
// //     if (!isDrawing) return
// //     const stage = e.target.getStage()
// //     const point = stage.getPointerPosition()
// //     const lastLine = lines[lines.length - 1]
// //     if (!lastLine) return
// //     const updatedLine = {
// //       ...lastLine,
// //       points: [...lastLine.points, point.x, point.y],
// //     }
// //     setLines([...lines.slice(0, -1), updatedLine])
// //   }

// //   function handleMouseUp() {
// //     setIsDrawing(false)
// //   }

// //   function undoLastLine() {
// //     setLines(prev => prev.slice(0, -1))
// //   }

// //   async function segmentAllImages() {
// //     if (!selectedImage || !imageRef.current) return
// //     setIsSegmenting(true)

// //     const width = imageRef.current.naturalWidth
// //     const height = imageRef.current.naturalHeight
// //     const maskBlob = await exportBinaryMaskFromLines(lines, width, height)
// //     const promptBlob = await fetch(selectedImage.url).then(r => r.blob())

// //     const otherImages = images.filter((img) => img.url !== selectedImage.url)
// //     const zip = new JSZip()

// //     for (let i = 0; i < otherImages.length; i++) {
// //       const inputBlob = await fetch(otherImages[i].url).then(r => r.blob())

// //       const formData = new FormData()
// //       formData.append('file', inputBlob, 'input.jpg')
// //       formData.append('prompt_image', promptBlob, 'prompt.jpg')
// //       formData.append('prompt_mask', maskBlob, 'mask.jpg')

// //       const res = await fetch('https://AkshatSG-PrincetonDeepOREO.hf.space/predict', {
// //         method: 'POST',
// //         body: formData,
// //       })

// //       if (res.ok) {
// //         const outBlob = await res.blob()
// //         zip.file(`segmented_${i + 1}.png`, outBlob)
// //       } else {
// //         const errorText = await res.text()
// //         console.error(`❌ Failed for image ${i + 1}: ${res.status}`)
// //         console.error('Response text:', errorText)
// //       }
// //     }

// //     const zipBlob = await zip.generateAsync({ type: 'blob' })
// //     const url = URL.createObjectURL(zipBlob)

// //     // Navigate to segment page
// //     router.push(`/segment?zip=${encodeURIComponent(url)}`)
// //   }

// //   if (isSegmenting) {
// //     return (
// //       <main className="min-h-screen flex items-center justify-center bg-white text-black">
// //         <div className="flex flex-col items-center gap-4">
// //           <Loader2 className="w-8 h-8 animate-spin text-gray-600" />
// //           <p className="text-lg font-medium text-gray-700">Segmenting images, please wait...</p>
// //         </div>
// //       </main>
// //     )
// //   }
// //   if (images.length === 0) {
// //     return (
// //       <div className="min-h-screen flex items-center justify-center text-gray-500">
// //         No images uploaded. Go back to <a href="/upload" className="underline ml-1">Upload</a>.
// //       </div>
// //     )
// //   }

// //   return (
// //     <main className="min-h-screen bg-white text-black px-4 py-6 flex items-center justify-center">
// //       <div className="w-full max-w-[95vw] h-[95vh] flex flex-col justify-between">
// //         <AnimatePresence mode="wait">
// //           {loading ? (
// //             <motion.div
// //               key="loading"
// //               initial={{ opacity: 0, y: 20 }}
// //               animate={{ opacity: 1, y: 0 }}
// //               exit={{ opacity: 0, y: -10 }}
// //               transition={{ duration: 0.5 }}
// //               className="flex flex-col items-center justify-center text-center h-full"
// //             >
// //               <Loader2 className="w-6 h-6 mb-4 animate-spin text-gray-500" />
// //               <p className="text-lg font-medium text-gray-600">
// //                 Random image being picked for annotation...
// //               </p>
// //             </motion.div>
// //           ) : (
// //             <motion.div
// //               key={fadeKey}
// //               initial={{ opacity: 0 }}
// //               animate={{ opacity: 1 }}
// //               exit={{ opacity: 0 }}
// //               transition={{ duration: 0.4 }}
// //               className="flex flex-col justify-between h-full"
// //             >
// //               <div className="text-center mb-2">
// //                 <h1 className="text-3xl font-bold mb-1">Annotate Example</h1>
// //                 <p className="text-sm text-gray-500">Draw directly on the image using the brush. You can undo strokes anytime.</p>
// //                 <p className="text-black-600 text-sm">{selectedImage?.name}</p>
// //               </div>

// //               {/* Canvas */}
// //               <div className="relative w-fit mx-auto">
// //                 {selectedImage && (
// //                   <>
// //                     <img
// //                       ref={imageRef}
// //                       src={selectedImage.url}
// //                       onLoad={handleImageLoad}
// //                       alt="To annotate"
// //                       className="max-h-[60vh] object-contain rounded-xl shadow-sm"
// //                     />
// //                     {dimensions.width > 0 && (
// //                       <div className="absolute top-0 left-0 z-10">
// //                         <AnnotationCanvas
// //                           width={dimensions.width}
// //                           height={dimensions.height}
// //                           lines={lines}
// //                           onMouseDown={handleMouseDown}
// //                           onMouseMove={handleMouseMove}
// //                           onMouseUp={handleMouseUp}
// //                         />
// //                       </div>
// //                     )}
// //                   </>
// //                 )}
// //               </div>

// //               {/* Help Popup */}
// //               <div className="fixed bottom-6 right-6 z-50">
// //                 <Dialog>
// //                   <DialogTrigger asChild>
// //                     <button className="bg-white shadow-md border border-gray-200 p-2 rounded-full hover:bg-gray-100">
// //                       <HelpCircle className="w-5 h-5 text-black" />
// //                     </button>
// //                   </DialogTrigger>
// //                   <DialogContent className="max-w-sm rounded-xl bg-white border border-gray-200 shadow-xl p-6">
// //                     <div className="flex items-center justify-between mb-2">
// //                       <h2 className="text-lg font-semibold text-black">How to Annotate</h2>
// //                       <X className="w-4 h-4 text-gray-500 cursor-pointer" />
// //                     </div>
// //                     <ul className="text-sm text-gray-600 list-disc list-inside space-y-2">
// //                       <li>Use the brush to roughly outline the object of interest.</li>
// //                       <li>You can undo strokes using the undo button.</li>
// //                       <li>Press "Don't like this example?" to switch images.</li>
// //                       <li>Click "Proceed" once you're satisfied with your annotation.</li>
// //                     </ul>
// //                   </DialogContent>
// //                 </Dialog>
// //               </div>

// //               {/* Toolbar */}
// //               <div className="flex items-center justify-center gap-4 mt-4">
// //                 <Button variant="outline" size="icon">
// //                   <Pencil className="w-5 h-5" />
// //                 </Button>
// //                 <Button variant="outline" size="icon">
// //                   <Eraser className="w-5 h-5" />
// //                 </Button>
// //                 <Button variant="outline" size="icon" onClick={undoLastLine}>
// //                   <Undo2 className="w-5 h-5" />
// //                 </Button>
// //                 <Button variant="outline" size="icon">
// //                   <Redo2 className="w-5 h-5" />
// //                 </Button>
// //               </div>

// //               {/* Footer */}
// //               <div className="flex flex-col items-center gap-3 mt-4">
// //                 <Button
// //                   variant="ghost"
// //                   onClick={pickRandomImage}
// //                   className="text-sm text-gray-600 hover:text-black flex items-center gap-2"
// //                 >
// //                   <RefreshCw className="w-4 h-4" />
// //                   Don’t like this example? Try another
// //                 </Button>

// //                 {lines.length > 0 && (
// //                   <motion.div
// //                     initial={{ opacity: 0, y: 12 }}
// //                     animate={{ opacity: 1, y: 0 }}
// //                     exit={{ opacity: 0, y: 12 }}
// //                     transition={{ duration: 0.8 }}
// //                   >
// //                     <Button
// //                       onClick={segmentAllImages}
// //                       className="mt-4 flex items-center gap-2 text-white bg-black hover:bg-gray-800"
// //                     >
// //                       Proceed with this annotation
// //                       <ArrowRight className="w-4 h-4" />
// //                     </Button>
// //                   </motion.div>
// //                 )}
// //               </div>
// //             </motion.div>
// //           )}
// //         </AnimatePresence>
// //       </div>
// //     </main>
// //   )
// // }

// 'use client'

// import download from 'downloadjs'


// import { useEffect, useRef, useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import dynamic from 'next/dynamic'

// import JSZip from 'jszip'
// import { exportBinaryMaskFromLines } from '@/lib/exportBinaryMaskFromLines'
// import {
//   Loader2,
//   Pencil,
//   Eraser,
//   Undo2,
//   Redo2,
//   RefreshCw,
//   ArrowRight,
//   HelpCircle,
//   X,
// } from 'lucide-react'
// import { useImages } from '@/context/ImageContext'
// import { Button } from '@/components/ui/button'
// import type { LineData } from '@/components/AnnotationCanvas'
// import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
// import { useRouter } from 'next/navigation'

// const AnnotationCanvas = dynamic(() => import('@/components/AnnotationCanvas'), { ssr: false })

// export default function AnnotatePage() {
//   const [isSegmenting, setIsSegmenting] = useState(false)
//   const { images } = useImages()
//   const router = useRouter()

//   const [loading, setLoading] = useState(true)
//   const [selectedImage, setSelectedImage] = useState<{ name: string; url: string } | null>(null)
//   const [imageIndex, setImageIndex] = useState<number | null>(null)
//   const [fadeKey, setFadeKey] = useState<number>(0)
//   const [lines, setLines] = useState<LineData[]>([])
//   const [isDrawing, setIsDrawing] = useState(false)
//   const [overlayUrl, setOverlayUrl] = useState<string | null>(null)

//   const imageRef = useRef<HTMLImageElement | null>(null)
//   const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 })

//   useEffect(() => {
//     if (images.length === 0) return
//     const timeout = setTimeout(() => {
//       pickRandomImage()
//       setLoading(false)
//     }, 1000)
//     return () => clearTimeout(timeout)
//   }, [images])

//   function pickRandomImage() {
//     const availableIndexes = images.map((_, i) => i).filter(i => i !== imageIndex)
//     const random = availableIndexes[Math.floor(Math.random() * availableIndexes.length)]
//     setImageIndex(random)
//     setSelectedImage(images[random])
//     setFadeKey(prev => prev + 1)
//     setLines([])
//     setOverlayUrl(null)
//   }

//   function handleImageLoad() {
//     if (!imageRef.current) return
//     const { width, height } = imageRef.current.getBoundingClientRect()
//     setDimensions({ width, height })
//   }

//   function handleMouseDown(e: any) {
//     setIsDrawing(true)
//     const pos = e.target.getStage().getPointerPosition()
//     setLines(prev => [
//       ...prev,
//       {
//         points: [pos.x, pos.y],
//         stroke: '#FFFFFF',
//         strokeWidth: 12,
//         tension: 0.5,
//         lineCap: 'round',
//         globalCompositeOperation: 'source-over',
//       },
//     ])
//   }

//   function handleMouseMove(e: any) {
//     if (!isDrawing) return
//     const stage = e.target.getStage()
//     const point = stage.getPointerPosition()
//     const lastLine = lines[lines.length - 1]
//     if (!lastLine) return
//     const updatedLine = {
//       ...lastLine,
//       points: [...lastLine.points, point.x, point.y],
//     }
//     setLines([...lines.slice(0, -1), updatedLine])
//   }

//   function handleMouseUp() {
//     setIsDrawing(false)
//   }

//   function undoLastLine() {
//     setLines(prev => prev.slice(0, -1))
//   }

//   async function sendClickToBackend(x: number, y: number) {
//     if (!selectedImage) return
  
//     const imgBlob = await fetch(selectedImage.url).then(r => r.blob())
//     const formData = new FormData()
//     formData.append("file", imgBlob, "input.jpg")
//     formData.append("x", x.toString())
//     formData.append("y", y.toString())
  
//     const res = await fetch("http://localhost:8000/segment", {
//       method: "POST",
//       body: formData,
//     })
  
//     if (res.ok) {
//       const data = await res.json()
//       const base64 = data.mask
  
//       // For preview
//       const maskUrl = `data:image/png;base64,${base64}`
//       setOverlayUrl(maskUrl)
  
//       // For download
//       const byteCharacters = atob(base64)
//       const byteNumbers = new Array(byteCharacters.length).fill(0).map((_, i) => byteCharacters.charCodeAt(i))
//       const byteArray = new Uint8Array(byteNumbers)
//       const blob = new Blob([byteArray], { type: "image/png" })
  
//       console.log("✅ Downloading mask.png")
//       download(blob, "mask.png", "image/png")
//     } else {
//       const errorText = await res.text()
//       console.error("❌ Error from backend:", errorText)
//     }
//   }
  
  

//   function handleImageClick(e: React.MouseEvent<HTMLImageElement>) {
//     if (!imageRef.current) return

//     const rect = imageRef.current.getBoundingClientRect()
//     const clickX = e.clientX - rect.left
//     const clickY = e.clientY - rect.top

//     const scaleX = imageRef.current.naturalWidth / rect.width
//     const scaleY = imageRef.current.naturalHeight / rect.height

//     const imageX = Math.round(clickX * scaleX)
//     const imageY = Math.round(clickY * scaleY)

//     sendClickToBackend(imageX, imageY)
//   }

//   async function segmentAllImages() {
//     if (!selectedImage || !imageRef.current) return
//     setIsSegmenting(true)

//     const width = imageRef.current.naturalWidth
//     const height = imageRef.current.naturalHeight
//     const maskBlob = await exportBinaryMaskFromLines(lines, width, height)
//     const promptBlob = await fetch(selectedImage.url).then(r => r.blob())

//     const otherImages = images.filter((img) => img.url !== selectedImage.url)
//     const zip = new JSZip()

//     for (let i = 0; i < otherImages.length; i++) {
//       const inputBlob = await fetch(otherImages[i].url).then(r => r.blob())

//       const formData = new FormData()
//       formData.append('file', inputBlob, 'input.jpg')
//       formData.append('prompt_image', promptBlob, 'prompt.jpg')
//       formData.append('prompt_mask', maskBlob, 'mask.jpg')

//       const res = await fetch('https://AkshatSG-PrincetonDeepOREO.hf.space/predict', {
//         method: 'POST',
//         body: formData,
//       })

//       if (res.ok) {
//         const outBlob = await res.blob()
//         zip.file(`segmented_${i + 1}.png`, outBlob)
//       } else {
//         const errorText = await res.text()
//         console.error(`❌ Failed for image ${i + 1}: ${res.status}`)
//         console.error('Response text:', errorText)
//       }
//     }

//     const zipBlob = await zip.generateAsync({ type: 'blob' })
//     const url = URL.createObjectURL(zipBlob)
//     router.push(`/segment?zip=${encodeURIComponent(url)}`)
//   }

//   if (isSegmenting) {
//     return (
//       <main className="min-h-screen flex items-center justify-center bg-white text-black">
//         <div className="flex flex-col items-center gap-4">
//           <Loader2 className="w-8 h-8 animate-spin text-gray-600" />
//           <p className="text-lg font-medium text-gray-700">Segmenting images, please wait...</p>
//         </div>
//       </main>
//     )
//   }

//   if (images.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-gray-500">
//         No images uploaded. Go back to <a href="/upload" className="underline ml-1">Upload</a>.
//       </div>
//     )
//   }

//   return (
//     <main className="min-h-screen bg-white text-black px-4 py-6 flex items-center justify-center">
//       <div className="w-full max-w-[95vw] h-[95vh] flex flex-col justify-between">
//         <AnimatePresence mode="wait">
//           {loading ? (
//             <motion.div
//               key="loading"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.5 }}
//               className="flex flex-col items-center justify-center text-center h-full"
//             >
//               <Loader2 className="w-6 h-6 mb-4 animate-spin text-gray-500" />
//               <p className="text-lg font-medium text-gray-600">
//                 Random image being picked for annotation...
//               </p>
//             </motion.div>
//           ) : (
//             <motion.div
//               key={fadeKey}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.4 }}
//               className="flex flex-col justify-between h-full"
//             >
//               <div className="text-center mb-2">
//                 <h1 className="text-3xl font-bold mb-1">Annotate Example</h1>
//                 <p className="text-sm text-gray-500">Click anywhere on the image to auto-segment an object using SAM. You can also draw if preferred.</p>
//                 <p className="text-black-600 text-sm">{selectedImage?.name}</p>
//               </div>

//               <div className="relative w-fit mx-auto">
//                 {selectedImage && (
//                   <>
//                     <img
//                       ref={imageRef}
//                       src={selectedImage.url}
//                       onLoad={handleImageLoad}
//                       onClick={handleImageClick}
//                       alt="To annotate"
//                       className="max-h-[60vh] object-contain rounded-xl shadow-sm cursor-crosshair"
//                     />
//                     {dimensions.width > 0 && (
//                       <>
//                         {overlayUrl && (
//                           <img
//                             src={overlayUrl}
//                             className="absolute top-0 left-0 z-20 pointer-events-none opacity-70"
//                             style={{ width: dimensions.width, height: dimensions.height }}
//                             alt="Segmentation mask"
//                           />
//                         )}
//                         {overlayUrl && (
//   <div className="mt-2 text-center">
//     <Button
//       onClick={() => download(overlayUrl, 'mask.png', 'image/png')}
//       className="bg-blue-600 hover:bg-blue-700 text-white"
//     >
//       Download Mask
//     </Button>
//   </div>
// )}

//                         <div className="absolute top-0 left-0 z-10">
//                           <AnnotationCanvas
//                             width={dimensions.width}
//                             height={dimensions.height}
//                             lines={lines}
//                             onMouseDown={handleMouseDown}
//                             onMouseMove={handleMouseMove}
//                             onMouseUp={handleMouseUp}
//                           />
//                         </div>
//                       </>
//                     )}
//                   </>
//                 )}
//               </div>

//               <div className="fixed bottom-6 right-6 z-50">
//                 <Dialog>
//                   <DialogTrigger asChild>
//                     <button className="bg-white shadow-md border border-gray-200 p-2 rounded-full hover:bg-gray-100">
//                       <HelpCircle className="w-5 h-5 text-black" />
//                     </button>
//                   </DialogTrigger>
//                   <DialogContent className="max-w-sm rounded-xl bg-white border border-gray-200 shadow-xl p-6">
//                     <div className="flex items-center justify-between mb-2">
//                       <h2 className="text-lg font-semibold text-black">How to Annotate</h2>
//                       <X className="w-4 h-4 text-gray-500 cursor-pointer" />
//                     </div>
//                     <ul className="text-sm text-gray-600 list-disc list-inside space-y-2">
//                       <li>Click on an object to auto-segment using AI.</li>
//                       <li>Use the brush to manually draw if needed.</li>
//                       <li>Undo strokes using the undo button.</li>
//                       <li>Switch images with "Don’t like this example?"</li>
//                       <li>Click "Proceed" when ready to segment the rest.</li>
//                     </ul>
//                   </DialogContent>
//                 </Dialog>
//               </div>

//               <div className="flex items-center justify-center gap-4 mt-4">
//                 <Button variant="outline" size="icon">
//                   <Pencil className="w-5 h-5" />
//                 </Button>
//                 <Button variant="outline" size="icon">
//                   <Eraser className="w-5 h-5" />
//                 </Button>
//                 <Button variant="outline" size="icon" onClick={undoLastLine}>
//                   <Undo2 className="w-5 h-5" />
//                 </Button>
//                 <Button variant="outline" size="icon">
//                   <Redo2 className="w-5 h-5" />
//                 </Button>
//               </div>

//               <div className="flex flex-col items-center gap-3 mt-4">
//                 <Button
//                   variant="ghost"
//                   onClick={pickRandomImage}
//                   className="text-sm text-gray-600 hover:text-black flex items-center gap-2"
//                 >
//                   <RefreshCw className="w-4 h-4" />
//                   Don’t like this example? Try another
//                 </Button>

//                 {lines.length > 0 && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 12 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 12 }}
//                     transition={{ duration: 0.8 }}
//                   >
//                     <Button
//                       onClick={segmentAllImages}
//                       className="mt-4 flex items-center gap-2 text-white bg-black hover:bg-gray-800"
//                     >
//                       Proceed with this annotation
//                       <ArrowRight className="w-4 h-4" />
//                     </Button>
//                   </motion.div>
//                 )}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </main>
//   )
// }












































// 'use client'

// import { useEffect, useRef, useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import dynamic from 'next/dynamic'
// import download from 'downloadjs'
// import JSZip from 'jszip'

// import { exportBinaryMaskFromLines } from '@/lib/exportBinaryMaskFromLines'
// import {
//   Loader2,
//   Pencil,
//   Eraser,
//   Undo2,
//   Redo2,
//   RefreshCw,
//   ArrowRight,
//   HelpCircle,
//   X,
// } from 'lucide-react'
// import { useImages } from '@/context/ImageContext'
// import { Button } from '@/components/ui/button'
// import type { LineData } from '@/components/AnnotationCanvas'
// import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
// import { useRouter } from 'next/navigation'

// const AnnotationCanvas = dynamic(() => import('@/components/AnnotationCanvas'), { ssr: false })

// export default function AnnotatePage() {
//   const [isSegmenting, setIsSegmenting] = useState(false)
//   const [isClickSegmenting, setIsClickSegmenting] = useState(false)
//   const [mode, setMode] = useState<'click' | 'draw'>('click')

//   const { images } = useImages()
//   const router = useRouter()

//   const [loading, setLoading] = useState(true)
//   const [selectedImage, setSelectedImage] = useState<{ name: string; url: string } | null>(null)
//   const [imageIndex, setImageIndex] = useState<number | null>(null)
//   const [fadeKey, setFadeKey] = useState<number>(0)
//   const [lines, setLines] = useState<LineData[]>([])
//   const [isDrawing, setIsDrawing] = useState(false)
//   const [overlayUrl, setOverlayUrl] = useState<string | null>(null)

//   const imageRef = useRef<HTMLImageElement | null>(null)
//   const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 })

//   useEffect(() => {
//     if (images.length === 0) return
//     const timeout = setTimeout(() => {
//       pickRandomImage()
//       setLoading(false)
//     }, 1000)
//     return () => clearTimeout(timeout)
//   }, [images])

//   useEffect(() => {
//     // Reset when mode switches
//     setOverlayUrl(null)
//     setLines([])
//   }, [mode])

//   function pickRandomImage() {
//     const availableIndexes = images.map((_, i) => i).filter(i => i !== imageIndex)
//     const random = availableIndexes[Math.floor(Math.random() * availableIndexes.length)]
//     setImageIndex(random)
//     setSelectedImage(images[random])
//     setFadeKey(prev => prev + 1)
//     setLines([])
//     setOverlayUrl(null)
//   }

//   function handleImageLoad() {
//     if (!imageRef.current) return
//     const { width, height } = imageRef.current.getBoundingClientRect()
//     setDimensions({ width, height })
//   }

//   function handleMouseDown(e: any) {
//     if (mode !== 'draw') return
//     setIsDrawing(true)
//     const pos = e.target.getStage().getPointerPosition()
//     setLines(prev => [
//       ...prev,
//       {
//         points: [pos.x, pos.y],
//         stroke: '#FFFFFF',
//         strokeWidth: 12,
//         tension: 0.5,
//         lineCap: 'round',
//         globalCompositeOperation: 'source-over',
//       },
//     ])
//   }

//   function handleMouseMove(e: any) {
//     if (!isDrawing || mode !== 'draw') return
//     const stage = e.target.getStage()
//     const point = stage.getPointerPosition()
//     const lastLine = lines[lines.length - 1]
//     if (!lastLine) return
//     const updatedLine = {
//       ...lastLine,
//       points: [...lastLine.points, point.x, point.y],
//     }
//     setLines([...lines.slice(0, -1), updatedLine])
//   }

//   function handleMouseUp() {
//     if (mode !== 'draw') return
//     setIsDrawing(false)
//   }

//   function undoLastLine() {
//     setLines(prev => prev.slice(0, -1))
//   }

//   async function sendClickToBackend(x: number, y: number) {
//     if (!selectedImage) return
//     setIsClickSegmenting(true)

//     const imgBlob = await fetch(selectedImage.url).then(r => r.blob())
//     const formData = new FormData()
//     formData.append("file", imgBlob, "input.jpg")
//     formData.append("x", x.toString())
//     formData.append("y", y.toString())

//     try {
//       const res = await fetch("http://localhost:8000/segment", {
//         method: "POST",
//         body: formData,
//       })

//       if (res.ok) {
//         const data = await res.json()
//         const base64 = data.mask
//         const maskUrl = `data:image/png;base64,${base64}`
//         setOverlayUrl(maskUrl)
//       } else {
//         const errorText = await res.text()
//         console.error("❌ Backend error:", errorText)
//       }
//     } catch (err) {
//       console.error("❌ Request failed:", err)
//     } finally {
//       setIsClickSegmenting(false)
//     }
//   }

//   function handleImageClick(e: React.MouseEvent<HTMLDivElement>) {
//     if (mode !== 'click') return

//     if (!imageRef.current) return

//     const rect = imageRef.current.getBoundingClientRect()
//     const clickX = e.clientX - rect.left
//     const clickY = e.clientY - rect.top

//     const scaleX = imageRef.current.naturalWidth / rect.width
//     const scaleY = imageRef.current.naturalHeight / rect.height

//     const imageX = Math.round(clickX * scaleX)
//     const imageY = Math.round(clickY * scaleY)

//     sendClickToBackend(imageX, imageY)
//   }

//   async function segmentAllImages() {
//     if (!selectedImage || !imageRef.current) return
//     setIsSegmenting(true)

//     const width = imageRef.current.naturalWidth
//     const height = imageRef.current.naturalHeight
//     let maskBlob: Blob

//     if (overlayUrl) {
//       const res = await fetch(overlayUrl)
//       maskBlob = await res.blob()
//       console.log("🟢 Using SAM mask from overlayUrl for prompt_mask")
//     } else {
//       maskBlob = await exportBinaryMaskFromLines(lines, width, height)
//       console.log("🟡 Using drawn lines for prompt_mask")
//     }

//     const promptBlob = await fetch(selectedImage.url).then(r => r.blob())

//     const otherImages = images.filter((img) => img.url !== selectedImage.url)
//     const zip = new JSZip()

//     for (let i = 0; i < otherImages.length; i++) {
//       const inputBlob = await fetch(otherImages[i].url).then(r => r.blob())

//       const formData = new FormData()
//       formData.append('file', inputBlob, 'input.jpg')
//       formData.append('prompt_image', promptBlob, 'prompt.jpg')
//       formData.append('prompt_mask', maskBlob, 'mask.jpg')

//       const res = await fetch('https://AkshatSG-PrincetonDeepOREO.hf.space/predict', {
//         method: 'POST',
//         body: formData,
//       })

//       if (res.ok) {
//         const outBlob = await res.blob()
//         zip.file(`segmented_${i + 1}.png`, outBlob)
//       } else {
//         const errorText = await res.text()
//         console.error(`❌ Failed for image ${i + 1}: ${res.status}`)
//         console.error('Response text:', errorText)
//       }
//     }

//     const zipBlob = await zip.generateAsync({ type: 'blob' })
//     const url = URL.createObjectURL(zipBlob)
//     router.push(`/segment?zip=${encodeURIComponent(url)}`)
//   }

//   if (isSegmenting) {
//     return (
//       <main className="min-h-screen flex items-center justify-center bg-white text-black">
//         <div className="flex flex-col items-center gap-4">
//           <Loader2 className="w-8 h-8 animate-spin text-gray-600" />
//           <p className="text-lg font-medium text-gray-700">Segmenting images, please wait...</p>
//         </div>
//       </main>
//     )
//   }

//   if (images.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-gray-500">
//         No images uploaded. Go back to <a href="/upload" className="underline ml-1">Upload</a>.
//       </div>
//     )
//   }

//   return (
//     <main className="min-h-screen bg-white text-black px-4 py-6 flex items-center justify-center">
//       <div className="w-full max-w-[95vw] h-[95vh] flex flex-col justify-between">
//         <AnimatePresence mode="wait">
//           {loading ? (
//             <motion.div
//               key="loading"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.5 }}
//               className="flex flex-col items-center justify-center text-center h-full"
//             >
//               <Loader2 className="w-6 h-6 mb-4 animate-spin text-gray-500" />
//               <p className="text-lg font-medium text-gray-600">
//                 Random image being picked for annotation...
//               </p>
//             </motion.div>
//           ) : (
//             <motion.div
//               key={fadeKey}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.4 }}
//               className="flex flex-col justify-between h-full"
//             >
//               <div className="text-center mb-2">
//                 <h1 className="text-3xl font-bold mb-1">Annotate Example</h1>
//                 <p className="text-sm text-gray-500">
//                   {mode === 'click' ? 'Click anywhere on the image to auto-segment using SAM.' : 'Draw directly on the image using the brush tool.'}
//                 </p>
//                 <p className="text-black-600 text-sm">{selectedImage?.name}</p>
//               </div>

//               <div className="relative w-fit mx-auto">
//                 {selectedImage && (
//                   <>
//                     <img
//                       ref={imageRef}
//                       src={selectedImage.url}
//                       onLoad={handleImageLoad}
//                       alt="To annotate"
//                       className="max-h-[60vh] object-contain rounded-xl shadow-sm"
//                     />

//                     {dimensions.width > 0 && (
//                       <>
//                         {/* Semi-transparent overlay for SAM clicks */}
//                         {mode === 'click' && (
//                           <div
//                             className="absolute top-0 left-0 w-full h-full z-10 cursor-crosshair"
//                             onClick={handleImageClick}
//                           />
//                         )}

//                         {overlayUrl && (
//                           <img
//                             src={overlayUrl}
//                             className="absolute top-0 left-0 z-20 pointer-events-none opacity-70"
//                             style={{ width: dimensions.width, height: dimensions.height }}
//                             alt="Segmentation mask"
//                           />
//                         )}

//                         {isClickSegmenting && (
//                           <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-30">
//                             <Loader2 className="w-6 h-6 animate-spin text-gray-600" />
//                             <span className="ml-2 text-sm text-gray-700">Processing click...</span>
//                           </div>
//                         )}
                        
//                         {/* Canvas for drawing only when in draw mode */}
//                         {mode === 'draw' && (
//                           <div className="absolute top-0 left-0 z-10 cursor-crosshair">
//                             <AnnotationCanvas
//                               width={dimensions.width}
//                               height={dimensions.height}
//                               lines={lines}
//                               onMouseDown={handleMouseDown}
//                               onMouseMove={handleMouseMove}
//                               onMouseUp={handleMouseUp}
//                             />
//                           </div>
//                         )}
//                       </>
//                     )}
//                   </>
//                 )}
//               </div>

//               <div className="flex items-center justify-center gap-4 mt-4">
//                 <Button
//                   variant={mode === 'draw' ? 'default' : 'outline'}
//                   size="icon"
//                   onClick={() => setMode('draw')}
//                 >
//                   <Pencil className="w-5 h-5" />
//                 </Button>
//                 <Button
//                   variant={mode === 'click' ? 'default' : 'outline'}
//                   size="icon"
//                   onClick={() => setMode('click')}
//                 >
//                   <HelpCircle className="w-5 h-5" />
//                 </Button>
//                 <Button variant="outline" size="icon" onClick={undoLastLine}>
//                   <Undo2 className="w-5 h-5" />
//                 </Button>
//               </div>

//               <div className="flex flex-col items-center gap-3 mt-4">
//                 <Button
//                   variant="ghost"
//                   onClick={pickRandomImage}
//                   className="text-sm text-gray-600 hover:text-black flex items-center gap-2"
//                 >
//                   <RefreshCw className="w-4 h-4" />
//                   Don’t like this example? Try another
//                 </Button>

//                 {(lines.length > 0 || overlayUrl) && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 12 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 12 }}
//                     transition={{ duration: 0.8 }}
//                   >
//                     <Button
//                       onClick={segmentAllImages}
//                       className="mt-4 flex items-center gap-2 text-white bg-black hover:bg-gray-800"
//                     >
//                       Proceed with this annotation
//                       <ArrowRight className="w-4 h-4" />
//                     </Button>
//                   </motion.div>
//                 )}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </main>
//   )
// }




// Drag segment


// 'use client'

// import { useEffect, useRef, useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import dynamic from 'next/dynamic'
// import download from 'downloadjs'
// import JSZip from 'jszip'

// import { exportBinaryMaskFromLines } from '@/lib/exportBinaryMaskFromLines'
// import {
//   Loader2,
//   Pencil,
//   Square, // New icon for the box mode
//   Undo2,
//   RefreshCw,
//   ArrowRight,
// } from 'lucide-react'
// import { useImages } from '@/context/ImageContext'
// import { Button } from '@/components/ui/button'
// import type { LineData } from '@/components/AnnotationCanvas'
// import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
// import { useRouter } from 'next/navigation'

// const AnnotationCanvas = dynamic(() => import('@/components/AnnotationCanvas'), { ssr: false })

// export default function AnnotatePage() {
//   const [isSegmenting, setIsSegmenting] = useState(false)
//   const [isBoxSegmenting, setIsBoxSegmenting] = useState(false)
//   const [mode, setMode] = useState<'box' | 'draw'>('box')

//   const { images } = useImages()
//   const router = useRouter()

//   const [loading, setLoading] = useState(true)
//   const [selectedImage, setSelectedImage] = useState<{ name: string; url: string } | null>(null)
//   const [imageIndex, setImageIndex] = useState<number | null>(null)
//   const [fadeKey, setFadeKey] = useState<number>(0)
//   const [lines, setLines] = useState<LineData[]>([])
//   const [isDrawing, setIsDrawing] = useState(false)
//   const [overlayUrl, setOverlayUrl] = useState<string | null>(null)

//   // New state for bounding box
//   const [isDrawingBox, setIsDrawingBox] = useState(false)
//   const [startPoint, setStartPoint] = useState<{ x: number, y: number } | null>(null)
//   const [endPoint, setEndPoint] = useState<{ x: number, y: number } | null>(null)

//   const imageRef = useRef<HTMLImageElement | null>(null)
//   const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 })

//   useEffect(() => {
//     if (images.length === 0) return
//     const timeout = setTimeout(() => {
//       pickRandomImage()
//       setLoading(false)
//     }, 1000)
//     return () => clearTimeout(timeout)
//   }, [images])

//   useEffect(() => {
//     // Reset when mode switches
//     setOverlayUrl(null)
//     setLines([])
//   }, [mode])

//   function pickRandomImage() {
//     const availableIndexes = images.map((_, i) => i).filter(i => i !== imageIndex)
//     const random = availableIndexes[Math.floor(Math.random() * availableIndexes.length)]
//     setImageIndex(random)
//     setSelectedImage(images[random])
//     setFadeKey(prev => prev + 1)
//     setLines([])
//     setOverlayUrl(null)
//   }

//   function handleImageLoad() {
//     if (!imageRef.current) return
//     const { width, height } = imageRef.current.getBoundingClientRect()
//     setDimensions({ width, height })
//   }

//   // --- Draw Mode Handlers ---
//   function handleMouseDown(e: any) {
//     if (mode !== 'draw') return
//     setIsDrawing(true)
//     const pos = e.target.getStage().getPointerPosition()
//     setLines(prev => [
//       ...prev,
//       {
//         points: [pos.x, pos.y],
//         stroke: '#FFFFFF',
//         strokeWidth: 12,
//         tension: 0.5,
//         lineCap: 'round',
//         globalCompositeOperation: 'source-over',
//       },
//     ])
//   }

//   function handleMouseMove(e: any) {
//     if (!isDrawing || mode !== 'draw') return
//     const stage = e.target.getStage()
//     const point = stage.getPointerPosition()
//     const lastLine = lines[lines.length - 1]
//     if (!lastLine) return
//     const updatedLine = {
//       ...lastLine,
//       points: [...lastLine.points, point.x, point.y],
//     }
//     setLines([...lines.slice(0, -1), updatedLine])
//   }

//   function handleMouseUp() {
//     if (mode !== 'draw') return
//     setIsDrawing(false)
//   }

//   function undoLastLine() {
//     setLines(prev => prev.slice(0, -1))
//   }

//   // --- Box Mode Handlers ---
//   function handleBoxMouseDown(e: React.MouseEvent<HTMLDivElement>) {
//     if (mode !== 'box') return
//     setIsDrawingBox(true)
//     setOverlayUrl(null) // Clear previous segmentation
//     const rect = e.currentTarget.getBoundingClientRect()
//     const x = e.clientX - rect.left
//     const y = e.clientY - rect.top
//     setStartPoint({ x, y })
//     setEndPoint({ x, y })
//   }

//   function handleBoxMouseMove(e: React.MouseEvent<HTMLDivElement>) {
//     if (!isDrawingBox || mode !== 'box') return
//     const rect = e.currentTarget.getBoundingClientRect()
//     const x = e.clientX - rect.left
//     const y = e.clientY - rect.top
//     setEndPoint({ x, y })
//   }

//   function handleBoxMouseUp(e: React.MouseEvent<HTMLDivElement>) {
//     if (mode !== 'box') return
//     setIsDrawingBox(false)
//     if (!startPoint || !endPoint || !imageRef.current) return

//     const rect = imageRef.current.getBoundingClientRect()
//     const x2 = e.clientX - rect.left
//     const y2 = e.clientY - rect.top

//     // Get scaled coordinates for backend
//     const scaleX = imageRef.current.naturalWidth / rect.width
//     const scaleY = imageRef.current.naturalHeight / rect.height

//     const x1_scaled = Math.round(startPoint.x * scaleX)
//     const y1_scaled = Math.round(startPoint.y * scaleY)
//     const x2_scaled = Math.round(x2 * scaleX)
//     const y2_scaled = Math.round(y2 * scaleY)

//     sendBoxToBackend(x1_scaled, y1_scaled, x2_scaled, y2_scaled)

//     setStartPoint(null)
//     setEndPoint(null)
//   }

//   async function sendBoxToBackend(x1: number, y1: number, x2: number, y2: number) {
//     if (!selectedImage) return
//     setIsBoxSegmenting(true)

//     const imgBlob = await fetch(selectedImage.url).then(r => r.blob())
//     const formData = new FormData()
//     formData.append("file", imgBlob, "input.jpg")
//     formData.append("x1", x1.toString())
//     formData.append("y1", y1.toString())
//     formData.append("x2", x2.toString())
//     formData.append("y2", y2.toString())

//     try {
//       const res = await fetch("http://localhost:8000/segment", {
//         method: "POST",
//         body: formData,
//       })

//       if (res.ok) {
//         const data = await res.json()
//         const base64 = data.mask
//         const maskUrl = `data:image/png;base64,${base64}`
//         setOverlayUrl(maskUrl)
//       } else {
//         const errorText = await res.text()
//         console.error("❌ Backend error:", errorText)
//       }
//     } catch (err) {
//       console.error("❌ Request failed:", err)
//     } finally {
//       setIsBoxSegmenting(false)
//     }
//   }

//   async function segmentAllImages() {
//     if (!selectedImage || !imageRef.current) return
//     setIsSegmenting(true)

//     const width = imageRef.current.naturalWidth
//     const height = imageRef.current.naturalHeight
//     let maskBlob: Blob

//     if (overlayUrl) {
//       const res = await fetch(overlayUrl)
//       maskBlob = await res.blob()
//       console.log("🟢 Using SAM mask from overlayUrl for prompt_mask")
//     } else {
//       maskBlob = await exportBinaryMaskFromLines(lines, width, height)
//       console.log("🟡 Using drawn lines for prompt_mask")
//     }

//     const promptBlob = await fetch(selectedImage.url).then(r => r.blob())

//     const otherImages = images.filter((img) => img.url !== selectedImage.url)
//     const zip = new JSZip()

//     for (let i = 0; i < otherImages.length; i++) {
//       const inputBlob = await fetch(otherImages[i].url).then(r => r.blob())

//       const formData = new FormData()
//       formData.append('file', inputBlob, 'input.jpg')
//       formData.append('prompt_image', promptBlob, 'prompt.jpg')
//       formData.append('prompt_mask', maskBlob, 'mask.jpg')

//       const res = await fetch('https://AkshatSG-PrincetonDeepOREO.hf.space/predict', {
//         method: 'POST',
//         body: formData,
//       })

//       if (res.ok) {
//         const outBlob = await res.blob()
//         zip.file(`segmented_${i + 1}.png`, outBlob)
//       } else {
//         const errorText = await res.text()
//         console.error(`❌ Failed for image ${i + 1}: ${res.status}`)
//         console.error('Response text:', errorText)
//       }
//     }

//     const zipBlob = await zip.generateAsync({ type: 'blob' })
//     const url = URL.createObjectURL(zipBlob)
//     router.push(`/segment?zip=${encodeURIComponent(url)}`)
//   }

//   if (isSegmenting) {
//     return (
//       <main className="min-h-screen flex items-center justify-center bg-white text-black">
//         <div className="flex flex-col items-center gap-4">
//           <Loader2 className="w-8 h-8 animate-spin text-gray-600" />
//           <p className="text-lg font-medium text-gray-700">Segmenting images, please wait...</p>
//         </div>
//       </main>
//     )
//   }

//   if (images.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center text-gray-500">
//         No images uploaded. Go back to <a href="/upload" className="underline ml-1">Upload</a>.
//       </div>
//     )
//   }

//   const boxStyles = startPoint && endPoint ? {
//     left: Math.min(startPoint.x, endPoint.x),
//     top: Math.min(startPoint.y, endPoint.y),
//     width: Math.abs(startPoint.x - endPoint.x),
//     height: Math.abs(startPoint.y - endPoint.y),
//   } : {}

//   return (
//     <main className="min-h-screen bg-white text-black px-4 py-6 flex items-center justify-center">
//       <div className="w-full max-w-[95vw] h-[95vh] flex flex-col justify-between">
//         <AnimatePresence mode="wait">
//           {loading ? (
//             <motion.div
//               key="loading"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.5 }}
//               className="flex flex-col items-center justify-center text-center h-full"
//             >
//               <Loader2 className="w-6 h-6 mb-4 animate-spin text-gray-500" />
//               <p className="text-lg font-medium text-gray-600">
//                 Random image being picked for annotation...
//               </p>
//             </motion.div>
//           ) : (
//             <motion.div
//               key={fadeKey}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.4 }}
//               className="flex flex-col justify-between h-full"
//             >
//               <div className="text-center mb-2">
//                 <h1 className="text-3xl font-bold mb-1">Annotate Example</h1>
//                 <p className="text-sm text-gray-500">
//                   {mode === 'box' ? 'Click and drag to draw a box to segment with SAM.' : 'Draw directly on the image with the brush tool.'}
//                 </p>
//                 <p className="text-black-600 text-sm">{selectedImage?.name}</p>
//               </div>

//               <div className="relative w-fit mx-auto">
//                 {selectedImage && (
//                   <>
//                     <img
//                       ref={imageRef}
//                       src={selectedImage.url}
//                       onLoad={handleImageLoad}
//                       alt="To annotate"
//                       className="max-h-[60vh] object-contain rounded-xl shadow-sm"
//                     />

//                     {dimensions.width > 0 && (
//                       <>
//                         {/* Overlay for Box Mode */}
//                         {mode === 'box' && (
//                           <div
//                             className="absolute top-0 left-0 w-full h-full z-10 cursor-crosshair"
//                             onMouseDown={handleBoxMouseDown}
//                             onMouseMove={handleBoxMouseMove}
//                             onMouseUp={handleBoxMouseUp}
//                           >
//                             {isDrawingBox && (
//                               <div
//                                 className="absolute border-2 border-dashed border-white opacity-75"
//                                 style={boxStyles}
//                               />
//                             )}
//                           </div>
//                         )}

//                         {overlayUrl && (
//                           <img
//                             src={overlayUrl}
//                             className="absolute top-0 left-0 z-20 pointer-events-none opacity-70"
//                             style={{ width: dimensions.width, height: dimensions.height }}
//                             alt="Segmentation mask"
//                           />
//                         )}

//                         {isBoxSegmenting && (
//                           <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-30">
//                             <Loader2 className="w-6 h-6 animate-spin text-gray-600" />
//                             <span className="ml-2 text-sm text-gray-700">Processing box...</span>
//                           </div>
//                         )}
                        
//                         {/* Canvas for drawing only when in draw mode */}
//                         {mode === 'draw' && (
//                           <div className="absolute top-0 left-0 z-10 cursor-crosshair">
//                             <AnnotationCanvas
//                               width={dimensions.width}
//                               height={dimensions.height}
//                               lines={lines}
//                               onMouseDown={handleMouseDown}
//                               onMouseMove={handleMouseMove}
//                               onMouseUp={handleMouseUp}
//                             />
//                           </div>
//                         )}
//                       </>
//                     )}
//                   </>
//                 )}
//               </div>

//               <div className="flex items-center justify-center gap-4 mt-4">
//                 <Button
//                   variant={mode === 'box' ? 'default' : 'outline'}
//                   size="icon"
//                   onClick={() => setMode('box')}
//                 >
//                   <Square className="w-5 h-5" />
//                 </Button>
//                 <Button
//                   variant={mode === 'draw' ? 'default' : 'outline'}
//                   size="icon"
//                   onClick={() => setMode('draw')}
//                 >
//                   <Pencil className="w-5 h-5" />
//                 </Button>
//                 <Button variant="outline" size="icon" onClick={undoLastLine}>
//                   <Undo2 className="w-5 h-5" />
//                 </Button>
//               </div>

//               <div className="flex flex-col items-center gap-3 mt-4">
//                 <Button
//                   variant="ghost"
//                   onClick={pickRandomImage}
//                   className="text-sm text-gray-600 hover:text-black flex items-center gap-2"
//                 >
//                   <RefreshCw className="w-4 h-4" />
//                   Don’t like this example? Try another
//                 </Button>

//                 {(lines.length > 0 || overlayUrl) && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 12 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: 12 }}
//                     transition={{ duration: 0.8 }}
//                   >
//                     <Button
//                       onClick={segmentAllImages}
//                       className="mt-4 flex items-center gap-2 text-white bg-black hover:bg-gray-800"
//                     >
//                       Proceed with this annotation
//                       <ArrowRight className="w-4 h-4" />
//                     </Button>
//                   </motion.div>
//                 )}
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </div>
//     </main>
//   )
// }




'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import dynamic from 'next/dynamic'
import download from 'downloadjs'
import JSZip from 'jszip'

import { exportBinaryMaskFromLines } from '@/lib/exportBinaryMaskFromLines'
import {
  Loader2,
  Pencil,
  Square, // New icon for the box mode
  Undo2,
  RefreshCw,
  ArrowRight,
} from 'lucide-react'
import { useImages } from '@/context/ImageContext'
import { Button } from '@/components/ui/button'
import type { LineData } from '@/components/AnnotationCanvas'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { useRouter } from 'next/navigation'

const AnnotationCanvas = dynamic(() => import('@/components/AnnotationCanvas'), { ssr: false })

// Define the total duration for the hardcoded display
const SEGMENTATION_DURATION_SECONDS = 16

export default function AnnotatePage() {
  const [isSegmenting, setIsSegmenting] = useState(false)
  const [isBoxSegmenting, setIsBoxSegmenting] = useState(false)
  const [mode, setMode] = useState<'box' | 'draw'>('box')

  // New state for hardcoded segmentation progress UI
  const [segmentationProgress, setSegmentationProgress] = useState(0) // 0 to 100
  const [countdown, setCountdown] = useState(SEGMENTATION_DURATION_SECONDS)

  const { images } = useImages()
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState<{ name: string; url: string } | null>(null)
  const [imageIndex, setImageIndex] = useState<number | null>(null)
  const [fadeKey, setFadeKey] = useState<number>(0)
  const [lines, setLines] = useState<LineData[]>([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [overlayUrl, setOverlayUrl] = useState<string | null>(null)

  // New state for bounding box
  const [isDrawingBox, setIsDrawingBox] = useState(false)
  const [startPoint, setStartPoint] = useState<{ x: number, y: number } | null>(null)
  const [endPoint, setEndPoint] = useState<{ x: number, y: number } | null>(null)

  const imageRef = useRef<HTMLImageElement | null>(null)
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 })

  useEffect(() => {
    if (images.length === 0) return
    const timeout = setTimeout(() => {
      pickRandomImage()
      setLoading(false)
    }, 1000)
    return () => clearTimeout(timeout)
  }, [images])

  useEffect(() => {
    // Reset when mode switches
    setOverlayUrl(null)
    setLines([])
  }, [mode])

  // --- Hardcoded Segmentation Progress Timer ---
  useEffect(() => {
    if (isSegmenting) {
      setSegmentationProgress(0)
      setCountdown(SEGMENTATION_DURATION_SECONDS)
      const startTime = Date.now()
      const totalDurationMs = SEGMENTATION_DURATION_SECONDS * 1000

      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime
        const remaining = totalDurationMs - elapsed
        
        // Calculate progress (0 to 100)
        let progress = (elapsed / totalDurationMs) * 100
        progress = Math.min(100, progress) // Cap at 100

        // Calculate countdown
        let timeRemaining = Math.max(0, Math.ceil(remaining / 1000))

        setSegmentationProgress(progress)
        setCountdown(timeRemaining)

        if (progress >= 100) {
          clearInterval(interval)
          // Note: The actual state of `isSegmenting` will be set to false
          // when `segmentAllImages` finishes the asynchronous work.
          // This timer is purely for UI display while the async call runs.
        }
      }, 250) // Update 4 times per second for smooth progress bar

      return () => clearInterval(interval)
    }
  }, [isSegmenting])
  // ---------------------------------------------


  function pickRandomImage() {
    const availableIndexes = images.map((_, i) => i).filter(i => i !== imageIndex)
    const random = availableIndexes[Math.floor(Math.random() * availableIndexes.length)]
    setImageIndex(random)
    setSelectedImage(images[random])
    setFadeKey(prev => prev + 1)
    setLines([])
    setOverlayUrl(null)
  }

  function handleImageLoad() {
    if (!imageRef.current) return
    const { width, height } = imageRef.current.getBoundingClientRect()
    setDimensions({ width, height })
  }

  // --- Draw Mode Handlers ---
  function handleMouseDown(e: any) {
    if (mode !== 'draw') return
    setIsDrawing(true)
    const pos = e.target.getStage().getPointerPosition()
    setLines(prev => [
      ...prev,
      {
        points: [pos.x, pos.y],
        stroke: '#FFFFFF',
        strokeWidth: 12,
        tension: 0.5,
        lineCap: 'round',
        globalCompositeOperation: 'source-over',
      },
    ])
  }

  function handleMouseMove(e: any) {
    if (!isDrawing || mode !== 'draw') return
    const stage = e.target.getStage()
    const point = stage.getPointerPosition()
    const lastLine = lines[lines.length - 1]
    if (!lastLine) return
    const updatedLine = {
      ...lastLine,
      points: [...lastLine.points, point.x, point.y],
    }
    setLines([...lines.slice(0, -1), updatedLine])
  }

  function handleMouseUp() {
    if (mode !== 'draw') return
    setIsDrawing(false)
  }

  function undoLastLine() {
    setLines(prev => prev.slice(0, -1))
  }

  // --- Box Mode Handlers ---
  function handleBoxMouseDown(e: React.MouseEvent<HTMLDivElement>) {
    if (mode !== 'box') return
    setIsDrawingBox(true)
    setOverlayUrl(null) // Clear previous segmentation
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setStartPoint({ x, y })
    setEndPoint({ x, y })
  }

  function handleBoxMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!isDrawingBox || mode !== 'box') return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setEndPoint({ x, y })
  }

  function handleBoxMouseUp(e: React.MouseEvent<HTMLDivElement>) {
    if (mode !== 'box') return
    setIsDrawingBox(false)
    if (!startPoint || !endPoint || !imageRef.current) return

    const rect = imageRef.current.getBoundingClientRect()
    const x2 = e.clientX - rect.left
    const y2 = e.clientY - rect.top

    // Get scaled coordinates for backend
    const scaleX = imageRef.current.naturalWidth / rect.width
    const scaleY = imageRef.current.naturalHeight / rect.height

    const x1_scaled = Math.round(startPoint.x * scaleX)
    const y1_scaled = Math.round(startPoint.y * scaleY)
    const x2_scaled = Math.round(x2 * scaleX)
    const y2_scaled = Math.round(y2 * scaleY)

    sendBoxToBackend(x1_scaled, y1_scaled, x2_scaled, y2_scaled)

    setStartPoint(null)
    setEndPoint(null)
  }

  async function sendBoxToBackend(x1: number, y1: number, x2: number, y2: number) {
    if (!selectedImage) return
    setIsBoxSegmenting(true)

    const imgBlob = await fetch(selectedImage.url).then(r => r.blob())
    const formData = new FormData()
    formData.append("file", imgBlob, "input.jpg")
    formData.append("x1", x1.toString())
    formData.append("y1", y1.toString())
    formData.append("x2", x2.toString())
    formData.append("y2", y2.toString())

    try {
      const res = await fetch("http://localhost:8000/segment", {
        method: "POST",
        body: formData,
      })

      if (res.ok) {
        const data = await res.json()
        const base64 = data.mask
        const maskUrl = `data:image/png;base64,${base64}`
        setOverlayUrl(maskUrl)
      } else {
        const errorText = await res.text()
        console.error("❌ Backend error:", errorText)
      }
    } catch (err) {
      console.error("❌ Request failed:", err)
    } finally {
      setIsBoxSegmenting(false)
    }
  }

  async function segmentAllImages() {
    if (!selectedImage || !imageRef.current) return
    setIsSegmenting(true)

    const width = imageRef.current.naturalWidth
    const height = imageRef.current.naturalHeight
    let maskBlob: Blob

    if (overlayUrl) {
      const res = await fetch(overlayUrl)
      maskBlob = await res.blob()
      console.log("🟢 Using SAM mask from overlayUrl for prompt_mask")
    } else {
      maskBlob = await exportBinaryMaskFromLines(lines, width, height)
      console.log("🟡 Using drawn lines for prompt_mask")
    }

    const promptBlob = await fetch(selectedImage.url).then(r => r.blob())

    const otherImages = images.filter((img) => img.url !== selectedImage.url)
    const zip = new JSZip()

    for (let i = 0; i < otherImages.length; i++) {
      const inputBlob = await fetch(otherImages[i].url).then(r => r.blob())

      const formData = new FormData()
      formData.append('file', inputBlob, 'input.jpg')
      formData.append('prompt_image', promptBlob, 'prompt.jpg')
      formData.append('prompt_mask', maskBlob, 'mask.jpg')

      const res = await fetch('https://AkshatSG-PrincetonDeepOREO.hf.space/predict', {
        method: 'POST',
        body: formData,
      })

      if (res.ok) {
        const outBlob = await res.blob()
        zip.file(`segmented_${i + 1}.png`, outBlob)
      } else {
        const errorText = await res.text()
        console.error(`❌ Failed for image ${i + 1}: ${res.status}`)
        console.error('Response text:', errorText)
      }
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' })
    const url = URL.createObjectURL(zipBlob)
    router.push(`/segment?zip=${encodeURIComponent(url)}`)
    // setIsSegmenting(false) // This is commented out as the router push navigates away.
  }

  if (isSegmenting) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-white text-black">
        <div className="flex flex-col items-center gap-6 p-8 bg-gray-50 rounded-lg shadow-xl max-w-sm w-full">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-600" />
          <div className="text-center w-full">
            <p className="text-xl font-semibold text-gray-800 mb-2">Segmenting images, please wait...</p>
            <p className="text-3xl font-bold text-indigo-600 mb-4">{countdown}s</p>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300 ease-linear"
                style={{ width: `${segmentationProgress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500 mt-2">Transferring style to {images.length - 1} images...</p>
          </div>
        </div>
      </main>
    )
  }

  if (images.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        No images uploaded. Go back to <a href="/upload" className="underline ml-1">Upload</a>.
      </div>
    )
  }

  const boxStyles = startPoint && endPoint ? {
    left: Math.min(startPoint.x, endPoint.x),
    top: Math.min(startPoint.y, endPoint.y),
    width: Math.abs(startPoint.x - endPoint.x),
    height: Math.abs(startPoint.y - endPoint.y),
  } : {}

  return (
    <main className="min-h-screen bg-white text-black px-4 py-6 flex items-center justify-center">
      <div className="w-full max-w-[95vw] h-[95vh] flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center h-full"
            >
              <Loader2 className="w-6 h-6 mb-4 animate-spin text-gray-500" />
              <p className="text-lg font-medium text-gray-600">
                Random image being picked for annotation...
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={fadeKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col justify-between h-full"
            >
              <div className="text-center mb-2">
                <h1 className="text-3xl font-bold mb-1">Annotate Example</h1>
                <p className="text-sm text-gray-500">
                  {mode === 'box' ? 'Click and drag to draw a box to segment with SAM.' : 'Draw directly on the image with the brush tool.'}
                </p>
                <p className="text-black-600 text-sm">{selectedImage?.name}</p>
              </div>

              <div className="relative w-fit mx-auto">
                {selectedImage && (
                  <>
                    <img
                      ref={imageRef}
                      src={selectedImage.url}
                      onLoad={handleImageLoad}
                      alt="To annotate"
                      className="max-h-[60vh] object-contain rounded-xl shadow-sm"
                    />

                    {dimensions.width > 0 && (
                      <>
                        {/* Overlay for Box Mode */}
                        {mode === 'box' && (
                          <div
                            className="absolute top-0 left-0 w-full h-full z-10 cursor-crosshair"
                            onMouseDown={handleBoxMouseDown}
                            onMouseMove={handleBoxMouseMove}
                            onMouseUp={handleBoxMouseUp}
                          >
                            {isDrawingBox && (
                              <div
                                className="absolute border-2 border-dashed border-white opacity-75"
                                style={boxStyles}
                              />
                            )}
                          </div>
                        )}

                        {overlayUrl && (
                          <img
                            src={overlayUrl}
                            className="absolute top-0 left-0 z-20 pointer-events-none opacity-70"
                            style={{ width: dimensions.width, height: dimensions.height }}
                            alt="Segmentation mask"
                          />
                        )}

                        {isBoxSegmenting && (
                          <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-30">
                            <Loader2 className="w-6 h-6 animate-spin text-gray-600" />
                            <span className="ml-2 text-sm text-gray-700">Processing box...</span>
                          </div>
                        )}
                        
                        {/* Canvas for drawing only when in draw mode */}
                        {mode === 'draw' && (
                          <div className="absolute top-0 left-0 z-10 cursor-crosshair">
                            <AnnotationCanvas
                              width={dimensions.width}
                              height={dimensions.height}
                              lines={lines}
                              onMouseDown={handleMouseDown}
                              onMouseMove={handleMouseMove}
                              onMouseUp={handleMouseUp}
                            />
                          </div>
                        )}
                      </>
                    )}
                  </>
                )}
              </div>

              <div className="flex items-center justify-center gap-4 mt-4">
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
                <Button variant="outline" size="icon" onClick={undoLastLine}>
                  <Undo2 className="w-5 h-5" />
                </Button>
              </div>

              <div className="flex flex-col items-center gap-3 mt-4">
                <Button
                  variant="ghost"
                  onClick={pickRandomImage}
                  className="text-sm text-gray-600 hover:text-black flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  Don’t like this example? Try another
                </Button>

                {(lines.length > 0 || overlayUrl) && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.8 }}
                  >
                    <Button
                      onClick={segmentAllImages}
                      className="mt-4 flex items-center gap-2 text-white bg-black hover:bg-gray-800"
                    >
                      Proceed with this annotation
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  )
}