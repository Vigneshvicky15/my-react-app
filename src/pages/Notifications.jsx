import React, { useState } from 'react'
import { Heart, MessageCircle, UserPlus, UserCheck } from 'lucide-react'
import BackButton from '../components/BackButton'
import { Link } from 'react-router-dom'

const Notifications = () => {
  const [notifications] = useState([
    {
      id: 1,
      type: 'like',
      username: 'johndoe',
      avatar: 'https://i.pravatar.cc/150?img=1',
      text: 'liked your photo',
      postImage: 'https://picsum.photos/50/50?random=1',
      timestamp: '2h',
      read: false,
    },
    {
      id: 2,
      type: 'comment',
      username: 'janedoe',
      avatar: 'https://i.pravatar.cc/150?img=2',
      text: 'commented: "Amazing shot!"',
      postImage: 'https://picsum.photos/50/50?random=2',
      timestamp: '5h',
      read: false,
    },
    {
      id: 3,
      type: 'follow',
      username: 'alice',
      avatar: 'https://i.pravatar.cc/150?img=3',
      text: 'started following you',
      timestamp: '1d',
      read: true,
    },
    {
      id: 4,
      type: 'like',
      username: 'bob',
      avatar: 'https://i.pravatar.cc/150?img=4',
      text: 'liked your photo',
      postImage: 'https://picsum.photos/50/50?random=3',
      timestamp: '2d',
      read: true,
    },
  ])

  const getIcon = (type) => {
    switch (type) {
      case 'like':
        return <Heart className="w-5 h-5 text-red-500 fill-current" />
      case 'comment':
        return <MessageCircle className="w-5 h-5 text-blue-500" />
      case 'follow':
        return <UserPlus className="w-5 h-5 text-blue-500" />
      default:
        return <UserCheck className="w-5 h-5 text-gray-500" />
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-2 md:px-4 py-4 md:py-8 transition-colors duration-300">
      <div className="flex items-center gap-3 mb-6">
        <BackButton className="md:hidden" />
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Notifications</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden transition-colors duration-300">
        {notifications.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-gray-500 dark:text-gray-400">No notifications yet</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {notifications.map((notification) => (
              <Link
                key={notification.id}
                to={notification.postImage ? '/' : `/profile/${notification.username}`}
                className={`flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200 ${!notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                  }`}
              >
                <div className="flex-shrink-0">
                  {getIcon(notification.type)}
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-0.5 flex-shrink-0">
                  <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 p-0.5">
                    <img
                      src={notification.avatar}
                      alt={notification.username}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 dark:text-gray-100">
                    <span className="font-semibold">{notification.username}</span>{' '}
                    <span className="text-gray-600 dark:text-gray-300">{notification.text}</span>
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{notification.timestamp}</p>
                </div>
                {notification.postImage && (
                  <div className="flex-shrink-0">
                    <img
                      src={notification.postImage}
                      alt="Post"
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  </div>
                )}
                {!notification.read && (
                  <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Notifications

