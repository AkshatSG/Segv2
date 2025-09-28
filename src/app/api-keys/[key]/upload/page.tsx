'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabaseClient'

export default function UploadExamplePage() {
  const { key } = useParams()
  const router = useRouter()

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploading, setUploading] = useState(false)

  async function handleUpload() {
    if (!selectedFile || typeof key !== 'string') return
    setUploading(true)

    const { error } = await supabase.storage
      .from('examples')
      .upload(`keys/${key}/image.jpg`, selectedFile, {
        cacheControl: '3600',
        upsert: true,
        contentType: selectedFile.type,
      })

    if (error) {
      alert('Failed to upload image')
      console.error(error)
      setUploading(false)
      return
    }

    router.push(`/api-keys/${key}/annotate`)
  }

  return (
    <main className="min-h-screen px-6 py-20 text-black bg-white">
      <div className="max-w-xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4">Upload Example Image</h1>
        <p className="text-gray-600 mb-6">
          Select a representative image that demonstrates what this API key should segment.
        </p>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
          className="mb-6"
        />

        <div>
          <Button onClick={handleUpload} disabled={!selectedFile || uploading}>
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Uploading...
              </>
            ) : (
              'Continue to Annotation'
            )}
          </Button>
        </div>
      </div>
    </main>
  )
}
