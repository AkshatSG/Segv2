// 'use client'

// import React, { useCallback, useState } from 'react'
// import Cropper from 'react-easy-crop'
// import { getCroppedImg } from '@/lib/cropImage'
// import { Dialog, DialogContent } from '@/components/ui/dialog'
// import { Button } from './ui/button'

// export default function CropModal({ imageUrl, onClose, onCropDone }: {
//   imageUrl: string
//   onClose: () => void
//   onCropDone: (croppedImageUrl: string) => void
// }) {
//   const [crop, setCrop] = useState({ x: 0, y: 0 })
//   const [zoom, setZoom] = useState(1)
//   const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null)

//   const onCropComplete = useCallback((_, croppedAreaPixels) => {
//     setCroppedAreaPixels(croppedAreaPixels)
//   }, [])

//   const handleDone = async () => {
//     const croppedImage = await getCroppedImg(imageUrl, croppedAreaPixels)
//     onCropDone(croppedImage)
//     onClose()
//   }

//   return (
//     <Dialog open onOpenChange={onClose}>
//       <DialogContent className="w-full max-w-2xl p-4">
//         <div className="relative w-full h-[400px] bg-gray-900">
//           <Cropper
//             image={imageUrl}
//             crop={crop}
//             zoom={zoom}
//             aspect={4 / 3}
//             onCropChange={setCrop}
//             onZoomChange={setZoom}
//             onCropComplete={onCropComplete}
//           />
//         </div>
//         <div className="flex justify-end gap-2 mt-4">
//           <Button variant="outline" onClick={onClose}>Cancel</Button>
//           <Button onClick={handleDone}>Crop</Button>
//         </div>
//       </DialogContent>
//     </Dialog>
//   )
// }
