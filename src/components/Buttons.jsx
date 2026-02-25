import React from 'react'

const Buttons = () => {
  return (
    <div className="h-40 w-full text-center flex items-center justify-center gap-2">
        <button 
        className="rounded-full h-10 w-10 bg-white"
        >1</button>

        <button 
        className="rounded-full h-10 w-10 bg-gray-600"
        >2</button>

        <button 
        className="rounded-full h-10 w-10 bg-gray-600"
        >3</button>
        <p>...</p>
        
    </div>
  )
}

export default Buttons
