from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy.orm import Session
from app.database import get_db  # Import from database.py
from app import models
from app.config import SECRET_KEY, ALGORITHM

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

# Get current coach
def get_current_coach(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        user_type: str = payload.get("role")
        
        if email is None or user_type != "coach":
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    coach = db.query(models.Coach).filter(models.Coach.email == email).first()
    if coach is None:
        raise credentials_exception
    return coach

# Get current athlete  
def get_current_athlete(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        user_type: str = payload.get("role")
        
        if email is None or user_type != "athlete":
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    athlete = db.query(models.Athlete).filter(models.Athlete.email == email).first()
    if athlete is None:
        raise credentials_exception
    return athlete

# Get current user (coach or athlete)
def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        user_type: str = payload.get("role")
        
        if email is None or user_type not in ["coach", "athlete"]:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    if user_type == "coach":
        user = db.query(models.Coach).filter(models.Coach.email == email).first()
    else:
        user = db.query(models.Athlete).filter(models.Athlete.email == email).first()
    
    if user is None:
        raise credentials_exception
    return user, user_type
