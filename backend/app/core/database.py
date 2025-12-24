# File: backend/app/core/database.py
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Đường dẫn file database (sẽ tự động tạo file sql_app.db trong thư mục backend)
SQLALCHEMY_DATABASE_URL = "sqlite:///./sql_app.db"

# connect_args={"check_same_thread": False} là bắt buộc với SQLite
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Hàm này giúp mỗi request sẽ có một kết nối DB riêng, sau đó tự đóng lại
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()