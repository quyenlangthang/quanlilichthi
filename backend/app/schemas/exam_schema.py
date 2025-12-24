from pydantic import BaseModel
from typing import Optional
from datetime import date

# 1. Schema cơ bản cho Học Phần
class HocPhanBase(BaseModel):
    MaHP: str          # Ví dụ: ET3260
    TenHP: str         # Ví dụ: Kỹ thuật phần mềm ứng dụng
    SoTinChi: int      # Ví dụ: 3
    KhoaPhuTrach: str  # Ví dụ: Điện tử Viễn thông

# 2. Schema để tạo mới
class HocPhanCreate(HocPhanBase):
    pass

# 3. Schema để hiển thị ra
class HocPhan(HocPhanBase):
    class Config:
        from_attributes = True

# ... (Giữ nguyên code phần HocPhan ở trên)


# --- PHẦN MỚI: LỊCH THI ---
class LichThiBase(BaseModel):
    MaHP: str          # Mã học phần (liên kết)
    NgayThi: date
    GioThi: str        # Ví dụ: "07:00"
    PhongThi: str
    DS_GiamThi: Optional[str] = None # Danh sách giám thị

class LichThiCreate(LichThiBase):
    pass

class LichThi(LichThiBase):
    MaThi: int        # ID tự tăng
    hoc_phan: Optional[HocPhan] = None # Để hiển thị thông tin chi tiết môn học kèm theo

    class Config:
        from_attributes = True