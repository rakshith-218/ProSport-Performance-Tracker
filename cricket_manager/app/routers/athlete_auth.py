from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app import models, schemas
from app.database import get_db
from app.utils import auth as auth_utils
from app.dependencies import get_current_athlete

router = APIRouter(
    prefix="/athlete",
    tags=["Athlete Auth"]
)

# Keep athlete registration
@router.post("/register", response_model=schemas.AthleteOut)
def register_athlete(athlete: schemas.AthleteCreateWithCreds, db: Session = Depends(get_db)):
    existing = db.query(models.Athlete).filter(models.Athlete.email == athlete.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth_utils.hash_password(athlete.password)
    new_athlete = models.Athlete(
        name=athlete.name,
        age=athlete.age,
        role=athlete.role,
        email=athlete.email,
        hashed_password=hashed_password,
    )
    db.add(new_athlete)
    db.commit()
    db.refresh(new_athlete)
    return new_athlete

# Remove the separate athlete login - now handled by unified login

# Keep athlete "me" endpoint
@router.get("/me", response_model=schemas.AthleteOut)
def get_current_athlete_info(current_athlete: models.Athlete = Depends(get_current_athlete)):
    return current_athlete
