import React, { useState, useEffect } from 'react'
import { Bookmark, Grid, Film, PlayCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { mockPosts } from '../data/mockData'

const Saved = () => {
    const { currentUser } = useAuth()
    const [savedPosts, setSavedPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // In a real app we'd fetch the user's saved array list
        // and query those posts. For now, since it's mock frontend only:
        const loadSaved = () => {
            setLoading(true);
            try {
                const localPostsJson = localStorage.getItem('instagram_posts');
                const allPosts = localPostsJson ? JSON.parse(localPostsJson) : mockPosts;

                // Mock filter - basically filter to any post that has the current user in 'savedBy' if we had that, 
                // but for now, we'll just show the first 6 mock posts as mock data for the 'Saved' view.
                // Let's assume you save posts in a `saved_posts` array in localStorage
                const savedPostIdsJson = localStorage.getItem('instagram_saved_posts');
                const savedPostIds = savedPostIdsJson ? JSON.parse(savedPostIdsJson) : [];

                if (savedPostIds.length > 0) {
                    const userSaved = allPosts.filter(post => savedPostIds.includes(post.id));
                    setSavedPosts(userSaved);
                } else {
                    // Provide a realistic empty state or mock data
                    setSavedPosts([]);
                }

            } catch (e) {
                console.error("Error loading saved posts:", e)
            } finally {
                setLoading(false);
            }
        };

        loadSaved();
    }, [currentUser]);

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 transition-colors duration-300">
            <div className="flex items-center gap-2 mb-8">
                <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Saved</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Only you can see what you've saved</p>
            </div>

            <div className="flex gap-8 border-b border-gray-200 dark:border-gray-800 mb-6">
                <button className="flex items-center gap-2 px-1 py-4 border-b-2 border-gray-900 dark:border-gray-100 text-gray-900 dark:text-gray-100">
                    <Grid className="w-4 h-4" />
                    <span className="text-xs font-semibold tracking-widest uppercase">All Posts</span>
                </button>
                <button className="flex items-center gap-2 px-1 py-4 border-b-2 border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-gray-300">
                    <Film className="w-4 h-4" />
                    <span className="text-xs font-semibold tracking-widest uppercase">Reels</span>
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-3 gap-1 md:gap-4">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="aspect-square bg-gray-200 dark:bg-gray-800 animate-pulse rounded-md" />
                    ))}
                </div>
            ) : savedPosts.length > 0 ? (
                <div className="grid grid-cols-3 gap-1 md:gap-4">
                    {savedPosts.map((post) => (
                        <div key={post.id} className="relative aspect-square group cursor-pointer bg-gray-200 dark:bg-gray-800 rounded-md overflow-hidden hover:opacity-90 transition-opacity">
                            <img
                                src={post.image}
                                alt="Saved post"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                                <div className="flex items-center gap-2 text-white font-semibold">
                                    <div className="w-5 h-5 fill-white" />
                                    <span>{post.likes}</span>
                                </div>
                                <div className="flex items-center gap-2 text-white font-semibold">
                                    <div className="w-5 h-5 fill-white" />
                                    <span>{post.comments?.length || 0}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-16 h-16 border-2 border-gray-900 dark:border-gray-100 rounded-full flex items-center justify-center mb-4">
                        <Bookmark className="w-8 h-8 text-gray-900 dark:text-gray-100" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Save</h2>
                    <p className="text-gray-500 max-w-sm">Save photos and videos that you want to see again. No one is notified, and only you can see what you've saved.</p>
                </div>
            )}
        </div>
    )
}

export default Saved
