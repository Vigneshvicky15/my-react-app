import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import Button from './Button';

const Suggestions = () => {
    const { currentUser, userProfile } = useAuth();
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSuggestions = () => {
            // Mock users for suggestion
            const mockUsers = [
                { id: '1', username: 'alex', avatar: 'https://i.pravatar.cc/150?img=11' },
                { id: '2', username: 'sarah', avatar: 'https://i.pravatar.cc/150?img=12' },
                { id: '3', username: 'mike', avatar: 'https://i.pravatar.cc/150?img=13' },
                { id: '4', username: 'emma', avatar: 'https://i.pravatar.cc/150?img=14' },
                { id: '5', username: 'chris', avatar: 'https://i.pravatar.cc/150?img=15' }
            ];
            setSuggestions(mockUsers);
            setLoading(false);
        };

        fetchSuggestions();
    }, [currentUser, userProfile]);

    if (loading) return null;

    if (suggestions.length === 0) return null;

    return (
        <div className="hidden lg:block w-80 pt-8 pl-8">
            {/* Current User Header */}
            {userProfile && (
                <div className="flex items-center justify-between mb-6">
                    <Link to="/profile/me" className="flex items-center gap-4">
                        <img
                            src={userProfile.avatar || `https://ui-avatars.com/api/?name=${userProfile.username}`}
                            alt={userProfile.username}
                            className="w-14 h-14 rounded-full object-cover"
                        />
                        <div>
                            <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{userProfile.username}</p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">{userProfile.fullName}</p>
                        </div>
                    </Link>
                    <button className="text-blue-500 hover:text-blue-700 text-xs font-semibold">
                        Switch
                    </button>
                </div>
            )}

            <div className="flex items-center justify-between mb-4">
                <span className="text-gray-500 dark:text-gray-400 text-sm font-semibold">Suggested for you</span>
                <button className="text-gray-900 dark:text-gray-100 text-xs font-semibold hover:text-gray-500 transition-colors">
                    See All
                </button>
            </div>

            <div className="space-y-4">
                {suggestions.map(user => (
                    <div key={user.id} className="flex items-center justify-between">
                        <Link to={`/profile/${user.username}`} className="flex items-center gap-3">
                            <img
                                src={user.avatar || `https://ui-avatars.com/api/?name=${user.username}`}
                                alt={user.username}
                                className="w-8 h-8 rounded-full object-cover"
                            />
                            <div>
                                <p className="font-semibold text-gray-900 dark:text-gray-100 text-xs">{user.username}</p>
                                <p className="text-gray-500 dark:text-gray-400 text-xs truncate max-w-[120px]">Suggested for you</p>
                            </div>
                        </Link>
                        <button className="text-blue-500 hover:text-blue-700 text-xs font-semibold">
                            Follow
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-8 text-left">
                <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-gray-400 dark:text-gray-500 mb-4">
                    <a href="#" className="hover:underline">About</a> •
                    <a href="#" className="hover:underline">Help</a> •
                    <a href="#" className="hover:underline">Press</a> •
                    <a href="#" className="hover:underline">API</a> •
                    <a href="#" className="hover:underline">Jobs</a> •
                    <a href="#" className="hover:underline">Privacy</a> •
                    <a href="#" className="hover:underline">Terms</a>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                    © 2026 instagram clone from vky
                </p>
            </div>
        </div>
    );
};

export default Suggestions;
