import React, { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockStories } from '../data/mockData'

const StoryViewer = () => {
  const { username } = useParams()
  const navigate = useNavigate()
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  // Find story data
  const storyData = mockStories.find(s => s.username === username) || {
    username: username,
    avatar: 'https://i.pravatar.cc/150?img=10',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop',
      'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=1200&fit=crop',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=1200&fit=crop',
    ]
  }

  const stories = storyData.images || [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop',
    'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=1200&fit=crop',
  ]

  useEffect(() => {
    // Auto-advance story
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          if (currentStoryIndex < stories.length - 1) {
            setCurrentStoryIndex(prev => prev + 1)
            return 0
          } else {
            navigate('/')
            return 0
          }
        }
        return prev + 2
      })
    }, 100)

    return () => clearInterval(interval)
  }, [currentStoryIndex, stories.length, navigate])

  const handleNext = () => {
    if (currentStoryIndex < stories.length - 1) {
      setCurrentStoryIndex(prev => prev + 1)
      setProgress(0)
    } else {
      navigate('/')
    }
  }

  const handlePrev = () => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(prev => prev - 1)
      setProgress(0)
    } else {
      navigate('/')
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black">
      {/* Progress Bars */}
      <div className="absolute top-0 left-0 right-0 p-2 z-10">
        <div className="flex gap-1">
          {stories.map((_, index) => (
            <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className={`h-full bg-white transition-all duration-100 ${
                  index < currentStoryIndex ? 'w-full' : index === currentStoryIndex ? 'w-full' : 'w-0'
                }`}
                style={{
                  width: index === currentStoryIndex ? `${progress}%` : index < currentStoryIndex ? '100%' : '0%'
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Header */}
      <div className="absolute top-12 left-0 right-0 p-4 z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-0.5">
            <div className="w-full h-full rounded-full bg-white p-0.5">
              <img
                src={storyData.avatar}
                alt={storyData.username}
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  e.target.src = `https://i.pravatar.cc/150?img=${storyData.username.length}`
                }}
              />
            </div>
          </div>
          <div>
            <p className="text-white font-semibold">{storyData.username}</p>
            <p className="text-white/70 text-xs">2h ago</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-full hover:bg-white/20 transition-colors duration-200"
        >
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Story Image */}
      <div className="flex items-center justify-center h-full">
        <img
          src={stories[currentStoryIndex]}
          alt={`Story ${currentStoryIndex + 1}`}
          className="max-w-full max-h-full object-contain"
          onError={(e) => {
            e.target.src = `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop&random=${currentStoryIndex}`
          }}
        />
      </div>

      {/* Navigation */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full hover:bg-white/20 transition-colors duration-200 z-10"
      >
        <ChevronLeft className="w-8 h-8 text-white" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full hover:bg-white/20 transition-colors duration-200 z-10"
      >
        <ChevronRight className="w-8 h-8 text-white" />
      </button>
    </div>
  )
}

export default StoryViewer

