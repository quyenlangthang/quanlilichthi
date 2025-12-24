from sqlalchemy.orm import Session
from ..models import user as models
from ..schemas import user_schema as schemas

# Hàm lấy danh sách sinh viên
def get_hocviens(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.HocVien).offset(skip).limit(limit).all()

# Hàm tạo mới sinh viên (Đã kiểm tra chặt chẽ đầu vào bằng schema)
def create_hocvien(db: Session, hocvien: schemas.HocVienCreate):
    # Chuyển đổi từ Schema (Dữ liệu đầu vào) sang Model (Dữ liệu lưu DB)
    db_hocvien = models.HocVien(
        HoTen=hocvien.HoTen,
        NgaySinh=hocvien.NgaySinh,
        Lop=hocvien.Lop,
        Email=hocvien.Email,
        TrangThai=hocvien.TrangThai
    )
    db.add(db_hocvien)
    db.commit()
    db.refresh(db_hocvien)
    return db_hocvien