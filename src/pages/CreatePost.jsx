import React, { useState, useEffect } from 'react'
import { X, Image as ImageIcon, Loader2 } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/Button'
import BackButton from '../components/BackButton'

const CreatePost = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { currentUser, userProfile } = useAuth()
  const isEdit = location.state?.isEdit
  const editPost = location.state?.post

  const [image, setImage] = useState(null)
  const [caption, setCaption] = useState('')
  const [postLocation, setPostLocation] = useState('')
  const [imagePreview, setImagePreview] = useState(null)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isEdit && editPost) {
      setCaption(editPost.caption || '')
      setPostLocation(editPost.location || '')
      setImagePreview(editPost.imageUrl || editPost.image || null)
    }
  }, [isEdit, editPost])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('Image must be less than 10MB')
        return
      }
      setError('')
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
      setImage(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!currentUser || !userProfile) {
      setError("You must be logged in to post.")
      return;
    }

    if (imagePreview || image) {
      setIsSubmitting(true)
      setError('')

      try {
        let downloadUrl = imagePreview; // The base64 string from the reader

        const savedPostsJson = localStorage.getItem('instagram_posts');
        let posts = savedPostsJson ? JSON.parse(savedPostsJson) : [];

        if (isEdit && editPost) {
          // Update existing post locally
          posts = posts.map(post => {
            if (post.id === editPost.id) {
              return {
                ...post,
                caption: caption.trim(),
                location: postLocation.trim(),
                imageUrl: downloadUrl || post.image,
                image: downloadUrl || post.image, // Fallback for mock data structure
                timestamp: 'JUST NOW',
              };
            }
            return post;
          });
        } else {
          // Create new post locally
          const newPost = {
            id: Date.now().toString(),
            authorId: currentUser.uid || 'mock_uid_123',
            authorName: userProfile.username,
            authorAvatar: userProfile.avatar,
            username: userProfile.username, // For mock data compatibility
            userAvatar: userProfile.avatar,
            imageUrl: downloadUrl,
            image: downloadUrl,
            caption: caption.trim(),
            location: postLocation.trim(),
            likes: 0,
            likedBy: [],
            comments: [],
            timestamp: 'JUST NOW',
            createdAt: new Date().toISOString()
          };
          posts.unshift(newPost);
        }

        localStorage.setItem('instagram_posts', JSON.stringify(posts));

        navigate('/')
      } catch (err) {
        console.error("Error creating post:", err)
        setError("Failed to create post. " + err.message)
      } finally {
        setIsSubmitting(false)
      }
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-2 md:px-4 py-4 md:py-8">
      <div className="flex items-center gap-3 mb-6">
        <BackButton />
        <h1 className="text-xl md:text-2xl font-semibold text-gray-900">
          {isEdit ? 'Edit Post' : 'Create New Post'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
        <div className="p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Photo
            </label>
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-96 object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(null)
                    setImage(null)
                  }}
                  className="absolute top-2 right-2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer hover:bg-gray-50 transition-colors duration-200">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <ImageIcon className="w-12 h-12 text-gray-400 mb-4" />
                  <p className="mb-2 text-sm text-gray-500">
                    <span className="font-semibold">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                </div>
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </label>
            )}
          </div>

          {/* Caption */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Caption
            </label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows="4"
              placeholder="Write a caption..."
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location (optional)
            </label>
            <input
              type="text"
              value={postLocation}
              onChange={(e) => setPostLocation(e.target.value)}
              placeholder="Add location"
              className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/')}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={(!imagePreview && !image) || isSubmitting}
              className="flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  {isEdit ? 'Updating...' : 'Sharing...'}
                </>
              ) : (
                isEdit ? 'Save Changes' : 'Share'
              )}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreatePost

