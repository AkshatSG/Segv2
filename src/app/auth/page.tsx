// 'use client'

// import { useState } from 'react'
// import { motion } from 'framer-motion'
// import { Button } from '@/components/ui/button'
// import { Input } from '@/components/ui/input'
// import { Label } from '@/components/ui/label'
// import { cn } from '@/lib/utils'
// import { supabase } from '@/lib/supabaseClient'
// import { useRouter } from 'next/navigation'

// export default function AuthPage() {
//   const [mode, setMode] = useState<'login' | 'signup'>('login')
//   const [email, setEmail] = useState('')
//   const [password, setPassword] = useState('')
//   const [name, setName] = useState('')
//   const [confirmPassword, setConfirmPassword] = useState('')
//   const [error, setError] = useState('')
//   const router = useRouter()

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault()
//     setError('')

//     if (mode === 'signup' && password !== confirmPassword) {
//       setError('Passwords do not match')
//       return
//     }

//     if (mode === 'login') {
//       const { error } = await supabase.auth.signInWithPassword({
//         email,
//         password,
//       })
    
//       if (error) return setError(error.message)
    
//       window.location.href = '/account' // ← hard refresh to sync session
//     } else {
//       const { error } = await supabase.auth.signUp({
//         email,
//         password,
//         options: {
//           data: { full_name: name },
//         },
//       })
    
//       if (error) return setError(error.message)
    
//       window.location.href = '/account' // ← hard refresh to sync session
//     }
//   }

//   return (
//     <main className="min-h-screen bg-white text-black flex items-center justify-center px-4 py-20">
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-md p-8"
//       >
//         {/* Toggle Tabs */}
//         <div className="flex justify-center mb-6 space-x-4">
//           <button
//             onClick={() => setMode('login')}
//             className={cn(
//               'text-sm font-medium px-4 py-2 rounded',
//               mode === 'login' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
//             )}
//           >
//             Login
//           </button>
//           <button
//             onClick={() => setMode('signup')}
//             className={cn(
//               'text-sm font-medium px-4 py-2 rounded',
//               mode === 'signup' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
//             )}
//           >
//             Sign Up
//           </button>
//         </div>

//         {/* Title */}
//         <h1 className="text-2xl font-bold text-center mb-6">
//           {mode === 'login' ? 'Welcome Back' : 'Create an Account'}
//         </h1>

//         {/* Form */}
//         <form onSubmit={handleSubmit} className="space-y-4">
//           {mode === 'signup' && (
//             <>
//               <Label htmlFor="name">Name</Label>
//               <Input
//                 id="name"
//                 type="text"
//                 placeholder="Your name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//               />
//             </>
//           )}

//           <div>
//             <Label htmlFor="email">Email</Label>
//             <Input
//               id="email"
//               type="email"
//               placeholder="you@example.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

//           <div>
//             <Label htmlFor="password">Password</Label>
//             <Input
//               id="password"
//               type="password"
//               placeholder="••••••••"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//             />
//           </div>

//           {mode === 'signup' && (
//             <div>
//               <Label htmlFor="confirm">Confirm Password</Label>
//               <Input
//                 id="confirm"
//                 type="password"
//                 placeholder="••••••••"
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//               />
//             </div>
//           )}

//           {error && (
//             <p className="text-sm text-red-500 mt-2">
//               {error}
//             </p>
//           )}

//           <Button type="submit" className="w-full bg-black text-white hover:bg-gray-800 mt-4">
//             {mode === 'login' ? 'Login' : 'Create Account'}
//           </Button>
//         </form>

//         {/* Bottom Link */}
//         <p className="text-center text-sm text-gray-500 mt-6">
//           {mode === 'login' ? (
//             <>
//               Don't have an account?{' '}
//               <button
//                 onClick={() => setMode('signup')}
//                 className="underline hover:text-black"
//               >
//                 Sign up
//               </button>
//             </>
//           ) : (
//             <>
//               Already have an account?{' '}
//               <button
//                 onClick={() => setMode('login')}
//                 className="underline hover:text-black"
//               >
//                 Log in
//               </button>
//             </>
//           )}
//         </p>
//       </motion.div>
//     </main>
//   )
// }

// app/auth/page.tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (mode === 'signup' && password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (mode === 'login') {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) return setError(error.message)

      window.location.href = '/account' // force reload
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name },
        },
      })

      if (error) return setError(error.message)

      window.location.href = '/account' // force reload
    }
  }

  return (
    <main className="min-h-screen bg-white text-black flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-md p-8"
      >
        {/* Toggle Tabs */}
        <div className="flex justify-center mb-6 space-x-4">
          <button
            onClick={() => setMode('login')}
            className={cn(
              'text-sm font-medium px-4 py-2 rounded',
              mode === 'login' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            )}
          >
            Login
          </button>
          <button
            onClick={() => setMode('signup')}
            className={cn(
              'text-sm font-medium px-4 py-2 rounded',
              mode === 'signup' ? 'bg-black text-white' : 'text-gray-600 hover:text-black'
            )}
          >
            Sign Up
          </button>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-center mb-6">
          {mode === 'login' ? 'Welcome Back' : 'Create an Account'}
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </>
          )}

          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {mode === 'signup' && (
            <div>
              <Label htmlFor="confirm">Confirm Password</Label>
              <Input
                id="confirm"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          {error && (
            <p className="text-sm text-red-500 mt-2">{error}</p>
          )}

          <Button type="submit" className="w-full bg-black text-white hover:bg-gray-800 mt-4">
            {mode === 'login' ? 'Login' : 'Create Account'}
          </Button>
        </form>

        {/* Bottom Link */}
        <p className="text-center text-sm text-gray-500 mt-6">
          {mode === 'login' ? (
            <>
              Don't have an account?{' '}
              <button
                onClick={() => setMode('signup')}
                className="underline hover:text-black"
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <button
                onClick={() => setMode('login')}
                className="underline hover:text-black"
              >
                Log in
              </button>
            </>
          )}
        </p>
      </motion.div>
    </main>
  )
}
