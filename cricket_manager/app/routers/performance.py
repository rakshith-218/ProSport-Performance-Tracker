from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app import models, schemas
from app.database import get_db
from app.dependencies import get_current_coach, get_current_athlete, get_current_user

router = APIRouter(
    prefix="/performance",
    tags=["Performance"]
)

@router.post("/", response_model=schemas.PerformanceLogOut)
def create_performance_log(
    performance: schemas.PerformanceLogCreate,
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    # Verify athlete belongs to current coach
    athlete = db.query(models.Athlete).filter(
        models.Athlete.id == performance.athlete_id,
        models.Athlete.coach_id == current_coach.id
    ).first()
    if not athlete:
        raise HTTPException(status_code=404, detail="Athlete not found or not assigned to you")

    log = models.PerformanceLog(
        **performance.dict(),
        coach_id=current_coach.id
    )
    db.add(log)
    db.commit()
    db.refresh(log)
    return log

@router.get("/", response_model=List[schemas.PerformanceLogOut])
def get_performance_logs(
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    # Only return logs for coach's athletes
    logs = db.query(models.PerformanceLog).filter(
        models.PerformanceLog.coach_id == current_coach.id
    ).all()
    return logs

@router.get("/athlete/{athlete_id}", response_model=List[schemas.PerformanceLogOut])
def get_logs_for_athlete(
    athlete_id: int, 
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    # Verify athlete belongs to coach
    athlete = db.query(models.Athlete).filter(
        models.Athlete.id == athlete_id,
        models.Athlete.coach_id == current_coach.id
    ).first()
    if not athlete:
        raise HTTPException(status_code=404, detail="Athlete not found or not assigned to you")
    
    logs = db.query(models.PerformanceLog).filter(
        models.PerformanceLog.athlete_id == athlete_id
    ).all()
    return logs

# Athlete can view their own performance
@router.get("/my-performance", response_model=List[schemas.PerformanceLogOut])
def get_my_performance(
    db: Session = Depends(get_db),
    current_athlete: models.Athlete = Depends(get_current_athlete)
):
    logs = db.query(models.PerformanceLog).filter(
        models.PerformanceLog.athlete_id == current_athlete.id
    ).all()
    return logs
