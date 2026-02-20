import React from 'react'
import { Link } from 'react-router-dom'

const StoryItem = ({ story, isOwn = false }) => {
  return (
    <Link
      to={`/stories/${story.username}`}
      className="flex flex-col items-center space-y-2 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-xl p-1"
    >
      <div className="relative">
        <div className={`w-16 h-16 rounded-full p-0.5 transition-transform duration-300 ease-in-out group-hover:scale-105 ${
          story.isViewed && !isOwn
            ? 'bg-gray-300'
            : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500'
        }`}>
          <div className="w-full h-full rounded-full bg-white p-0.5">
            <img
              src={story.avatar}
              alt={story.username}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>
        {isOwn && (
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
            <span className="text-white text-xs font-bold">+</span>
          </div>
        )}
      </div>
      <span className="text-xs text-gray-700 max-w-[70px] truncate group-hover:text-gray-900 transition-colors duration-200">
        {isOwn ? 'Your Story' : story.username}
      </span>
    </Link>
  )
}

export default StoryItem

