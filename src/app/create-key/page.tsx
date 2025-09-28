// 'use client'

// import { useEffect, useState } from 'react'
// import { useSearchParams, useRouter } from 'next/navigation'
// import { Input } from '@/components/ui/input'
// import { Button } from '@/components/ui/button'
// import { Label } from '@/components/ui/label'
// import { supabase } from '@/lib/supabaseClient'
// import { v4 as uuidv4 } from 'uuid'

// export default function CreateKeyPage() {
//   const searchParams = useSearchParams()
//   const router = useRouter()
//   const keyId = searchParams.get('id')

//   const [name, setName] = useState('')
//   const [imageFile, setImageFile] = useState<File | null>(null)
//   const [maskFile, setMaskFile] = useState<File | null>(null)
//   const [loading, setLoading] = useState(false)

//   const [existingKey, setExistingKey] = useState<any>(null)

//   useEffect(() => {
//     if (keyId) {
//       loadKey()
//     }
//   }, [keyId])

//   async function loadKey() {
//     const { data, error } = await supabase
//       .from('api_keys')
//       .select('*')
//       .eq('id', keyId)
//       .single()

//     if (!error && data) {
//       setExistingKey(data)
//       setName(data.name)
//     }
//   }

//   async function uploadFile(file: File, type: 'image' | 'mask') {
//     const path = `${type}s/${uuidv4()}-${file.name}`
//     const { error } = await supabase.storage
//       .from('sagefind-assets')
//       .upload(path, file)

//     if (error) throw new Error(`Failed to upload ${type}`)
//     return path
//   }

//   async function handleSave() {
//     setLoading(true)

//     const session = await supabase.auth.getSession()
//     const user = session.data.session?.user
//     if (!user) {
//       alert('Not logged in.')
//       return
//     }

//     try {
//       let imagePath = existingKey?.image_path
//       let maskPath = existingKey?.mask_path

//       if (imageFile) imagePath = await uploadFile(imageFile, 'image')
//       if (maskFile) maskPath = await uploadFile(maskFile, 'mask')

//       if (!imagePath || !maskPath) {
//         throw new Error('Missing image or mask.')
//       }

//       const payload = {
//         name,
//         user_id: user.id,
//         image_path: imagePath,
//         mask_path: maskPath,
//       }

//       let result
//       if (existingKey) {
//         result = await supabase
//           .from('api_keys')
//           .update(payload)
//           .eq('id', keyId)
//       } else {
//         result = await supabase
//           .from('api_keys')
//           .insert([{ ...payload, id: uuidv4() }])
//       }

//       if (result.error) throw result.error

//       router.push('/account')
//     } catch (err: any) {
//       alert(err.message || 'Failed to save key.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <main className="max-w-2xl mx-auto py-16 px-6">
//       <h1 className="text-3xl font-bold mb-6">
//         {existingKey ? 'Edit API Key' : 'Create New API Key'}
//       </h1>

//       <div className="space-y-6">
//         <div>
//           <Label htmlFor="name">Key Name</Label>
//           <Input
//             id="name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="e.g., Zebra Test"
//             required
//           />
//         </div>

//         <div>
//           <Label htmlFor="image">Reference Image</Label>
//           <Input
//             id="image"
//             type="file"
//             accept="image/*"
//             onChange={(e) => setImageFile(e.target.files?.[0] || null)}
//           />
//           {existingKey?.image_path && (
//             <p className="text-sm text-gray-500 mt-1">Already uploaded.</p>
//           )}
//         </div>

//         <div>
//           <Label htmlFor="mask">Reference Mask</Label>
//           <Input
//             id="mask"
//             type="file"
//             accept="image/*"
//             onChange={(e) => setMaskFile(e.target.files?.[0] || null)}
//           />
//           {existingKey?.mask_path && (
//             <p className="text-sm text-gray-500 mt-1">Already uploaded.</p>
//           )}
//         </div>

//         <div className="flex gap-4 mt-6">
//           <Button onClick={handleSave} disabled={loading}>
//             {loading ? 'Saving...' : 'Save Key'}
//           </Button>
//           <Button variant="outline" onClick={() => router.push('/account')}>
//             Cancel
//           </Button>
//         </div>
//       </div>
//     </main>
//   )
// }
