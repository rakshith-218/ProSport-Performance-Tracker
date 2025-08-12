export interface Athlete {
  id: number
  name: string
  age: number
  role: string
  email: string
  coach_id?: number
}

export interface AthleteCreate {
  name: string
  age: number
  role: string
  email: string
  password: string
}

export interface AthleteUpdate {
  name?: string
  age?: number
  role?: string
}

export const CRICKET_ROLES = [
  'batsman',
  'bowler', 
  'all-rounder',
  'wicket-keeper'
] as const

export type CricketRole = typeof CRICKET_ROLES[number]
