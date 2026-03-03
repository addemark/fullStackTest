# Getting Started

## Backend Setup

1. Navigate to the `/engine` directory
2. Install Poetry: `pip install poetry`
3. Install dependencies: `poetry install`
4. Run migrations: `alembic upgrade head`
5. Start the server: `uvicorn main:app --reload --host 127.0.0.1 --port 8000`

## Frontend Setup

1. Navigate to the `/client` directory
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
