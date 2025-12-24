from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..core.database import get_db
from ..schemas import exam_schema as schemas
from ..crud import exam_crud as crud

router = APIRouter(
    tags=["Quan Ly Thi (Exam Management)"]
)

# API lấy danh sách học phần
@router.get("/hocphan/", response_model=List[schemas.HocPhan])
def read_hocphans(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_hocphans(db, skip=skip, limit=limit)

# API tạo học phần
@router.post("/hocphan/", response_model=schemas.HocPhan)
def create_hocphan(hocphan: schemas.HocPhanCreate, db: Session = Depends(get_db)):
    return crud.create_hocphan(db=db, hocphan=hocphan)

# --- API CHO LỊCH THI ---
@router.get("/lichthi/", response_model=List[schemas.LichThi])
def read_lichthis(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_lichthis(db, skip=skip, limit=limit)

@router.post("/lichthi/", response_model=schemas.LichThi)
def create_lichthi(lichthi: schemas.LichThiCreate, db: Session = Depends(get_db)):
    return crud.create_lichthi(db=db, lichthi=lichthi)