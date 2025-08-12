from sqlalchemy import Column, Integer, String, ForeignKey, Date, Text
from sqlalchemy.orm import relationship
from app.database import Base


    
class Coach(Base):
    __tablename__ = "coaches"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)

    # Relationship to athletes
    athletes = relationship("Athlete", back_populates="coach")
    performance_logs = relationship("PerformanceLog", back_populates="coach")


class Athlete(Base):
    __tablename__ = "athletes"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)  
    hashed_password = Column(String, nullable=False) 
    age = Column(Integer)
    role = Column(String)  # e.g., batsman, bowler, all-rounder
    coach_id = Column(Integer, ForeignKey("coaches.id"))

    coach = relationship("Coach", back_populates="athletes")
    performance_logs = relationship("PerformanceLog", back_populates="athlete")

class PerformanceLog(Base):
    __tablename__ = "performance_logs"

    id = Column(Integer, primary_key=True, index=True)
    athlete_id = Column(Integer, ForeignKey("athletes.id"))
    coach_id = Column(Integer, ForeignKey("coaches.id"))

    match_type = Column(String)  # e.g., "training", "tournament"
    date = Column(Date)
    runs_scored = Column(Integer, nullable=True)
    wickets_taken = Column(Integer, nullable=True)
    catches = Column(Integer, nullable=True)
    notes = Column(Text, nullable=True)

    athlete = relationship("Athlete", back_populates="performance_logs")
    coach = relationship("Coach", back_populates="performance_logs")
