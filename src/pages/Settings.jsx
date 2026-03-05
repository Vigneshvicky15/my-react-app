import React, { useState } from 'react'
import BackButton from '../components/BackButton'
import { Shield, Lock, Bell, Eye, HelpCircle, Info, Moon, Sun } from 'lucide-react'

const Settings = () => {
    const isDarkMode = document.documentElement.classList.contains('dark')

    const settingsGroups = [
        {
            title: "How you use Instagram",
            items: [
                { icon: Shield, title: "Account Privacy", desc: "Public", onClick: () => alert('Mock Privacy Settings') },
                { icon: Eye, title: "Close Friends", desc: "0 people" },
                { icon: Lock, title: "Blocked", desc: "0 people" },
            ]
        },
        {
            title: "Who can see your content",
            items: [
                { icon: Lock, title: "Account privacy", desc: "Public" },
                { icon: Eye, title: "Hide story and live", desc: "" }
            ]
        },
        {
            title: "How others can interact with you",
            items: [
                { icon: MessageCircle => MessageCircle, title: "Messages and story replies", desc: "" },
                { icon: Bell, title: "Tags and mentions", desc: "" },
                { icon: HelpCircle, title: "Comments", desc: "" }
            ]
        },
        {
            title: "More info and support",
            items: [
                { icon: Info, title: "Help", desc: "" },
                { icon: User => User, title: "Account Status", desc: "" }
            ]
        }
    ]

    return (
        <div className="max-w-4xl mx-auto px-4 py-8 mb-16 transition-colors duration-300">
            <div className="flex items-center gap-3 mb-8">
                <BackButton className="md:hidden" />
                <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Settings</h1>
            </div>

            <div className="space-y-8">
                {settingsGroups.map((group, index) => (
                    <div key={index} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden shadow-sm transition-colors duration-300">
                        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
                            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{group.title}</h2>
                        </div>
                        <div className="divide-y divide-gray-100 dark:divide-gray-700">
                            {group.items.map((item, itemIdx) => {
                                const Icon = item.icon
                                return (
                                    <button
                                        key={itemIdx}
                                        onClick={item.onClick}
                                        className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-left"
                                    >
                                        <div className="flex items-center gap-4">
                                            {typeof Icon !== 'function' ? <Icon className="w-6 h-6 text-gray-700 dark:text-gray-300" /> : <Shield className="w-6 h-6 text-gray-700 dark:text-gray-300" />}
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-gray-100">{item.title}</p>
                                                {item.desc && <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>}
                                            </div>
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                © 2026 instagram clone from vky
            </div>
        </div>
    )
}

export default Settings
