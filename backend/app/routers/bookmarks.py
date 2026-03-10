from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.models.models import Bookmark, Job
from app.routers.auth import get_current_user
from app.schemas.schemas import BookmarkCreate, BookmarkResponse

router = APIRouter(prefix="/bookmarks", tags=["Bookmarks"])

@router.post("", response_model=BookmarkResponse)
def create_bookmark(
    bookmark_data: BookmarkCreate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Check if job exists
    job = db.query(Job).filter(Job.id == bookmark_data.job_id).first()
    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found"
        )
    
    # Check if already bookmarked
    existing = db.query(Bookmark).filter(
        Bookmark.user_id == current_user.id,
        Bookmark.job_id == bookmark_data.job_id
    ).first()
    
    if existing:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Job already bookmarked"
        )
    
    # Create bookmark
    bookmark = Bookmark(
        user_id=current_user.id,
        job_id=bookmark_data.job_id
    )
    
    db.add(bookmark)
    db.commit()
    db.refresh(bookmark)
    
    bookmark.job = job
    
    return bookmark

@router.get("", response_model=List[BookmarkResponse])
def get_bookmarks(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    bookmarks = db.query(Bookmark).filter(
        Bookmark.user_id == current_user.id
    ).all()
    
    for bm in bookmarks:
        bm.job = db.query(Job).filter(Job.id == bm.job_id).first()
    
    return bookmarks

@router.delete("/{bookmark_id}")
def delete_bookmark(
    bookmark_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    bookmark = db.query(Bookmark).filter(
        Bookmark.id == bookmark_id,
        Bookmark.user_id == current_user.id
    ).first()
    
    if not bookmark:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Bookmark not found"
        )
    
    db.delete(bookmark)
    db.commit()
    
    return {"message": "Bookmark deleted successfully"}

@router.delete("/job/{job_id}")
def delete_bookmark_by_job(
    job_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    bookmark = db.query(Bookmark).filter(
        Bookmark.user_id == current_user.id,
        Bookmark.job_id == job_id
    ).first()
    
    if not bookmark:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Bookmark not found"
        )
    
    db.delete(bookmark)
    db.commit()
    
    return {"message": "Bookmark deleted successfully"}

