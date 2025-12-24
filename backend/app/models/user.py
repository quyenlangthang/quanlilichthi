# File: backend/app/models/user.py
from sqlalchemy import Column, Integer, String, Date
from sqlalchemy.orm import relationship
from ..core.database import Base

class HocVien(Base):
    __tablename__ = "hoc_vien"

    # Định nghĩa cột theo ERD trang 30
    MaHV = Column(Integer, primary_key=True, index=True)
    HoTen = Column(String, nullable=False)
    NgaySinh = Column(Date, nullable=True)
    Lop = Column(String, nullable=True)
    Email = Column(String, unique=True, index=True)
    TrangThai = Column(String, default="DangHoc")

    # Liên kết với bảng điểm (quan hệ 1-N)
    bang_diem = relationship("BangDiem", back_populates="hoc_vien")

class TaiKhoan(Base):
    __tablename__ = "tai_khoan"

    TenDangNhap = Column(String, primary_key=True, index=True)
    MatKhau = Column(String, nullable=False)
    LoaiTaiKhoan = Column(String, nullable=False) # VD: admin, giangvien, sv
    MaLienKet = Column(Integer, nullable=True) # ID của GV hoặc SV tương ứng