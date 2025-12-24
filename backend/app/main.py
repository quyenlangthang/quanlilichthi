from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session # Import Session
from .core.database import engine, Base, SessionLocal # Import SessionLocal
from .models import exam as exam_models # Import model Học Phần
from .routers import users, exams 
from .routers import users, exams, scores

# Tạo bảng DB
Base.metadata.create_all(bind=engine)

# --- HÀM TẠO DỮ LIỆU MẪU (SEEDING) ---
def create_dummy_data():
    db = SessionLocal()
    # Kiểm tra xem bảng Học Phần đã có dữ liệu chưa
    existing_subject = db.query(exam_models.HocPhan).first()
    
    if not existing_subject:
        print("--> Đang khởi tạo dữ liệu mẫu cho Học Phần...")
        sample_subjects = [
            {"MaHP": "ET3260", "TenHP": "Kỹ thuật phần mềm ứng dụng", "SoTinChi": 3, "KhoaPhuTrach": "Điện tử Viễn thông"},
            {"MaHP": "IT3040", "TenHP": "Kỹ thuật lập trình", "SoTinChi": 3, "KhoaPhuTrach": "CNTT"},
            {"MaHP": "MI1111", "TenHP": "Giải tích 1", "SoTinChi": 4, "KhoaPhuTrach": "Toán Tin"},
            {"MaHP": "PH1111", "TenHP": "Vật lý đại cương 1", "SoTinChi": 3, "KhoaPhuTrach": "Vật lý Kỹ thuật"},
            {"MaHP": "IT4010", "TenHP": "An toàn thông tin", "SoTinChi": 3, "KhoaPhuTrach": "CNTT"},
            {"MaHP": "ET4020", "TenHP": "Xử lý số tín hiệu", "SoTinChi": 3, "KhoaPhuTrach": "Điện tử Viễn thông"},
            {"MaHP": "EM1010", "TenHP": "Quản trị học đại cương", "SoTinChi": 2, "KhoaPhuTrach": "Kinh tế & Quản lý"},
            {"MaHP": "IT3120", "TenHP": "Phân tích thiết kế hệ thống", "SoTinChi": 3, "KhoaPhuTrach": "CNTT"},
        ]
        
        for sub in sample_subjects:
            db_obj = exam_models.HocPhan(**sub)
            db.add(db_obj)
        
        db.commit()
        print("--> Đã thêm xong dữ liệu mẫu!")
    
    db.close()

create_dummy_data()

# --- KHỞI TẠO APP ---
app = FastAPI(title="He thong Quan ly Thi Sau Dai Hoc")

origins = ["http://quanlithi.localhost:3000", "http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(users.router)
app.include_router(scores.router)
app.include_router(exams.router)

@app.get("/")
def read_root():
    return {"message": "API Backend đã sẵn sàng!"}