'use client'

import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

export default function CoachDashboard() {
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
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Coach Dashboard</h2>
          <p className="text-gray-600">Manage your cricket team and track athlete performance</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Athletes</h3>
            <p className="text-gray-600 mb-4">Add, edit, or remove athletes from your team</p>
            <Link
              href="/coach/athletes"
              className="inline-block bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800"
            >
              View Athletes
            </Link>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance Logs</h3>
            <p className="text-gray-600 mb-4">Record and view athlete performance data</p>
            <Link
              href="/coach/performance"
              className="inline-block bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800"
            >
              Manage Performance
            </Link>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Analytics</h3>
            <p className="text-gray-600 mb-4">View detailed performance analytics and insights</p>
            <Link
              href="/coach/analytics"
              className="inline-block bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800"
            >
              View Analytics
            </Link>
          </div>
        </div>

        {/* Statistics Overview */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Team Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-gray-600">Total Athletes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-gray-600">Performance Logs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-gray-600">Training Sessions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-gray-600">Tournaments</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
