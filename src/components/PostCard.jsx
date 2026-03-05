import React, { useState } from 'react'
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, X, Trash2, Edit2 } from 'lucide-react'

const PostCard = ({ post, onLike, onComment, onSave, onDelete, onEdit, currentUser, currentUserId }) => {
  const isLiked = post.likedBy?.includes(currentUserId) || false;
  const isSaved = post.savedBy?.includes(currentUserId) || false;
  const likes = post.likes || 0;

  const [imageLoaded, setImageLoaded] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [showMenu, setShowMenu] = useState(false)
  const [showLikeAnimation, setShowLikeAnimation] = useState(false)

  const comments = post.comments || [];

  const handleLike = () => {
    onLike?.(post.id, !isLiked)
  }

  const handleDoubleClickLike = () => {
    if (!isLiked) {
      onLike?.(post.id, true)
    }
    setShowLikeAnimation(true)
    setTimeout(() => setShowLikeAnimation(false), 1000)
  }

  const handleSave = () => {
    onSave?.(post.id, !isSaved)
  }

  const handleAddComment = (e) => {
    e.preventDefault()
    if (commentText.trim() && currentUser) {
      const newComment = {
        id: Date.now().toString(),
        userId: currentUserId,
        username: currentUser,
        text: commentText.trim(),
        timestamp: new Date().toISOString(),
      }
      setCommentText('')
      onComment?.(post.id, newComment)
    }
  }

  const handleDeleteComment = (commentId) => {
    // Requires a bit more complex logic in Firestore to pull from array, 
    // skipping full implementation here for UI focus, but would call an onCommentDelete
  }

  const handleDeletePost = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      onDelete?.(post.id)
      setShowMenu(false)
    }
  }

  const handleEditPost = () => {
    onEdit?.(post)
    setShowMenu(false)
  }

  return (
    <article className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 mb-4 md:mb-6 text-gray-900 dark:text-gray-100">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3 md:p-4 relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-0.5">
            <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 p-0.5 transition-colors duration-300">
              <img
                src={post.authorAvatar || `https://ui-avatars.com/api/?name=${post.authorName || 'User'}`}
                alt={post.authorName}
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  e.target.src = `https://ui-avatars.com/api/?name=${post.authorName || 'User'}`
                }}
              />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-gray-900 dark:text-gray-100">{post.authorName}</h3>
            {post.location && (
              <p className="text-xs text-gray-500 dark:text-gray-400">{post.location}</p>
            )}
          </div>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 dark:focus:ring-offset-gray-800"
          >
            <MoreHorizontal className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg z-20 transition-colors duration-300">
                {post.authorId === currentUserId ? (
                  <>
                    <button
                      onClick={handleEditPost}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 text-left rounded-t-xl"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                      <span className="text-sm">Edit</span>
                    </button>
                    <button
                      onClick={handleDeletePost}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 text-left rounded-b-xl text-red-600 dark:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="text-sm">Delete</span>
                    </button>
                  </>
                ) : (
                  <button className="w-full px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200 rounded-xl">
                    Report
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Post Image */}
      <div
        className="relative w-full bg-gray-100 dark:bg-gray-900 transition-colors duration-300 cursor-pointer overflow-hidden"
        onDoubleClick={handleDoubleClickLike}
      >
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-gray-800" />
        )}
        <img
          src={post.imageUrl || post.image}
          alt={post.caption}
          className={`w-full object-cover transition-opacity duration-300 ease-in-out ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
          style={{ maxHeight: '600px', objectFit: 'contain', backgroundColor: '#000' }}
        />

        {/* Large Heart Animation Overlay */}
        {showLikeAnimation && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <Heart
              className="w-24 h-24 text-white fill-current opacity-90 animate-like-heart"
              style={{ filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.3))' }}
            />
          </div>
        )}
      </div>

      {/* Post Actions */}
      <div className="p-3 md:p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className={`p-2 rounded-xl transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 dark:focus:ring-offset-gray-800 ${isLiked
                ? 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
            >
              <Heart
                className={`w-6 h-6 transition-transform duration-300 ease-in-out ${isLiked ? 'fill-current animate-pop' : ''}`}
              />
            </button>
            <button
              onClick={() => setShowComments(!showComments)}
              className="p-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
            >
              <MessageCircle className="w-6 h-6" />
            </button>
            <button className="p-2 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800">
              <Send className="w-6 h-6" />
            </button>
          </div>
          <button
            onClick={handleSave}
            className={`p-2 rounded-xl transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 dark:focus:ring-offset-gray-800 ${isSaved
              ? 'text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-700'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
          >
            <Bookmark className={`w-6 h-6 transition-transform duration-200 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Likes Count */}
        {likes > 0 && (
          <p className="text-sm font-semibold mb-2">
            {likes.toLocaleString()} {likes === 1 ? 'like' : 'likes'}
          </p>
        )}

        {/* Caption */}
        <div className="mb-2">
          <span className="text-sm font-semibold mr-2">{post.authorName}</span>
          <span className="text-sm">{post.caption}</span>
        </div>

        {/* Comments Section */}
        {comments.length > 0 && (
          <div className="mb-2">
            <button
              onClick={() => setShowComments(!showComments)}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 mb-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800 rounded transition-colors duration-200"
            >
              {showComments ? 'Hide' : 'View all'} {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
            </button>
            {showComments && (
              <div className="space-y-2 mt-2">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex items-start gap-2 group">
                    <div className="flex-1">
                      <span className="text-sm font-semibold mr-2">{comment.username}</span>
                      <span className="text-sm">{comment.text}</span>
                    </div>
                    {comment.username === currentUser && (
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200"
                        aria-label="Delete comment"
                      >
                        <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Add Comment */}
        <form onSubmit={handleAddComment} className="mt-2 pt-2 border-t border-gray-100 dark:border-gray-700 transition-colors duration-300">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 text-sm py-2 focus:outline-none focus:ring-0 border-0 bg-transparent dark:text-gray-100 dark:placeholder-gray-400"
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              className="text-blue-500 font-semibold text-sm hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              Post
            </button>
          </div>
        </form>

        {/* Timestamp */}
        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide mt-2">
          {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : 'Just now'}
        </p>
      </div>
    </article>
  )
}

export default PostCard
