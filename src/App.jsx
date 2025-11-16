import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Toast from './components/Toast'
import HomePage from './pages/HomePage'
import AddBookPage from './pages/AddBookPage'
import SavedBooks from './pages/SavedBooks'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import Dashboard from './pages/Dashboard'
import SearchPage from './pages/SearchPage'
import Profile from './pages/Profile'
import { AnimatePresence, motion } from 'framer-motion'
import { AuthProvider } from './context/AuthContext'

export default function App(){  
  return (
    <AuthProvider>
      <Router>
        <AnimatePresence mode="wait">
          <motion.div className='min-h-screen'>
            <Navbar />
            <main className='min-h-[70vh]'>
              <Routes>
                <Route path='/login' element={<LoginPage/>} />
                <Route path='/signup' element={<SignupPage/>} />
                <Route path='/' element={<HomePage/>} />
                <Route path='/search' element={<SearchPage/>} />
                <Route path='/add' element={<AddBookPage/>} />
                <Route path='/saved' element={<SavedBooks/>} />
                <Route path='/dashboard' element={<Dashboard/>} />
                <Route path='/profile' element={<Profile/>} />
                <Route path='*' element={<Navigate to='/' />} />
              </Routes>
            </main>
            <footer className='py-6 text-center text-sm opacity-80 bg-gray-50 text-gray-600'>
              © 2025 LuminoReads — Designed & Developed by You.
            </footer>
          </motion.div>
        </AnimatePresence>
      </Router>
    </AuthProvider>
  )
}
