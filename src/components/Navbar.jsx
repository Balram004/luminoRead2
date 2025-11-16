import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar(){
  const { user, logout } = useAuth()
  const nav = useNavigate()

  return (
    <nav className='w-full py-4 px-6 flex items-center justify-between bg-white shadow-sm'>
      <div className='flex items-center gap-3'>
        <div className='w-10 h-10 rounded-md flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold'>LR</div>
        <div>
          <div className='font-semibold'>LuminoReads</div>
          <div className='text-xs opacity-70'>Your personal library</div>
        </div>
      </div>

      <div className='flex items-center gap-4'>
        <Link to='/' className='px-3 py-2 rounded-md hover:bg-gray-100'>Home</Link>
        <Link to='/add' className='px-3 py-2 rounded-md hover:bg-gray-100'>Add</Link>
        <Link to='/saved' className='px-3 py-2 rounded-md hover:bg-gray-100'>Saved</Link>
        <Link to='/search' className='px-3 py-2 rounded-md hover:bg-gray-100'>Search</Link>

        {user ? (
          <div className='flex items-center gap-2'>
            <button onClick={()=>{ logout(); nav('/login') }} className='px-3 py-2 border rounded'>Logout</button>
            <Link to='/profile' className='px-3 py-2 rounded-md'>{user.name || 'Me'}</Link>
          </div>
        ) : (
          <div className='flex gap-2'>
            <Link to='/login' className='px-3 py-2 rounded-md border'>Login</Link>
            <Link to='/signup' className='px-3 py-2 rounded-md'>Signup</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
