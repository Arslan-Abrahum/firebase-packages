// // src/features/AddPackage.jsx (or src/components/AddPackage.jsx based on your structure)
// import React, { useState } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { addPackageToFirebase } from '../store/slices/package' // Fixed import path

// const AddPackage = ({ onClose }) => {
//   const [packageName, setPackageName] = useState('')
//   const [description, setDescription] = useState('') // Optional: add more fields
//   const [price, setPrice] = useState('') // Optional: add price field
//   const [error, setError] = useState('')
//   const [isSubmitting, setIsSubmitting] = useState(false)
  
//   const dispatch = useDispatch()
//   const { loading } = useSelector(state => state.packages)

//   const handleSubmit = async (e) => {
//     e.preventDefault()
    
//     // Validation
//     if (!packageName.trim()) {
//       setError('Package name is required')
//       return
//     }

//     setIsSubmitting(true)
//     setError('')

//     try {
//       // Create package object with all fields
//       const packageData = {
//         name: packageName.trim(),
//         description: description.trim(),
//         price: price ? parseFloat(price) : 0,
//         // Add any other fields you need
//       }

//       const result = await dispatch(addPackageToFirebase(packageData))
      
//       if (result.success) {
//         // Clear form and close modal on success
//         setPackageName('')
//         setDescription('')
//         setPrice('')
//         onClose()
//       }
//     } catch (error) {
//       console.error("Error adding package:", error)
//       setError(error.message || 'Failed to add package. Please try again.')
//     } finally {
//       setIsSubmitting(false)
//     }
//   }

//   const handleClose = () => {
//     if (!isSubmitting) {
//       setPackageName('')
//       setDescription('')
//       setPrice('')
//       setError('')
//       onClose()
//     }
//   }

//   return (
//     <div className="fixed inset-0 bg-blue-950 bg-opacity-50 flex items-center justify-center z-50">
//       <div className="bg-blue-900 p-6 rounded-3xl shadow-xl w-full max-w-md">
//         <h2 className="text-2xl font-bold mb-4 text-white">Add Package</h2>
        
//         {error && (
//           <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md">
//             <p className="text-sm">{error}</p>
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <label className="block text-sm font-medium text-white mb-1">
//               Package Name <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               value={packageName}
//               onChange={(e) => setPackageName(e.target.value)}
//               placeholder="Enter package name"
//               className="w-full p-3 border-2 border-black focus:border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-black mt-3 text-white placeholder:text-white"
//               disabled={isSubmitting || loading}
//               required
//             />
//           </div>

//           {/* <div className="mb-4">
//             <label className="block text-sm font-medium text-gray-700 mb-1">
//               Description
//             </label>
//             <textarea
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Enter package description (optional)"
//               rows="3"
//               className="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-dark-blue resize-none"
//               disabled={isSubmitting || loading}
//             />
//           </div> */}

//           <div className="mb-4">
//             <label className="block text-sm font-medium text-white mb-1">
//               Price
//             </label>
//             <input
//               type="number"
//               step="0.01"
//               value={price}
//               onChange={(e) => setPrice(e.target.value)}
//               placeholder="Enter price"
//               className="w-full p-3 mt-3  border-2 border-black rounded-md focus:border-0 focus:outline-none focus:ring-2 focus:ring-black text-white placeholder:text-white"
//               disabled={isSubmitting || loading}
//               min="0"
//             />
//           </div>

//           <div className="flex justify-end space-x-2">
//             <button
//               type="button"
//               onClick={handleClose}
//               disabled={isSubmitting || loading}
//               className="px-4 cursor-pointer py-2 bg-gray-300 rounded-md hover:bg-gray-400 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={isSubmitting || loading}
//               className="px-4 py-2 bg-dark-blue border-1 cursor-pointer text-white rounded-md hover:bg-blue-800 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
//             >
//               {(isSubmitting || loading) ? (
//                 <>
//                   <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                   </svg>
//                   Adding...
//                 </>
//               ) : (
//                 'Add Package'
//               )}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }

// export default AddPackage

///////////////////////////////////////////////////////////

import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { 
  addPackageToFirebase, 
  deletePackageFromFirebase,
  subscribeToPackages 
} from '../store/slices/package'

const AddPackage = ({ onClose }) => {
  const [packageName, setPackageName] = useState('')
  // const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  
  const dispatch = useDispatch()
  const { packages, loading } = useSelector(state => state.packages)

  // Subscribe to packages when component mounts
  useEffect(() => {
    const unsubscribe = dispatch(subscribeToPackages())
    
    // Cleanup subscription when component unmounts
    return () => {
      if (unsubscribe) {
        unsubscribe()
      }
    }
  }, [dispatch])

  const handleSubmit = async (e) => {
    if (e) e.preventDefault()
    
    // Validation
    if (!packageName.trim()) {
      setError('Package name is required')
      return
    }

    setIsSubmitting(true)
    setError('')

    try {
      // Create package object with all fields
      const packageData = {
        name: packageName.trim(),
        // description: description.trim(),
        price: price ? parseFloat(price) : 0,
      }

      const result = await dispatch(addPackageToFirebase(packageData))
      
      if (result.success) {
        // Clear form on success (keep modal open to see the list update)
        setPackageName('')
        // setDescription('')
        setPrice('')
        setError('')
      }
    } catch (error) {
      console.error("Error adding package:", error)
      setError(error.message || 'Failed to add package. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (packageId) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      setDeletingId(packageId)
      setError('')
      
      try {
        await dispatch(deletePackageFromFirebase(packageId))
      } catch (error) {
        console.error("Error deleting package:", error)
        setError(error.message || 'Failed to delete package. Please try again.')
      } finally {
        setDeletingId(null)
      }
    }
  }

  const handleClose = () => {
    if (!isSubmitting && !deletingId) {
      setPackageName('')
      // setDescription('')
      setPrice('')
      setError('')
      onClose()
    }
  }

  const formatPrice = (price) => {
    return typeof price === 'number' ? `$${price.toFixed(2)}` : '$0.00'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    })
  }

  return (
    <div className="fixed inset-0 bg-blue-950 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-blue-900 rounded-3xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-blue-800">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">Manage Packages</h2>
            <button
              onClick={handleClose}
              disabled={isSubmitting || deletingId}
              className="text-white hover:text-gray-300 transition-colors disabled:opacity-50"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md">
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Add Package Form */}
          <div className="mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-white mb-1">
                  Package Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={packageName}
                  onChange={(e) => setPackageName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit(e)}
                  placeholder="Enter package name"
                  className="w-full p-3 bg-blue-800 border-2 border-blue-700 text-white placeholder-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isSubmitting || loading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1">
                  Price
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit(e)}
                  placeholder="Enter price"
                  className="w-full p-3 bg-blue-800 border-2 border-blue-700 text-white placeholder-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={isSubmitting || loading}
                  min="0"
                />
              </div>
            </div>

            {/* <div className="mb-4">
              <label className="block text-sm font-medium text-white mb-1">
                Description
              </label>
              <textarea
                value={description}
                // onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter package description (optional)"
                rows="2"
                className="w-full p-3 bg-blue-800 border-2 border-blue-700 text-white placeholder-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                disabled={isSubmitting || loading}
              />
            </div> */}

            <button
              onClick={handleSubmit}
              disabled={isSubmitting || loading}
              className="w-full px-4 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {(isSubmitting || loading) ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Adding Package...
                </>
              ) : (
                'Add Package'
              )}
            </button>
          </div>

          {/* Packages List */}
          <div className="border-t border-blue-800 pt-4">
            <h3 className="text-lg font-semibold text-white mb-3">Existing Packages ({packages.length})</h3>
            
            {loading && packages.length === 0 ? (
              <div className="flex justify-center items-center py-8">
                <svg className="animate-spin h-8 w-8 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            ) : packages.length === 0 ? (
              <div className="text-center py-8 text-blue-300">
                <p>No packages found. Add your first package above.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                {packages.map((pkg) => (
                  <div 
                    key={pkg.id} 
                    className="bg-blue-800 rounded-lg p-4 flex items-center justify-between hover:bg-blue-750 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-semibold text-white truncate">{pkg.name}</h4>
                        <span className="text-green-400 font-medium whitespace-nowrap">
                          {formatPrice(pkg.price)}
                        </span>
                      </div>
                      {/* {pkg.description && (
                        <p className="text-sm text-blue-300 truncate">{pkg.description}</p>
                      )} */}
                      <p className="text-xs text-blue-400 mt-1">
                        Added: {formatDate(pkg.createdAt)}
                      </p>
                    </div>
                    
                    <button
                      onClick={() => handleDelete(pkg.id)}
                      disabled={deletingId === pkg.id || isSubmitting}
                      className="ml-4 p-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                      aria-label={`Delete ${pkg.name}`}
                    >
                      {deletingId === pkg.id ? (
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 pt-4 border-t border-blue-800">
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting || deletingId}
            className="w-full px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Close
          </button>
        </div>
      </div>

      {/* Custom scrollbar styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(59, 130, 246, 0.1);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.5);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(59, 130, 246, 0.7);
        }
      `}</style>
    </div>
  )
}

export default AddPackage