from fastapi import FastAPI
from app.routers import auth, athletes, performance, athlete_auth, analytics  # Added analytics
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Cricket Athlete Management System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development - restrict for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register all routers
app.include_router(auth.router)
app.include_router(athletes.router)
app.include_router(performance.router)
app.include_router(athlete_auth.router)
app.include_router(analytics.router)  # New analytics router

@app.get("/")
def root():
    return {"message": "Welcome to Cricket Athlete Management System with Analytics!"}
