// src/utils/authUtils.js
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  updatePassword,
  signOut
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

// Single admin signup implementation
export const signUp = async (email, password) => {
  try {
    // Check if admin/config already exists
    const userDoc = await getDoc(doc(db, 'admin', 'config'))

    if (userDoc.exists() && userDoc.data().userCreated) {
      // If already created, block new signups
      throw new Error('Admin already exists. Please login instead.')
    }

    // Create first (and only) user
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)

    // Save flag + admin UID in Firestore
    await setDoc(doc(db, 'admin', 'config'), { 
      userCreated: true,
      adminUid: userCredential.user.uid,
      email: email,
      createdAt: new Date().toISOString()
    })

    console.log('Admin registered with UID:', userCredential.user.uid)
    return userCredential
  } catch (error) {
    console.error('Signup error:', error)
    
    // Handle specific Firebase errors
    if (error.code === 'auth/email-already-in-use') {
      throw new Error('This email is already registered. Please login instead.')
    } else if (error.code === 'auth/weak-password') {
      throw new Error('Password should be at least 6 characters.')
    } else if (error.code === 'auth/invalid-email') {
      throw new Error('Invalid email address.')
    } else if (error.code === 'permission-denied') {
      throw new Error('Permission denied. Please check Firestore rules.')
    }
    
    throw error
  }
}

// Login function
export const logIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    
    // Verify this is the admin user
    const adminDoc = await getDoc(doc(db, 'admin', 'config'))
    if (adminDoc.exists() && adminDoc.data().adminUid === userCredential.user.uid) {
      return userCredential
    } else {
      // Sign out if not the admin
      await signOut(auth)
      throw new Error('Access denied. Only admin can login.')
    }
  } catch (error) {
    console.error('Login error:', error)
    
    if (error.code === 'auth/user-not-found') {
      throw new Error('No user found with this email.')
    } else if (error.code === 'auth/wrong-password') {
      throw new Error('Incorrect password.')
    } else if (error.code === 'auth/invalid-email') {
      throw new Error('Invalid email address.')
    } else if (error.code === 'auth/too-many-requests') {
      throw new Error('Too many failed login attempts. Please try again later.')
    }
    
    throw error
  }
}

// Logout function
export const logOut = async () => {
  try {
    await signOut(auth)
  } catch (error) {
    console.error('Logout error:', error)
    throw error
  }
}

// Password update function
export const updateUserPassword = async (newPassword) => {
  try {
    const user = auth.currentUser
    if (!user) throw new Error('No authenticated user found.')
    
    await updatePassword(user, newPassword)
    return { success: true, message: 'Password updated successfully.' }
  } catch (error) {
    console.error('Password update error:', error)
    
    if (error.code === 'auth/weak-password') {
      throw new Error('Password should be at least 6 characters.')
    } else if (error.code === 'auth/requires-recent-login') {
      throw new Error('Please logout and login again before changing password.')
    }
    
    throw error
  }
}

// Check if admin exists
export const checkAdminExists = async () => {
  try {
    const adminDoc = await getDoc(doc(db, 'admin', 'config'))
    return adminDoc.exists() && adminDoc.data().userCreated
  } catch (error) {
    console.error('Error checking admin:', error)
    return false
  }
}