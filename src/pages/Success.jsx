// src/components/Success.jsx
import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { db } from '../firebase'
import { doc, getDoc } from 'firebase/firestore'
import Loader from '../components/Loader'
import { subscribeToPackages } from '../store/slices/package'
import { Link } from 'react-router-dom'

import UCIMAGE from '../assets/battle-images/imgi_3_1599546030876PIvqwGaa.png';
import Logo from '../assets/battle-images/imgi_1_pubg_PNG12.png'
import NewNavbar from '../components/NewNavbar'

const Success = () => {
  const [packageId, setPackageId] = useState('')
  const [packageData, setPackageData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const playerName = localStorage.getItem('playerName') || ''
  const packages = useSelector(state => state.packages.packages)
  const dispatch = useDispatch()

  // Subscribe to packages when component mounts
  useEffect(() => {
    const unsubscribe = dispatch(subscribeToPackages())
    return () => unsubscribe()
  }, [dispatch])

  const handleCheck = async () => {
    if (!packageId.trim()) return
    setLoading(true)
    setError('')
    try {
      const packageRef = doc(db, 'packages', packageId)
      const packageSnap = await getDoc(packageRef)
      if (packageSnap.exists()) {
        setPackageData({ id: packageSnap.id, ...packageSnap.data() })
      } else {
        setError('Package not found')
      }
    } catch (error) {
      setError('Error fetching package')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-blue-900">
      <NewNavbar />

      <div className="container mx-auto p-4">
        <div className="flex flex-col items-center my-8">
          <div className="p-6 w-[70%] h-auto flex items-center justify-center mb-6 shadow-2xl rounded-3xl">
            <img className='h-auto md:h-44' src={Logo} alt="logo" />
          </div>
          <h3 className="text-4xl font-bold text-white my-7">PUBG UC STORE</h3>
          <div className="w-full max-w-4xl mb-8 flex items-center justify-between gap-3">
            <input
              type="text"
              value={packageId}
              onChange={(e) => setPackageId(e.target.value)}
              placeholder="Enter package ID"
              className="w-full p-3 border-1 focus:border-0 rounded-md focus:outline-none focus:ring-2 focus:ring-white text-white placeholder:text-white"
            />
            <button
              onClick={handleCheck}
              disabled={loading}
              className="text-lg border-1 border-white bg-blue-950 text-white py-3 px-12  rounded-md hover:bg-blue-800 transition duration-200 disabled:bg-gray-400"
            >
              Check
            </button>
          </div>

          {loading && <Loader />}

          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-md mb-4 w-full max-w-md">
              {error}
            </div>
          )}

          {packageData && (
            <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md mb-8">
              <h3 className="text-xl font-semibold mb-4 text-dark-blue">Package Details</h3>
              <div className="flex items-center mb-3">
                <span className="font-medium mr-2">Player Name:</span>
                <span>{playerName}</span>
              </div>
              <div className="flex items-center">
                <span className="font-medium mr-2">Package Name:</span>
                <span>{packageData.name}</span>
              </div>
            </div>
          )}

          <div className="w-full">
            <h3 className="text-2xl font-bold mb-4 text-white ">All Packages</h3>
            {packages.length === 0 ? (
              <div className="text-center text-white py-8 rounded-2xl shadow-2xl">
                No packages found. Add some packages from the home page.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {packages.map(pkg => (
                  <Link key={pkg.id} to={`/home/success/checkout/${pkg.id}`}>
                    <div  className="bg-white p-4 rounded-lg shadow-md">
                      <div className="cursor-pointer bg-gray-200 h-40 rounded-md flex items-center justify-center mb-3">
                        <img src={UCIMAGE} alt="image" />
                      </div>
                      <h4 className="font-semibold text-lg mb-2">{pkg.name}</h4>
                      <p className="text-sm text-gray-600">ID: {pkg.id}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Success