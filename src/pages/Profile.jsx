import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ProfileHeader from '../components/ProfileHeader'
import { ProfileSkeleton } from '../components/Skeleton'
import { Grid } from 'lucide-react'
import { mockProfile, mockPosts } from '../data/mockData'

const Profile = () => {
  const { username } = useParams()
  const { currentUser, userProfile } = useAuth()
  const [profile, setProfile] = useState(null)
  const [userPosts, setUserPosts] = useState([])
  const [loading, setLoading] = useState(true)

  const isOwnProfile = !username || userProfile?.username === username

  useEffect(() => {
    const fetchProfileAndPosts = () => {
      setLoading(true);
      try {
        let loadedProfile = mockProfile;

        if (isOwnProfile) {
          const localProfile = localStorage.getItem('user_profile');
          if (localProfile) {
            loadedProfile = JSON.parse(localProfile);
          } else {
            loadedProfile = { ...userProfile, postsCount: 0, followersCount: 0, followingCount: 0 };
          }
        } else if (username && username !== mockProfile.username) {
          // Basic mock for other users
          loadedProfile = {
            id: username,
            username: username,
            fullName: username,
            avatar: `https://ui-avatars.com/api/?name=${username}`,
            bio: 'Mock user profile',
            postsCount: 0,
            followersCount: 10,
            followingCount: 5,
            followers: [],
            following: []
          };
        }

        setProfile(loadedProfile);

        // Load Posts
        const targetUsername = isOwnProfile ? userProfile?.username : username;
        const allPostsJson = localStorage.getItem('instagram_posts');
        let allPosts = allPostsJson ? JSON.parse(allPostsJson) : mockPosts;

        const filteredPosts = allPosts.filter(post => post.authorName === targetUsername || post.username === targetUsername);
        setUserPosts(filteredPosts);

      } catch (error) {
        console.error("Error loading profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileAndPosts();
  }, [username, isOwnProfile, userProfile?.username]);

  const handleFollowToggle = () => {
    if (!currentUser || !profile || isOwnProfile) return;
    try {
      const isFollowing = profile.followers?.includes(currentUser.uid);

      const newFollowers = isFollowing
        ? (profile.followers || []).filter(uid => uid !== currentUser.uid)
        : [...(profile.followers || []), currentUser.uid];

      setProfile({
        ...profile,
        followers: newFollowers,
        followersCount: newFollowers.length
      });
      // In a real app this would save to user's following list and target's followers list.
    } catch (error) {
      console.error("Error toggling follow:", error);
    }
  };

  const handleEditProfile = (editData) => {
    if (!currentUser || !isOwnProfile) return;
    try {
      const updatedProfile = { ...profile, ...editData };
      setProfile(updatedProfile);
      localStorage.setItem('user_profile', JSON.stringify(updatedProfile));
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  if (loading) {
    return <ProfileSkeleton />
  }

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center text-gray-900 dark:text-gray-100">
        <p className="text-gray-500 dark:text-gray-400">Profile not found</p>
      </div>
    )
  }

  const isFollowing = profile.followers?.includes(currentUser?.uid);

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors duration-300">
      <ProfileHeader
        profile={{ ...profile, postsCount: userPosts.length }}
        isOwnProfile={isOwnProfile}
        isFollowing={isFollowing}
        onFollowToggle={handleFollowToggle}
        onEditProfile={handleEditProfile}
      />

      {/* Posts Grid */}
      <div className="max-w-4xl mx-auto px-2 md:px-4 py-4 md:py-8">
        {userPosts && userPosts.length > 0 ? (
          <div className="grid grid-cols-3 gap-0.5 md:gap-1 lg:gap-4">
            {userPosts.map((post) => (
              <div
                key={post.id}
                className="relative group aspect-square bg-gray-200 dark:bg-gray-800 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-all duration-300 ease-in-out hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900"
              >
                <img
                  src={post.imageUrl || post.image}
                  alt={post.caption}
                  className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out flex items-center justify-center">
                  <div className="flex items-center gap-6 text-white text-sm md:text-base">
                    <div className="flex items-center gap-1 md:gap-2">
                      <span className="font-semibold">{post.likes || 0}</span>
                      <span>❤️</span>
                    </div>
                    <div className="flex items-center gap-1 md:gap-2">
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
            <div className="w-16 h-16 rounded-full border-2 border-gray-300 dark:border-gray-700 flex items-center justify-center mb-4 transition-colors duration-300">
              <Grid className="w-8 h-8 text-gray-400 dark:text-gray-500" />
            </div>
            <p className="text-xl font-light text-gray-900 dark:text-gray-100 mb-2">No Posts Yet</p>
            <p className="text-gray-500 dark:text-gray-400">When they share photos, they'll appear here.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile

