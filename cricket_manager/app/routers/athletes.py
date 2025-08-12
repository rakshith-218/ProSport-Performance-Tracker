from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app import models, schemas
from app.dependencies import get_current_coach, get_db
from app.utils import auth as auth_utils

router = APIRouter(
    prefix="/athletes",
    tags=["Athletes"]
)

@router.post("/", response_model=schemas.AthleteOut)
def create_athlete(
    athlete: schemas.AthleteCreate,
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    # Check if email already exists
    existing = db.query(models.Athlete).filter(models.Athlete.email == athlete.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth_utils.hash_password(athlete.password)
    db_athlete = models.Athlete(
        name=athlete.name,
        age=athlete.age,
        role=athlete.role,
        email=athlete.email,
        hashed_password=hashed_password,
        coach_id=current_coach.id
    )
    db.add(db_athlete)
    db.commit()
    db.refresh(db_athlete)
    return db_athlete

@router.get("/", response_model=List[schemas.AthleteOut])
def get_athletes(
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    return db.query(models.Athlete).filter(models.Athlete.coach_id == current_coach.id).all()

@router.get("/{athlete_id}", response_model=schemas.AthleteOut)
def get_athlete(
    athlete_id: int,
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    athlete = db.query(models.Athlete).filter(
        models.Athlete.id == athlete_id,
        models.Athlete.coach_id == current_coach.id
    ).first()
    if not athlete:
        raise HTTPException(status_code=404, detail="Athlete not found")
    return athlete

@router.put("/{athlete_id}", response_model=schemas.AthleteOut)
def update_athlete(
    athlete_id: int,
    athlete_data: schemas.AthleteUpdate,
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    athlete = db.query(models.Athlete).filter(
        models.Athlete.id == athlete_id,
        models.Athlete.coach_id == current_coach.id
    ).first()
    if not athlete:
        raise HTTPException(status_code=404, detail="Athlete not found")

    for key, value in athlete_data.dict(exclude_unset=True).items():
        setattr(athlete, key, value)

    db.commit()
    db.refresh(athlete)
    return athlete

@router.delete("/{athlete_id}")
def delete_athlete(
    athlete_id: int,
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    athlete = db.query(models.Athlete).filter(
        models.Athlete.id == athlete_id,
        models.Athlete.coach_id == current_coach.id
    ).first()
    if not athlete:
        raise HTTPException(status_code=404, detail="Athlete not found")

    db.delete(athlete)
    db.commit()
    return {"detail": "Athlete deleted successfully"}

# Coach can assign different coach to athlete
@router.put("/assign-coach/{athlete_id}")
def assign_coach(
    athlete_id: int, 
    coach_id: int, 
    db: Session = Depends(get_db),
    current_coach: models.Coach = Depends(get_current_coach)
):
    athlete = db.query(models.Athlete).filter(
        models.Athlete.id == athlete_id,
        models.Athlete.coach_id == current_coach.id
    ).first()
    if not athlete:
        raise HTTPException(status_code=404, detail="Athlete not found")

    new_coach = db.query(models.Coach).filter(models.Coach.id == coach_id).first()
    if not new_coach:
        raise HTTPException(status_code=404, detail="New coach not found")

    athlete.coach_id = coach_id
    db.commit()
    db.refresh(athlete)

    return {
        "message": f"Coach with ID {coach_id} assigned to athlete {athlete_id}",
        "athlete": {
            "id": athlete.id,
            "name": athlete.name,
            "coach_id": athlete.coach_id
        }
    }
