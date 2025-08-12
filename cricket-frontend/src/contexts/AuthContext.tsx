'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { apiClient } from '@/lib/api'
import type { User } from '@/types/auth'

interface AuthContextType {
  user: User | null
  userType: 'coach' | 'athlete' | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (token: string, userType: 'coach' | 'athlete') => Promise<void>
  logout: () => void
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [userType, setUserType] = useState<'coach' | 'athlete' | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const isAuthenticated = !!user && !!userType

  // Initialize auth state from localStorage
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('access_token')
      const storedUserType = localStorage.getItem('user_type') as 'coach' | 'athlete' | null

      if (token && storedUserType) {
        try {
          await fetchCurrentUser(storedUserType)
        } catch (error) {
          // Token is invalid, clear it
          localStorage.removeItem('access_token')
          localStorage.removeItem('user_type')
        }
      }
      setIsLoading(false)
    }

    initAuth()
  }, [])

  const fetchCurrentUser = async (type: 'coach' | 'athlete') => {
    try {
      const endpoint = type === 'coach' ? '/auth/me' : '/athlete/me'
      const response = await apiClient.get<User>(endpoint)
      
      setUser(response.data)
      setUserType(type)
    } catch (error) {
      throw error
    }
  }

  const login = async (token: string, userType: 'coach' | 'athlete') => {
    localStorage.setItem('access_token', token)
    localStorage.setItem('user_type', userType)
    
    await fetchCurrentUser(userType)
  }

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('user_type')
    setUser(null)
    setUserType(null)
  }

  const refreshUser = async () => {
    if (userType) {
      await fetchCurrentUser(userType)
    }
  }

  const value: AuthContextType = {
    user,
    userType,
    isLoading,
    isAuthenticated,
    login,
    logout,
    refreshUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Auth guard component for protected routes
export function withAuth<T extends {}>(
  WrappedComponent: React.ComponentType<T>,
  allowedUserTypes?: ('coach' | 'athlete')[]
) {
  return function AuthGuardedComponent(props: T) {
    const { isAuthenticated, isLoading, userType } = useAuth()

    if (isLoading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        </div>
      )
    }

    if (!isAuthenticated) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
      return null
    }

    if (allowedUserTypes && userType && !allowedUserTypes.includes(userType)) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
            <p className="text-gray-600">You don't have permission to access this page.</p>
          </div>
        </div>
      )
    }

    return <WrappedComponent {...props} />
  }
}
