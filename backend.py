import os
from datetime import datetime, timedelta
from typing import Optional, List
from fastapi import FastAPI, HTTPException, Depends, status, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr, Field
from passlib.context import CryptContext
from jose import JWTError, jwt
from pymongo import MongoClient
from bson import ObjectId

MONGO_URL = os.getenv("MONGO_URL", "mongodb+srv://nishant5443chl100:VYu4IJD49DqwYaCd@cluster0.jp7xlnl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
SECRET_KEY = os.getenv("SECRET_KEY", "supersecretkey")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

client = MongoClient(MONGO_URL)
db = client["bhasha_sangam"]
users_collection = db["users"]
progress_collection = db["progress"]

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

class UserIn(BaseModel):
    username: str = Field(...)
    email: EmailStr
    password: str

class UserOut(BaseModel):
    id: str
    username: str
    email: EmailStr
    created_at: datetime = None

class Token(BaseModel):
    access_token: str
    token_type: str

class ProgressIn(BaseModel):
    lesson: str
    score: int

class ProgressOut(BaseModel):
    id: str
    user_id: str
    lesson: str
    score: int
    timestamp: datetime

def get_password_hash(password):
    return pwd_context.hash(password)

def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    expire = datetime.utcnow() + (expires_delta or timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_user_by_username(username: str):
    return users_collection.find_one({"username": username})

def get_user_by_email(email: str):
    return users_collection.find_one({"email": email})

def get_user(user_id: str):
    return users_collection.find_one({"_id": ObjectId(user_id)})

def authenticate_user(username: str, password: str):
    user = get_user_by_username(username)
    if user and verify_password(password, user["hashed_password"]):
        return user
    return None

def get_current_user(token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    user = get_user_by_username(username)
    if user is None:
        raise credentials_exception
    user["id"] = str(user["_id"])
    return user

app = FastAPI()

ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "*").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "LangLearn API (Mongo) is running!", "status": "healthy"}

@app.post("/api/auth/register", response_model=UserOut)
def register(user: UserIn):
    if get_user_by_username(user.username) or get_user_by_email(user.email):
        raise HTTPException(status_code=400, detail="Username or email already registered")
    hashed_password = get_password_hash(user.password)
    from datetime import datetime
    created_at = datetime.utcnow()
    user_doc = {"username": user.username, "email": user.email, "hashed_password": hashed_password, "created_at": created_at}
    result = users_collection.insert_one(user_doc)
    return UserOut(id=str(result.inserted_id), username=user.username, email=user.email, created_at=created_at)

@app.post("/api/auth/login", response_model=Token)
def login(form_data: OAuth2PasswordRequestForm = Depends()):
    user = authenticate_user(form_data.username, form_data.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    access_token = create_access_token(data={"sub": user["username"]})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/auth/me")
def me(current_user: dict = Depends(get_current_user)):
    return {
        "id": str(current_user["_id"]),
        "username": current_user["username"],
        "email": current_user["email"],
        "created_at": current_user.get("created_at")
    }

@app.get("/api/progress", response_model=List[ProgressOut])
def get_progress(current_user: dict = Depends(get_current_user)):
    progress_cursor = progress_collection.find({"user_id": current_user["id"]})
    return [ProgressOut(
        id=str(p["_id"]),
        user_id=p["user_id"],
        lesson=p["lesson"],
        score=p["score"],
        timestamp=p["timestamp"]
    ) for p in progress_cursor]

@app.post("/api/progress", response_model=ProgressOut)
def add_progress(progress: ProgressIn, current_user: dict = Depends(get_current_user)):
    progress_doc = {
        "user_id": current_user["id"],
        "lesson": progress.lesson,
        "score": progress.score,
        "timestamp": datetime.utcnow()
    }
    result = progress_collection.insert_one(progress_doc)
    progress_doc["_id"] = result.inserted_id
    return ProgressOut(
        id=str(progress_doc["_id"]),
        user_id=progress_doc["user_id"],
        lesson=progress_doc["lesson"],
        score=progress_doc["score"],
        timestamp=progress_doc["timestamp"]
    )
