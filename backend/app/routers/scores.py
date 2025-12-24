from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from ..core.database import get_db
from ..schemas import score_schema as schemas
from ..crud import score_crud as crud

router = APIRouter(tags=["Quan Ly Diem (Score Management)"])

@router.get("/diem/", response_model=List[schemas.Score])
def read_scores(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_scores(db, skip=skip, limit=limit)

@router.post("/diem/", response_model=schemas.Score)
def create_score(score: schemas.ScoreCreate, db: Session = Depends(get_db)):
    return crud.create_score(db=db, score=score)