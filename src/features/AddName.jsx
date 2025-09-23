// src/components/AddName.jsx
import React, { useState } from 'react'

const AddName = ({ onClose }) => {
  const [name, setName] = useState(localStorage.getItem('playerName') || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    localStorage.setItem('playerName', name)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-blue-950 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-blue-900 border-1 border-white p-6 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-bold mb-4 text-white">Player Name</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter player name"
            className="w-full p-3 border-1 focus:border-0 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-black text-white placeholder:text-white"
          />
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 transition duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 border-1 border-white bg-dark-blue text-white rounded-md hover:bg-blue-800 transition duration-200"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddName