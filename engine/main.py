from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware
import models
from data_types import GetAllWeatherResponse, WeatherResponse, SSRWeatherResponse
from database import SessionLocal, engine
from sqlalchemy.orm import Session
from typing import Annotated
from datetime import datetime
app = FastAPI()

origins = [
    "http://localhost",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]

@app.get("/")
async def read_all(db: db_dependency):
    return {"Hello": "World"}


@app.get("/weather", response_model=GetAllWeatherResponse, status_code=200)
async def get_weather_data(db: db_dependency, page: int = 1, limit: int = 10):
    if page <= 0 or limit <= 0:
        return {"data": [], "total_pages": 0, "current_page": 1}
    skip = (page - 1) * limit
    locations = db.query(models.WeatherData).offset(skip).limit(limit).all()
    total_count = db.query(models.WeatherData).count()
    total_pages = (total_count + limit - 1) // limit
    return {"data": locations, "total_pages": total_pages, "current_page": page}

@app.get("/weather/{location_id}", response_model=list[WeatherResponse], status_code=200)
async def get_weather_data_by_location(location_id: int, db: db_dependency):
    return db.query(models.WeatherData).filter(models.WeatherData.id == location_id).all()

@app.get("/api/csr", response_model=WeatherResponse, status_code=200)
async def get_weather_data_csr(location_id: int, db: db_dependency):
    return db.query(models.WeatherData).filter(models.WeatherData.id == location_id).first()

@app.get("/api/ssr", response_model=SSRWeatherResponse, status_code=200)
async def get_weather_data_ssr(db: db_dependency):
    page, limit = 1, 10
    if page <= 0 or limit <= 0:
        return {"data": [], "total_pages": 0, "current_page": 1, "generate_time": datetime.utcnow().isoformat()}
    skip = (page - 1) * limit
    locations = db.query(models.WeatherData).offset(skip).limit(limit).all()
    total_count = db.query(models.WeatherData).count()
    total_pages = (total_count + limit - 1) // limit
    return {"data": locations, "total_pages": total_pages, "current_page": page, "generate_time": datetime.utcnow().isoformat()}
