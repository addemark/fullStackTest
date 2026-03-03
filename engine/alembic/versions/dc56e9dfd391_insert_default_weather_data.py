"""insert_default_weather_data

Revision ID: dc56e9dfd391
Revises: 9e37645793d9
Create Date: 2026-03-03 11:03:18.594692

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'dc56e9dfd391'
down_revision: Union[str, Sequence[str], None] = '9e37645793d9'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None

DEFAULT_WEATHER_DATA = [
    {"location": "London",     "date": "2024-01-01", "temperature": 5.2,  "humidity": 80.0},
    {"location": "New York",   "date": "2024-01-01", "temperature": -2.1, "humidity": 65.0},
    {"location": "Tokyo",      "date": "2024-01-01", "temperature": 8.5,  "humidity": 70.0},
    {"location": "Sydney",     "date": "2024-01-01", "temperature": 28.3, "humidity": 55.0},
    {"location": "Paris",      "date": "2024-01-01", "temperature": 6.7,  "humidity": 75.0},
]


def upgrade() -> None:
    """Insert default weather data."""
    weather_table = sa.table(
        "weather_data",
        sa.column("location", sa.String),
        sa.column("date", sa.String),
        sa.column("temperature", sa.Float),
        sa.column("humidity", sa.Float),
    )
    op.bulk_insert(weather_table, DEFAULT_WEATHER_DATA)


def downgrade() -> None:
    """Remove the default weather data inserted by this migration."""
    locations = [row["location"] for row in DEFAULT_WEATHER_DATA]
    op.execute(
        sa.text("DELETE FROM weather_data WHERE location IN :locations AND date = '2024-01-01'")
        .bindparams(sa.bindparam("locations", expanding=True))
        .bindparams(locations=locations)
    )
