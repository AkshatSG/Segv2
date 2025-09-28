import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export const runtime = 'edge'
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const supabase = createRouteHandlerClient({ cookies })

  try {
    const formData = await req.formData()

    const image = formData.get('image') as File
    const mask = formData.get('mask') as File
    const keyId = formData.get('keyId') as string

    if (!image || !mask || !keyId) {
      return NextResponse.json({ error: 'Missing image, mask, or keyId' }, { status: 400 })
    }

    const imagePath = `keys/${keyId}/example.jpg`
    const maskPath = `keys/${keyId}/example-mask.jpg`

    const [{ error: imageError }, { error: maskError }] = await Promise.all([
      supabase.storage.from('examples').upload(imagePath, image, {
        upsert: true,
        contentType: image.type,
        cacheControl: '3600',
      }),
      supabase.storage.from('examples').upload(maskPath, mask, {
        upsert: true,
        contentType: mask.type,
        cacheControl: '3600',
      }),
    ])

    if (imageError || maskError) {
      return NextResponse.json(
        {
          error: 'Upload failed',
          details: {
            image: imageError?.message || null,
            mask: maskError?.message || null,
          },
        },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Image and mask uploaded successfully',
      paths: { imagePath, maskPath },
    })
  } catch (err) {
    console.error('❌ Upload handler error:', err)
    return NextResponse.json({ error: 'Unexpected server error' }, { status: 500 })
  }
}
