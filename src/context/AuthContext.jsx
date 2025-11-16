import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

export function AuthProvider({ children }){
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bv_user')) || null
    } catch { return null }
  })

  useEffect(()=>{
    if(user) localStorage.setItem('bv_user', JSON.stringify(user))
    else localStorage.removeItem('bv_user')
  },[user])

  function login(email,password){
    const stored = JSON.parse(localStorage.getItem('bv_users') || '[]')
    const found = stored.find(u=>u.email===email && u.password===password)
    if(found){ setUser(found); return true }
    return false
  }

  function signup(name,email,password,avatar){
    const stored = JSON.parse(localStorage.getItem('bv_users') || '[]')
    if(stored.find(u=>u.email===email)) return false
    const newU = { name, email, password, avatar }
    stored.push(newU)
    localStorage.setItem('bv_users', JSON.stringify(stored))
    setUser(newU)
    return true
  }

  function logout(){ setUser(null) }

  function updateProfile(patch){
    const stored = JSON.parse(localStorage.getItem('bv_users') || '[]')
    const updated = stored.map(u=> u.email===user.email ? {...u,...patch} : u)
    localStorage.setItem('bv_users', JSON.stringify(updated))
    const newUser = {...user,...patch}
    setUser(newUser)
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, updateProfile }}>{children}</AuthContext.Provider>
}

export function useAuth(){ return useContext(AuthContext) }
