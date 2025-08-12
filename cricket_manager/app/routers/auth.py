from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm
from app import models, schemas
from app.database import get_db
from app.utils import auth as auth_utils

router = APIRouter(prefix="/auth", tags=["Auth"])

# Existing coach registration
@router.post("/register", response_model=schemas.CoachOut)
def register_coach(coach: schemas.CoachCreate, db: Session = Depends(get_db)):
    existing = db.query(models.Coach).filter(models.Coach.email == coach.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_pw = auth_utils.hash_password(coach.password)
    new_coach = models.Coach(email=coach.email, hashed_password=hashed_pw)
    db.add(new_coach)
    db.commit()
    db.refresh(new_coach)
    return new_coach

# UNIFIED LOGIN - handles both coaches and athletes
@router.post("/login")
def unified_login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    # Try to find user as coach first
    coach = db.query(models.Coach).filter(models.Coach.email == form_data.username).first()
    if coach and auth_utils.verify_password(form_data.password, coach.hashed_password):
        token = auth_utils.create_access_token({"sub": coach.email, "role": "coach"})
        return {"access_token": token, "token_type": "bearer", "user_type": "coach"}
    
    # Try to find user as athlete
    athlete = db.query(models.Athlete).filter(models.Athlete.email == form_data.username).first()
    if athlete and auth_utils.verify_password(form_data.password, athlete.hashed_password):
        token = auth_utils.create_access_token({"sub": athlete.email, "role": "athlete"})
        return {"access_token": token, "token_type": "bearer", "user_type": "athlete"}
    
    # Neither coach nor athlete found
    raise HTTPException(status_code=401, detail="Invalid email or password")

# Existing coach "me" endpoint
from app.dependencies import get_current_coach

@router.get("/me", response_model=schemas.CoachOut)
def read_logged_in_coach(current_user = Depends(get_current_coach)):
    return current_user
