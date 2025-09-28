// app/api-keys/delete/route.ts

import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { cookies as nextCookies } from 'next/headers'

export async function POST(request: Request) {
  const formData = await request.formData()
  const keyId = formData.get('id') as string

  const cookieStore = await nextCookies() // no need to await here

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        get(name) {
          return cookieStore.get(name)?.value
        },
      },
    }
  )

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession()

  if (!session || !session.user) {
    console.error('❌ Delete failed: no session', sessionError)
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const { error: deleteError } = await supabase
    .from('api_keys')
    .delete()
    .eq('id', keyId)
    .eq('user_id', session.user.id)

  if (deleteError) {
    console.error('❌ Failed to delete key:', deleteError)
  }

  return NextResponse.redirect(new URL('/api-keys', request.url))
}
