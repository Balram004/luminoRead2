import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function SignupPage(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const { signup } = useAuth()
  const nav = useNavigate()

  function submit(e){
    e.preventDefault()
    if(signup(name,email,password)) nav('/')
    else alert('User already exists')
  }

  return (
    <div className='p-6 max-w-md mx-auto'>
      <h2 className='text-2xl font-semibold mb-4'>Signup</h2>
      <form onSubmit={submit} className='space-y-4 bg-white p-6 rounded shadow'>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder='Full name' className='w-full p-3 border rounded' required />
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' className='w-full p-3 border rounded' required />
        <input type='password' value={password} onChange={e=>setPassword(e.target.value)} placeholder='Password' className='w-full p-3 border rounded' required />
        <div className='flex gap-2'>
          <button className='px-4 py-2 bg-indigo-600 text-white rounded' type='submit'>Create account</button>
        </div>
      </form>
    </div>
  )
}
