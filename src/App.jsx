// src/App.jsx
import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from './firebase'
import { login, logout, setLoading } from './store/slices/authSlice'
import { subscribeToPackages } from './store/slices/package'
import Login from './pages/Login' // Update path if needed
import Home from './pages/Home'
import Success from './pages/Success'
import Failed from './pages/Failed'
import Checkout from './components/Checkout'
import PaymentGateway from './components/PaymentGateway'
import PaymentFlow from './features/PaymentFlow'
import TransactionFailed from './components/TransactionFailed'

function App() {
  const { user, isLoading } = useSelector((state) => state.auth)
  const dispatch = useDispatch()

  useEffect(() => {
    let unsubscribePackages = null

    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      dispatch(setLoading(true))
      
      if (user) {
        try {
          // Verify this user is the admin
          const adminDoc = await getDoc(doc(db, 'admin', 'config'))
          
          if (adminDoc.exists() && adminDoc.data().adminUid === user.uid) {
            // User is the admin, log them in
            dispatch(login({
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
              photoURL: user.photoURL
            }))
            
            // Subscribe to real-time package updates only for admin
            unsubscribePackages = dispatch(subscribeToPackages())
          } else {
            // User exists but is not the admin, log them out
            await auth.signOut()
            dispatch(logout())
            console.warn('Non-admin user attempted to access the system')
          }
        } catch (error) {
          console.error('Error verifying admin status:', error)
          dispatch(logout())
        }
      } else {
        dispatch(logout())
        // Unsubscribe from packages if user logs out
        if (unsubscribePackages) {
          unsubscribePackages()
        }
      }
      
      dispatch(setLoading(false))
    })

    return () => {
      unsubscribeAuth()
      if (unsubscribePackages) {
        unsubscribePackages()
      }
    }
  }, [dispatch])

  // Show loading screen during initial auth check
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600 text-lg">Verifying authentication...</p>
        </div>
      </div>
    )
  }

  return (
    <Router>
      <div className="App min-h-screen bg-gray-100">
        <Routes>
          <Route 
            path="/" 
            element={user ? <Navigate to="/home" replace /> : <Login />} 
          />
          <Route 
            path="/home" 
            element={user ? <Home /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/home/success" 
            element={user ? <Success /> : <Navigate to="/" replace />} 
          />
          <Route 
            path="/home/failed" 
            element={user ? <Failed /> : <Navigate to="/" replace />} 
          />
          <Route path='/home/success/checkout/:id' element={<Checkout/>}/>
          <Route path='/home/success/paymentgateway' element={<PaymentGateway/>}/>
           <Route path="/home/success/payment" element={<PaymentFlow />} />
           <Route path="/home/success/transaction" element={<TransactionFailed />} />

          {/* Catch all route for 404 */}
          <Route 
            path="*" 
            element={<Navigate to="/" replace />} 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App