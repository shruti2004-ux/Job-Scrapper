from fastapi import APIRouter
from app.core.database import engine, Base

router = APIRouter(tags=["Health"])

@router.get("/health")
def health_check():
    return {"status": "healthy", "service": "Job Scraper API"}

@router.get("/")
def root():
    return {"message": "Job Scraper Platform API", "version": "1.0.0"}

