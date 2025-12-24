# File: backend/app/models/exam.py
from sqlalchemy import Column, Integer, String, Date, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from ..core.database import Base
from datetime import datetime

class HocPhan(Base):
    __tablename__ = "hoc_phan"

    MaHP = Column(String, primary_key=True, index=True) # VD: ET3260
    TenHP = Column(String, nullable=False)
    SoTinChi = Column(Integer, nullable=False)
    KhoaPhuTrach = Column(String, nullable=True)

class LichThi(Base):
    __tablename__ = "lich_thi"

    MaThi = Column(Integer, primary_key=True, index=True)
    MaHP = Column(String, ForeignKey("hoc_phan.MaHP"))
    NgayThi = Column(Date, nullable=False)
    GioThi = Column(String, nullable=False) # VD: "07:00"
    PhongThi = Column(String, nullable=False)
    DS_GiamThi = Column(String, nullable=True) # Lưu danh sách tên giám thị

    # Quan hệ
    hoc_phan = relationship("HocPhan")

class BangDiem(Base):
    __tablename__ = "bang_diem"

    MaBangDiem = Column(Integer, primary_key=True, index=True)
    MaHV = Column(Integer, ForeignKey("hoc_vien.MaHV"))
    MaHP = Column(String, ForeignKey("hoc_phan.MaHP"))
    DiemThi = Column(Float, nullable=True)
    TrangThai = Column(String, default="MoiNhap") # Quan trọng cho quy trình duyệt
    NgayCapNhat = Column(DateTime, default=datetime.now)

    # Quan hệ ngược
    hoc_vien = relationship("HocVien", back_populates="bang_diem")
    hoc_phan = relationship("HocPhan")