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