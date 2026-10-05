import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { isLoggedIn, logout } from '../services/AuthService'

const HeaderComponent = () => {
  const navigator = useNavigate()
  // useLocation makes the header re-render on every route change,
  // so the buttons update right after login / logout.
  useLocation()

  const handleLogout = () => {
    logout()
    navigator('/login')
  }

  return (
    <div>
      <header>
        <nav className="bg-black text-white fixed w-full top-0 border-b border-default">
          <div className="flex flex-wrap items-center justify-between mx-auto p-4">
            <p className="text-xl text-heading font-semibold">Employee Management System</p>

            <div className="flex items-center gap-3">
              {isLoggedIn() ? (
                <button
                  onClick={handleLogout}
                  className="bg-red-700 hover:bg-red-600 rounded px-3 py-1 text-sm"
                >
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" className="hover:underline text-sm">Login</Link>
                  <Link
                    to="/register"
                    className="bg-sky-500 hover:bg-sky-700 rounded px-3 py-1 text-sm"
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
      </header>
    </div>
  )
}

export default HeaderComponent
