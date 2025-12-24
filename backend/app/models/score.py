from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from ..core.database import Base

class KetQuaThi(Base):
    __tablename__ = "ket_qua_thi"

    MaKQ = Column(Integer, primary_key=True, index=True)
    MaHV = Column(Integer, ForeignKey("hoc_vien.MaHV")) # Liên kết với sinh viên
    MaThi = Column(Integer, ForeignKey("lich_thi.MaThi")) # Liên kết với lịch thi
    DiemSo = Column(Float)
    GhiChu = Column(String, nullable=True)

    # Quan hệ để truy vấn ngược lại (Lấy tên SV, tên Môn)
    hoc_vien = relationship("HocVien")
    lich_thi = relationship("LichThi")