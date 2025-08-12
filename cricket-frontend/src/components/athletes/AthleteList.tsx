'use client'

import { useState, useEffect } from 'react'
import { athleteService } from '@/lib/api-services'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ErrorMessage from '@/components/ui/ErrorMessage'
import type { Athlete } from '@/types/athlete'

interface AthleteListProps {
  onEditAthlete: (athlete: Athlete) => void
  refreshTrigger: number
}

export default function AthleteList({ onEditAthlete, refreshTrigger }: AthleteListProps) {
  const [athletes, setAthletes] = useState<Athlete[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchAthletes()
  }, [refreshTrigger])

  const fetchAthletes = async () => {
    try {
      setLoading(true)
      setError('')
      const data = await athleteService.getAll()
      setAthletes(data)
    } catch (err: any) {
      setError('Failed to fetch athletes')
      console.error('Error fetching athletes:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteAthlete = async (athleteId: number, athleteName: string) => {
    if (!confirm(`Are you sure you want to delete ${athleteName}?`)) {
      return
    }

    try {
      await athleteService.delete(athleteId)
      setAthletes(athletes.filter(athlete => athlete.id !== athleteId))
    } catch (err: any) {
      setError('Failed to delete athlete')
      console.error('Error deleting athlete:', err)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={fetchAthletes} />
  }

  if (athletes.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No athletes found. Add your first athlete to get started.</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Your Athletes ({athletes.length})
        </h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Age
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {athletes.map((athlete) => (
              <tr key={athlete.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{athlete.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{athlete.age}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                    {athlete.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{athlete.email}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button
                    onClick={() => onEditAthlete(athlete)}
                    className="text-blue-600 hover:text-blue-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteAthlete(athlete.id, athlete.name)}
                    className="text-red-600 hover:text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
