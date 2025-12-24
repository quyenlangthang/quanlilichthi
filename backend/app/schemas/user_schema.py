from pydantic import BaseModel
from datetime import date
from typing import Optional

# 1. Schema cơ bản (Dùng chung)
class HocVienBase(BaseModel):
    HoTen: str
    NgaySinh: Optional[date] = None
    Lop: str
    Email: str
    TrangThai: str = "DangHoc"


class HocVienCreate(HocVienBase):
    pass 
# ----------------------------------------

# 3. Schema dùng để HIỂN THỊ (Response trả về cho Frontend)
class HocVien(HocVienBase):
    MaHV: int # Phải có ID khi trả về

    class Config:
        from_attributes = True # Cho phép đọc dữ liệu từ ORM model