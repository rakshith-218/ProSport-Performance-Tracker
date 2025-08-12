from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from typing import List, Dict
from datetime import date, timedelta
from app import models, schemas
from app.database import get_db
from app.dependencies import get_current_coach, get_current_athlete

router = APIRouter(
    prefix="/analytics",
    tags=["Analytics Dashboard"]
)

@router.get("/coach-dashboard", response_model=schemas.CoachDashboard)
def get_coach_dashboard(
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    # Get total athletes
    total_athletes = db.query(models.Athlete).filter(
        models.Athlete.coach_id == current_coach.id
    ).count()
    
    # Get total performance logs
    total_logs = db.query(models.PerformanceLog).filter(
        models.PerformanceLog.coach_id == current_coach.id
    ).count()
    
    # Get top performers
    top_performers = get_athlete_stats_for_coach(db, current_coach.id)[:5]  # Top 5
    
    # Calculate team averages
    team_averages = calculate_team_averages(db, current_coach.id)
    
    return schemas.CoachDashboard(
        coach_id=current_coach.id,
        coach_email=current_coach.email,
        total_athletes=total_athletes,
        total_performance_logs=total_logs,
        top_performers=top_performers,
        team_averages=team_averages
    )

@router.get("/athlete-stats", response_model=List[schemas.AthleteStats])
def get_athlete_statistics(
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    return get_athlete_stats_for_coach(db, current_coach.id)

@router.get("/athlete/{athlete_id}/performance-trend", response_model=List[schemas.PerformanceTrend])
def get_athlete_performance_trend(
    athlete_id: int,
    days: int = 30,
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    # Verify athlete belongs to coach
    athlete = db.query(models.Athlete).filter(
        models.Athlete.id == athlete_id,
        models.Athlete.coach_id == current_coach.id
    ).first()
    if not athlete:
        raise HTTPException(status_code=404, detail="Athlete not found")
    
    # Get performance data for last N days
    start_date = date.today() - timedelta(days=days)
    logs = db.query(models.PerformanceLog).filter(
        models.PerformanceLog.athlete_id == athlete_id,
        models.PerformanceLog.date >= start_date
    ).order_by(models.PerformanceLog.date).all()
    
    return [
        schemas.PerformanceTrend(
            date=log.date,
            runs_scored=log.runs_scored,
            wickets_taken=log.wickets_taken,
            catches=log.catches,
            match_type=log.match_type
        )
        for log in logs
    ]

@router.get("/comparison", response_model=List[schemas.ComparisonData])
def compare_athletes(
    role: str = None,  # Optional filter by role
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    # Base query for coach's athletes
    query = db.query(models.Athlete).filter(models.Athlete.coach_id == current_coach.id)
    
    # Filter by role if provided
    if role:
        query = query.filter(models.Athlete.role == role)
    
    athletes = query.all()
    comparison_data = []
    
    for athlete in athletes:
        # Calculate averages for each athlete
        stats = db.query(
            func.avg(models.PerformanceLog.runs_scored),
            func.avg(models.PerformanceLog.wickets_taken),
            func.avg(models.PerformanceLog.catches)
        ).filter(models.PerformanceLog.athlete_id == athlete.id).first()
        
        comparison_data.append(
            schemas.ComparisonData(
                athlete_name=athlete.name,
                avg_runs=stats[0] or 0.0,
                avg_wickets=stats[1] or 0.0,
                avg_catches=stats[2] or 0.0,
                role=athlete.role
            )
        )
    
    return comparison_data

@router.get("/match-type-analysis")
def analyze_performance_by_match_type(
    athlete_id: int = None,  # Optional: specific athlete
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    # Build base query
    base_filter = models.PerformanceLog.coach_id == current_coach.id
    
    if athlete_id:
        # Verify athlete belongs to coach
        athlete = db.query(models.Athlete).filter(
            models.Athlete.id == athlete_id,
            models.Athlete.coach_id == current_coach.id
        ).first()
        if not athlete:
            raise HTTPException(status_code=404, detail="Athlete not found")
        
        # ✅ FIXED: Apply both coach and athlete filters
        results = db.query(
            models.PerformanceLog.match_type,
            func.avg(models.PerformanceLog.runs_scored).label('avg_runs'),
            func.avg(models.PerformanceLog.wickets_taken).label('avg_wickets'),
            func.avg(models.PerformanceLog.catches).label('avg_catches'),
            func.count(models.PerformanceLog.id).label('total_matches')
        ).filter(
            base_filter,
            models.PerformanceLog.athlete_id == athlete_id  # NOW includes athlete filter!
        ).group_by(models.PerformanceLog.match_type).all()
    else:
        # Team-wide analysis (all athletes)
        results = db.query(
            models.PerformanceLog.match_type,
            func.avg(models.PerformanceLog.runs_scored).label('avg_runs'),
            func.avg(models.PerformanceLog.wickets_taken).label('avg_wickets'),
            func.avg(models.PerformanceLog.catches).label('avg_catches'),
            func.count(models.PerformanceLog.id).label('total_matches')
        ).filter(base_filter).group_by(models.PerformanceLog.match_type).all()
    
    return {
        match_type: {
            "avg_runs": avg_runs or 0,
            "avg_wickets": avg_wickets or 0,
            "avg_catches": avg_catches or 0,
            "total_matches": total_matches
        }
        for match_type, avg_runs, avg_wickets, avg_catches, total_matches in results
    }

# Athlete can view their own analytics
@router.get("/my-stats", response_model=schemas.AthleteStats)
def get_my_statistics(
    db: Session = Depends(get_db),
    current_athlete: models.Athlete = Depends(get_current_athlete)
):
    return calculate_athlete_stats(db, current_athlete.id, current_athlete.name)

# Helper Functions
def get_athlete_stats_for_coach(db: Session, coach_id: int) -> List[schemas.AthleteStats]:
    athletes = db.query(models.Athlete).filter(models.Athlete.coach_id == coach_id).all()
    stats = []
    
    for athlete in athletes:
        athlete_stats = calculate_athlete_stats(db, athlete.id, athlete.name)
        stats.append(athlete_stats)
    
    # Sort by average runs (you can change this logic)
    return sorted(stats, key=lambda x: x.avg_runs, reverse=True)

def calculate_athlete_stats(db: Session, athlete_id: int, athlete_name: str) -> schemas.AthleteStats:
    logs = db.query(models.PerformanceLog).filter(
        models.PerformanceLog.athlete_id == athlete_id
    ).all()
    
    if not logs:
        return schemas.AthleteStats(
            athlete_id=athlete_id,
            athlete_name=athlete_name,
            total_matches=0,
            avg_runs=0.0,
            avg_wickets=0.0,
            avg_catches=0.0,
            total_runs=0,
            total_wickets=0,
            total_catches=0,
            best_performance_date=None
        )
    
    total_runs = sum(log.runs_scored or 0 for log in logs)
    total_wickets = sum(log.wickets_taken or 0 for log in logs)
    total_catches = sum(log.catches or 0 for log in logs)
    
    return schemas.AthleteStats(
        athlete_id=athlete_id,
        athlete_name=athlete_name,
        total_matches=len(logs),
        avg_runs=total_runs / len(logs),
        avg_wickets=total_wickets / len(logs),
        avg_catches=total_catches / len(logs),
        total_runs=total_runs,
        total_wickets=total_wickets,
        total_catches=total_catches,
        best_performance_date=max(logs, key=lambda x: (x.runs_scored or 0)).date if logs else None
    )

def calculate_team_averages(db: Session, coach_id: int) -> Dict:
    logs = db.query(models.PerformanceLog).filter(
        models.PerformanceLog.coach_id == coach_id
    ).all()
    
    if not logs:
        return {"avg_runs": 0, "avg_wickets": 0, "avg_catches": 0}
    
    total_runs = sum(log.runs_scored or 0 for log in logs)
    total_wickets = sum(log.wickets_taken or 0 for log in logs)
    total_catches = sum(log.catches or 0 for log in logs)
    
    return {
        "avg_runs": total_runs / len(logs),
        "avg_wickets": total_wickets / len(logs),  
        "avg_catches": total_catches / len(logs),
        "total_matches": len(logs)
    }
