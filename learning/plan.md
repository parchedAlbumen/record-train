# Learning plan: Training Board

## Locked decisions

- **Backend language: Python** — already shipped a Python backend on the transit project, so the language stops being new and the difficulty lands on OAuth, the database, and deployment instead. Accepted cost: types are described twice (once in Python, once in TypeScript) and kept in sync by hand.
- **Frontend: React with TypeScript, kept deliberately minimal** — no router, no state library, no component library. Chosen over plain HTML/JS to consolidate React, which the learner has only just started touching. Accepted costs: a build toolchain, two processes to run in development, and CORS.
- **Backend framework: FastAPI** — modern Python default, strong in job listings, and its auto-generated docs page lets the backend be tested in isolation before any frontend exists.
- **Database: PostgreSQL** — the boring industry default, deepest docs, free hosted tiers. Rejected SQLite because hosting platforms can wipe files on redeploy and deployment is in the MVP. Runs locally during the build, hosted after deployment.
- **Database access: raw SQL with parameterized queries, plus** `psql` **in the terminal** — chosen over SQLAlchemy deliberately, because learning SQL is the point and an ORM would hide it. Parameterized queries (never string concatenation) are the standing habit that prevents SQL injection.
- **Charting: Recharts** — React-native charting, most beginner-friendly in this ecosystem. Low-stakes and swappable.
- **Hosting: shape locked, providers chosen during section 9** — three homes: a static frontend, a running backend, a hosted database. Providers are deferred because free-tier terms change; the learner will read the limits themselves rather than trust a stale recommendation.
- **Focus: lifting first (changed 2026-12-22)** — the app is now a lifting tracker, and Strava is an optional last section. Accepted cost: OAuth and calling an outside API are only learned if that section gets built.
- **Chart data: reuse the existing sets endpoint to start** — split into a dedicated chart endpoint only if that gets awkward. A decision to make from evidence rather than up front.

## Sections

### 1. Foundations and the first page \[x\] done

**Deliverable:** a git repo on GitHub, and a React page running locally that says something the learner wrote. **Concepts:** git-basics, commits, github, gitignore, node-and-npm, vite, react-components, jsx, typescript-basics

- [x] Initialize a git repository and make your first commit

- [x] Create a GitHub repo and push your code there

- [x] Scaffold a React + TypeScript app with Vite

- [x] Run the dev server and see the default page in your browser

- [x] Edit the page to say something you wrote, and see it update live

- [x] Commit and push the frontend scaffold

### 2. A backend that answers \[x\] done

**Deliverable:** a FastAPI server running locally, with an endpoint that can be hit from its auto-generated docs page and returns fake run data. **Concepts:** http-requests-and-responses, endpoints-and-routes, json, virtual-environments, fastapi-basics, auto-docs-page

- [x] Make a `backend/` folder with its own Python virtual environment, and activate it

- [x] Install FastAPI and uvicorn into the venv, and record them in `requirements.txt`

- [x] Write a minimal FastAPI app with one root endpoint, run it, and see its JSON in the browser

- [x] Open the auto-generated `/docs` page and call the endpoint from there

- [x] Add a `/runs` endpoint that returns a hardcoded list of fake runs, and test it from `/docs`

- [x] Commit the backend

### 3. The two halves talk \[x\] done

**Deliverable:** the React page displaying that fake run data, fetched live from the backend. **Concepts:** fetch, async-await, cors, react-state, useeffect, loading-and-error-states

- [x] Add CORS middleware to the FastAPI backend so the browser is allowed to call it from a different origin

- [x] Add React state for the list of runs and a loading flag

- [x] Write a `useEffect` that fetches `/runs` on page load and stores the result in state

- [x] Render the fetched runs as a simple list on the page

- [x] Add an error state for when the fetch fails, and display it

- [x] Commit the frontend fetch work

### 4. Remembering things \[x\] done

**Deliverable:** runs and lifting sets stored in Postgres locally, surviving restarts. Runs show on the page; showing the sets moved to sections 5 and 6 (2026-12-22). **Concepts:** postgres-setup, psql, tables-and-schemas, sql-select, sql-insert, parameterized-queries, database-connections, env-and-environment-variables

- [x] Confirm your local Postgres server is running, and create a database for the project

- [x] Connect with `psql` and create a `runs` table

- [x] Insert a few sample rows with SQL, then query them back with `SELECT`

- [x] Store the database connection info in a `.env` file (and gitignore it)

- [x] Connect FastAPI to Postgres, and rewrite `/runs` to query the real table with a parameterized query

  _Done 2026-12-18: `/runs?min_km=5` filters with `distance_km >= %s` and `(min_km,)`._

- [x] React refresher: walk through `src/App.tsx`, and add a button that filters the list using `?min_km=`

  _Done 2026-12-21. Vite template markup, styles and images cleared out the same day. Small leftover: use or remove the unused `loading` state (it makes `npm run build` fail). When `lifting_sets` gets a text column, go over `%s` again; it is still shaky._

- [x] Create a `lifting_sets` table and confirm data survives a restart

  _Done 2026-12-22: columns are `id`, `date`, `exercise`, `weight_lbs`, `reps`, one row per set. The table exists only in local Postgres; no file in the repo records its CREATE TABLE. Sets are not shown on the page yet, though the section deliverable asks for it._

- [x] Cleanup: remove stale comments, use or remove `loading`, clear `error` after a successful load, and save the `CREATE TABLE` statements in the repo

  _Done 2026-12-22: `setError(null)` added and tested in the browser; `backend/schema.sql` written and tested on an empty database._

- [x] Commit the database work

### 5. Workout plans and sessions \[ \] in progress

**Deliverable:** make your own plan (like "Upper 1"), start a session from it, and log each set as you finish it. **Concepts:** react-forms, post-requests, related-tables, input-validation, git-branches, pull-requests

_Added 2026-12-22, the learner's own feature idea. Plans are made by the user, not built in, so Upper 2 and Lower are just more plans. Sets are logged one at a time and saved right away, with weight and reps filled in from the plan and editable. No "are you sure?" step; an undo button instead. Built for one person: no user accounts._

- [x] Start a feature branch, then build a plan on the page: type in exercises and see them listed (no backend yet, so a refresh clears it)

  _Done 2026-12-22 on branch `feature/workout-plans`: `src/WorkoutPlan.tsx` has the form and the list. The plan has no name yet and starts with two hardcoded exercises; ids come from `Date.now()` until Postgres hands them out._

- [x] Save plans to Postgres, and load them when the page opens

  _Split into three parts on 2026-12-22:_

  - [x] Part 1: design and create the tables, and store real plans

    _`plans` and `plan_exercises`, linked by `plan_id`. Upper 1 (10 exercises) and Upper 2 (11) are in local Postgres. `reps` holds one number per exercise instead of a range. `weight_lbs` is 0 for now: the PR will be worked out from `lifting_sets` in section 7, not stored in the plan._

  - [x] Part 2: load a plan's exercises when the page opens

    _Done 2026-12-23: `loadWorkouts` in `src/WorkoutPlan.tsx` fetches `/plan_exercises?plan_id=1`. Plan 1 is hardcoded until the "pick a plan" task._

  - [x] Part 3: save a plan from the form (the page sends data to the backend for the first time)

    _Done 2026-12-28: `addExercise` sends the form to `POST /plan_exercises`, and the exercise is still there after a refresh. It only adds to Upper 1 for now._

  - [x] Part 4: delete an exercise from a plan

    _Done 2026-12-28, the learner's idea: `DELETE /plan_exercises/{exercise_id}` and a Delete button on each exercise. Section 6 will reuse this for sets._

- [x] Current session: pick a plan and see its exercises

  _Done 2026-12-28: `GET /plans`, one button per plan, and `selectedPlanId` in `src/WorkoutPlan.tsx`. New exercises are saved to the plan that is picked._

- [ ] Log a set to `lifting_sets`, show the sets logged so far, and add undo

  _Split into parts on 2026-12-29. Part 2 is the learner's idea: the page was getting crowded._

  - [x] Part 1: the backend saves one finished set, tested from `/docs`

    _Done 2026-12-29: `NewSet` and `POST /lifting_sets` in `backend/main.py`. Postgres fills in the date with `CURRENT_DATE`. The test row "lebron james" is still in the table; use it to test undo in Part 5._

  - [x] Part 2: split the page into screens: home, edit plans, do workout

    _Done 2026-12-29: a `screen` state in `App.tsx`, no router. The workout screen is `src/LogWorkout.tsx`, only a heading for now. Leaving a screen resets its state, so the picked plan goes back to Upper 1._

  - [x] Part 3: log a set from the "do workout" screen, with weight and reps filled in from the plan

    _Done 2026-12-30: pick a plan, edit the filled-in weight and reps, and Log saves the set. `saving` locks the button during the request, and `finally` unlocks it. A weight of 0 is allowed (pull-ups); an empty weight box is not. Not tried in the browser yet: a 0 lb pull-ups set, and the error for an empty box._

    _To decide: the boxes empty after each save, so the weight has to be retyped for every set. Also, every plan weight is 0 for now, so the box starts at 0 and tapping Log without changing it saves a 0 lb set._

  - [ ] Part 4: show the sets logged today

    _**Pick up here (paused 2026-12-30, nearly done).** Built by the learner alone: `GET /lifting_sets` returns only today's sets, and `ProgressPage` in `src/LogWorkout.tsx` lists them on its own screen ("check logged"). It loads fresh each time it opens._

    _Fixes left: (1) add `id: number` to the `Exercises` type; (2) add `key={info.id}` to the `<li>` in `ProgressPage`; (3) add `ORDER BY id` to the `GET /lifting_sets` query; (4) delete `console.log("i got here")`. Then try it in the browser and commit (Part 3 may still be uncommitted too)._

  - [ ] Part 5: undo a set logged by mistake

    _The learner's idea of it: a button on each logged set that calls delete. Question still open: if Undo on set 8 called the existing `DELETE /plan_exercises/8`, what would get deleted? Test rows in `lifting_sets`: 7 (Incline Dumbbell Press, 0 lbs) and 8 (bench, 5 lbs) show on the page only on 2026-12-30; "lebron james" is from the 29th, so it won't show in the list._

- [ ] Make a new named plan from the page

  _Added 2026-12-28: the section's deliverable needs it, and plans can only be added with `psql` for now._

- [ ] Cleanup: review this section's code the way a teammate would

  _Found so far (2026-12-28): in `deleteExercise`, `setError("")` should be `setError(null)`; loading the plans and loading the exercises share one `error`, so one can erase the other's message (give each its own); `selectedPlanId` starts at a hardcoded 1; unused `err` in both `catch` blocks; `let min_km` in `App.tsx` should be `const`; deleting an id that doesn't exist still answers "deleted" (should be a 404). Added 2026-12-29: the runs list shows on every screen; decide where it belongs._

- [ ] Commit, and merge the branch with a pull request

### 6. Manage your saved sets \[ \] not started

**Deliverable:** see all your past sets on the page, add one by hand, and fix or delete a wrong one. **Concepts:** sql-update-and-delete, http-methods, list-rendering

_This is the original section 5, kept on purpose. It also takes over "show the lifting sets on the page" from section 4._

### 7. See your progress \[ \] not started

**Deliverable:** pick an exercise and see a chart of its weight over time, your personal record, and what you lifted last time. **Concepts:** recharts, filtering-data, sql-aggregates, computing-derived-values

_Parked (optional, added 2026-09-02): add in-memory response caching to the chart endpoint — a dict of `key → (result, timestamp)` with a TTL check. Learn the expiry-and-invalidation logic; Redis is deferred until there's more than one backend process to share the cache._

### 8. Make it look good \[ \] not started

**Deliverable:** a page that no longer looks bland, on a laptop and on a phone, that the learner can walk someone through. **Concepts:** page-layout, css-variables, responsive-design

_How this section works (added 2026-12-22): HTML and CSS are not a learning goal here. The learner picks the look, the agent writes the styling, and a short walkthrough of what was written follows, so nothing goes in blindly._

_Parked (optional, saved 2026-12-29 at the learner's request): add a router library, so each screen gets its own URL and the browser's back button and refresh work. The locked decisions say "no router", so decide this at the start of the section, before using the app on a phone._

### 9. Live on the internet \[ \] not started

**Deliverable:** the URL open on a phone at the gym, laptop closed, where only you can log in and change your data. **Concepts:** login-and-sessions, hosted-postgres, deploying-a-backend, deploying-a-static-frontend, production-environment-variables, production-vs-development-config, reading-free-tier-limits

_Parked (optional, added 2026-09-02): add a basic in-memory rate limiter to the backend's own endpoints — a dict of `client → (tokens_left, last_refill)` implementing the token-bucket algorithm. Learn the refill math; the distributed (Redis) version waits until there's a real multi-server reason for it._

_Check here (added 2026-12-29): `CURRENT_DATE` uses the database's time zone. A hosted database is often set to UTC, so an evening workout could be saved with tomorrow's date._

### 10. Optional: Strava \[ \] not started

**Deliverable:** click "Connect Strava," approve it, and real runs appear in the list. **Concepts:** what-is-an-api, api-keys-and-secrets, oauth-flow, access-and-refresh-tokens, calling-an-external-api, storing-tokens-safely, syncing-and-deduplication

_Moved to the end and made optional on 2026-12-22: running has mostly stopped, lifting happens about 3 times a week. Pick this up if running starts again._

## Feature ideas (not scheduled yet)

_Saved 2026-12-22. Add your own here anytime, even rough ones. Each gets a place in the plan when you decide to build it._

- **Rest timer** — starts when you log a set. Fits after section 5, on the session screen.
- **Volume per muscle group** — see if everything gets trained enough each week. Fits with section 7; needs to know which muscle each exercise works.
- **Workout calendar** — a grid of the days you trained, like GitHub's green squares. Fits with section 7.

## Every section ends with a cleanup

_Added 2026-12-22: the last task before each section's final commit is a short review of the code written in it, the way a teammate would do it. Find real problems, fix them, and name the habit that prevents each one. This is where best practices are learned; automated tests join in a later cleanup._

## Shape of the journey

Sections 1–3 produce a working shell quickly. 4 stores the data. 5 is the heart of the app: plan a workout and log it at the gym. 6 fixes mistakes. 7 is the payoff: seeing progress. 8 makes it look good. 9 is the part the old Discord bot never had. 10 is a bonus.
