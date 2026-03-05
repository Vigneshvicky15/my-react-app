import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, Search, Compass, Heart, MessageCircle, PlusSquare, User, Settings, Bookmark } from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()

  const menuItems = [
    { icon: Home, path: '/', label: 'Home' },

    { icon: Compass, path: '/explore', label: 'Explore' },
    { icon: Heart, path: '/activity', label: 'Notifications' },
    { icon: MessageCircle, path: '/messages', label: 'Messages' },
    { icon: PlusSquare, path: '/create', label: 'Create' },
    { icon: User, path: '/profile/me', label: 'Profile' },
    { icon: Bookmark, path: '/saved', label: 'Saved' },
    { icon: Settings, path: '/settings', label: 'Settings' },
  ]

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  return (
    <aside className="sticky top-14 md:top-16 left-0 h-[calc(100vh-3.5rem)] md:h-[calc(100vh-4rem)] w-full bg-white dark:bg-gray-900 overflow-y-auto transition-colors duration-300">
      <nav className="p-2 md:p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.path)

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all duration-200 ease-in-out hover:scale-[1.02] active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 ${active
                ? 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 font-semibold'
                : 'text-gray-700 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
            >
              <Icon className="w-5 h-5 md:w-6 md:h-6" />
              <span className="text-sm">{item.label}</span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar

