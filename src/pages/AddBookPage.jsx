import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function AddBookPage(){
  const { user } = useAuth()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [coverFile, setCoverFile] = useState(null)
  const [coverPreview, setCoverPreview] = useState(null)

  function handleFile(e){
    const f = e.target.files[0]
    if(!f) return
    setCoverFile(f)
    const r = new FileReader()
    r.onload = ()=> setCoverPreview(r.result)
    r.readAsDataURL(f)
  }

  function handleSubmit(e){
    e.preventDefault()
    const id = Date.now()
    const book = { id, title, author, cover: coverPreview || '/placeholder-book.png', genre:'General', status:'Wishlist', favorited:false, notes:[] }
    // store per-user
    if(user){
      const key = 'bv_books_' + user.email
      const arr = JSON.parse(localStorage.getItem(key) || '[]')
      localStorage.setItem(key, JSON.stringify([book, ...arr]))
      alert('Book added to your library')
    } else {
      alert('Please login to save books')
    }
    setTitle(''); setAuthor(''); setCoverFile(null); setCoverPreview(null)
  }

  return (
    <div className='p-6 max-w-3xl mx-auto'>
      <h2 className='text-2xl font-semibold mb-4'>Add a New Book</h2>
      <form onSubmit={handleSubmit} className='space-y-4 bg-white p-6 rounded shadow'>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder='Book title' className='w-full p-3 border rounded' required />
        <input value={author} onChange={e=>setAuthor(e.target.value)} placeholder='Author' className='w-full p-3 border rounded' required />
        <input type='file' accept='image/*' onChange={handleFile} />
        {coverPreview && <img src={coverPreview} alt='preview' className='w-24 h-28 object-cover rounded' />}
        <div className='flex gap-2'>
          <button className='px-4 py-2 bg-indigo-600 text-white rounded' type='submit'>Add to Shelf</button>
        </div>
      </form>
    </div>
  )
}
