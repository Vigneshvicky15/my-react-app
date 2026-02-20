import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const BackButton = ({ className = '' }) => {
  const navigate = useNavigate()

  return (
    <button
      onClick={() => navigate(-1)}
      className={`p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 ease-in-out hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${className}`}
      aria-label="Go back"
    >
      <ArrowLeft className="w-6 h-6 text-gray-700" />
    </button>
  )
}

export default BackButton



