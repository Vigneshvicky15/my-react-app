import React, { useState } from 'react'
import { Settings, Grid, UserCheck, Bookmark, Loader2 } from 'lucide-react'
import Button from './Button'
import Modal from './Modal'

const ProfileHeader = ({ profile, isOwnProfile = false, isFollowing = false, onFollowToggle, onEditProfile }) => {
  const [showEditModal, setShowEditModal] = useState(false)
  const [activeTab, setActiveTab] = useState('posts')
  const [editData, setEditData] = useState({
    fullName: profile.fullName || '',
    bio: profile.bio || '',
    website: profile.website || ''
  })
  const [isSaving, setIsSaving] = useState(false)

  const tabs = [
    { id: 'posts', icon: Grid, label: 'POSTS' },
    { id: 'saved', icon: Bookmark, label: 'SAVED' },
    { id: 'tagged', icon: UserCheck, label: 'TAGGED' },
  ]

  const handleSaveProfile = async () => {
    setIsSaving(true)
    await onEditProfile?.(editData)
    setIsSaving(false)
    setShowEditModal(false)
  }

  return (
    <>
      <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-0.5">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 p-0.5 transition-colors duration-300">
                  <img
                    src={profile.avatar || `https://ui-avatars.com/api/?name=${profile.username}`}
                    alt={profile.username}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-4">
                <h1 className="text-2xl md:text-3xl font-light text-gray-900 dark:text-gray-100">
                  {profile.username}
                </h1>
                {isOwnProfile ? (
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowEditModal(true)}
                    >
                      Edit Profile
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                    >
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <Button
                      variant={isFollowing ? "outline" : "primary"}
                      size="sm"
                      onClick={onFollowToggle}
                    >
                      {isFollowing ? 'Following' : 'Follow'}
                    </Button>
                    <Button variant="outline" size="sm">
                      Message
                    </Button>
                  </div>
                )}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8 mb-4">
                <div className="text-center md:text-left">
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{profile.postsCount || 0}</span>
                  <span className="text-gray-600 dark:text-gray-400 ml-1">posts</span>
                </div>
                <div className="text-center md:text-left">
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{profile.followers?.length || 0}</span>
                  <span className="text-gray-600 dark:text-gray-400 ml-1">followers</span>
                </div>
                <div className="text-center md:text-left">
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{profile.following?.length || 0}</span>
                  <span className="text-gray-600 dark:text-gray-400 ml-1">following</span>
                </div>
              </div>

              {/* Bio */}
              <div className="space-y-1">
                {profile.fullName && <p className="font-semibold text-gray-900 dark:text-gray-100">{profile.fullName}</p>}
                {profile.bio && (
                  <p className="text-gray-900 dark:text-gray-300 whitespace-pre-line">{profile.bio}</p>
                )}
                {profile.website && (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded"
                  >
                    {profile.website}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-4xl mx-auto border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
          <div className="flex items-center justify-center md:justify-start gap-8 px-4">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 border-t-2 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 ${activeTab === tab.id
                      ? 'border-gray-900 text-gray-900 dark:border-gray-100 dark:text-gray-100'
                      : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-xs font-semibold tracking-wide">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Profile"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={editData.fullName}
              onChange={(e) => setEditData({ ...editData, fullName: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Website
            </label>
            <input
              type="url"
              value={editData.website}
              onChange={(e) => setEditData({ ...editData, website: e.target.value })}
              placeholder="https://example.com"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Bio
            </label>
            <textarea
              value={editData.bio}
              onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
              rows="4"
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={() => setShowEditModal(false)} disabled={isSaving}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveProfile} disabled={isSaving}>
              {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Changes'}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}

export default ProfileHeader

