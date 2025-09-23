// src/components/Loader.jsx
import React from 'react'

const Loader = () => {
  return (
    <div className="flex justify-center items-center my-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-dark-blue"></div>
    </div>
  )
}

export default Loader