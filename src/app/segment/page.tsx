'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSearchParams } from 'next/navigation'

export default function SegmentPage() {
  const searchParams = useSearchParams()
  const [progress, setProgress] = useState<string>('Starting segmentation...')
  const [zipUrl, setZipUrl] = useState<string | null>(null)

  useEffect(() => {
    async function startSegmentation() {
      const zipLink = searchParams.get('zip')
      if (!zipLink) {
        setProgress('No data found for segmentation.')
        return
      }

      // Simulate a delay to show segmentation progress
      setProgress('Finalizing zip file...')
      await new Promise(res => setTimeout(res, 1500))
      setZipUrl(zipLink)
      setProgress('Segmentation complete!')
    }

    startSegmentation()
  }, [searchParams])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white text-black px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <h1 className="text-3xl font-bold mb-6">Segmenting Images</h1>

        {!zipUrl ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-6 h-6 animate-spin text-gray-500" />
            <p className="text-gray-700 text-base font-medium">{progress}</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6">
            <p className="text-lg text-green-700 font-semibold">{progress}</p>
            <a
              href={zipUrl}
              download="anyseg_results.zip"
              className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg shadow hover:bg-gray-800"
            >
              <Download className="w-4 h-4" />
              Download Segmented Results
            </a>
          </div>
        )}
      </motion.div>
    </main>
  )
}
