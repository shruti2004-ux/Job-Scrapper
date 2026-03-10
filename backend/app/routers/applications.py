from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.core.database import get_db
from app.models.models import Application, Job
from app.routers.auth import get_current_user
from app.schemas.schemas import ApplicationCreate, ApplicationUpdate, ApplicationResponse

router = APIRouter(prefix="/applications", tags=["Applications"])

@router.post("", response_model=ApplicationResponse)
def create_application(
    app_data: ApplicationCreate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Check if job exists
    job = db.query(Job).filter(Job.id == app_data.job_id).first()
    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found"
        )
    
    # Create application
    application = Application(
        user_id=current_user.id,
        job_id=app_data.job_id,
        status=app_data.status,
        notes=app_data.notes
    )
    
    db.add(application)
    db.commit()
    db.refresh(application)
    
    # Load job relationship
    application.job = job
    
    return application

@router.get("", response_model=List[ApplicationResponse])
def get_applications(
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    applications = db.query(Application).filter(
        Application.user_id == current_user.id
    ).all()
    
    # Load job relationships
    for app in applications:
        app.job = db.query(Job).filter(Job.id == app.job_id).first()
    
    return applications

@router.get("/{application_id}", response_model=ApplicationResponse)
def get_application(
    application_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    application = db.query(Application).filter(
        Application.id == application_id,
        Application.user_id == current_user.id
    ).first()
    
    if not application:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found"
        )
    
    application.job = db.query(Job).filter(Job.id == application.job_id).first()
    
    return application

@router.patch("/{application_id}", response_model=ApplicationResponse)
def update_application(
    application_id: int,
    app_data: ApplicationUpdate,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    application = db.query(Application).filter(
        Application.id == application_id,
        Application.user_id == current_user.id
    ).first()
    
    if not application:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found"
        )
    
    if app_data.status:
        application.status = app_data.status
    if app_data.notes is not None:
        application.notes = app_data.notes
    
    db.commit()
    db.refresh(application)
    
    application.job = db.query(Job).filter(Job.id == application.job_id).first()
    
    return application

@router.delete("/{application_id}")
def delete_application(
    application_id: int,
    current_user = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    application = db.query(Application).filter(
        Application.id == application_id,
        Application.user_id == current_user.id
    ).first()
    
    if not application:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found"
        )
    
    db.delete(application)
    db.commit()
    
    return {"message": "Application deleted successfully"}

