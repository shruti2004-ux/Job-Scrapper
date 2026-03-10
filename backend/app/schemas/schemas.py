from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

# Auth schemas
class UserCreate(BaseModel):
    email: EmailStr
    username: str
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
    user: "UserResponse"

class UserResponse(BaseModel):
    id: int
    email: str
    username: str
    full_name: Optional[str] = None
    profile_image: Optional[str] = None
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Job schemas
class JobBase(BaseModel):
    title: str
    company: str
    location: Optional[str] = None
    platform: str
    job_link: str
    description: Optional[str] = None
    salary: Optional[str] = None
    experience: Optional[str] = None

class JobCreate(JobBase):
    keyword: Optional[str] = None
    search_location: Optional[str] = None

class JobResponse(JobBase):
    id: int
    scraped_at: datetime
    keyword: Optional[str] = None
    search_location: Optional[str] = None

    class Config:
        from_attributes = True

# Application schemas
class ApplicationCreate(BaseModel):
    job_id: int
    status: str = "Applied"
    notes: Optional[str] = None

class ApplicationUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None

class ApplicationResponse(BaseModel):
    id: int
    user_id: int
    job_id: int
    status: str
    applied_at: datetime
    notes: Optional[str] = None
    job: Optional[JobResponse] = None

    class Config:
        from_attributes = True

# Bookmark schemas
class BookmarkCreate(BaseModel):
    job_id: int

class BookmarkResponse(BaseModel):
    id: int
    user_id: int
    job_id: int
    created_at: datetime
    job: Optional[JobResponse] = None

    class Config:
        from_attributes = True

# Resume schemas
class ResumeCreate(BaseModel):
    file_name: str
    file_path: str
    file_size: int

class ResumeResponse(BaseModel):
    id: int
    user_id: int
    file_name: str
    file_path: str
    file_size: int
    created_at: datetime

    class Config:
        from_attributes = True

# Profile update
class ProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    profile_image: Optional[str] = None

# Update Token type
Token.model_rebuild()

