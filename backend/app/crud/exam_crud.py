from sqlalchemy.orm import Session
from ..models import exam as models
from ..schemas import exam_schema as schemas
from ..models import exam as models 

# Lấy danh sách học phần
def get_hocphans(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.HocPhan).offset(skip).limit(limit).all()

# Tạo học phần mới
def create_hocphan(db: Session, hocphan: schemas.HocPhanCreate):
    db_hocphan = models.HocPhan(
        MaHP=hocphan.MaHP,
        TenHP=hocphan.TenHP,
        SoTinChi=hocphan.SoTinChi,
        KhoaPhuTrach=hocphan.KhoaPhuTrach
    )
    db.add(db_hocphan)
    db.commit()
    db.refresh(db_hocphan)
    return db_hocphan

def get_lichthis(db: Session, skip: int = 0, limit: int = 100):
    # joinedload giúp lấy luôn thông tin Tên Học Phần kèm theo Lịch Thi
    return db.query(models.LichThi).offset(skip).limit(limit).all()

def create_lichthi(db: Session, lichthi: schemas.LichThiCreate):
    db_lichthi = models.LichThi(
        MaHP=lichthi.MaHP,
        NgayThi=lichthi.NgayThi,
        GioThi=lichthi.GioThi,
        PhongThi=lichthi.PhongThi,
        DS_GiamThi=lichthi.DS_GiamThi
    )
    db.add(db_lichthi)
    db.commit()
    db.refresh(db_lichthi)
    return db_lichthi