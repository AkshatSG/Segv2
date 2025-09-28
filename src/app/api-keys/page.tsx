// app/api-keys/page.tsx

import Link from 'next/link'
import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'
import { PlusCircle, Trash2 } from 'lucide-react'

export default async function ApiKeysPage() {
  const cookieStore = await cookies()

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
  } = await supabase.auth.getSession()

  if (!session || !session.user) {
    return <div>You are not signed in.</div>
  }

  const userId = session.user.id

  const { data: keys } = await supabase
    .from('api_keys')
    .select('id, name, description, image_path')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Your API Keys</h1>
        <Link
          href="/api-keys/new"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          <PlusCircle className="w-5 h-5 mr-2" />
          Create New
        </Link>
      </div>

      {keys?.length ? (
        <ul className="space-y-6">
          {keys.map((key) => (
            <li
              key={key.id}
              className="rounded-xl border bg-white shadow-sm p-5 space-y-2 relative"
            >
              <form
                action="/api-keys/delete"
                method="POST"
                className="absolute top-4 right-4"
              >
                <input type="hidden" name="id" value={key.id} />
                <button type="submit" title="Delete API Key">
                  <Trash2 className="w-4 h-4 text-red-500 hover:text-red-700" />
                </button>
              </form>

              <div>
                <p className="text-sm text-gray-500">Key ID:</p>
                <p className="font-mono text-blue-600 break-all">{key.id}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Name:</p>
                <p className="font-semibold text-lg">{key.name}</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Description:</p>
                <p className="text-gray-800">{key.description}</p>
              </div>

              {key.image_path && (
                <div>
                  <p className="text-sm text-gray-500">Image Path:</p>
                  <p className="text-gray-800 break-all">{key.image_path}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No API keys found.</p>
      )}
    </main>
  )
}
