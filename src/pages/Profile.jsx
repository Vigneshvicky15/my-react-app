import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import ProfileHeader from '../components/ProfileHeader'
import { ProfileSkeleton } from '../components/Skeleton'
import { mockProfile, mockPosts } from '../data/mockData'
import { Grid } from 'lucide-react'

const Profile = () => {
  const { username } = useParams()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Load posts from localStorage
    const savedPosts = localStorage.getItem('instagram_posts')
    const posts = savedPosts ? JSON.parse(savedPosts) : mockPosts
    
    // Create consistent profile based on username
    const currentUser = username || 'me'
    const isOwnProfile = currentUser === 'me' || currentUser === 'username'
    
    // Simulate loading
    setTimeout(() => {
      const profileData = {
        ...mockProfile,
        username: isOwnProfile ? 'me' : username,
        fullName: isOwnProfile ? 'Your Name' : mockProfile.fullName,
        avatar: isOwnProfile ? 'https://i.pravatar.cc/150?img=10' : mockProfile.avatar,
        posts: isOwnProfile ? posts : mockProfile.posts,
        postsCount: isOwnProfile ? posts.length : mockProfile.postsCount,
      }
      setProfile(profileData)
      setLoading(false)
    }, 1000)
  }, [username])

  if (loading) {
    return <ProfileSkeleton />
  }

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-500">Profile not found</p>
      </div>
    )
  }

  const isOwnProfile = username === 'me' || username === 'username' || !username

  return (
    <div className="bg-gray-50 min-h-screen">
      <ProfileHeader profile={profile} isOwnProfile={isOwnProfile} />
      
      {/* Posts Grid */}
      <div className="max-w-4xl mx-auto px-2 md:px-4 py-4 md:py-8">
        {profile.posts && profile.posts.length > 0 ? (
          <div className="grid grid-cols-3 gap-0.5 md:gap-1 lg:gap-4">
            {profile.posts.map((post) => (
              <div
                key={post.id}
                className="relative group aspect-square bg-gray-200 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-all duration-300 ease-in-out hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out flex items-center justify-center">
                  <div className="flex items-center gap-6 text-white">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{post.likes}</span>
                      <span>❤️</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{post.comments?.length || 0}</span>
                      <span>💬</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full border-2 border-gray-300 flex items-center justify-center mb-4">
              <Grid className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-xl font-light text-gray-900 mb-2">No Posts Yet</p>
            <p className="text-gray-500">When you share photos, they'll appear here.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile

