import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PostCard from '../components/PostCard'
import StoryItem from '../components/StoryItem'
import { PostSkeleton, StorySkeleton } from '../components/Skeleton'
import { mockPosts, mockStories } from '../data/mockData'

const Feed = () => {
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load from localStorage if available
    const savedPosts = localStorage.getItem('instagram_posts')
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts))
    } else {
      setPosts(mockPosts)
    }
    
    // Simulate loading
    setTimeout(() => {
      setStories(mockStories)
      setLoading(false)
    }, 1000)
  }, [])

  useEffect(() => {
    // Save posts to localStorage
    if (posts.length > 0) {
      localStorage.setItem('instagram_posts', JSON.stringify(posts))
    }
  }, [posts])

  const handleLike = (postId, isLiked) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId
          ? { ...post, isLiked, likes: isLiked ? post.likes + 1 : post.likes - 1 }
          : post
      )
    )
  }

  const handleSave = (postId, isSaved) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId ? { ...post, isSaved } : post
      )
    )
  }

  const handleComment = (postId, comment) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId
          ? { ...post, comments: [...(post.comments || []), comment] }
          : post
      )
    )
  }

  const handleDelete = (postId) => {
    setPosts(prevPosts => prevPosts.filter(post => post.id !== postId))
  }

  const handleEdit = (post) => {
    navigate('/create', { state: { post, isEdit: true } })
  }

  const handlePostCreate = (newPost) => {
    setPosts(prevPosts => [newPost, ...prevPosts])
  }

  // Listen for new posts from CreatePost page
  useEffect(() => {
    const handleStorageChange = () => {
      const savedPosts = localStorage.getItem('instagram_posts')
      if (savedPosts) {
        setPosts(JSON.parse(savedPosts))
      }
    }
    
    // Listen for custom event from CreatePost
    window.addEventListener('postCreated', handleStorageChange)
    window.addEventListener('storage', handleStorageChange)
    
    // Check for updates periodically
    const interval = setInterval(() => {
      const savedPosts = localStorage.getItem('instagram_posts')
      if (savedPosts) {
        const parsed = JSON.parse(savedPosts)
        if (parsed.length !== posts.length) {
          setPosts(parsed)
        }
      }
    }, 500)
    
    return () => {
      window.removeEventListener('postCreated', handleStorageChange)
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [posts.length])

  return (
    <div className="max-w-2xl mx-auto px-2 md:px-4 py-2 md:py-4">
      {/* Stories Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-4 md:mb-6 p-2 md:p-3">
        <div className="flex items-center gap-3 md:gap-4 overflow-x-auto scrollbar-hide pb-2">
          {loading ? (
            <>
              {[...Array(5)].map((_, i) => (
                <StorySkeleton key={i} />
              ))}
            </>
          ) : (
            <>
              <StoryItem
                story={{
                  username: 'yourstory',
                  avatar: 'https://i.pravatar.cc/150?img=10',
                  isViewed: false,
                }}
                isOwn={true}
              />
              {stories.map((story) => (
                <StoryItem key={story.id} story={story} />
              ))}
            </>
          )}
        </div>
      </div>

      {/* Posts */}
      {loading ? (
        <>
          {[...Array(3)].map((_, i) => (
            <PostSkeleton key={i} />
          ))}
        </>
      ) : posts.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center">
          <p className="text-gray-500 mb-4">No posts yet</p>
          <button
            onClick={() => navigate('/create')}
            className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors duration-200"
          >
            Create your first post
          </button>
        </div>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
            onSave={handleSave}
            onDelete={handleDelete}
            onEdit={handleEdit}
            currentUser="me"
          />
        ))
      )}
    </div>
  )
}

export default Feed

