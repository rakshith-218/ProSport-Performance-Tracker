export interface User {
  id: number;
  email: string;
  name?: string;
  role?: string;
  coach_id?: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user_type?: 'coach' | 'athlete';
}

export interface RegisterCoachRequest {
  email: string;
  password: string;
}

export interface RegisterAthleteRequest {
  name: string;
  age: number;
  role: string;
  email: string;
  password: string;
}
