import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import MobileNav from './components/MobileNav'
import Feed from './pages/Feed'
import Profile from './pages/Profile'
import Explore from './pages/Explore'
import Messages from './pages/Messages'
import Notifications from './pages/Notifications'
import CreatePost from './pages/CreatePost'
import StoryViewer from './pages/StoryViewer'
import Login from './pages/Login'
import Saved from './pages/Saved'
import Settings from './pages/Settings'
import ProtectedRoute from './components/ProtectedRoute'
import { useEffect, useState } from 'react'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/*" element={
        <ProtectedRoute>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 text-gray-900 dark:text-gray-100 flex flex-col md:flex-row">
            <Navbar toggleDarkMode={toggleDarkMode} isDarkMode={isDarkMode} />

            {/* Main Layout Container */}
            <div className="flex flex-1 pt-14 md:pt-16 pb-14 md:pb-0 w-full max-w-[2000px] mx-auto">

              {/* Sidebar Area */}
              <div className="hidden md:block w-64 flex-shrink-0 border-r border-gray-200 dark:border-gray-800">
                <Sidebar />
              </div>

              {/* Main Content Area */}
              <main className="flex-1 w-full flex justify-center">
                <div className="w-full max-w-4xl px-0 md:px-4">
                  <Routes>
                    <Route path="/" element={<Feed />} />
                    <Route path="/profile/:username" element={<Profile />} />
                    <Route path="/explore" element={<Explore />} />
                    <Route path="/messages" element={<Messages />} />
                    <Route path="/activity" element={<Notifications />} />
                    <Route path="/create" element={<CreatePost />} />
                    <Route path="/saved" element={<Saved />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/stories/:username" element={<StoryViewer />} />
                  </Routes>
                </div>
              </main>

            </div>

            {/* Mobile Nav at bottom */}
            <MobileNav />
          </div>
        </ProtectedRoute>
      } />
    </Routes>
  )
}

export default App

