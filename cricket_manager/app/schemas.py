from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import date

# -------------------------------
# COACH SCHEMAS
# -------------------------------

class CoachCreate(BaseModel):
    email: EmailStr
    password: str

class CoachOut(BaseModel):
    id: int
    email: EmailStr

    class Config:
        from_attributes = True

# -------------------------------
# ATHLETE SCHEMAS  
# -------------------------------

class AthleteBase(BaseModel):
    name: str
    age: int
    role: str

class AthleteCreate(AthleteBase):
    email: EmailStr
    password: str

class AthleteOut(AthleteBase):
    id: int
    email: EmailStr
    coach_id: int | None = None

    class Config:
        from_attributes = True

class AthleteUpdate(BaseModel):
    name: str | None = None
    age: int | None = None
    role: str | None = None

class AthleteCreateWithCreds(AthleteBase):
    email: EmailStr
    password: str

# -------------------------------
# PERFORMANCE SCHEMAS
# -------------------------------

class PerformanceLogCreate(BaseModel):
    athlete_id: int
    match_type: str
    date: date
    runs_scored: int | None = None
    wickets_taken: int | None = None
    catches: int | None = None
    notes: str | None = None

class PerformanceLogOut(PerformanceLogCreate):
    id: int
    coach_id: int

    class Config:
        from_attributes = True

# -------------------------------
# ANALYTICS SCHEMAS
# -------------------------------

class AthleteStats(BaseModel):
    athlete_id: int
    athlete_name: str
    total_matches: int
    avg_runs: float
    avg_wickets: float
    avg_catches: float
    total_runs: int
    total_wickets: int
    total_catches: int
    best_performance_date: date | None

class CoachDashboard(BaseModel):
    coach_id: int
    coach_email: str
    total_athletes: int
    total_performance_logs: int
    top_performers: List[AthleteStats]
    team_averages: dict

class PerformanceTrend(BaseModel):
    date: date
    runs_scored: int | None
    wickets_taken: int | None
    catches: int | None
    match_type: str

class ComparisonData(BaseModel):
    athlete_name: str
    avg_runs: float
    avg_wickets: float
    avg_catches: float
    role: str
