'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { UploadCloud } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  async function handleAccountClick() {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      router.push('/account')
    } else {
      router.push('/auth')
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-white text-black px-4 relative">

      {/* Top Navbar */}
      <header className="w-full py-6 px-8 flex justify-between items-center border-b border-gray-200 bg-white fixed top-0 left-0 z-10">
        <h1 className="text-xl font-semibold tracking-tight">Segmentum</h1>
        <nav className="space-x-4 text-sm">
        <a href="/reasons" className="hover:underline">Why</a>
          <a href="/docs" className="hover:underline">API</a>
          <a href="/pricing" className="hover:underline">Pricing</a>
          <button
            onClick={handleAccountClick}
            className="hover:underline focus:outline-none"
          >
            Account
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center pt-40 pb-16 text-center">

        {/* Giant AnySeg Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-black to-gray-300 bg-clip-text text-center text-8xl font-semibold leading-none text-transparent pb-4"
        >
          Segmentum
        </motion.h1>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
            Segment millions of images with <span className="underline">1 example</span>
          </h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Just draw one rough annotation, we’ll do the rest. Segmentum is your AI-powered batch segmentation tool.
          </p>

          <div className="flex justify-center">
            <a href='/upload'>
              <Button className="flex items-center gap-2 text-white bg-black hover:bg-gray-800">
                <UploadCloud size={18} /> Upload Images
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
