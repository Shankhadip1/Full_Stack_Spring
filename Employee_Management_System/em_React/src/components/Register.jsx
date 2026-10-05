import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../services/AuthService'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState({ name: '', email: '', password: '', confirmPassword: '', form: '' })
  const [loading, setLoading] = useState(false)

  const navigator = useNavigate()

  const validateForm = () => {
    let valid = true
    const errorCopy = { name: '', email: '', password: '', confirmPassword: '', form: '' }

    if (!name.trim()) {
      errorCopy.name = 'Name is required'
      valid = false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email.trim()) {
      errorCopy.email = 'Email is required'
      valid = false
    } else if (!emailRegex.test(email.trim())) {
      errorCopy.email = 'Enter a valid email address'
      valid = false
    }

    if (!password) {
      errorCopy.password = 'Password is required'
      valid = false
    } else if (password.length < 6) {
      errorCopy.password = 'Password must be at least 6 characters'
      valid = false
    }

    if (confirmPassword !== password) {
      errorCopy.confirmPassword = 'Passwords do not match'
      valid = false
    }

    setError(errorCopy)
    return valid
  }

  const handleRegister = (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    registerUser({ name: name.trim(), email: email.trim(), password })
      .then(() => {
        navigator('/login')
      })
      .catch((err) => {
        console.error(err)
        setError({
          name: '', email: '', password: '', confirmPassword: '',
          form: 'Registration failed. Please try again.',
        })
      })
      .finally(() => setLoading(false))
  }

  const inputClass = (hasError) =>
    `w-full h-10 px-3 border rounded-md text-base outline-none focus:ring-1 ${
      hasError
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
        : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'
    }`

  return (
    <div className="bg-white flex justify-center pt-12 mt-10">
      <div className="w-118.75 border border-gray-300 rounded-md shadow-sm p-5">
        <h1 className="text-3xl font-bold text-center mb-7">Register</h1>

        {error.form && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-2 mb-3 text-center">
            {error.form}
          </p>
        )}

        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="block text-base font-medium mb-2">Name :</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass(error.name)}
            />
            {error.name && <p className="text-sm text-red-600 mt-1">{error.name}</p>}
          </div>

          <div className="mb-3">
            <label className="block text-base font-medium mb-2">Email :</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass(error.email)}
            />
            {error.email && <p className="text-sm text-red-600 mt-1">{error.email}</p>}
          </div>

          <div className="mb-3">
            <label className="block text-base font-medium mb-2">Password :</label>
            <input
              type="password"
              placeholder="Enter a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass(error.password)}
            />
            {error.password && <p className="text-sm text-red-600 mt-1">{error.password}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-base font-medium mb-2">Confirm Password :</label>
            <input
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={inputClass(error.confirmPassword)}
            />
            {error.confirmPassword && (
              <p className="text-sm text-red-600 mt-1">{error.confirmPassword}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white font-medium px-3 py-2 rounded-md border border-green-800 w-full"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
