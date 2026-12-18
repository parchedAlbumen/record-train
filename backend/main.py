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
    # TODO(you): allow_origins takes a list of strings — add the full
    # URL (scheme + host + port) of your Vite dev server here
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "hello everyone!"}

@app.get("/runs")
def list_runs():
    # Open a connection; it closes by itself when the "with" block ends
    with psycopg.connect(DATABASE_URL, row_factory=dict_row) as conn:
        # Send the SQL to Postgres and collect every row it returns
        rows = conn.execute("SELECT * FROM runs").fetchall()
    return rows