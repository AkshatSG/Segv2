// import type { Metadata } from 'next'
// import { Geist, Geist_Mono } from 'next/font/google'
// import './globals.css'
// import { cookies } from 'next/headers'
// import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
// import { SupabaseProvider } from '@/components/supabase-provider'
// import { ImageProvider } from '@/context/ImageContext'

// const geistSans = Geist({
//   variable: '--font-geist-sans',
//   subsets: ['latin'],
// })

// const geistMono = Geist_Mono({
//   variable: '--font-geist-mono',
//   subsets: ['latin'],
// })

// export const metadata: Metadata = {
//   title: 'AnySeg',
//   description: 'Few-shot large scale segmentation.',
// }

// export default async function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   const supabase = createServerComponentClient({
//     cookies: () => cookies(),
//   })

//   const {
//     data: { session },
//   } = await supabase.auth.getSession()

//   return (
//     <html lang="en">
//       <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
//         <SupabaseProvider session={session}>
//           <ImageProvider>{children}</ImageProvider>
//         </SupabaseProvider>
//       </body>
//     </html>
//   )
// }

import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { createClient } from '@/utils/supabase/server'
import { SupabaseProvider } from '@/components/supabase-provider'
import { ImageProvider } from '@/context/ImageContext'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'AnySeg',
  description: 'Few-shot large scale segmentation.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SupabaseProvider session={session}>
          <ImageProvider>{children}</ImageProvider>
        </SupabaseProvider>
      </body>
    </html>
  )
}
