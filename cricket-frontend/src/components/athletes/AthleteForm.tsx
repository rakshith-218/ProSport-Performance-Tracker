'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { athleteService } from '@/lib/api-services'
import type { Athlete, AthleteCreate, AthleteUpdate, CricketRole } from '@/types/athlete'

interface AthleteFormProps {
  athlete?: Athlete | null
  onSuccess: () => void
  onCancel: () => void
}

export default function AthleteForm({ athlete, onSuccess, onCancel }: AthleteFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const isEditing = !!athlete

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<AthleteCreate>({
    defaultValues: athlete ? {
      name: athlete.name,
      age: athlete.age,
      role: athlete.role as CricketRole,
      email: athlete.email,
      password: '', // Don't prefill password for editing
    } : undefined,
  })

  const password = watch('password')

  useEffect(() => {
    if (athlete) {
      reset({
        name: athlete.name,
        age: athlete.age,
        role: athlete.role as CricketRole,
        email: athlete.email,
        password: '',
      })
    }
  }, [athlete, reset])

  const onSubmit = async (data: AthleteCreate) => {
    setIsLoading(true)
    setError('')

    try {
      if (isEditing && athlete) {
        // Update existing athlete
        const updateData: AthleteUpdate = {
          name: data.name,
          age: data.age,
          role: data.role,
        }
        await athleteService.update(athlete.id, updateData)
      } else {
        // Create new athlete
        await athleteService.create(data)
      }
      
      onSuccess()
    } catch (err: any) {
      setError(err.response?.data?.detail || `Failed to ${isEditing ? 'update' : 'create'} athlete`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">
          {isEditing ? 'Edit Athlete' : 'Add New Athlete'}
        </h3>
        <p className="text-gray-600">
          {isEditing ? 'Update athlete information' : 'Add a new athlete to your team'}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            {...register('name', {
              required: 'Name is required',
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters',
              },
            })}
            type="text"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter athlete's full name"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: 'Please enter a valid email',
              },
            })}
            type="email"
            disabled={isEditing} // Don't allow email changes when editing
            className={`mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              isEditing ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            placeholder="Enter athlete's email"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
          {isEditing && (
            <p className="mt-1 text-xs text-gray-500">Email cannot be changed when editing</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-700">
              Age
            </label>
            <input
              {...register('age', {
                required: 'Age is required',
                min: {
                  value: 16,
                  message: 'Must be at least 16 years old',
                },
                max: {
                  value: 50,
                  message: 'Must be under 50 years old',
                },
              })}
              type="number"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Age"
            />
            {errors.age && (
              <p className="mt-1 text-sm text-red-600">{errors.age.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-gray-700">
              Role
            </label>
            <select
              {...register('role', {
                required: 'Role is required',
              })}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Role</option>
              <option value="batsman">Batsman</option>
              <option value="bowler">Bowler</option>
              <option value="all-rounder">All-Rounder</option>
              <option value="wicket-keeper">Wicket Keeper</option>
            </select>
            {errors.role && (
              <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>
            )}
          </div>
        </div>

        {!isEditing && (
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              type="password"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter password for athlete"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
            )}
          </div>
        )}

        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md p-3">
            {error}
          </div>
        )}

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading 
              ? (isEditing ? 'Updating...' : 'Creating...') 
              : (isEditing ? 'Update Athlete' : 'Create Athlete')
            }
          </button>
        </div>
      </form>
    </div>
  )
}
