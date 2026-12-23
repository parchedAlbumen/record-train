import os

import psycopg
from psycopg.rows import dict_row
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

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

@app.get("/")
def read_root():
    return {"message": "hello everyone!"}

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

@app.get("/plan_exercises")
def list_exercises(plan_id: int):
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        rows = conn.execute(
            "SELECT * FROM plan_exercises WHERE plan_id = %s ORDER BY id",
            (plan_id,)
        ).fetchall() 
    return rows
