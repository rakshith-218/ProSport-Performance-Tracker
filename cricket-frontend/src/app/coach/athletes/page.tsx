'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'
import AthleteList from '@/components/athletes/AthleteList'
import AthleteForm from '@/components/athletes/AthleteForm'
import type { Athlete } from '@/types/athlete'

export default function AthletesPage() {
  const { user, logout } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [editingAthlete, setEditingAthlete] = useState<Athlete | null>(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  const handleAddAthlete = () => {
    setEditingAthlete(null)
    setShowForm(true)
  }

  const handleEditAthlete = (athlete: Athlete) => {
    setEditingAthlete(athlete)
    setShowForm(true)
  }

  const handleFormSuccess = () => {
    setShowForm(false)
    setEditingAthlete(null)
    setRefreshTrigger(prev => prev + 1) // Trigger list refresh
  }

  const handleFormCancel = () => {
    setShowForm(false)
    setEditingAthlete(null)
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
                Athlete Management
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
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Manage Your Athletes</h2>
              <p className="text-gray-600">Add, edit, and manage your cricket team members</p>
            </div>
            <button
              onClick={handleAddAthlete}
              className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
            >
              Add New Athlete
            </button>
          </div>
        </div>

        {/* Form Section */}
        {showForm && (
          <div className="mb-8">
            <AthleteForm
              athlete={editingAthlete}
              onSuccess={handleFormSuccess}
              onCancel={handleFormCancel}
            />
          </div>
        )}

        {/* Athletes List */}
        <AthleteList
          onEditAthlete={handleEditAthlete}
          refreshTrigger={refreshTrigger}
        />
      </main>
    </div>
  )
}
