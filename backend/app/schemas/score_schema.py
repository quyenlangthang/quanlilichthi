from pydantic import BaseModel
from typing import Optional
# Import schema con để lồng dữ liệu (Nested)
from .user_schema import HocVien 
from .exam_schema import LichThi 

class ScoreBase(BaseModel):
    MaHV: int
    MaThi: int
    DiemSo: float
    GhiChu: Optional[str] = None

class ScoreCreate(ScoreBase):
    pass

class Score(ScoreBase):
    MaKQ: int
    hoc_vien: Optional[HocVien] = None # Để hiển thị tên SV
    lich_thi: Optional[LichThi] = None # Để hiển thị tên Môn

    class Config:
        from_attributes = True