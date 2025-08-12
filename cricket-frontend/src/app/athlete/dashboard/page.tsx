'use client'

import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function AthleteDashboard() {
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
            <h1 className="text-2xl font-bold text-gray-900">
              Cricket Management System
            </h1>
            <div className="flex items-center space-x-4">
              <span className="text-gray-600">Welcome, {user?.name || user?.email}</span>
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Athlete Dashboard</h2>
          <p className="text-gray-600">Track your cricket performance and progress</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">My Performance</h3>
            <p className="text-gray-600 mb-4">View your recent cricket performance data</p>
            <Link
              href="/athlete/performance"
              className="inline-block bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800"
            >
              View Performance
            </Link>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance History</h3>
            <p className="text-gray-600 mb-4">Review your complete performance history</p>
            <Link
              href="/athlete/history"
              className="inline-block bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800"
            >
              View History
            </Link>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Profile</h3>
            <p className="text-gray-600 mb-4">Update your profile and settings</p>
            <Link
              href="/athlete/profile"
              className="inline-block bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800"
            >
              Edit Profile
            </Link>
          </div>
        </div>

        {/* Personal Statistics */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">My Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-gray-600">Total Matches</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-gray-600">Average Runs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-gray-600">Total Wickets</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-gray-600">Total Catches</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
