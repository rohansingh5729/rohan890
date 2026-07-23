'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed')
      }

      // Registration successful
      router.push('/admin')
      localStorage.setItem('adminInfo', JSON.stringify(data));
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Classic geometric pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, #333 2px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      {/* Classic border frame */}
      <div className="absolute inset-8 border border-gray-300 rounded-lg opacity-20"></div>
      <div className="absolute inset-12 border border-gray-400 rounded-lg opacity-10"></div>
      
      <div className="w-full max-w-md relative z-10">
        {/* Classic header ornament */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center space-x-4">
            <div className="h-px w-12 bg-gray-400"></div>
            <div className="w-3 h-3 bg-gray-600 rotate-45"></div>
            <div className="h-px w-12 bg-gray-400"></div>
          </div>
        </div>
        
        <div className="bg-white rounded-sm shadow-lg overflow-hidden border border-gray-200">
          {/* Classic header */}
          <div className="bg-gray-800 p-6 text-center border-b-2 border-gray-700">
            <h1 className="text-2xl font-serif text-white tracking-wider uppercase">Administration</h1>
            <div className="flex justify-center mt-3 space-x-2">
              <div className="h-0.5 w-8 bg-amber-600"></div>
              <div className="h-0.5 w-8 bg-amber-600"></div>
              <div className="h-0.5 w-8 bg-amber-600"></div>
            </div>
            <p className="text-gray-400 mt-2 text-sm font-light tracking-widest">Register New Account</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-3 text-sm" role="alert">
                <p className="flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {error}
                </p>
              </div>
            )}
            
            <div className="space-y-5">
              {/* Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 font-serif">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 focus:outline-none focus:border-gray-500 bg-gray-50 transition-colors duration-200 text-sm"
                  placeholder="Enter your full name"
                />
              </div>
              
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 font-serif">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 focus:outline-none focus:border-gray-500 bg-gray-50 transition-colors duration-200 text-sm"
                  placeholder="Enter your email"
                />
              </div>
              
              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1 font-serif">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="6"
                  className="w-full px-4 py-2.5 border border-gray-300 focus:outline-none focus:border-gray-500 bg-gray-50 transition-colors duration-200 text-sm"
                  placeholder="Enter your password"
                />
                <p className="text-xs text-gray-500 mt-1">Minimum 6 characters</p>
              </div>
            </div>
            
            {/* Classic divider */}
            <div className="flex items-center space-x-3">
              <div className="flex-grow h-px bg-gray-300"></div>
              <span className="text-xs text-gray-400 font-serif">✦</span>
              <div className="flex-grow h-px bg-gray-300"></div>
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2.5 px-4 bg-gray-800 hover:bg-gray-900 text-white font-medium text-sm tracking-wider uppercase transition-colors duration-200 border border-gray-700 ${loading ? 'opacity-75 cursor-not-allowed' : 'hover:shadow-md'}`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : 'Register Account'}
            </button>
          </form>
          
          {/* Classic footer */}
          <div className="px-8 py-4 bg-gray-100 text-center border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              Already registered?{' '}
              <Link href="/login" className="text-gray-800 hover:text-black font-medium underline decoration-1 underline-offset-2 transition-colors duration-200">
                Sign in to your account
              </Link>
            </p>
          </div>
        </div>
        
        {/* Classic footer ornament */}
        <div className="mt-6 text-center">
          <div className="flex justify-center items-center space-x-2">
            <div className="h-px w-8 bg-gray-400"></div>
            <div className="w-1.5 h-1.5 bg-gray-500 rotate-45"></div>
            <div className="h-px w-8 bg-gray-400"></div>
          </div>
          <p className="text-gray-500 text-xs mt-3 font-serif tracking-widest">
            SECURE ADMINISTRATOR PORTAL
          </p>
          <p className="text-gray-400 text-xs mt-1">Protected by JWT Authentication</p>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage