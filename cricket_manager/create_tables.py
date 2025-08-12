from app.database import Base, engine
from app import models
import os

def create_tables():
    print("Creating database tables...")
    try:
        Base.metadata.create_all(bind=engine)
        print("✅ Tables created successfully!")
    except Exception as e:
        print(f"❌ Error creating tables: {e}")
        
if __name__ == "__main__":
    create_tables()
