import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Toast({ show=false, message='' }){
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}} className='fixed right-6 bottom-6 bg-indigo-600 text-white px-4 py-2 rounded shadow'>
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
