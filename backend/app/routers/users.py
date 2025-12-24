from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from ..core.database import get_db
from ..schemas import user_schema as schemas
from ..crud import user_crud as crud

# --- DÒNG QUAN TRỌNG NHẤT ---
# Bạn phải có biến 'router' được định nghĩa ở đây
router = APIRouter(
    prefix="/hocvien",
    tags=["Hoc Vien (Student)"]
)
# -----------------------------

# API: Lấy danh sách (GET /hocvien/)
@router.get("/", response_model=List[schemas.HocVien])
def read_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    users = crud.get_hocviens(db, skip=skip, limit=limit)
    return users

# API: Thêm mới (POST /hocvien/)
@router.post("/", response_model=schemas.HocVien)
def create_user(hocvien: schemas.HocVienCreate, db: Session = Depends(get_db)):
    return crud.create_hocvien(db=db, hocvien=hocvien)