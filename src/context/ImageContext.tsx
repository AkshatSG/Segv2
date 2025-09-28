'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type UploadedImage = {
  name: string
  file: File
  url: string
}

type ImageContextType = {
  images: UploadedImage[]
  setImages: (files: UploadedImage[]) => void
}

const ImageContext = createContext<ImageContextType | undefined>(undefined)

export function ImageProvider({ children }: { children: ReactNode }) {
  const [images, setImages] = useState<UploadedImage[]>([])

  return (
    <ImageContext.Provider value={{ images, setImages }}>
      {children}
    </ImageContext.Provider>
  )
}

export function useImages() {
  const context = useContext(ImageContext)
  if (!context) {
    throw new Error('useImages must be used within an ImageProvider')
  }
  return context
}
