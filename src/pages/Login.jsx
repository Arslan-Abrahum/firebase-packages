// src/components/Login.jsx
import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { signUp, logIn, checkAdminExists } from '../utils/authUtils'
import { login } from '../store/slices/authSlice'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [adminExists, setAdminExists] = useState(false)
  const [checkingAdmin, setCheckingAdmin] = useState(true)
  const dispatch = useDispatch()

  // Check if admin already exists on component mount
  useEffect(() => {
    const checkAdmin = async () => {
      setCheckingAdmin(true)
      try {
        const exists = await checkAdminExists()
        setAdminExists(exists)
        // If no admin exists, default to signup mode
        setIsSignUp(!exists)
      } catch (error) {
        console.error('Error checking admin status:', error)
      } finally {
        setCheckingAdmin(false)
      }
    }
    checkAdmin()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    try {
      let userCredential
      if (isSignUp) {
        // Check again if admin exists before signup
        const exists = await checkAdminExists()
        if (exists) {
          throw new Error('Admin already exists. Please login instead.')
        }
        userCredential = await signUp(email, password)
        setAdminExists(true)
        setIsSignUp(false) // Switch to login mode after successful signup
        setError('') // Clear any errors
        alert('Admin account created successfully! You can now login.')
        // Clear form
        setEmail('')
        setPassword('')
      } else {
        userCredential = await logIn(email, password)
        dispatch(login({
          uid: userCredential.user.uid,
          email: userCredential.user.email
        }))
      }
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  if (checkingAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-700">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-center text-gray-800">
            {isSignUp ? 'Create Admin Account' : 'Admin Login'}
          </h2>
          {!adminExists && (
            <p className="text-center text-sm text-gray-600 mt-2">
              No admin account exists yet. Create one to get started.
            </p>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            <p className="text-sm">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="admin@example.com"
              required
              disabled={loading}
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
              required
              disabled={loading}
              minLength="6"
            />
            {isSignUp && (
              <p className="text-xs text-gray-500 mt-1">
                Password must be at least 6 characters long
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 px-4 rounded-md text-white font-semibold transition duration-200 ${
              loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </span>
            ) : (
              isSignUp ? 'Create Admin Account' : 'Login'
            )}
          </button>
        </form>

        {adminExists && (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              {isSignUp ? 'Admin account already exists.' : "Forgot your password?"}{' '}
              <button
                type="button"
                className="text-blue-600 hover:text-blue-700 font-semibold"
                onClick={() => setIsSignUp(!isSignUp)}
                disabled={loading}
              >
                {isSignUp ? 'Login instead' : 'Contact support'}
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Login