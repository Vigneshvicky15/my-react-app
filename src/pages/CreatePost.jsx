import React, { useState, useEffect } from 'react'
import { X, Image as ImageIcon } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import Button from '../components/Button'
import BackButton from '../components/BackButton'

const CreatePost = ({ onPostCreate }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const isEdit = location.state?.isEdit
  const editPost = location.state?.post
  
  const [image, setImage] = useState(null)
  const [caption, setCaption] = useState('')
  const [postLocation, setPostLocation] = useState('')
  const [imagePreview, setImagePreview] = useState(null)

  useEffect(() => {
    if (isEdit && editPost) {
      setCaption(editPost.caption || '')
      setPostLocation(editPost.location || '')
      setImagePreview(editPost.image || null)
    }
  }, [isEdit, editPost])

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
      setImage(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (imagePreview) {
      const savedPosts = JSON.parse(localStorage.getItem('instagram_posts') || '[]')
      
      if (isEdit && editPost) {
        // Update existing post
        const updatedPosts = savedPosts.map(p => 
          p.id === editPost.id 
            ? {
                ...p,
                caption: caption.trim(),
                location: postLocation.trim(),
                image: imagePreview,
                timestamp: 'JUST NOW',
              }
            : p
        )
        localStorage.setItem('instagram_posts', JSON.stringify(updatedPosts))
      } else {
        // Create new post
        const newPost = {
          id: Date.now(),
          username: 'me',
          userAvatar: 'https://i.pravatar.cc/150?img=10',
          image: imagePreview,
          caption: caption.trim(),
          location: postLocation.trim(),
          likes: 0,
          comments: [],
          timestamp: 'JUST NOW',
          isLiked: false,
          isSaved: false,
        }
        const updatedPosts = [newPost, ...savedPosts]
        localStorage.setItem('instagram_posts', JSON.stringify(updatedPosts))
      }
      
      // Trigger custom event for Feed component
      window.dispatchEvent(new Event('postCreated'))
      navigate('/')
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

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 space-y-6">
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
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              disabled={!imagePreview && !image}
            >
              Share
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}

export default CreatePost

