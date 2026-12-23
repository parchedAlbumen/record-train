CREATE TABLE runs ( 
    id SERIAL PRIMARY KEY,
    date DATE,
    distance_km NUMERIC,
    duration_min NUMERIC
);

CREATE TABLE lifting_sets (
    id SERIAL PRIMARY KEY,
    date DATE,
    exercise TEXT,
    weight_lbs NUMERIC,
    reps INTEGER
);

CREATE TABLE plans (
    id SERIAL PRIMARY KEY,
    workout_name TEXT
);

CREATE TABLE plan_exercises ( 
    id SERIAL PRIMARY KEY,
    plan_id INTEGER REFERENCES plans(id),
    exercise TEXT,
    weight_lbs NUMERIC,
    sets INTEGER, 
    reps INTEGER
);