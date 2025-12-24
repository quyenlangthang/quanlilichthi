from sqlalchemy.orm import Session
from ..models import score as models
from ..schemas import score_schema as schemas

def get_scores(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.KetQuaThi).offset(skip).limit(limit).all()

def create_score(db: Session, score: schemas.ScoreCreate):
    db_score = models.KetQuaThi(
        MaHV=score.MaHV,
        MaThi=score.MaThi,
        DiemSo=score.DiemSo,
        GhiChu=score.GhiChu
    )
    db.add(db_score)
    db.commit()
    db.refresh(db_score)
    return db_score