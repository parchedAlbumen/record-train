import os

import psycopg
from psycopg.rows import dict_row
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# loads the .env stuff so that I can grab them using os.environ
load_dotenv()

# Read the connection string from the environment (from .env locally, from the host's settings when deployed)
DATABASE_URL = os.environ["DATABASE_URL"]

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class NewExercise(BaseModel):
    plan_id: int
    exercise: str
    weight_lbs: float
    sets: int
    reps: int 

class NewSet(BaseModel):
    exercise: str 
    weight_lbs: float
    reps: int

# root
@app.get("/")
def read_root():
    return {"message": "hello everyone!"}

# for running
@app.get("/runs")
def list_runs(min_km: float = 0):
    # min_km comes from the URL, e.g. /runs?min_km=5 — no ?min_km means 0 (every run)
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        # Send the SQL and the values SEPARATELY — %s marks where a value goes
        rows = conn.execute(
            "SELECT * FROM runs WHERE distance_km >= %s",
            # what fills the hole — one-item tuple, so the comma is required
            (min_km,)
        ).fetchall()
    return rows

# for working out stuff

@app.get("/plan_exercises")
def list_exercises(plan_id: int):
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        rows = conn.execute(
            "SELECT * FROM plan_exercises WHERE plan_id = %s ORDER BY id",
            (plan_id,)
        ).fetchall() 
    return rows

@app.post("/plan_exercises") 
def add_exercise(new_exercise: NewExercise): 
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        row = conn.execute( 
            "INSERT INTO plan_exercises (plan_id, exercise, weight_lbs, sets, reps) VALUES (%s, %s, %s, %s, %s) RETURNING *", 
            (new_exercise.plan_id, new_exercise.exercise, new_exercise.weight_lbs, new_exercise.sets, new_exercise.reps)
        ).fetchone()
    return row

@app.delete("/plan_exercises/{exercise_id}")
def delete_exercise(exercise_id: int):
    with psycopg.connect(DATABASE_URL) as conn:
        # we are just deleting, so no need in grabbing a row
        conn.execute("DELETE FROM plan_exercises WHERE id = %s", (exercise_id,))
    return {"deleted": exercise_id}

@app.get("/plans")
def list_plans():
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        rows = conn.execute(
            "SELECT * FROM plans ORDER BY id"
        ).fetchall() 
    return rows

@app.post("/lifting_sets") 
def add_set(new_set: NewSet):
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        row = conn.execute(
            "INSERT INTO lifting_sets (date, exercise, weight_lbs, reps) VALUES (CURRENT_DATE, %s, %s, %s) RETURNING *",
            (new_set.exercise, new_set.weight_lbs, new_set.reps) 
        ).fetchone()
    return row

@app.get("/lifting_sets") 
def get_set():
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        rows = conn.execute(
            "SELECT * FROM lifting_sets WHERE date = CURRENT_DATE"
        ).fetchall()
    return rows