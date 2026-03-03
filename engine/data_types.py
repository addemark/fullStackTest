from typing import Optional

from pydantic import BaseModel, Field, ConfigDict

class WeatherData(BaseModel):
    id: Optional[int] = None
    location: str = Field(min_length=2, max_length=100, description="Location name", default="Unknown")
    date: str = Field(..., description="Date in YYYY-MM-DD format")
    temperature: float = Field(..., description="Temperature in Celsius")
    humidity: float = Field(..., description="Humidity percentage")

class WeatherResponse(WeatherData):
    model_config = ConfigDict(from_attributes=True)

class GetAllWeatherResponse(BaseModel):
    data: list[WeatherResponse]
    total_pages: int
    current_page: int

class SSRWeatherResponse(GetAllWeatherResponse):
    generate_time: str = Field(..., description="the time when the data was generated in ISO format")
