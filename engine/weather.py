from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()


class WeatherRequest(BaseModel):
    location: str
    date: str
    temperature: float
    humidity: float

