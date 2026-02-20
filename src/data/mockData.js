// Mock data for Instagram clone

export const mockStories = [
  {
    id: 1,
    username: 'johndoe',
    avatar: 'https://i.pravatar.cc/150?img=1',
    isViewed: false,
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop',
      'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=1200&fit=crop',
    ]
  },
  {
    id: 2,
    username: 'janedoe',
    avatar: 'https://i.pravatar.cc/150?img=2',
    isViewed: false,
    images: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=1200&fit=crop',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=1200&fit=crop',
    ]
  },
  {
    id: 3,
    username: 'alice',
    avatar: 'https://i.pravatar.cc/150?img=3',
    isViewed: true,
    images: [
      'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&h=1200&fit=crop',
    ]
  },
  {
    id: 4,
    username: 'bob',
    avatar: 'https://i.pravatar.cc/150?img=4',
    isViewed: false,
    images: [
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=1200&fit=crop',
      'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&h=1200&fit=crop',
    ]
  },
  {
    id: 5,
    username: 'charlie',
    avatar: 'https://i.pravatar.cc/150?img=5',
    isViewed: true,
    images: [
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=1200&fit=crop',
    ]
  },
  {
    id: 6,
    username: 'diana',
    avatar: 'https://i.pravatar.cc/150?img=6',
    isViewed: false,
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1200&fit=crop',
    ]
  },
  {
    id: 7,
    username: 'eve',
    avatar: 'https://i.pravatar.cc/150?img=7',
    isViewed: false,
    images: [
      'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=800&h=1200&fit=crop',
    ]
  },
]

export const mockPosts = [
  {
    id: 1,
    username: 'johndoe',
    userAvatar: 'https://i.pravatar.cc/150?img=1',
    location: 'New York, NY',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop',
    caption: 'Beautiful sunset today! 🌅 #sunset #photography',
    likes: 1234,
    comments: [
      { id: 1, username: 'janedoe', text: 'Amazing shot!', timestamp: '1h' },
      { id: 2, username: 'alice', text: 'Love this! ❤️', timestamp: '2h' },
    ],
    timestamp: '2 HOURS AGO',
    isLiked: false,
    isSaved: false,
  },
  {
    id: 2,
    username: 'janedoe',
    userAvatar: 'https://i.pravatar.cc/150?img=2',
    location: 'Los Angeles, CA',
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600&h=600&fit=crop',
    caption: 'Coffee and code ☕️💻 #coding #developer',
    likes: 567,
    comments: [
      { id: 3, username: 'bob', text: 'Same here!', timestamp: '3h' },
    ],
    timestamp: '5 HOURS AGO',
    isLiked: true,
    isSaved: false,
  },
  {
    id: 3,
    username: 'alice',
    userAvatar: 'https://i.pravatar.cc/150?img=3',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=600&fit=crop',
    caption: 'Weekend vibes 🌴',
    likes: 890,
    comments: [],
    timestamp: '1 DAY AGO',
    isLiked: false,
    isSaved: true,
  },
  {
    id: 4,
    username: 'bob',
    userAvatar: 'https://i.pravatar.cc/150?img=4',
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=600&fit=crop',
    caption: 'New project coming soon! Stay tuned 🚀',
    likes: 2345,
    comments: [
      { id: 4, username: 'johndoe', text: 'Can\'t wait!', timestamp: '1d' },
      { id: 5, username: 'janedoe', text: 'Excited to see it!', timestamp: '1d' },
      { id: 6, username: 'charlie', text: 'Looking forward!', timestamp: '1d' },
    ],
    timestamp: '2 DAYS AGO',
    isLiked: true,
    isSaved: false,
  },
]

export const mockProfile = {
  username: 'johndoe',
  fullName: 'John Doe',
  avatar: 'https://i.pravatar.cc/150?img=1',
  bio: 'Photographer | Traveler | Coffee Enthusiast\n📍 New York, NY',
  website: 'https://johndoe.com',
  postsCount: 42,
  followersCount: 1234,
  followingCount: 567,
  posts: mockPosts,
}

export const mockExplorePosts = [
  { id: 1, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop' },
  { id: 2, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=300&h=300&fit=crop' },
  { id: 3, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=300&fit=crop' },
  { id: 4, image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=300&fit=crop' },
  { id: 5, image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300&h=300&fit=crop' },
  { id: 6, image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=300&fit=crop' },
  { id: 7, image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=300&h=300&fit=crop' },
  { id: 8, image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=300&fit=crop' },
  { id: 9, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop' },
]

