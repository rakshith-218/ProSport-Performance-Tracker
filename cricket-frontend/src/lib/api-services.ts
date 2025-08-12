import { apiClient } from './api'
import type { Athlete, AthleteCreate, AthleteUpdate } from '@/types/athlete'

// Authentication Services
export const authService = {
  login: async (username: string, password: string) => {
    const formData = new FormData()
    formData.append('username', username)
    formData.append('password', password)
    
    return apiClient.post('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    })
  },
  
  registerCoach: async (email: string, password: string) => {
    return apiClient.post('/auth/register', { email, password })
  },
  
  registerAthlete: async (data: AthleteCreate) => {
    return apiClient.post('/athlete/register', data)
  },
  
  getCurrentUser: async (userType: 'coach' | 'athlete') => {
    const endpoint = userType === 'coach' ? '/auth/me' : '/athlete/me'
    return apiClient.get(endpoint)
  },
}

// Athlete Services
export const athleteService = {
  getAll: async (): Promise<Athlete[]> => {
    const response = await apiClient.get<Athlete[]>('/athletes/')
    return response.data
  },
  
  getById: async (id: number): Promise<Athlete> => {
    const response = await apiClient.get<Athlete>(`/athletes/${id}`)
    return response.data
  },
  
  create: async (athlete: AthleteCreate): Promise<Athlete> => {
    const response = await apiClient.post<Athlete>('/athletes/', athlete)
    return response.data
  },
  
  update: async (id: number, athlete: AthleteUpdate): Promise<Athlete> => {
    const response = await apiClient.put<Athlete>(`/athletes/${id}`, athlete)
    return response.data
  },
  
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/athletes/${id}`)
  },
}

// Performance Services (for future use)
export const performanceService = {
  getAll: async () => {
    const response = await apiClient.get('/performance/')
    return response.data
  },
  
  getByAthlete: async (athleteId: number) => {
    const response = await apiClient.get(`/performance/athlete/${athleteId}`)
    return response.data
  },
  
  create: async (performanceData: any) => {
    const response = await apiClient.post('/performance/', performanceData)
    return response.data
  },
}

// Analytics Services (for future use)
export const analyticsService = {
  getCoachDashboard: async () => {
    const response = await apiClient.get('/analytics/coach-dashboard')
    return response.data
  },
  
  getAthleteStats: async () => {
    const response = await apiClient.get('/analytics/athlete-stats')
    return response.data
  },
  
  getComparison: async (role?: string) => {
    const response = await apiClient.get(`/analytics/comparison${role ? `?role=${role}` : ''}`)
    return response.data
  },
  
  getPerformanceTrend: async (athleteId: number, days: number = 30) => {
    const response = await apiClient.get(`/analytics/athlete/${athleteId}/performance-trend?days=${days}`)
    return response.data
  },
  
  getMatchTypeAnalysis: async (athleteId?: number) => {
    const response = await apiClient.get(`/analytics/match-type-analysis${athleteId ? `?athlete_id=${athleteId}` : ''}`)
    return response.data
  },
}
