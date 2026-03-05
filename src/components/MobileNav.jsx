import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, PlusSquare, Heart, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const MobileNav = () => {
    const location = useLocation();
    const { userProfile } = useAuth();

    const navItems = [
        { icon: Home, path: '/', label: 'Home' },
        { icon: Search, path: '/explore', label: 'Explore' },
        { icon: PlusSquare, path: '/create', label: 'Create' },
        { icon: Heart, path: '/activity', label: 'Activity' },
    ];

    const isActive = (path) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pb-safe transition-colors duration-300">
            <div className="flex items-center justify-around h-14 px-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`p-2 transition-transform duration-200 active:scale-95 ${active ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                                }`}
                            aria-label={item.label}
                        >
                            <Icon className="w-6 h-6" />
                        </Link>
                    );
                })}
                <Link
                    to="/profile/me"
                    className={`p-2 transition-transform duration-200 active:scale-95 ${isActive('/profile') ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                        }`}
                    aria-label="Profile"
                >
                    {userProfile?.avatar ? (
                        <img
                            src={userProfile.avatar}
                            alt="Profile"
                            className={`w-7 h-7 rounded-full object-cover border-2 ${isActive('/profile') ? 'border-gray-900 dark:border-gray-100' : 'border-transparent'}`}
                        />
                    ) : (
                        <User className="w-6 h-6" />
                    )}
                </Link>
            </div>
        </nav>
    );
};

export default MobileNav;
