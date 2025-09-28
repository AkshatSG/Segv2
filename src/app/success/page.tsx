'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { CheckCircle } from 'lucide-react'

export default function SuccessPage() {
  const router = useRouter()

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 bg-white text-black">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
        <h1 className="text-3xl font-bold mb-2">All Done!</h1>
        <p className="text-gray-600 text-base mb-6">
          Your API key and example image/mask have been saved successfully.
        </p>
        <div className="flex justify-center gap-4">
          <Button onClick={() => router.push('/account')}>Go to Dashboard</Button>
          <Button variant="outline" onClick={() => router.push('/create-key')}>Create Another Key</Button>
        </div>
      </motion.div>
    </main>
  )
}