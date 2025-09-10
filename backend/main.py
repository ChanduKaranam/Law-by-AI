from fastapi import FastAPI
from pydantic import BaseModel
from typing import Optional
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Add CORS middleware
origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic model for user preferences
class UserPreferences(BaseModel):
    name: Optional[str] = None
    location: Optional[str] = None
    language: str = "English"
    persona: str = "Neutral"
    lawyer_consent: bool = False

# In-memory database
db = {}

@app.get("/")
def read_root():
    return {"message": "Law-by-AI Backend is running"}

@app.post("/preferences/")
def create_preferences(preferences: UserPreferences):
    # For simplicity, we'll use a single user "default"
    db["default_user"] = preferences.dict()
    return {"message": "Preferences saved successfully", "preferences": db["default_user"]}

@app.get("/preferences/")
def read_preferences():
    # For simplicity, we'll use a single user "default"
    preferences = db.get("default_user")
    if not preferences:
        return {"message": "No preferences found"}
    return preferences
