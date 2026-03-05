import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    // Mock user state
    const [currentUser, setCurrentUser] = useState({ uid: 'mock_uid_123', email: 'test@example.com' });
    const [userProfile, setUserProfile] = useState({
        uid: 'mock_uid_123',
        username: 'me',
        email: 'test@example.com',
        avatar: 'https://i.pravatar.cc/150?img=10',
        fullName: 'Your Name',
        bio: 'This is a mock bio for frontend development.',
        followers: [],
        following: [],
        createdAt: new Date()
    });
    const [loading, setLoading] = useState(false);

    const login = async (email, password) => {
        console.log("Mock Login:", email);
        return currentUser;
    };

    const logout = async () => {
        console.log("Mock Logout");
    };

    const value = {
        currentUser,
        userProfile,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
