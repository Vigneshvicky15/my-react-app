import React, { useState } from 'react'
import { Search, Send, MoreVertical } from 'lucide-react'
import BackButton from '../components/BackButton'

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(null)
  const [message, setMessage] = useState('')
  const [chats] = useState([
    {
      id: 1,
      username: 'johndoe',
      avatar: 'https://i.pravatar.cc/150?img=1',
      lastMessage: 'Hey! How are you?',
      timestamp: '2h',
      unread: 2,
    },
    {
      id: 2,
      username: 'janedoe',
      avatar: 'https://i.pravatar.cc/150?img=2',
      lastMessage: 'Thanks for the follow!',
      timestamp: '5h',
      unread: 0,
    },
    {
      id: 3,
      username: 'alice',
      avatar: 'https://i.pravatar.cc/150?img=3',
      lastMessage: 'See you tomorrow!',
      timestamp: '1d',
      unread: 1,
    },
  ])

  const [messages] = useState([
    { id: 1, text: 'Hey! How are you?', sender: 'johndoe', timestamp: '2h ago' },
    { id: 2, text: 'I\'m doing great, thanks!', sender: 'me', timestamp: '2h ago' },
    { id: 3, text: 'That\'s awesome!', sender: 'johndoe', timestamp: '1h ago' },
  ])

  const handleSend = (e) => {
    e.preventDefault()
    if (message.trim()) {
      // Handle send message
      setMessage('')
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-2 md:px-4 py-4 md:py-8 lg:py-12 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden h-[calc(100vh-10rem)] md:h-[calc(100vh-8rem)] flex flex-col transition-colors duration-300">
        <div className="flex border-b border-gray-200 dark:border-gray-700 h-full">
          {/* Chat List */}
          <div className="w-full md:w-96 border-r border-gray-200 dark:border-gray-700 flex flex-col">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <BackButton className="md:hidden" />
                <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Messages</h1>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 focus:border-transparent transition-colors duration-300 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {chats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => setSelectedChat(chat)}
                  className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200 border-b border-gray-100 dark:border-gray-800 ${selectedChat?.id === chat.id ? 'bg-gray-50 dark:bg-gray-700/50' : ''
                    }`}
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-0.5 flex-shrink-0">
                    <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 p-0.5">
                      <img
                        src={chat.avatar}
                        alt={chat.username}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-sm text-gray-900 dark:text-gray-100 truncate">{chat.username}</p>
                      <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">{chat.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{chat.lastMessage}</p>
                  </div>
                  {chat.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs text-white font-semibold">{chat.unread}</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Window */}
          <div className="flex-1 flex flex-col hidden md:flex">
            {selectedChat ? (
              <>
                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-0.5">
                      <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 p-0.5">
                        <img
                          src={selectedChat.avatar}
                          alt={selectedChat.username}
                          className="w-full h-full rounded-full object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <h2 className="font-semibold text-gray-900 dark:text-gray-100">{selectedChat.username}</h2>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Active now</p>
                    </div>
                  </div>
                  <button className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800">
                    <MoreVertical className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs md:max-w-md px-4 py-2 rounded-2xl ${msg.sender === 'me'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                          }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'}`}>
                          {msg.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleSend} className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Message..."
                      className="flex-1 px-4 py-2 bg-transparent border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800 focus:border-transparent text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 transition-colors duration-300"
                    />
                    <button
                      type="submit"
                      className="p-2 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition-colors duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-gray-500 dark:text-gray-400">Select a conversation to start messaging</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Messages

