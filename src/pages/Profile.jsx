import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Profile(){
  const { user, updateProfile } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [avatar, setAvatar] = useState(user?.avatar || '')

  function handleFile(e){
    const f = e.target.files[0]
    if(!f) return
    const r = new FileReader()
    r.onload = ()=> setAvatar(r.result)
    r.readAsDataURL(f)
  }

  function save(){
    updateProfile({ name, avatar })
    alert('Profile updated')
  }

  if(!user) return <div className='p-6'>Login to view profile</div>

  return (
    <div className='p-6 max-w-lg mx-auto'>
      <h2 className='text-2xl font-semibold mb-4'>Profile</h2>
      <div className='bg-white p-6 rounded shadow space-y-4'>
        <div className='flex items-center gap-4'>
          <div className='w-20 h-20 rounded-full overflow-hidden bg-gray-100'><img src={avatar} alt='avatar' className='w-full h-full object-cover' /></div>
          <div className='flex-1'>
            <input value={name} onChange={e=>setName(e.target.value)} className='w-full p-2 border rounded' />
            <input type='file' accept='image/*' onChange={handleFile} className='mt-2' />
          </div>
        </div>
        <div className='flex justify-end'><button onClick={save} className='px-4 py-2 bg-indigo-600 text-white rounded'>Save</button></div>
      </div>
    </div>
  )
}
