import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function SavedBooks(){
  const { user } = useAuth()
  const [books, setBooks] = useState([])
  const [noteOpen, setNoteOpen] = useState(null)
  const [noteText, setNoteText] = useState('')

  useEffect(()=>{
    if(user){
      const key = 'bv_books_' + user.email
      const raw = localStorage.getItem(key)
      setBooks(raw ? JSON.parse(raw) : [])
    } else {
      setBooks([])
    }
  },[user])

  function toggleFav(b){
    const key = 'bv_books_' + user.email
    const updated = books.map(x => x.id===b.id ? {...x, favorited: !x.favorited} : x)
    setBooks(updated)
    localStorage.setItem(key, JSON.stringify(updated))
  }

  function openNotes(b){
    setNoteOpen(b)
    setNoteText((b.notes||[]).join('\n'))
  }

  function saveNotes(){
    const key = 'bv_books_' + user.email
    const updated = books.map(x => x.id===noteOpen.id ? {...x, notes: noteText.split('\n').filter(Boolean)} : x)
    setBooks(updated)
    localStorage.setItem(key, JSON.stringify(updated))
    setNoteOpen(null)
  }

  if(!user) return <div className='p-6'>Please login to see saved books.</div>

  return (
    <div className='p-6'>
      <h2 className='text-2xl font-semibold mb-4'>Saved Books</h2>
      {books.length===0 ? <div className='p-6 rounded border-dashed text-center'>No saved books yet — add something!</div> : (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
          {books.map(b=> (
            <div key={b.id} className='rounded-xl overflow-hidden shadow-md bg-white'>
              <img src={b.cover} alt={b.title} className='w-full h-48 object-cover' />
              <div className='p-4'>
                <div className='font-semibold'>{b.title}</div>
                <div className='text-sm opacity-70'>{b.author}</div>
                <div className='mt-2 text-xs opacity-60'>{b.genre} • {b.status}</div>
                <div className='mt-3 flex gap-2'>
                  <button onClick={()=>openNotes(b)} className='px-3 py-2 rounded bg-indigo-600 text-white'>📝 Notes</button>
                  <button onClick={()=>toggleFav(b)} className={'px-3 py-2 rounded '+(b.favorited ? 'bg-yellow-300' : 'border')}>{b.favorited ? '★ Favorited' : '☆ Favorite'}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {noteOpen && (
        <div className='fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50'>
          <div className='bg-white rounded-xl p-6 shadow-2xl w-[90%] md:w-[600px]'>
            <h3 className='text-lg font-semibold mb-2'>Notes for {noteOpen.title}</h3>
            <textarea value={noteText} onChange={e=>setNoteText(e.target.value)} className='w-full h-40 p-3 border rounded mb-3' placeholder='Write notes each line'></textarea>
            <div className='flex justify-end gap-2'>
              <button onClick={()=>setNoteOpen(null)} className='px-4 py-2 rounded-lg border'>Close</button>
              <button onClick={saveNotes} className='px-4 py-2 rounded-lg bg-indigo-600 text-white'>Save Notes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
