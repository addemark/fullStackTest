### database models for the engine app
from sqlalchemy import Column, Integer, String, Float
from database import Base

class WeatherData(Base):
    __tablename__ = "weather_data"

    id = Column(Integer, primary_key=True, index=True)
    location = Column(String, index=True)
    date = Column(String, index=True)
    temperature = Column(Float)
    humidity = Column(Float)