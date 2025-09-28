// 'use client'

// import { motion } from 'framer-motion'
// import { Button } from '@/components/ui/button'
// import { Badge } from '@/components/ui/badge'
// import { LogOut, KeyRound, CreditCard, User } from 'lucide-react'
// import { User as SupabaseUser } from '@supabase/auth-js'
// import { supabase } from '@/lib/supabaseClient'
// import { useRouter } from 'next/navigation'

// export default function AccountClient({ user }: { user: SupabaseUser }) {
//   const router = useRouter()

//   async function handleLogout() {
//     await supabase.auth.signOut()
//     router.push('/auth')
//   }

//   return (
//     <main className="min-h-screen bg-white text-black px-6 py-20">
//       <motion.div
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="text-center mb-12"
//       >
//         <h1 className="text-4xl font-bold mb-2">Your Account</h1>
//         <p className="text-gray-600">Manage your profile, subscription, and API access.</p>
//       </motion.div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//         {/* Profile Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="border border-gray-200 rounded-2xl p-6 shadow-sm"
//         >
//           <div className="flex items-center gap-4 mb-4">
//             <User className="w-6 h-6" />
//             <h2 className="text-xl font-semibold">Profile</h2>
//           </div>
//           <div className="space-y-2 text-sm">
//             <p><strong>Email:</strong> {user.email}</p>
//             <p>
//               <strong>Plan:</strong>{' '}
//               <Badge variant="secondary" className="bg-black text-white">Pro</Badge>
//             </p>
//           </div>
//           <div className="mt-6">
//             <Button variant="outline">Update Profile</Button>
//           </div>
//         </motion.div>

//         {/* Subscription Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="border border-gray-200 rounded-2xl p-6 shadow-sm"
//         >
//           <div className="flex items-center gap-4 mb-4">
//             <CreditCard className="w-6 h-6" />
//             <h2 className="text-xl font-semibold">Subscription</h2>
//           </div>
//           <div className="space-y-2 text-sm">
//             <p><strong>Current Plan:</strong> Pro Monthly</p>
//             <p><strong>Next Billing:</strong> August 22, 2025</p>
//             <p><strong>Status:</strong> Active</p>
//           </div>
//           <div className="mt-6 flex gap-2">
//             <Button>Upgrade</Button>
//             <Button variant="outline">Cancel Plan</Button>
//           </div>
//         </motion.div>

//         {/* API Key Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           className="border border-gray-200 rounded-2xl p-6 shadow-sm"
//         >
//           <div className="flex items-center gap-4 mb-4">
//             <KeyRound className="w-6 h-6" />
//             <h2 className="text-xl font-semibold">API Access</h2>
//           </div>
//           <p className="text-sm text-gray-700 mb-4">
//             Use this key to authenticate with the AnySeg API.
//           </p>
//           <div className="bg-gray-100 px-4 py-2 rounded font-mono text-sm truncate">
//             sk-anyseg-7adf8d39d5efbb22
//           </div>
//           <div className="mt-4">
//             <Button variant="outline">Regenerate Key</Button>
//           </div>
//         </motion.div>

//         {/* Logout Section */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="border border-gray-200 rounded-2xl p-6 shadow-sm"
//         >
//           <div className="flex items-center gap-4 mb-4">
//             <LogOut className="w-6 h-6" />
//             <h2 className="text-xl font-semibold">Logout</h2>
//           </div>
//           <p className="text-sm text-gray-700 mb-4">
//             End your session securely on this device.
//           </p>
//           <Button variant="destructive" onClick={handleLogout}>Logout</Button>
//         </motion.div>
//       </div>
//     </main>
//   )
// }

// app/account/AccountClient.tsx
// 'use client'

// import { motion } from 'framer-motion'
// import { useRouter } from 'next/navigation'
// import { useState } from 'react'
// import { Button } from '@/components/ui/button'
// import { Badge } from '@/components/ui/badge'
// import { LogOut, KeyRound, CreditCard, User, Loader2 } from 'lucide-react'
// import { supabase } from '@/lib/supabaseClient'
// import type { Session } from '@supabase/auth-js'

// export default function AccountClient({ session }: { session: Session }) {
//   const user = session.user
//   const fullName = user.user_metadata?.full_name || '—'
//   const router = useRouter()
//   const [creatingKey, setCreatingKey] = useState(false)

//   async function handleLogout() {
//     await supabase.auth.signOut()
//     router.push('/auth')
//   }

//   async function createApiKey() {
//     setCreatingKey(true)
  
//     try {
//       const keyId = crypto.randomUUID().slice(0, 8)
//       const fakeApiKey = `sk-anyseg-${keyId}`
  
//       const userId = user.id
  
//       const { data, error } = await supabase
//         .from('api_keys')
//         .insert([
//           {
//             id: fakeApiKey,
//             user_id: userId,
//             name: 'Untitled Key',
//             description: 'This is a test key',
//           },
//         ])
//         .select()

//         console.log('Raw response:', { data, error })
  
//       if (error || !data) {
//         console.error('❌ Error creating API key:', error)
//         alert('Failed to create API key. Please try again.')
//         setCreatingKey(false)
//         return
//       }
  
//       console.log('✅ API key created:', data[0])
//       router.push(`/api-keys/${fakeApiKey}/annotate`)
//     } catch (err) {
//       console.error('❌ Unexpected error:', err)
//       alert('Something went wrong.')
//     } finally {
//       setCreatingKey(false)
//     }
//   }
  


//   return (
//     <main className="min-h-screen bg-white text-black px-6 py-20">
//       <motion.div
//         initial={{ opacity: 0, y: -10 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="text-center mb-12"
//       >
//         <h1 className="text-4xl font-bold mb-2">Your Account</h1>
//         <p className="text-gray-600">Manage your profile, subscription, and API access.</p>
//       </motion.div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
//         {/* Profile */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="border border-gray-200 rounded-2xl p-6 shadow-sm"
//         >
//           <div className="flex items-center gap-4 mb-4">
//             <User className="w-6 h-6" />
//             <h2 className="text-xl font-semibold">Profile</h2>
//           </div>
//           <div className="space-y-2 text-sm">
//             <p><strong>Name:</strong> {fullName}</p>
//             <p><strong>Email:</strong> {user.email}</p>
//             <p>
//               <strong>Plan:</strong>{' '}
//               <Badge variant="secondary" className="bg-black text-white">Pro</Badge>
//             </p>
//           </div>
//           <div className="mt-6">
//             <Button variant="outline">Update Profile</Button>
//           </div>
//         </motion.div>

//         {/* Subscription */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="border border-gray-200 rounded-2xl p-6 shadow-sm"
//         >
//           <div className="flex items-center gap-4 mb-4">
//             <CreditCard className="w-6 h-6" />
//             <h2 className="text-xl font-semibold">Subscription</h2>
//           </div>
//           <div className="space-y-2 text-sm">
//             <p><strong>Current Plan:</strong> Pro Monthly</p>
//             <p><strong>Next Billing:</strong> August 22, 2025</p>
//             <p><strong>Status:</strong> Active</p>
//           </div>
//           <div className="mt-6 flex gap-2">
//             <Button>Upgrade</Button>
//             <Button variant="outline">Cancel Plan</Button>
//           </div>
//         </motion.div>

//         {/* API Key */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//           className="border border-gray-200 rounded-2xl p-6 shadow-sm"
//         >
//           <div className="flex items-center gap-4 mb-4">
//             <KeyRound className="w-6 h-6" />
//             <h2 className="text-xl font-semibold">API Access</h2>
//           </div>
//           <p className="text-sm text-gray-700 mb-4">
//             Create new API keys and manage access to AnySeg’s inference API.
//           </p>
//           <div className="mt-4">
//             <Button onClick={createApiKey} disabled={creatingKey}>
//               {creatingKey ? (
//                 <>
//                   <Loader2 className="w-4 h-4 animate-spin mr-2" />
//                   Creating Key...
//                 </>
//               ) : (
//                 'Create New API Key'
//               )}
//             </Button>
//           </div>
//         </motion.div>

//         {/* Logout */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="border border-gray-200 rounded-2xl p-6 shadow-sm"
//         >
//           <div className="flex items-center gap-4 mb-4">
//             <LogOut className="w-6 h-6" />
//             <h2 className="text-xl font-semibold">Logout</h2>
//           </div>
//           <p className="text-sm text-gray-700 mb-4">
//             End your session securely on this device.
//           </p>
//           <Button variant="destructive" onClick={handleLogout}>
//             Logout
//           </Button>
//         </motion.div>
//       </div>
//     </main>
//   )
// }
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabaseClient'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  LogOut,
  KeyRound,
  CreditCard,
  User,
  Loader2,
  PlusCircle,
} from 'lucide-react'
import type { Session } from '@supabase/auth-js'

export default function AccountClient({ session }: { session: Session }) {
  const user = session.user
  const fullName = user.user_metadata?.full_name || '—'
  const router = useRouter()

  const [creatingKey, setCreatingKey] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/auth')
  }

  async function handleCreateKey() {
    setCreatingKey(true)

    const keyId = `sk-anyseg-${crypto.randomUUID().slice(0, 8)}`
    const { data, error } = await supabase.from('api_keys').insert({
      id: keyId,
      name: name || 'Untitled Key',
      description: desc,
      user_id: session.user.id,
    })

    if (error) {
      alert('Failed to create API key.')
      console.error(error)
      setCreatingKey(false)
      return
    }

    router.push(`/api-keys/${keyId}/upload`)
  }

  return (
    <main className="min-h-screen bg-white text-black px-6 py-20">
      {/* Heading */}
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
        {/* Profile */}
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
            <p><strong>Name:</strong> {fullName}</p>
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

        {/* Subscription */}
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

        {/* API Keys */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="border border-gray-200 rounded-2xl p-6 shadow-sm"
        >
          <div className="flex items-center gap-4 mb-4">
            <KeyRound className="w-6 h-6" />
            <h2 className="text-xl font-semibold">API Access</h2>
          </div>
          <p className="text-sm text-gray-700 mb-4">
            Create new API keys and manage access to AnySeg’s inference API.
          </p>
          <div className="mt-4 flex gap-2">
  <Button onClick={() => setDialogOpen(true)} disabled={creatingKey}>
    <PlusCircle className="w-4 h-4 mr-2" />
    Create New API Key
  </Button>
  <Button variant="outline" onClick={() => router.push('/api-keys')}>
    View API Keys
  </Button>
</div>

          {/* Create API Key Dialog */}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Create API Key</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Key Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Textarea
                  placeholder="Description (optional)"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                />
                <Button onClick={handleCreateKey} disabled={creatingKey || !name}>
                  {creatingKey ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Creating...
                    </>
                  ) : (
                    'Continue'
                  )}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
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