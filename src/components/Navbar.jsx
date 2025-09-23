// src/components/Navbar.jsx
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'
import { logout } from '../store/slices/authSlice'
import AddPackage from '../features/AddPackage'
import AddName from '../features/AddName'

const Navbar = () => {
  const [showAddPackage, setShowAddPackage] = useState(false)
  const [showAddName, setShowAddName] = useState(false) 
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  const dispatch = useDispatch()
  const user = useSelector(state => state.auth.user)
  const { packages, loading: packagesLoading } = useSelector(state => state.packages)

  const handleLogout = async () => {
    if (isLoggingOut) return
    
    const confirmLogout = window.confirm('Are you sure you want to logout?')
    if (!confirmLogout) return

    setIsLoggingOut(true)
    
    try {
      await signOut(auth)
      dispatch(logout())
    } catch (error) {
      console.error('Error signing out:', error)
      alert('Failed to logout. Please try again.')
      setIsLoggingOut(false)
    }
  }

  return (
    <>
      <nav className="bg-blue-950 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="text-xl font-bold text-white">UC Packages</div>
            {/* {user && (
              <div className="text-sm text-gray-300">
                {user.email}
              </div>
            )} */}
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 bg-transparent border-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className={`w-6 h-0.5 bg-white my-1 transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white my-1 opacity-100 transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-white my-1 transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
          </button>
          
          <div className="hidden md:flex items-center space-x-4">
            {/* Package count indicator */}
            <div className="text-sm bg-blue-600 px-3 py-3 rounded-full">
              {packagesLoading ? (
                <span className="flex items-center">
                  <svg className="animate-spin h-3 w-3 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  Loading...
                </span>
              ) : (
                <span>{packages.length < 10 ? packages.length + ' packages' : packages.length + ' packages' } </span>
              )}
            </div>

            <button
              onClick={() => setShowAddPackage(true)}
              className="bg-blue-700 hover:bg-green-700 px-4 py-2 rounded-md transition duration-200 flex items-center"
              disabled={packagesLoading}
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Package
            </button>
            
            <button
              onClick={() => setShowAddName(true)}
              className="bg-blue-700 hover:bg-green-700 px-4 py-2 rounded-md transition duration-200"
            >
              Add Name
            </button>
            
            <button
              onClick={handleLogout}
              disabled={isLoggingOut}
              className={`px-4 py-2 rounded-md transition duration-200 flex items-center ${
                isLoggingOut 
                  ? 'bg-gray-500 cursor-not-allowed' 
                  : 'bg-red-500 hover:bg-red-700'
              }`}
            >
              {isLoggingOut ? (
                <>
                  <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  Logging out...
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </>
              )}
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile menu (shown when hamburger is clicked) */}
      <div className={`md:hidden bg-[#1E3A8A] p-4 flex flex-col space-y-4 shadow-md ${isMobileMenuOpen ? 'flex' : 'hidden'}`}>
        <div className="text-sm bg-dark-blue/50 px-3 py-2 rounded-full text-center">
          {packagesLoading ? 'Loading packages...' : `${packages.length} packages`}
        </div>
        
        <button
          onClick={() => { setShowAddPackage(true); setIsMobileMenuOpen(false); }}
          className="bg-green- hover:bg-green-700 px-4 py-2 rounded-md transition duration-200 flex items-center justify-center"
          disabled={packagesLoading}
        >
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Package
        </button>
        
        <button
          onClick={() => { setShowAddName(true); setIsMobileMenuOpen(false); }}
          className="bg-custom-green hover:bg-green-700 px-4 py-2 rounded-md transition duration-200"
        >
          Add Name
        </button>
        
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className={`px-4 py-2 rounded-md transition duration-200 flex items-center justify-center ${
            isLoggingOut 
              ? 'bg-gray-500 cursor-not-allowed' 
              : 'bg-red-500 hover:bg-red-700'
          }`}
        >
          {isLoggingOut ? (
            <>
              <svg className="animate-spin h-4 w-4 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              Logging out...
            </>
          ) : (
            <>
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </>
          )}
        </button>
      </div>
      
      {showAddPackage && <AddPackage onClose={() => setShowAddPackage(false)} />}
      {showAddName && <AddName onClose={() => setShowAddName(false)} />}
    </>
  )
}

export default Navbar