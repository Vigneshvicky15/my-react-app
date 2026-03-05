import React, { useState } from 'react'
import { Home, Search, Compass, Heart, MessageCircle, PlusSquare, User, Moon, Sun } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = ({ toggleDarkMode, isDarkMode }) => {
  const location = useLocation()
  const [showSearch, setShowSearch] = useState(false)

  const navItems = [
    { icon: Home, path: '/', label: 'Home' },
    { icon: Search, path: '/explore', label: 'Search', action: () => setShowSearch(true) },
    { icon: Compass, path: '/explore', label: 'Explore' },
    { icon: Heart, path: '/activity', label: 'Activity' },
    { icon: MessageCircle, path: '/messages', label: 'Messages' },
  ]

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300">
      <div className="w-full max-w-[2000px] mx-auto px-2 md:px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo - Left Side */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <img
              src="/instagram-icon.svg"
              alt="Instagram"
              className="w-6 h-6 md:w-7 md:h-7"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
            <div className="text-2xl md:text-3xl font-instagram text-gray-900 dark:text-gray-100 hidden sm:block pt-1">
              Instagram
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-4 md:mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 focus:border-transparent transition-all duration-200 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
              />
            </div>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center gap-2 md:gap-4">
            {navItems.map((item) => {
              const Icon = item.icon
              const active = isActive(item.path)

              return (
                <Link
                  key={item.path + item.label}
                  to={item.path}
                  onClick={item.action}
                  className={`p-1.5 md:p-2 rounded-xl transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 ${active
                    ? 'text-gray-900 dark:text-gray-100'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  aria-label={item.label}
                >
                  <Icon className="w-5 h-5 md:w-6 md:h-6" />
                </Link>
              )
            })}

            <button
              onClick={toggleDarkMode}
              className="p-1.5 md:p-2 rounded-xl text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-5 h-5 md:w-6 md:h-6" /> : <Moon className="w-5 h-5 md:w-6 md:h-6" />}
            </button>
            <Link
              to="/profile/me"
              className="p-1.5 md:p-2 rounded-xl text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900"
              aria-label="Profile"
            >
              <User className="w-5 h-5 md:w-6 md:h-6" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

