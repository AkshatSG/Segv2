'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { LogOut, KeyRound, CreditCard, User, Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function AccountContent({ user }: { user: any }) {
  const router = useRouter()
  const [apiKeys, setApiKeys] = useState<any[]>([])
  const [loadingKeys, setLoadingKeys] = useState(false)

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/auth')
  }

  async function fetchApiKeys() {
    setLoadingKeys(true)
    const { data, error } = await supabase
      .from('api_keys')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (!error && data) setApiKeys(data)
    setLoadingKeys(false)
  }

  useEffect(() => {
    fetchApiKeys()
  }, [])

  return (
    <main className="min-h-screen bg-white text-black px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl font-bold mb-2">Your Account</h1>
        <p className="text-gray-600">Manage your profile, subscription, and API access.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Profile Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-4">
            <User className="w-6 h-6" />
            <h2 className="text-xl font-semibold">Profile</h2>
          </div>
          <div className="space-y-2 text-sm">
            <p><strong>Name:</strong> {user.user_metadata.full_name || '—'}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p>
              <strong>Plan:</strong>{' '}
              <Badge variant="secondary" className="bg-black text-white">Pro</Badge>
            </p>
          </div>
          <div className="mt-6">
            <Button variant="outline">Update Profile</Button>
          </div>
        </motion.div>

        {/* Subscription / Billing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-4">
            <CreditCard className="w-6 h-6" />
            <h2 className="text-xl font-semibold">Subscription</h2>
          </div>
          <div className="space-y-2 text-sm">
            <p><strong>Current Plan:</strong> Pro Monthly</p>
            <p><strong>Next Billing:</strong> August 22, 2025</p>
            <p><strong>Status:</strong> Active</p>
          </div>
          <div className="mt-6 flex gap-2">
            <Button>Upgrade</Button>
            <Button variant="outline">Cancel Plan</Button>
          </div>
        </motion.div>

        {/* API Key Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="border border-gray-200 rounded-2xl p-6 shadow-sm col-span-full"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <KeyRound className="w-6 h-6" />                            
              <h2 className="text-xl font-semibold">API Keys</h2>
            </div>
            <Button onClick={() => router.push('/create-key')}>
              <Plus className="w-4 h-4 mr-2" />
              Create New Key
            </Button>
          </div>

          {loadingKeys ? (
            <p className="text-sm text-gray-500">Loading keys...</p>
          ) : apiKeys.length === 0 ? (
            <p className="text-sm text-gray-500">No API keys yet. Create one to get started.</p>
          ) : (
            <ul className="space-y-4">
              {apiKeys.map((key) => (
                <li
                  key={key.id}
                  className="border border-gray-200 rounded-lg p-4 bg-gray-50 flex flex-col md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="text-sm font-semibold">{key.name}</p>
                    <p className="text-sm font-mono text-gray-600 truncate">
                      {key.id.replace(/(.{10}).+/, '$1...')}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => router.push(`/create-key?id=${key.id}`)}
                    className="mt-2 md:mt-0"
                  >
                    Edit or View
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-4">
            <LogOut className="w-6 h-6" />
            <h2 className="text-xl font-semibold">Logout</h2>
          </div>
          <p className="text-sm text-gray-700 mb-4">
            End your session securely on this device.
          </p>
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
        </motion.div>
      </div>
    </main>
  )
}
