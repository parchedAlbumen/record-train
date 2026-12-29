# record-train

A personal dashboard for planning workouts and logging lifting sessions by hand.

**Status:** in progress. You can pick a workout plan, and add or delete its exercises. Next up is logging sets.

## Built with

- **Frontend:** React, TypeScript, Vite
- **Backend:** Python, FastAPI
- **Database:** PostgreSQL, using plain SQL through psycopg

## Run it locally

You need Node, Python 3 and a running PostgreSQL server.

1. Create the database and its tables:

   ```
   createdb training_board
   psql training_board -f backend/schema.sql
   ```

2. Create `backend/.env` with your own connection string:

   ```
   DATABASE_URL=postgresql://your_username@localhost:5432/training_board
   ```

3. Start the backend:

   ```
   cd backend
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   uvicorn main:app --reload
   ```

4. In a second terminal, start the frontend from the project folder:

   ```
   npm install
   npm run dev
   ```

The app runs at http://localhost:5173, and the API docs are at http://localhost:8000/docs.

A new database starts empty. The page can't create plans yet, so add one before using the form:

```
psql training_board -c "INSERT INTO plans (workout_name) VALUES ('Upper 1')"
```
