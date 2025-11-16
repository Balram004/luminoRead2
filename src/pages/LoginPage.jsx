import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const { login } = useAuth()
  const nav = useNavigate()

  function submit(e){
    e.preventDefault()
    if(login(email,password)) nav('/')
    else alert('Invalid credentials')
  }

  return (
    <div className='p-6 max-w-md mx-auto'>
      <h2 className='text-2xl font-semibold mb-4'>Login</h2>
      <form onSubmit={submit} className='space-y-4 bg-white p-6 rounded shadow'>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' className='w-full p-3 border rounded' required />
        <input type='password' value={password} onChange={e=>setPassword(e.target.value)} placeholder='Password' className='w-full p-3 border rounded' required />
        <div className='flex gap-2'>
          <button className='px-4 py-2 bg-indigo-600 text-white rounded' type='submit'>Login</button>
        </div>
      </form>
    </div>
  )
}
