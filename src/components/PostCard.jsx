import React, { useState } from 'react'
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, X, Trash2, Edit2 } from 'lucide-react'
import Button from './Button'

const PostCard = ({ post, onLike, onComment, onSave, onDelete, onEdit, currentUser = 'me' }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked || false)
  const [isSaved, setIsSaved] = useState(post.isSaved || false)
  const [likes, setLikes] = useState(post.likes || 0)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const [showMenu, setShowMenu] = useState(false)
  const [comments, setComments] = useState(post.comments || [])

  const handleLike = () => {
    const newLiked = !isLiked
    setIsLiked(newLiked)
    setLikes(prev => newLiked ? prev + 1 : prev - 1)
    onLike?.(post.id, newLiked)
  }

  const handleSave = () => {
    const newSaved = !isSaved
    setIsSaved(newSaved)
    onSave?.(post.id, newSaved)
  }

  const handleAddComment = (e) => {
    e.preventDefault()
    if (commentText.trim()) {
      const newComment = {
        id: Date.now(),
        username: currentUser,
        text: commentText.trim(),
        timestamp: 'now',
      }
      setComments([...comments, newComment])
      setCommentText('')
      onComment?.(post.id, newComment)
    }
  }

  const handleDeleteComment = (commentId) => {
    setComments(comments.filter(c => c.id !== commentId))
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
    <article className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 mb-4 md:mb-6">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3 md:p-4 relative">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-0.5">
            <div className="w-full h-full rounded-full bg-white p-0.5">
              <img 
                src={post.userAvatar} 
                alt={post.username}
                className="w-full h-full rounded-full object-cover"
                onError={(e) => {
                  e.target.src = `https://i.pravatar.cc/150?img=${post.id}`
                }}
              />
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-gray-900">{post.username}</h3>
            {post.location && (
              <p className="text-xs text-gray-500">{post.location}</p>
            )}
          </div>
        </div>
        <div className="relative">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            <MoreHorizontal className="w-5 h-5 text-gray-600" />
          </button>
          {showMenu && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl border border-gray-200 shadow-lg z-20">
                {post.username === currentUser ? (
                  <>
                    <button
                      onClick={handleEditPost}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors duration-200 text-left rounded-t-xl"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600" />
                      <span className="text-sm text-gray-900">Edit</span>
                    </button>
                    <button
                      onClick={handleDeletePost}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors duration-200 text-left rounded-b-xl text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="text-sm">Delete</span>
                    </button>
                  </>
                ) : (
                  <button className="w-full px-4 py-3 text-sm text-gray-900 hover:bg-gray-50 transition-colors duration-200 rounded-xl">
                    Report
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Post Image */}
      <div className="relative w-full bg-gray-100">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gray-200" />
        )}
        <img
          src={post.image}
          alt={post.caption}
          className={`w-full object-cover transition-opacity duration-300 ease-in-out ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            e.target.src = `https://picsum.photos/600/600?random=${post.id}`
          }}
        />
      </div>

      {/* Post Actions */}
      <div className="p-3 md:p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className={`p-2 rounded-xl transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ${
                isLiked 
                  ? 'text-red-500 hover:bg-red-50' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Heart 
                className={`w-6 h-6 transition-transform duration-300 ease-in-out ${isLiked ? 'fill-current animate-pop' : ''}`}
              />
            </button>
            <button 
              onClick={() => setShowComments(!showComments)}
              className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <MessageCircle className="w-6 h-6" />
            </button>
            <button className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <Send className="w-6 h-6" />
            </button>
          </div>
          <button
            onClick={handleSave}
            className={`p-2 rounded-xl transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 ${
              isSaved 
                ? 'text-gray-900 hover:bg-gray-100' 
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Bookmark className={`w-6 h-6 transition-transform duration-200 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Likes Count */}
        {likes > 0 && (
          <p className="text-sm font-semibold text-gray-900 mb-2">
            {likes.toLocaleString()} {likes === 1 ? 'like' : 'likes'}
          </p>
        )}

        {/* Caption */}
        <div className="mb-2">
          <span className="text-sm font-semibold text-gray-900 mr-2">{post.username}</span>
          <span className="text-sm text-gray-900">{post.caption}</span>
        </div>

        {/* Comments Section */}
        {comments.length > 0 && (
          <div className="mb-2">
            <button
              onClick={() => setShowComments(!showComments)}
              className="text-sm text-gray-500 hover:text-gray-700 mb-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded"
            >
              {showComments ? 'Hide' : 'View all'} {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
            </button>
            {showComments && (
              <div className="space-y-2 mt-2">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex items-start gap-2 group">
                    <div className="flex-1">
                      <span className="text-sm font-semibold text-gray-900 mr-2">{comment.username}</span>
                      <span className="text-sm text-gray-900">{comment.text}</span>
                    </div>
                    {comment.username === currentUser && (
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-gray-100 transition-all duration-200"
                        aria-label="Delete comment"
                      >
                        <X className="w-4 h-4 text-gray-500" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Add Comment */}
        <form onSubmit={handleAddComment} className="mt-2 pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 text-sm py-2 focus:outline-none focus:ring-0 border-0"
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
        <p className="text-xs text-gray-500 uppercase tracking-wide mt-2">
          {post.timestamp}
        </p>
      </div>
    </article>
  )
}

export default PostCard
