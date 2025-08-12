'use client'

import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function AnalyticsPage() {
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Link
                href="/coach/dashboard"
                className="text-blue-600 hover:text-blue-500"
              >
                ← Back to Dashboard
              </Link>
              <h1 className="text-2xl font-bold text-gray-900">
                Analytics Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {user?.email}</span>
              <button
                onClick={handleLogout}
                className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Analytics & Insights
          </h2>
          <p className="text-gray-600 mb-8">
            This feature is coming soon! You'll be able to view detailed performance analytics here.
          </p>
          
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Analytics Features Coming Soon:</h3>
            <ul className="text-left text-gray-600 space-y-2">
              <li>• Performance trends and charts</li>
              <li>• Athlete comparison tools</li>
              <li>• Team statistics overview</li>
              <li>• Match type analysis (training vs tournament)</li>
              <li>• Individual athlete performance insights</li>
              <li>• Progress tracking over time</li>
            </ul>
          </div>
          
          <Link
            href="/coach/athletes"
            className="inline-block mt-8 bg-gray-900 text-white px-6 py-2 rounded-md hover:bg-gray-800"
          >
            Manage Athletes Instead
          </Link>
        </div>
      </main>
    </div>
  )
}
