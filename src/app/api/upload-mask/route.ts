import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const mask = formData.get('mask') as File
    const keyId = formData.get('keyId') as string

    if (!mask || !keyId) {
      return NextResponse.json({ error: 'Missing mask or keyId' }, { status: 400 })
    }

    const path = `keys/${keyId}/mask.png`

    const { error: uploadError } = await supabaseAdmin.storage
      .from('examples')
      .upload(path, mask, {
        cacheControl: '3600',
        upsert: true,
        contentType: mask.type,
      })

    if (uploadError) {
      return NextResponse.json({ error: 'Upload failed', detail: uploadError.message }, { status: 500 })
    }

    const { error: updateError } = await supabaseAdmin
      .from('api_keys')
      .update({ mask_path: path })
      .eq('id', keyId)

    if (updateError) {
      return NextResponse.json({ error: 'DB update failed', detail: updateError.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, path })
  } catch (err) {
    console.error('❌ Unexpected error during upload-mask:', err)
    return NextResponse.json({ error: 'Unexpected server error' }, { status: 500 })
  }
}
