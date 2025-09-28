'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { UploadCloud, Trash2, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useImages } from '@/context/ImageContext'
import { useRouter } from 'next/navigation'

export default function UploadPage() {
  const [files, setFiles] = useState<File[]>([])
  const [error, setError] = useState<string | null>(null)

  const { setImages } = useImages()
  const router = useRouter()

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selectedFiles = event.target.files ? Array.from(event.target.files) : []

    if (selectedFiles.length > 5000) {
      setError('Free tier limit exceeded. Upload up to 100 images or upgrade to Pro.')
      return
    }

    setError(null)

    const imageObjects = selectedFiles.map(file => ({
      name: file.name,
      file,
      url: URL.createObjectURL(file),
    }))

    setFiles(selectedFiles)
    setImages(imageObjects)
  }

  function removeFile(index: number) {
    const newFiles = files.filter((_, i) => i !== index)
    setFiles(newFiles)
  
    // Re-map for context (because context needs { name, file, url })
    const updatedImageObjects = newFiles.map(file => ({
      name: file.name,
      file,
      url: URL.createObjectURL(file),
    }))
  
    setImages(updatedImageObjects)
  }

  function startAnnotation() {
    if (files.length === 0) {
      setError('Please upload at least one image.')
      return
    }
    router.push('/annotate')
  }

  return (
    <main className="min-h-screen bg-white text-black px-4 py-20 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl"
      >
        {/* Page Title */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4">Upload Your Images</h1>
          <p className="text-gray-600">
            Drag and drop images, zip files, folders, or browse files from your computer.
          </p>
        </div>

        {/* Error Box */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 flex items-center justify-between bg-red-100 text-red-800 border border-red-300 px-4 py-3 rounded-lg text-sm"
            >
              <span>{error}</span>
              <button onClick={() => setError(null)} className="ml-4">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Upload Box */}
        <div
          className={cn(
            'relative border-2 border-dashed border-gray-300 rounded-2xl p-12 text-center transition-colors',
            files.length === 0 ? 'bg-gray-50 hover:bg-gray-100' : 'bg-gray-100'
          )}
        >
          <input
            id="file-input"
            type="file"
            accept="image/*"
            multiple
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleFileChange}
          />
          <UploadCloud className="w-10 h-10 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600">
            <span className="font-medium">Click to upload</span> or drag files here
          </p>
        </div>

        {/* File Preview */}
        {files.length > 0 && (
          <div className="mt-8 space-y-4">
            <h2 className="text-lg font-semibold">Selected Files</h2>
            <ul className="divide-y divide-gray-200 border border-gray-200 rounded-lg">
              {files.map((file, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between px-4 py-3 bg-white"
                >
                  <div className="text-sm">
                    <p className="font-medium">{file.name}</p>
                    <p className="text-gray-500 text-xs">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFile(index)}
                  >
                    <Trash2 className="w-4 h-4 text-gray-500 hover:text-red-500" />
                  </Button>
                </li>
              ))}
            </ul>

            <Button
              className="w-full mt-6 bg-black text-white hover:bg-gray-800"
              onClick={startAnnotation}
            >
              Start Annotation
            </Button>
          </div>
        )}
      </motion.div>
    </main>
  )
}
