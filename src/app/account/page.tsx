// import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
// import { cookies } from 'next/headers'
// import { redirect } from 'next/navigation'
// import AccountClient from './AccountClient'

// export default async function AccountPage() {
//   const supabase = createServerComponentClient({
//     cookies: () => cookies(), // ✅
//   })

//   const {
//     data: { session },
//   } = await supabase.auth.getSession()

//   if (!session?.user) {
//     redirect('/auth')
//   }

//   return <AccountClient user={session.user} />
// }

// app/account/page.tsx
// import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
// import { cookies } from 'next/headers'
// import { redirect } from 'next/navigation'
// import AccountClient from './AccountClient'

// export default async function AccountPage() {
//   const supabase = createServerComponentClient({ cookies })

//   const {
//     data: { session },
//   } = await supabase.auth.getSession()

//   if (!session?.user) {
//     redirect('/auth')
//   }

//   return <AccountClient session={session} />
// }
import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import AccountClient from './AccountClient'

export default async function AccountPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session?.user) {
    redirect('/auth')
  }

  return <AccountClient session={session} />
}
