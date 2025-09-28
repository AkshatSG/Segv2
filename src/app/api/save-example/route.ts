import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { v4 as uuidv4 } from 'uuid'

export async function POST(req: NextRequest) {
  const formData = await req.formData()
  const key = formData.get('api_key') as string
  const image = formData.get('image') as File
  const mask = formData.get('mask') as File

  if (!key || !image || !mask) {
    return NextResponse.json({ error: 'Missing data' }, { status: 400 })
  }

  const folder = `user_examples/${key}`
  const imageName = `${uuidv4()}.jpg`
  const maskName = `${uuidv4()}_mask.png`

  const { error: imgErr } = await supabaseAdmin.storage
    .from('examples')
    .upload(`${folder}/${imageName}`, image, { contentType: image.type })

  const { error: maskErr } = await supabaseAdmin.storage
    .from('examples')
    .upload(`${folder}/${maskName}`, mask, { contentType: mask.type })

  if (imgErr || maskErr) {
    return NextResponse.json({ error: imgErr?.message || maskErr?.message }, { status: 500 })
  }

  return NextResponse.json({ success: true, imagePath: `${folder}/${imageName}`, maskPath: `${folder}/${maskName}` })
}