import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import PostCard from '../components/PostCard'
import StoryItem from '../components/StoryItem'
import Suggestions from '../components/Suggestions'
import { PostSkeleton, StorySkeleton } from '../components/Skeleton'
import { mockStories, mockPosts } from '../data/mockData'

const Feed = () => {
  const navigate = useNavigate()
  const { currentUser, userProfile } = useAuth()
  const [posts, setPosts] = useState([])
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load posts from localStorage or fallback to mockPosts
    const loadPosts = () => {
      const savedPosts = localStorage.getItem('instagram_posts');
      if (savedPosts) {
        try {
          setPosts(JSON.parse(savedPosts));
        } catch (e) {
          console.error("Failed to parse local posts", e);
          setPosts(mockPosts);
        }
      } else {
        setPosts(mockPosts);
        localStorage.setItem('instagram_posts', JSON.stringify(mockPosts));
      }
      setLoading(false);
    };

    loadPosts();

    // Simulate story loading
    setTimeout(() => {
      setStories(mockStories)
    }, 1000)
  }, [])

  const saveToLocal = (newPosts) => {
    setPosts(newPosts);
    localStorage.setItem('instagram_posts', JSON.stringify(newPosts));
  };

  const handleLike = (postId, isLiked) => {
    if (!currentUser) return;
    const newPosts = posts.map(post => {
      if (post.id === postId) {
        const likedBy = post.likedBy || [];
        const newLikedBy = isLiked
          ? [...new Set([...likedBy, currentUser.uid])]
          : likedBy.filter(id => id !== currentUser.uid);

        return {
          ...post,
          likedBy: newLikedBy,
          likes: newLikedBy.length
        };
      }
      return post;
    });
    saveToLocal(newPosts);
  }

  const handleSave = (postId, isSaved) => {
    if (!currentUser) return;
    const userSavedPosts = JSON.parse(localStorage.getItem('user_saved_posts') || '[]');
    const newSavedPosts = isSaved
      ? [...new Set([...userSavedPosts, postId])]
      : userSavedPosts.filter(id => id !== postId);
    localStorage.setItem('user_saved_posts', JSON.stringify(newSavedPosts));
    // Triggering a re-render by updating state for UI
    setPosts([...posts]);
  }

  const handleComment = (postId, comment) => {
    if (!currentUser) return;
    const newPosts = posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...(post.comments || []), comment]
        };
      }
      return post;
    });
    saveToLocal(newPosts);
  }

  const handleDelete = (postId) => {
    if (!currentUser) return;
    const newPosts = posts.filter(post => post.id !== postId);
    saveToLocal(newPosts);
  }

  const handleEdit = (post) => {
    navigate('/create', { state: { post, isEdit: true } })
  }

  const handleStoryClick = () => {
    console.log("Story clicked");
  };

  return (
    <div className="max-w-4xl mx-auto flex justify-center gap-8">
      <div className="w-full max-w-2xl px-2 md:px-4 py-2 md:py-4">
        {/* Stories Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm mb-4 md:mb-6 p-2 md:p-3 transition-colors duration-300">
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
                    username: 'Your Story',
                    avatar: userProfile?.avatar || `https://ui-avatars.com/api/?name=${userProfile?.username || 'User'}`,
                    isViewed: false,
                  }}
                  isOwn={true}
                  onClick={handleStoryClick}
                />
                {stories.map((story) => (
                  <StoryItem key={story.id} story={story} onClick={handleStoryClick} />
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
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-12 text-center transition-colors duration-300">
            <p className="text-gray-500 dark:text-gray-400 mb-4">No posts yet</p>
            <button
              onClick={() => navigate('/create')}
              className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors duration-200 shadow-md"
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
              currentUser={userProfile?.username}
              currentUserId={currentUser?.uid}
            />
          ))
        )}
      </div>
      <Suggestions />
    </div>
  )
}

export default Feed

