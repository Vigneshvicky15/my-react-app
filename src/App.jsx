import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Feed from './pages/Feed'
import Profile from './pages/Profile'
import Explore from './pages/Explore'
import Messages from './pages/Messages'
import Notifications from './pages/Notifications'
import CreatePost from './pages/CreatePost'
import StoryViewer from './pages/StoryViewer'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-6xl mx-auto pt-14 md:pt-16">
          <div className="flex">
            <Sidebar />
            <main className="flex-1 w-full lg:ml-64">
              <Routes>
                <Route path="/" element={<Feed />} />
                <Route path="/profile/:username" element={<Profile />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/activity" element={<Notifications />} />
                <Route path="/create" element={<CreatePost />} />
                <Route path="/stories/:username" element={<StoryViewer />} />
              </Routes>
            </main>
          </div>
        </div>
      </div>
    </Router>
  )
}

export default App

