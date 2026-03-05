import React, { useState, useEffect } from 'react'
import { mockExplorePosts } from '../data/mockData'

const Explore = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setPosts([...mockExplorePosts, ...mockExplorePosts, ...mockExplorePosts])
      setLoading(false)
    }, 1000)
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-2 md:px-4 py-4 md:py-8">
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-0.5 md:gap-1 lg:gap-4">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse"
            />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-0.5 md:gap-1 lg:gap-4">
          {posts.map((post, index) => (
            <div
              key={`${post.id}-${index}`}
              className="relative group aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-all duration-300 ease-in-out hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <img
                src={post.image}
                alt={`Explore post ${post.id}`}
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 ease-in-out" />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Explore

