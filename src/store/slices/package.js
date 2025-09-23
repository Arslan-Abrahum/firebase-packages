// src/store/slices/packageSlice.js
import { createSlice } from '@reduxjs/toolkit'
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  getDoc
} from 'firebase/firestore'
import { db, auth } from '../../firebase'

const packageSlice = createSlice({
  name: 'packages',
  initialState: {
    packages: [],
    loading: false,
    error: null,
  },
  reducers: {
    setPackages: (state, action) => {
      state.packages = action.payload
      state.error = null
    },
    addPackage: (state, action) => {
      state.packages.push(action.payload)
      state.error = null
    },
    updatePackage: (state, action) => {
      const index = state.packages.findIndex(pkg => pkg.id === action.payload.id)
      if (index !== -1) {
        state.packages[index] = action.payload
      }
      state.error = null
    },
    deletePackage: (state, action) => {
      state.packages = state.packages.filter(pkg => pkg.id !== action.payload)
      state.error = null
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
      state.loading = false
    },
    clearError: (state) => {
      state.error = null
    },
  },
})

export const { 
  setPackages, 
  addPackage, 
  updatePackage, 
  deletePackage, 
  setLoading, 
  setError,
  clearError 
} = packageSlice.actions

// Helper function to verify admin
const verifyAdmin = async () => {
  if (!auth.currentUser) {
    throw new Error('User not authenticated')
  }

  // Verify the user is the admin
  const adminDoc = await getDoc(doc(db, 'admin', 'config'))
  if (!adminDoc.exists() || adminDoc.data().adminUid !== auth.currentUser.uid) {
    throw new Error('Unauthorized: Admin access required')
  }

  return true
}

// Real-time listener for packages with error handling
export const subscribeToPackages = () => (dispatch) => {
  // Check if user is authenticated
  if (!auth.currentUser) {
    console.error('Cannot subscribe to packages: User not authenticated')
    return () => {} // Return empty cleanup function
  }

  dispatch(setLoading(true))

  try {
    // Create a query with ordering
    const q = query(
      collection(db, 'packages'), 
      orderBy('createdAt', 'desc')
    )

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const packages = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
          // Ensure dates are serializable
          createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || null,
          updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || null,
        }))
        dispatch(setPackages(packages))
        dispatch(setLoading(false))
      },
      (error) => {
        console.error('Error fetching packages:', error)
        dispatch(setError(error.message))
        dispatch(setLoading(false))
      }
    )
    
    return unsubscribe
  } catch (error) {
    console.error('Error setting up subscription:', error)
    dispatch(setError(error.message))
    dispatch(setLoading(false))
    return () => {} // Return empty cleanup function
  }
}

// Add package to Firebase with admin verification
export const addPackageToFirebase = (packageData) => async (dispatch) => {
  dispatch(setLoading(true))
  dispatch(clearError())

  try {
    // Verify admin access
    await verifyAdmin()

    // Add package with metadata
    const enrichedPackageData = {
      ...packageData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      createdBy: auth.currentUser.uid,
      status: packageData.status || 'active',
    }

    const docRef = await addDoc(collection(db, 'packages'), enrichedPackageData)
    
    // The real-time listener will update the state, but we can optimistically add it
    dispatch(addPackage({ 
      id: docRef.id, 
      ...packageData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: auth.currentUser.uid,
      status: packageData.status || 'active',
    }))
    
    dispatch(setLoading(false))
    return { success: true, id: docRef.id }
  } catch (error) {
    console.error("Error adding package:", error)
    dispatch(setError(error.message))
    throw error // Re-throw to handle in component
  }
}

// Update package in Firebase with admin verification
export const updatePackageInFirebase = (packageId, packageData) => async (dispatch) => {
  dispatch(setLoading(true))
  dispatch(clearError())

  try {
    // Verify admin access
    await verifyAdmin()

    const packageRef = doc(db, 'packages', packageId)
    
    // Check if package exists
    const packageDoc = await getDoc(packageRef)
    if (!packageDoc.exists()) {
      throw new Error('Package not found')
    }

    // Update with metadata
    const updateData = {
      ...packageData,
      updatedAt: serverTimestamp(),
      updatedBy: auth.currentUser.uid,
    }

    await updateDoc(packageRef, updateData)
    
    // Optimistically update local state
    dispatch(updatePackage({ 
      id: packageId, 
      ...packageDoc.data(),
      ...packageData,
      updatedAt: new Date().toISOString(),
      updatedBy: auth.currentUser.uid,
    }))
    
    dispatch(setLoading(false))
    return { success: true }
  } catch (error) {
    console.error("Error updating package:", error)
    dispatch(setError(error.message))
    throw error
  }
}

// Delete package from Firebase with admin verification
export const deletePackageFromFirebase = (packageId) => async (dispatch) => {
  dispatch(setLoading(true))
  dispatch(clearError())

  try {
    // Verify admin access
    await verifyAdmin()

    const packageRef = doc(db, 'packages', packageId)
    
    // Check if package exists before deleting
    const packageDoc = await getDoc(packageRef)
    if (!packageDoc.exists()) {
      throw new Error('Package not found')
    }

    await deleteDoc(packageRef)
    
    // Optimistically remove from local state
    dispatch(deletePackage(packageId))
    
    dispatch(setLoading(false))
    return { success: true }
  } catch (error) {
    console.error("Error deleting package:", error)
    dispatch(setError(error.message))
    throw error
  }
}

export default packageSlice.reducer