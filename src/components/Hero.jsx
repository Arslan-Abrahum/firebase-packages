// src/components/Hero.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCheck, FaTimes } from 'react-icons/fa'

const Hero = () => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-blue-900">
      <h1 className="text-4xl font-bold text-white mb-16">PUBG DASHBOARD</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 py-12 border-t-2 border-t-white px-24 shadow-2xl rounded-3xl">
        <div className="flex flex-col items-center">
          {/* <h2 className="text-3xl font-semibold text-green-600 mb-10 cursor-pointer">Success</h2> */}
          <button
            onClick={() => navigate('/home/success')}
            className="border-1 cursor-pointer flex items-center justify-center bg-custom-green text-white px-10 py-3 rounded-lg shadow-md hover:bg-green-700 transition duration-200"
          >
            <FaCheck className="mr-2" /> Success
          </button>
        </div>
        <div className="flex flex-col items-center">
          {/* <h2 className="text-3xl font-semibold text-red-600 mb-10 cursor-pointer">Failed</h2> */}
          <button
            onClick={() => navigate('/home/failed')}
            className="cursor-pointer flex items-center justify-center bg-red-500 text-white px-10 py-3 rounded-lg shadow-md hover:bg-red-700 transition duration-200"
          >
            <FaTimes className="mr-2" /> Failed
          </button>
        </div>
      </div>
    </div>
  )
}

export default Hero