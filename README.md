To run this project yo must do the next steps:

## backend steps to start the project

cd to /engine
install poetry: pip install poetry
run: poetry install
then run the migrations : alembic upgrade head
start server: uvicorn main:app --reload --host 127.0.0.1 --port 8000

### front end steps to start project

cd to /client
run: npm install
npm run dev
