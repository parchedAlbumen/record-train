# Knowledge graph

## why-python-backend

- status: introduced
- depends-on: none
- introduced: 2026-08-20
- last-reviewed: 2026-08-20
- evidence: Identified the real tradeoff being accepted (describing types twice across Python and TypeScript) after a prompt.

## why-react-typescript-frontend

- status: introduced
- depends-on: why-python-backend
- introduced: 2026-08-20
- last-reviewed: 2026-08-20
- evidence: Independently named two costs of a split stack — two processes to run, and CORS.

## why-fastapi

- status: introduced
- depends-on: why-python-backend
- introduced: 2026-08-20
- last-reviewed: 2026-08-20
- evidence: Recognized the auto-docs page as a way to test endpoints before the frontend exists.

## why-postgres

- status: introduced
- depends-on: none
- introduced: 2026-08-20
- last-reviewed: 2026-08-20
- evidence: Reasoned that copying Strava data locally beats re-fetching; reasons sharpened to rate limits, speed, colocation with lifting data, and ownership.

## why-raw-sql-over-orm

- status: introduced
- depends-on: why-postgres
- introduced: 2026-08-20
- last-reviewed: 2026-08-20
- evidence: Chose raw SQL over SQLAlchemy deliberately, to learn SQL rather than have it hidden.

## secrets-and-dotenv

- status: practicing
- depends-on: gitignore
- introduced: 2026-08-20
- last-reviewed: 2026-12-17
- evidence: Correctly stated that only the .env value changes between local and deployed, and that no code changes. 2026-12-17: asked why the connection string shouldn't live in `main.py`, answered unprompted that anyone who can see the repo could use it to connect and fill the database with garbage (the security half; the local-vs-hosted half was supplied). Created `backend/.env` themselves with a `DATABASE_URL=...` line.

## overfetching-and-endpoint-design

- status: introduced
- depends-on: endpoints-and-routes
- introduced: 2026-08-20
- last-reviewed: 2026-08-20
- evidence: Argued for a separate chart endpoint on the grounds that the chart needs fewer fields than the list.

## git-basics

- status: practicing
- depends-on: none
- introduced: 2026-08-21
- last-reviewed: 2026-12-22
- evidence: Correctly predicted `git status` would show everything as untracked right after `git init`; correctly reasoned that deleting `.git/` would leave working files untouched. 2026-09-01: correctly reasoned that an uncommitted-but-committed-locally change is lost forever if the machine dies before a push. 2026-09-09: on review, correctly reasoned unprompted (no nudge needed this time) that an unstaged, uncommitted change would be lost entirely if the machine died, since no other copy exists anywhere. 2026-12-17: after 3 months without git, asked for help reading `git status` and first read "modified" files as "updating to my repo"; after the walkthrough, correctly concluded that `git add .` → push would carry exactly the 4 modified files and not the ignored `.env`. 2026-12-22: `git add .` committed only 1 of 5 files; worked out it was because they were inside a subfolder, suggested `git add -A`, and pushed the rest themselves.

## commits

- status: practicing
- depends-on: git-basics
- introduced: 2026-08-21
- last-reviewed: 2026-09-09
- evidence: Ran `git add .` and `git commit` themselves, correctly predicted the commit confirmation output, and distinguished staged-but-uncommitted from committed. 2026-08-27: after 6 days, recalled unprompted that a commit only saves locally, and predicted "ahead by 1 commit" correctly. 2026-09-04: on review, first guessed an unpushed commit would be recoverable if the machine died; after working through the "no other copy exists" reasoning, correctly restated that a commit living only in local `.git/` is unrecoverable if that machine is destroyed before a push. Downgraded from understood — needs another clean pass before it's solid again. 2026-09-09: staged and committed real work themselves; needed several nudges to actually read `git diff` output rather than skim it, and initially conflated "committed" with "pushed" (used the word "pushing" in a commit message for a step that was actually just a commit). Staying at practicing — the mechanics are there but the vocabulary boundary between commit and push is still soft.

## github

- status: understood
- depends-on: git-basics
- introduced: 2026-08-21
- last-reviewed: 2026-09-09
- evidence: Correctly predicted push would send nothing without a commit first; connected `--set-upstream` to "link local branch to remote branch" after a nudge, and confirmed the single push command both pushed and set the link. 2026-08-27: named push (not commit) as the step that reaches GitHub, and predicted "up to date with origin/main" after pushing. 2026-09-09: ran `git push` themselves without a prediction being given first (jumped ahead), but correctly read the follow-up `git status` and confirmed "up to date with origin/main" meant the work was now safe off the local machine.

## gitignore

- status: practicing
- depends-on: git-basics
- introduced: 2026-08-21
- last-reviewed: 2026-12-17
- evidence: Read `git status` output correctly to identify `.claude/settings.local.json` as excluded; after a nudge, reasoned that it's excluded for being machine-specific, not just private. 2026-09-01: correctly reasoned that a future `.env` file would not be auto-ignored by the current patterns and would need to be added explicitly. 2026-12-17: wrote the `.env` rule into `.gitignore` themselves (asked why a rule can exist before the file — taught that patterns are name rules, not a file list — and whether to write `backend/.env` or `.env` — taught that a slash-free pattern matches in any folder). Proposed checking with `git add .` + `git status`; refined to `git status` alone. Predicted `.env` would not appear — confirmed; also shown `git check-ignore -v`. Check: said a rule won't protect an already-committed `.env` and "we have to rm that" — correct core; refined to `git rm --cached` (untrack without deleting) plus the fact that old commits still hold it.

## node-and-npm

- status: practicing
- depends-on: none
- introduced: 2026-08-21
- last-reviewed: 2026-08-21
- evidence: Correctly explained that deleting `node_modules/` would break `npm run dev` and that `npm install` rebuilds it from `package.json`/`package-lock.json`. 2026-09-02: on review, recalled that the frontend breaks and that it's the React setup dependencies, but had lost the recovery command (`npm install`); refreshed.

## vite

- status: practicing
- depends-on: node-and-npm
- introduced: 2026-08-21
- last-reviewed: 2026-09-01
- evidence: Ran the scaffold and dev server themselves, correctly predicted a localhost page would open, and chose "ignore files and continue" correctly reasoning it would preserve `.git/` and `learning/`. 2026-09-01: correctly reasoned that Vite's dev server and FastAPI on different ports count as different origins to the browser.

## react-components

- status: practicing
- depends-on: vite
- introduced: 2026-08-27
- last-reviewed: 2026-12-30
- evidence: Had `App` explained as a function that returns markup; no independent demonstration yet. 2026-12-22: added `<WorkoutPlan />` to `App.tsx` themselves and asked whether any function can be used as a tag (taught: only ones that return something to show). 2026-12-23: asked whether functions can live outside `WorkoutPlan`, and how to use one from another file. Worked out that a capital letter plus returning JSX makes a component. Props were explained but not used yet. 2026-12-29: wrote `LogWorkout.tsx` and connected it in `App.tsx` with only a pointer to two existing lines. Asked when to use `<X />` and when `<X>...</X>` (explained). 2026-12-30: chose to put today's sets in a separate component, `ProgressPage`, on its own screen, and built it alone.

## jsx

- status: understood
- depends-on: react-components
- introduced: 2026-08-27
- last-reviewed: 2026-09-04
- evidence: Edited the `<h1>` in App.tsx and saw it update live; correctly predicted `{2 + 2}` renders `4` because the braces evaluate JavaScript. 2026-09-04: independently reasoned that `date` needed a `run.` prefix since it's a field on the loop variable, not a standalone variable; correctly predicted that quoted text outside curly braces (`" - "`) would render the literal quote characters, not act as a separator; then independently diagnosed and fixed a real syntax error (a stray brace left over from a merged TODO comment) after being shown only the browser's error, with no fix given.

## hmr

- status: introduced
- depends-on: vite
- introduced: 2026-08-27
- last-reviewed: 2026-08-27
- evidence: Observed the page repaint without a full reload right after saving an edit to App.tsx.

## typescript-basics

- status: introduced
- depends-on: none
- introduced: 2026-09-01
- last-reviewed: 2026-12-29
- evidence: Had the `Run` type explained (a type describes an object's required shape/fields); no independent demonstration yet. 2026-12-22: asked whether state should have a written type (`<boolean>`), and whether `type` is like a struct. Taught: type inference, and types are removed before the code runs. 2026-12-23: spotted that the type's `name` did not match the backend's `exercise`, and chose to rename the type. Expected the type to match up or assign the data, as Go does. Told that types are removed before the browser runs the code. Check this again. 2026-12-28: first typed the plan as `name` while the backend sends `workout_name`. Asked whether matching names is how the data gets set up; explained again that the type only describes the data. Same mix-up as 2026-12-23, so check it again. 2026-12-29: asked whether the types force the value to be one of the three texts. Explained again that types are only checked while writing code.

## http-requests-and-responses

- status: introduced
- depends-on: none
- introduced: 2026-08-27
- last-reviewed: 2026-08-27
- evidence: Worked with the request-in / response-out framing while building the endpoint (method + path matched to a handler, return value sent back); no dedicated check yet.

## decorators

- status: practicing
- depends-on: none
- introduced: 2026-08-27
- last-reviewed: 2026-08-27
- evidence: After the `@x` = `f = x(f)` rewrite, correctly said the decorator registers the function rather than calling it, passed the "how many times has list_runs run at startup" check, and predicted the `NameError` from renaming `app` while leaving `@app.get` in place.

## reading-stack-traces

- status: practicing
- depends-on: none
- introduced: 2026-08-27
- last-reviewed: 2026-12-18
- evidence: On a real uvicorn traceback, located `main.py:10` as the failing line among the library frames and tied the `NameError` message to the renamed variable. 2026-12-18: started uvicorn as `main::app`; when told nothing was listening on 8000, read their terminal and fixed it to `main:app` themselves. Read the last line of a psycopg `TypeError` traceback when asked; learned a browser "Internal Server Error" means look at the server terminal.

## endpoints-and-routes

- status: practicing
- depends-on: http-requests-and-responses
- introduced: 2026-08-27
- last-reviewed: 2026-12-28
- evidence: Given a two-route example, said `list_runs` runs 0 times at startup and only when a request hits `/runs` — separated route registration from per-request dispatch. 2026-09-01: wrote a working `/run` route from scratch unprompted, then reshaped it into `/runs` returning a list of dicts matching the requested shape. 2026-12-22 (evening): review passed from memory: `@app.get("/runs")` means a call to `/runs` runs `list_runs`. Then wrote `/plan_exercises` using `list_runs` as the model. Left the leading `/` off the path, which gave a 404, and found it by comparing with the `/runs` line. 2026-12-28: wrote `GET /plans` with `list_exercises` as the model, and left out the parameter, `WHERE` and values without being told which parts to drop. Asked whether the path has to match the table (it does not).

## json

- status: practicing
- depends-on: http-requests-and-responses
- introduced: 2026-08-27
- last-reviewed: 2026-09-01
- evidence: Filled the endpoint's return dict; predicted the browser would show exactly `message: "hello everyone!"` and connected it to the Python-dict → JSON conversion. 2026-09-01: correctly filled a second dict into a list of dicts, matching key shape, which came back as a proper JSON array.

## virtual-environments

- status: practicing
- depends-on: none
- introduced: 2026-08-27
- last-reviewed: 2026-12-17
- evidence: Built and activated a venv in `backend/`; recognised the `(.venv)` prompt prefix as the "it worked" signal; on a fresh-clone prediction, said each machine must recreate its own `.venv` and reinstall from the requirements list, and named `requirements.txt` before it existed. 2026-08-27: predicted `pip install` lands packages inside `.venv`; reasoned `requirements.txt` would have more than 2 lines because FastAPI's dependencies come too; described the clone-side step as reinstalling from that file. 2026-12-17 (review after ~4 months): didn't follow the first review question (it assumed too much); after a plain refresher, explained in own words that activating keeps installs isolated to this project, and ran `source .venv/bin/activate` themselves (saw `(.venv)`). Installed `psycopg[binary]` + `python-dotenv`; asked what `[binary]` means (taught pip extras). Predicted 2 new `requirements.txt` lines from `pip freeze`, got 3 — learned the extra pulls in a separate `psycopg-binary` package. Said a server installing from a stale `requirements.txt` would fail for missing requirements — correct.

## fastapi-basics

- status: practicing
- depends-on: virtual-environments, endpoints-and-routes
- introduced: 2026-08-27
- last-reviewed: 2026-12-17
- evidence: Filled in the handler's return value, started the server with `uvicorn main:app --reload`, predicted the JSON page correctly, and predicted/diagnosed the crash when `app` was renamed. 2026-12-17: asked where the uvicorn code lives and for a line-by-line re-explanation of `main.py`; correctly predicted that renaming `app` to `server` while running `uvicorn main:app` would stop it running. Restated FastAPI as "creates an empty server and we handle the routes" — right once "connections" was refined to routes (uvicorn owns connections). Knew the term "ephemeral port"; taught 8000 is uvicorn's default fixed server port.

## auto-docs-page

- status: practicing
- depends-on: fastapi-basics
- introduced: 2026-09-01
- last-reviewed: 2026-09-01
- evidence: Called `GET /` and `GET /runs` live from `/docs` via "Try it out"; correctly predicted that saving a new route with `--reload` running makes it appear on `/docs` automatically, no extra step, then confirmed it by writing `/run` and seeing it show up on refresh.

## fetch

- status: practicing
- depends-on: http-requests-and-responses, react-components
- introduced: 2026-09-02
- last-reviewed: 2026-12-28
- evidence: Wrote the `fetch(...)` call and both `await` lines themselves inside an async helper in `useEffect`; predicted a `runs` request at status 200 returning the array and confirmed it in the browser Network tab. 2026-12-17: recalled the chain fetch → `response.json()` → `setRuns` when asked why the page showed real runs, but said afterwards they were "just guessing" and don't feel they understand `App.tsx`. Asked for a React refresher next session. 2026-12-23: spent a long time on how `setExercises(data)` turns data into `Exercise[]`, and called it a black box. What helped was seeing the value after each line. Ended with: `await response.json()` creates the list of objects. Asked why `response.ok` was only checked on the POST (it belongs on every fetch). 2026-12-28: wrote the DELETE call in `deleteExercise`, with the `response.ok` check before changing the list. A typo in the URL was pointed out twice before it was fixed.

## async-await

- status: practicing
- depends-on: fetch
- introduced: 2026-09-02
- last-reviewed: 2026-12-28
- evidence: Explained that `await` pauses until the promise resolves and that without it `response` would be a promise with no `.json()` method; after a wrong first guess (that `.then()` "implicitly refers to" async/await), framed the two as separate syntaxes for consuming the same promise. 2026-12-28: review after almost four months: said `await` waits until the info is there, but guessed that without it the exercises would load sometimes (it always fails, because `response` is a promise with no `.ok`; explained). Check again.

## cors

- status: practicing
- depends-on: fetch
- introduced: 2026-09-01
- last-reviewed: 2026-12-30
- evidence: Added `CORSMiddleware` with `allow_origins`; after a wrong first guess (bare port number, then a URL with a trailing slash), reasoned through string-equality themselves and landed on the exact origin string with no path; correctly predicted the `access-control-allow-origin` response header would appear, confirmed via curl. 2026-12-30: review after almost four months: said the page won't connect because the backend has to allow other ports. Did not say what happens in `/docs`; explained that it still works because it is the same origin.

## react-state

- status: practicing
- depends-on: react-components
- introduced: 2026-09-01
- last-reviewed: 2026-12-28
- evidence: Set `runs` to `[]` correctly on first try. Initially answered `loading`'s starting value backwards (reasoning "hasn't started = false"); after working through the "do we have data yet" vs "are we still waiting" distinction across several exchanges, correctly reasoned to `true` and named the underlying trap (answering an adjacent question, not the one the variable name asks) in their own words. 2026-09-02: distinguished the updater-function form `setCount((c) => c + 1)` (new value built from old) from the plain-value form `setRuns(data)` (value replaced wholesale) and picked the plain form correctly for the fetch. 2026-12-17: named `setRuns` as where the data goes, but self-reported guessing (see fetch). Needs a real retrieval pass in the React refresher. 2026-12-21: guessed correctly, before being told, that `setRuns(data)` updates the state and makes the page update by returning an updated App. Proposed a boolean state starting at `false` for the 5 km filter. First wrote `useState(Boolean)`, then fixed it to `useState(false)` after a hint. 2026-12-22: asked why the list is state, and why state variables are `const`; restated it as `set...` making something else be remembered. Predicted that a refresh keeps bench and row (starting values in the code) and loses squat (only in memory). 2026-12-28: said a state variable for the plan id should replace the hardcoded 1, in answer to what has to happen when a plan is clicked. First wrote `plans` as `useState<Plan>()`, then fixed it to a list starting at `[]`. Wrote `selectedPlanId`; needed help with matching the setter name.

## useeffect

- status: practicing
- depends-on: react-state
- introduced: 2026-09-02
- last-reviewed: 2026-12-30
- evidence: Predicted correctly that omitting the dependency array makes the effect run on every render, and reasoned it would loop given a `setRuns` inside; predicted the effect runs once on load and not when the count button is clicked; explained that `useEffect` sits above `return` because JSX is markup and hooks belong in the component's setup. 2026-09-04: after exploring why the fetch helper can't be passed to `useEffect` directly as an `async` function, correctly restated in own words that `useEffect`'s return slot must be `undefined` or a plain cleanup function, and that `async` functions always return a `Promise` instead, which is the actual source of the restriction (not a general ban on async arrow functions). Also reasoned correctly that moving the helper outside the component entirely would break its access to `setRuns` via closure (asked but not yet confirmed by them running it). 2026-12-21: recalled that `[]` means the effect runs once at page start, but said that was all they remembered and did not know what else to use it for. After the "reach something outside React" explanation, put `[longOnly]` in the brackets correctly and explained that flipping `longOnly` sets the effect off because it is the watched value. 2026-12-22: asked how `loadRuns` can be created and called inside the effect, and whether the outer function could be async. After several explanations, restated it: a function you define has to be called, while commands written directly inside just run. Said the try/catch part is easy but the useEffect syntax is hard to read. 2026-12-23: wrote `loadWorkouts` in `WorkoutPlan.tsx` with `loadRuns` as the model, no mistakes. Said the type of the parameter is why a whole function goes inside `useEffect`. 2026-12-28: asked why `loadPlans` needs `useEffect` instead of being a normal async function (taught: what triggers it?). Wrote the second effect with `loadWorkouts` as the model; forgot to call the function, then wrote `loadPlans` without `()`, then fixed it. Predicted without being told that clicking Upper 2 would not reload the exercises because of the `[]`, and that `selectedPlanId` had to go there. Asked whether picking the already-picked plan runs the effect, reasoning that nothing changed; confirmed in the browser. 2026-12-30: wrote the load for `ProgressPage` alone, with an empty dependency list and error handling.

## callbacks

- status: practicing
- depends-on: none
- introduced: 2026-09-02
- last-reviewed: 2026-12-28
- evidence: After a long stretch of genuine confusion, articulated in own words that a function passed into another function has its parameters filled positionally by the caller; concluded that a state updater's first parameter is the current state value purely because React is built to call it that way, not through any language mechanism. Linked to [[arrow-function-syntax]] and [[react-state]]. 2026-12-28: asked what happens without `() =>` in `onClick`, and how to tell whether something wants a function. Thought an anonymous function could go anywhere if it returns the right value; corrected. Ended with: if the type has `=>`, pass a function.

## arrow-function-syntax

- status: practicing
- depends-on: none
- introduced: 2026-09-02
- last-reviewed: 2026-12-29
- evidence: Named the left of `=>` as parameters and the right as the returned result; understood that a braced body needs an explicit `return` while a bare expression is returned implicitly. 2026-12-28: asked why `.map` used `=> (...)` and not `=> {...}`. Thought only `{}` makes a real function; corrected. Re-taught, not checked. 2026-12-29: thought the `()` is what returns the value. After several examples: `()` is for neatness, and `{}` is similar with extra steps. Check again.

## list-rendering

- status: practicing
- depends-on: jsx, react-state
- introduced: 2026-09-04
- last-reviewed: 2026-12-30
- evidence: Given the `.map()` + `key` skeleton, correctly filled in the `<li>` content using `run.date`/`run.distance_km`/`run.duration_min`; reasoned through why each field needs the `run.` prefix and why quoted separator text outside braces would render literally. 2026-12-22: on review after 3 months, compared `.map` to a for loop and said `run` is just a name for each item; thought it grabs each `<li>` (corrected: it makes them). Asked for a direct explanation, not an analogy. Then wrote the `.map` for exercises correctly, with a `key`. Later asked whether `.map` could add an item, and why ids need to be unique. 2026-12-28: asked whether the buttons need to be in a list, and whether `.map` adds the `<ul>` (it does not). Then wrote `plans.map` with a `<button>` and `key` correctly. 2026-12-30: said that `map` is like a for-each loop that returns everything it collected, so two plans give two buttons. 2026-12-30: wrote the list in `ProgressPage` alone, but left out the `key`. Check what `key` is for.

## loading-and-error-states

- status: practicing
- depends-on: react-state, fetch
- introduced: 2026-09-04
- last-reviewed: 2026-12-30
- evidence: Correctly predicted that a failed fetch with no error handling would fail silently (empty list, no visible sign anything broke). After the fix, correctly predicted the error message would appear when the backend was down, and that runs would reappear once it was restarted; both confirmed live in the browser. 2026-12-22: with the bug pointed out, said the old message is still in `error` after a successful load; placed `setError(null)` after the awaits themselves and confirmed in the browser that the message clears. 2026-12-28: asked twice why `loadPlans` should not call `setError(null)` when both loads share one `error` (explained with a timeline, not checked). 2026-12-30: predicted that the page shows "failed to load plans" with the backend off. Thought `response.ok` would be false; explained that `fetch` itself throws when there is no response.

## try-catch

- status: practicing
- depends-on: none
- introduced: 2026-09-04
- last-reviewed: 2026-12-28
- evidence: Recognized `try`/`catch` from prior exposure in other languages. Reasoned unprompted that `try`/`catch` (catching the error) and state (getting it into the UI) are two separate jobs — catching alone doesn't paint anything on screen. 2026-12-28: said that try/catch makes sense when fetching, because errors can be unexpected.

## finally-block

- status: practicing
- depends-on: try-catch
- introduced: 2026-12-30
- last-reviewed: 2026-12-30
- evidence: Put `setSaving(false)` in a `finally` correctly after seeing a songs example. Said unprompted that `setSaving(true)` works just before the `try` too, because the code goes into the `try` anyway and then gets set back to false.

## short-circuit-conditional-rendering

- status: practicing
- depends-on: arrow-function-syntax
- introduced: 2026-09-04
- last-reviewed: 2026-12-29
- evidence: Correctly reasoned that `a && b` stops immediately without evaluating `b` when `a` is falsy, and evaluates/returns `b` when `a` is truthy. Initially said the falsy branch becomes literal `false`; corrected after a nudge to see `&&` returns the original value (`null`), not a converted boolean. 2026-12-22: read `{error && <p>...}` correctly but did not get why it works; after the explanation, predicted `{error && <p>hi</p>}` shows "hi". 2026-12-29: from memory after a week: nothing shows when `error` is `null`, because both sides of `&&` have to be true. Then used it for three screens. Put the back button inside the `'edit'` condition first; moved it to its own `screen !== 'home'` line after the two conditions were compared in a table.

## postgres-setup

- status: practicing
- depends-on: why-postgres
- introduced: 2026-09-09
- last-reviewed: 2026-12-17
- evidence: Correctly predicted `createdb` would be silent on success and that `psql -l` was the way to verify; read the database list themselves and correctly identified pre-existing template databases as unrelated leftovers, distinct from the fresh one just created. 2026-09-27: on review after 18 days, correctly recalled the project's database name (`training_board`) and confirmed it themselves with `psql -l` before this lesson's task began. 2026-12-17: after 7 weeks away, predicted the `runs` table would be empty ("probably none?"); saw their 4 October rows still there — persistence made concrete.

## psql

- status: practicing
- depends-on: postgres-setup
- introduced: 2026-09-09
- last-reviewed: 2026-12-22
- evidence: Ran `psql -l` themselves to check for a running server and again to verify the new database existed; correctly predicted it would list the machine's databases. 2026-09-27: on review, recalled and ran `psql -l` unprompted to confirm the database name; connected with `psql training_board` and correctly predicted the `training_board=#` prompt change; discovered `psql`'s multi-line continuation prompt (`-#`/`(#`) behavior for readability. 2026-10-28: after a month away, said they remembered none of the `psql` commands; reconnected with `psql training_board` and correctly read the `training_board=#` prompt as "I'm talking to the database"; ran `\d` and `\d runs` themselves; forgot the `;` once (statement silently waited), and learned Ctrl+C to discard a half-typed statement. 2026-12-17: after 7 weeks, again recalled no `psql` commands; was given `psql training_board` and correctly read `training_board=#` as connected to that database; ran `\d` (didn't know what to expect; walked through its Schema/Name/Type/Owner columns) and `\d runs` themselves. Asked how SQL differs from Postgres — taught language vs program vs client. Staying at practicing: reads output well, but the commands are not yet recalled. 2026-12-22: ran plain `\d` unprompted to confirm the new table; was told `\d table_name` when they asked how to see a table's columns.

## tables-and-schemas

- status: practicing
- depends-on: postgres-setup
- introduced: 2026-09-27
- last-reviewed: 2026-12-22
- evidence: Connected with `psql training_board`, correctly predicted the `training_board=#` prompt shape confirmed connection. Correctly reasoned distance/duration needed a number type (not text) so filtering/comparison works numerically rather than character-by-character, and picked `NUMERIC` over `REAL` after being shown the exact-vs-imprecise tradeoff. Wrote and ran the full `CREATE TABLE runs (...)` statement themselves, correctly predicted the `CREATE TABLE` confirmation output. Read `\d runs` output and correctly reasoned that a nullable column (`distance_km`) would accept an insert with that value omitted. 2026-10-28: on review after a month, could not recall the columns; reasoned them back from what a run is (id, date, distance, duration) and confirmed with `\d runs`. Asked unprompted about `runs_id_seq` in `\d` output. Break-it: correctly predicted `'5km'` into a `numeric` column would be rejected, then predicted `'5'` (quoted) would still work via conversion — confirmed; the type guards the content, not the quoting. Staying at practicing. 2026-12-17: predicted `distance_km` was "probably just a number or integer"; read `numeric` from `\d runs` and asked how it relates to integer/double — retaught exact (`numeric`) vs whole (`integer`) vs approximate (`real`/`double precision`). 2026-12-22: chose text / a decimal type / integer for exercise, weight and reps, and changed the unit to lbs. Wrote the `lifting_sets` CREATE TABLE themselves from the `runs` model and checked it with `\d`. 2026-12-22 (evening): wrote `plans` and `plan_exercises` in `schema.sql`. Fixed after review: missing `sets` column, unclear table names, and a comma after the last column. Asked whether `lifting_sets` needs a `sets` column (no, each row is one set).

## primary-keys

- status: practicing
- depends-on: tables-and-schemas
- introduced: 2026-09-27
- last-reviewed: 2026-12-29
- evidence: After `SERIAL PRIMARY KEY` was explained, correctly predicted that deleting row 2 of (1,2,3) and inserting a new row would yield ids 1,3,4 — no backfill, no reuse. 2026-10-28: reasoned from the name that `runs_id_seq` hands out ids to new rows (said "append"; refined to "next unused number"); predicted the first row's id as "0 or 1", then committed to 1 for the read-back — correct; predicted 2 and 3 for a two-row insert — correct. 2026-12-22: on review after 8 weeks, misread the question at first (one row for all three sets); once shown three identical rows, reasoned that they cannot be told apart and "we would need a unique identification". The term "primary key" was supplied. 2026-12-29: said the page doesn't need to send `id`, because the primary key column fills it in.

## sql-select

- status: practicing
- depends-on: tables-and-schemas
- introduced: 2026-10-28
- last-reviewed: 2026-12-17
- evidence: Ran `SELECT * FROM runs;` themselves; correctly predicted one row with id 1, and later read back ids 2 and 3 matching their prediction. Only `SELECT *` so far — no `WHERE`/`ORDER BY` yet. 2026-12-17: ran `SELECT * FROM runs;` themselves after the break and read the rows back; read the new ids (6, 7) correctly after inserting.

## sql-insert

- status: practicing
- depends-on: tables-and-schemas
- introduced: 2026-10-28
- last-reviewed: 2026-12-29
- evidence: First attempt omitted both the column list and the `VALUES` parentheses (had read the column list as a placeholder); after comparing against the template, explained in own words that the column list tells Postgres which value goes in which column. Then wrote a working single-row insert and a two-row `VALUES (...), (...)` insert; correctly read `INSERT 0 2` as two rows inserted (the 0 is a legacy field). 2026-12-17: after the break, didn't recall where the 4 existing rows came from or how to insert multiple rows; asked if one statement on two lines must be run "at once" (taught: `;` ends a statement). Asked unprompted for a "today" keyword (taught `CURRENT_DATE`, unquoted) and wrote a single-row insert with it; asked what `INSERT 0 1` meant; then wrote a working two-row insert from the template. Skipped the id predictions both times. 2026-12-22: asked how to look up a table's columns before writing an INSERT; inserted three lifting sets themselves. 2026-12-23: wrote the `INSERT` in `add_exercise` with five `%s` and the values in the right order. Asked what `RETURNING *` gives back and why the row is returned; said the id is needed to know which row to delete. 2026-12-29: wrote the `lifting_sets` insert correctly: four columns, `CURRENT_DATE`, three `%s`, values in the right order.

## sql-quoting

- status: practicing
- depends-on: sql-insert
- introduced: 2026-10-28
- last-reviewed: 2026-12-22
- evidence: Guessed double quotes would fix a syntax error; was taught single quotes = values, double quotes = names (columns/tables). Used single-quoted dates correctly afterward. No independent check yet. 2026-12-22: predicted Postgres would add the quotes around a bare `bench`; wrong. Ran it, saw the error point at `bench`, and concluded it needs quotes. Got single quotes working, but said they don't get why; the value-vs-name rule was then explained. Not yet checked.

## sql-where

- status: practicing
- depends-on: sql-select
- introduced: 2026-12-17
- last-reviewed: 2026-12-30
- evidence: Asked how to "grab one specifically"; after `WHERE id = 6` was shown, wrote their own query for runs over 5 km and correctly predicted 0 rows by reading the data first (all rows were ≤ 5). Untested: the `>` vs `>=` boundary. 2026-12-18: boundary now tested — asked whether an exact 5.0 km run passes `> %s`, said no, "strictly greater than 5", and changed it to `>=`. Predicted `/runs?min_km=5` = "anything ≥ 5", then counted 6 of 7 in the browser. 2026-12-30: wrote `WHERE date = CURRENT_DATE` alone for the new `GET /lifting_sets` route, 12 days after the last review.

## sql-vs-postgres

- status: introduced
- depends-on: psql
- introduced: 2026-12-17
- last-reviewed: 2026-12-17
- evidence: Asked unprompted whether `INSERT INTO` was "Postgres or SQL". Taught: SQL = language, Postgres = the program that runs it, `psql` = the client window, backslash commands = `psql`-only. No check yet.

## parameterized-queries

- status: practicing
- depends-on: sql-select, sql-insert
- introduced: 2026-12-17
- last-reviewed: 2026-12-22
- evidence: 2026-12-17: explained (`%s` placeholder + values sent separately) but not built yet — the `min_km` filter is the remaining half of section 4 task 5. Restated in own words: "a way to handle against SQL injection" — correct. 2026-12-18: built the `min_km` filter. First fill-in hardcoded `> 5k` instead of using the placeholder; predicted correctly that `?min_km=10` would still return >5 runs because the 5 was hardcoded. Said they'd never been shown what to put — after a parallel worked example (`WHERE id = %s`, `(6,)`), placed `%s` correctly. Asked why a tuple (taught: `execute(sql, values)` takes one container, PEP 249), whether always a tuple (sequence or dict), why `%s` if s means string (it means "a value", any type). Break-it: predicted `(min_km)` without the comma would "still run" — wrong; got 500, read the terminal's last line `TypeError: object of type 'float' has no len()`. Was confused that `(x,)` has "an empty value" — taught one-item tuple; declined a `len()` verification as trivia and asked to understand the code instead. Final restatement: "psycopg takes care of the conversion to properly call postgres" — partly; the separate-values point wasn't in their words. 2026-12-21: confused it with "query parameter" (similar names), and struggled for a long stretch with how `%s` differs from pasting the value in. Restated that the value sent is the value itself, but later still thought a `0; DELETE ...` value would be run. Ended at "somewhat of an understanding", self-reported. Needs re-teaching with their own text column in `lifting_sets`, tracing their real code in order. 2026-12-22 (evening): wrote `WHERE plan_id = %s` with `(plan_id,)` correctly on the first try, with `list_runs` as the model. The explanation of why `%s` is safe was not re-checked; a text value is still the case to test.

## sql-injection

- status: practicing
- depends-on: parameterized-queries
- introduced: 2026-12-17
- last-reviewed: 2026-12-21
- evidence: 2026-12-17: shown the `0; DROP TABLE runs` glued-string example; connected it to parameterized queries in own words. No independent check yet. 2026-12-18 (requested refresher, retrieval-first): first said only "some kind of sql injection"; given `?min_km=0; DROP TABLE runs`, explained in own words it drops the table "cuz it will assume DROP TABLE runs is also an sql command i gave" — correct mechanism. Then asked if they were really protected; reasoned unprompted that the old no-input `/runs` could not have been injected because "no extra information was needed" — correct (injection needs outside input + gluing). Linked the risk to adding the filter, and named f-strings as the cause (refined: any gluing — `+`, `.format`, `%` too). 2026-12-21: spotted `${min_km}` in the fetch URL and asked unprompted whether it was an injection risk (it is not, since a URL is not SQL).

## database-connections

- status: practicing
- depends-on: postgres-setup, secrets-and-dotenv
- introduced: 2026-12-17
- last-reviewed: 2026-12-17
- evidence: Asked where the connection-string format comes from ("I don't want to do this blindly") — pointed to the PostgreSQL docs' Connection URIs section and walked through user/host/port/database. Looked it up themselves and noticed the docs' shape includes a password; taught it lives inside `userspec` and why local Postgres doesn't need one. Predicted `psql postgresql://kelp@localhost:5432/training_board` would connect just like `psql training_board` — confirmed. Python hasn't used the string yet. 2026-12-17: asked why use psycopg instead of doing it manually (taught: driver over Postgres's wire protocol, built on libpq like `psql`). Restated the `/runs` flow in own words (connect first, SQL inside `execute()`, return the rows) and asked for `with` and `fetchall` to be explained. Predicted `/runs` would show "whatever we have inside training_board" — confirmed 7 real rows in the browser and on the React page.


## cursors-and-fetch

- status: introduced
- depends-on: database-connections
- introduced: 2026-12-17
- last-reviewed: 2026-12-17
- evidence: Filled `SELECT * FROM runs` into `conn.execute(...)` correctly. Asked for the docs (read the psycopg cursor page). Reasoned unprompted that `.fetchall()` on a single-row `WHERE` query would still work and return a one-element list — correct. Asked whether `fetchall` returns a list of dicts — and initially credited the list to `dict_row`; separated: list from `fetchall`, row shape from `row_factory`. Cursor "remaining" check missed (answered `rest` = all 7 after a `fetchone()`, having read it as separate cursors) — not yet demonstrated.

## query-parameters

- status: practicing
- depends-on: endpoints-and-routes, fastapi-basics
- introduced: 2026-12-18
- last-reviewed: 2026-12-30
- evidence: 2026-12-18: was confused what `?min_km=5` was and lumped it in with "database stuff"; after the URL → FastAPI → Postgres three-hop picture, restated in own words: stuff after `?` is extra information, `&` adds more parameters. Asked how anyone knows the name `min_km` (taught: the backend picks it via the function argument name; `/docs` publishes it). Noticed unprompted that plain `/runs` still returned everything and asked why; then explained the default themselves: "we set min_km as 0, and if given extra information we change the val" — correct. 2026-12-21: recalled the idea of `?min_km` but not the term. Reasoned that `?minimum_run` would not work because the function parameter is named `min_km`. 2026-12-22 (evening): asked how to make sure a `plan_id` is always given. After a parallel example, said it should be `plan_id: int` rather than `plan_id: int = 1`, and wrote it that way. 2026-12-28: confused for a while about `?` versus `{}` in the path. Restated: `{}` for one specific thing, `?` for a list with restrictions. First guessed the URL would use the column name (`?id=22`); after tracing `min_km` and `distance_km`, said the URL shows the parameter's name. 2026-12-30: first wrote the URL as `/plan_exercises/${selectedPlanId}` (a 405), then fixed it to `?plan_id=`. Said in their own words that `?` is for filtering and `{}` is for picking one specific thing.

## python-with-statement

- status: introduced
- depends-on: none
- introduced: 2026-12-17
- last-reviewed: 2026-12-17
- evidence: First time seeing `with`; asked about it. Taught via the phone-call picture (hang up automatically, even on error) and the connection limit. No check yet.

## python-dicts-vs-tuples

- status: introduced
- depends-on: none
- introduced: 2026-12-17
- last-reviewed: 2026-12-29
- evidence: Asked whether `{}` was a tuple. Taught: dict = name/value pairs (like a JS object), tuple = positional; psycopg rows are tuples by default, dicts with `dict_row`. No check yet. 2026-12-18: met the one-item tuple `(min_km,)`; read the trailing comma as "an empty value". Taught: the comma makes the tuple, `(5)` is just 5. Not yet demonstrated. 2026-12-29: asked why `(a, b)` has no extra comma when `(a,)` does (explained), then wrote a three-value tuple correctly.

## env-and-environment-variables

- status: practicing
- depends-on: secrets-and-dotenv
- introduced: 2026-12-17
- last-reviewed: 2026-12-22
- evidence: Taught the `.env` line format (`NAME=value`, no spaces around `=`, no quotes) and the `DATABASE_URL` naming convention; wrote the line correctly in `backend/.env`. Reading it from Python comes next task. 2026-12-17: filled `os.environ["DATABASE_URL"]` correctly in `main.py`; predicted a misspelled name would crash on startup — correct (KeyError). Asked what `os`/`os.environ`/`load_dotenv()` are; restated in own words: "load_dotenv() loads the information and os.environ grabs it"; rewrote the code comment in their own words. 2026-12-22: described a shared online database (like Supabase) that every app connects to by URL.

## what-is-an-api

- status: seed
- depends-on: http-requests-and-responses
- introduced: —
- last-reviewed: —
- evidence: —

## api-keys-and-secrets

- status: seed
- depends-on: what-is-an-api, secrets-and-dotenv
- introduced: —
- last-reviewed: —
- evidence: —

## oauth-flow

- status: seed
- depends-on: what-is-an-api, api-keys-and-secrets
- introduced: —
- last-reviewed: —
- evidence: —

## access-and-refresh-tokens

- status: seed
- depends-on: oauth-flow
- introduced: —
- last-reviewed: —
- evidence: —

## calling-an-external-api

- status: seed
- depends-on: access-and-refresh-tokens
- introduced: —
- last-reviewed: —
- evidence: —

## storing-tokens-safely

- status: seed
- depends-on: access-and-refresh-tokens, database-connections
- introduced: —
- last-reviewed: —
- evidence: —

## syncing-and-deduplication

- status: seed
- depends-on: calling-an-external-api, sql-insert
- introduced: —
- last-reviewed: —
- evidence: —

## recharts

- status: seed
- depends-on: react-components
- introduced: —
- last-reviewed: —
- evidence: —

## filtering-data

- status: seed
- depends-on: recharts
- introduced: —
- last-reviewed: —
- evidence: —

## react-forms

- status: practicing
- depends-on: react-state
- introduced: 2026-12-22
- last-reviewed: 2026-12-30
- evidence: — 2026-12-22: connected the first text box (`value` + `onChange`) correctly. Reasoned that a box with `value="hello"` always goes back to hello. The other three boxes were written for them and then walked through. Wrote `addExercise` with hints: first pushed the whole array as one item, then fixed it. Adding squat works in the browser. 2026-12-23: wrote the lines that clear the boxes, and explained that the boxes show state through `<input>` and `onChange`, so they need a reset after adding. 2026-12-30: thought at first that typing also changes `info.weight_lbs`, then that the state changes when the button is pressed. Worked out that it is because the box uses `onChange`, not `onClick`.

## post-requests

- status: practicing
- depends-on: fetch, endpoints-and-routes
- introduced: 2026-12-23
- last-reviewed: 2026-12-30
- evidence: Tested their POST endpoint from `/docs` and said a refresh would not show Dips yet, because nothing had been sent to the database. Later added the `INSERT` and saw Dips on the page after a refresh. Wrote the page side (`method`, `headers`, `body`) from a songs example. Said the body is the new exercise, and the headers tell the backend how to handle it. 2026-12-28: from memory after five days: Add sends the info in the body to the backend, which saves it to the database. Tested the form: the new exercise was still there after a refresh. 2026-12-29: wrote `POST /lifting_sets` using their own `add_exercise` as a guide, and tested it from `/docs`; the row was in the table. 2026-12-30: wrote the POST for a set with the right URL, method and fields. First sent `info.weight_lbs` and `info.reps`, then switched to the state variables after an explanation. Saved a real set from the page.

## input-validation

- status: practicing
- depends-on: post-requests
- introduced: 2026-12-21
- last-reviewed: 2026-12-30
- evidence: — 2026-12-21: connected `min_km: float` to rejecting a value that is not a number, and said starting from that would have made the `%s` explanation easier. 2026-12-23: compared Pydantic's `BaseModel` to unmarshalling in Go. A wrong type or missing field gives a 422 before the function runs (explained). 2026-12-30: suggested unprompted to check the values before logging, and brought up negative values. First put the check in the component body, then moved it into `logSet` after an explanation. Later the same day: allowed a weight of 0 by changing `<=` to `<`, and said an empty box converts to 0. Thought that change was enough and asked why another check was needed; added the `weight === ''` condition after a trace of the empty box (the condition was given).

## computing-derived-values

- status: seed
- depends-on: sql-select
- introduced: —
- last-reviewed: —
- evidence: —

## hosted-postgres

- status: seed
- depends-on: postgres-setup
- introduced: —
- last-reviewed: —
- evidence: —

## deploying-a-backend

- status: seed
- depends-on: fastapi-basics, env-and-environment-variables
- introduced: —
- last-reviewed: —
- evidence: —

## deploying-a-static-frontend

- status: seed
- depends-on: vite
- introduced: —
- last-reviewed: —
- evidence: —

## production-environment-variables

- status: seed
- depends-on: env-and-environment-variables, deploying-a-backend
- introduced: —
- last-reviewed: —
- evidence: —

## production-vs-development-config

- status: seed
- depends-on: production-environment-variables
- introduced: —
- last-reviewed: —
- evidence: —

## reading-free-tier-limits

- status: seed
- depends-on: none
- introduced: —
- last-reviewed: —
- evidence: —

## git-branches

- status: introduced
- depends-on: commits
- introduced: 2026-12-22
- last-reviewed: 2026-12-22
- evidence: — (parked 2026-08-27 at the learner's request; comes due in section 5, on that section's feature branch) 2026-12-22: asked why not just work in `main`, and when to branch; picked the name `feature/workout-plans` and created the branch with `git switch -c`. Has not committed on it or merged it yet.

## pull-requests

- status: seed
- depends-on: git-branches, github
- introduced: —
- last-reviewed: —
- evidence: — (parked 2026-08-27; comes due in section 5 when its feature branch merges back)

## reviewing-a-diff

- status: seed
- depends-on: commits
- introduced: —
- last-reviewed: —
- evidence: —

## writing-a-good-plan

- status: introduced
- depends-on: none
- introduced: 2026-08-20
- last-reviewed: 2026-08-20
- evidence: Walked every stack decision and pushed back on two of them (React over plain HTML, raw SQL over an ORM) with reasons.

## agent-memory-and-claude-md

- status: seed
- depends-on: none
- introduced: —
- last-reviewed: —
- evidence: —

## react-re-render

- status: practicing
- depends-on: react-state
- introduced: 2026-12-21
- last-reviewed: 2026-12-28
- evidence: 2026-12-21: guessed that a state update makes React return an updated app; the "same function called again" wording was supplied. 2026-12-28: said only the list changes after Add and the rest of the page stays the same. Mixed up "refresh" and "re-render" at first, then restated it: submitting a form tries to reload the page, `e.preventDefault()` stops that, and we only want to re-render the list.

## ternary-operator

- status: practicing
- depends-on: short-circuit-conditional-rendering
- introduced: 2026-12-21
- last-reviewed: 2026-12-21
- evidence: 2026-12-21: asked for it, then rewrote their own four-line `if` as `longOnly ? 5 : 0` correctly on the first try.

## onclick-handlers

- status: practicing
- depends-on: arrow-function-syntax, react-state
- introduced: 2026-12-21
- last-reviewed: 2026-12-29
- evidence: 2026-12-21: asked how to read `onClick={() => ...}`, then wrote a working toggle button with `setLongOnly(!longOnly)` after a parallel example. Restated that braces inside JSX mean "this is JavaScript". 2026-12-29: wrote three buttons that call `setScreen(...)` correctly.

## let-vs-const

- status: practicing
- depends-on: typescript-basics
- introduced: 2026-12-21
- last-reviewed: 2026-12-22
- evidence: 2026-12-21: reassigned a `const`, then fixed it with `let` after the rule was explained. 2026-12-22: asked several times how `const` fits with changing data; concluded in own words that it "only stops us from changing where the pointer is pointing at".

## memory-vs-disk

- status: practicing
- depends-on: postgres-setup
- introduced: 2026-12-22
- last-reviewed: 2026-12-22
- evidence: Predicted the three rows would survive a full Postgres restart, then restarted it and saw them. After memory vs disk was explained, correctly said a plain Python list would be empty after a uvicorn restart because it exists only in RAM.

## schema-file

- status: practicing
- depends-on: tables-and-schemas
- introduced: 2026-12-22
- last-reviewed: 2026-12-22
- evidence: Asked what the file is for before writing it. Reasoned unprompted that recreating the tables would not bring the data back. Wrote `backend/schema.sql` themselves, predicted it would fail on the real database because the tables already exist, ran it and confirmed.

## database-backups

- status: seed
- depends-on: schema-file
- introduced: —
- last-reviewed: —
- evidence: — (`pg_dump` mentioned 2026-12-22; comes due once real lifting sets are being logged)

## sql-update-and-delete

- status: practicing
- depends-on: sql-where, primary-keys
- introduced: 2026-12-28
- last-reviewed: 2026-12-28
- evidence: Answered that without the `WHERE`, any id would delete all the exercises. Wrote `delete_exercise` with `WHERE id = %s` and `(id,)` correctly. UPDATE not covered yet.

## sql-aggregates

- status: seed
- depends-on: sql-select
- introduced: —
- last-reviewed: —
- evidence: —

## login-and-sessions

- status: seed
- depends-on: http-requests-and-responses, secrets-and-dotenv
- introduced: —
- last-reviewed: —
- evidence: —

## related-tables

- status: practicing
- depends-on: primary-keys, tables-and-schemas
- introduced: 2026-12-22
- last-reviewed: 2026-12-30
- evidence: Suggested two tables unprompted: one for the list of plans, one for the exercises in each. First version linked them by repeating the plan's name. After being shown that a rename breaks that, said they didn't know, then reasoned that the plan's unique id should identify which plan an exercise belongs to. Asked how `plan_id` got connected and restated it: the plan is added first, then the exercises. 2026-12-30: asked to have their own table columns explained again before fixing the URL (`id` and `plan_id`). Check again.

## http-methods

- status: practicing
- depends-on: http-requests-and-responses
- introduced: 2026-12-23
- last-reviewed: 2026-12-29
- evidence: Asked how a GET and a POST can share the same path (explained: the method is matched too). Asked whether "method" means GET and POST. Wants to build DELETE next. 2026-12-28: wrote a `@app.delete` endpoint and called it from the page with `method: "DELETE"`. 2026-12-29: first wrote `@app.get` for the endpoint that saves a set, then changed it to `@app.post` after a hint. The 405 a wrong method gives was explained, not predicted.

## spread-operator

- status: practicing
- depends-on: let-vs-const
- introduced: 2026-12-22
- last-reviewed: 2026-12-23
- evidence: Asked for the difference between `...exercises` and `exercises`, then used `push(...exercises)` correctly. Their own code comment about it is still worded backwards, so check this again. 2026-12-23: wrote out that `new_list = [...exercises, data]` followed by `setExercises(new_list)` is the same as the one-line version. Still said that `...` unpacks into a list; corrected (it takes items out, `[]` makes the list). Check again.

## immutable-state-updates

- status: introduced
- depends-on: react-state, spread-operator
- introduced: 2026-12-22
- last-reviewed: 2026-12-22
- evidence: Told that React compares pointers, so the list has to be a new array. Built a new array and passed it to `setExercises`. No independent check yet.

## closures

- status: introduced
- depends-on: arrow-function-syntax
- introduced: 2026-12-22
- last-reviewed: 2026-12-22
- evidence: Asked how a function can live inside a function, and whether Python and Go allow it. No check yet.

## plan-vs-log

- status: practicing
- depends-on: tables-and-schemas
- introduced: 2026-12-22
- last-reviewed: 2026-12-29
- evidence: First thought the plan was based on `lifting_sets`. After the split was explained, said that finishing a workout from the plan is what logs a row in `lifting_sets`. Suggested unprompted that the plan needs its own Postgres table. 2026-12-22 (evening): described the flow unprompted: open Upper 1, see the exercises, press done after one set, and that set gets added to the lifting table. Used that to reason about what the plan table must hold. 2026-12-29: from memory after a week: getting 6 reps on one set does not change the reps shown in the plan; changing the plan is a separate, manual edit.

## foreign-keys

- status: introduced
- depends-on: related-tables, primary-keys
- introduced: 2026-12-22
- last-reviewed: 2026-12-22
- evidence: Left `REFERENCES` out at first, then added `REFERENCES plans(id)` correctly from an albums/songs example. Worked out that `plans` has to come before `plan_exercises`. Asked whether `REFERENCES` creates the foreign key by itself, and what a foreign key helps with (explained, not checked). Not tried yet: inserting `plan_id` 99 to see the rejection.

## sql-order-by

- status: introduced
- depends-on: sql-select
- introduced: 2026-12-22
- last-reviewed: 2026-12-28
- evidence: Used `ORDER BY id` in `/plan_exercises` after being told Postgres promises no order without it. No check yet. 2026-12-28: left `ORDER BY id` out of `/plans` although it was asked for, then added it after the reason was explained. Still no check.

## pydantic-models

- status: practicing
- depends-on: fastapi-basics, json, input-validation
- introduced: 2026-12-23
- last-reviewed: 2026-12-29
- evidence: Chose exercise, weight, sets and reps as fields and left out `id`; was unsure about `plan_id` (explained). Wrote `NewExercise` with correct types. Asked what `(BaseModel)` does, then restated it: `NewExercise` inherits the code that reads the notes and fills in the fields. 2026-12-29: wrote `NewSet` with three correct fields and types, without an example.

## path-parameters

- status: practicing
- depends-on: endpoints-and-routes, query-parameters
- introduced: 2026-12-28
- last-reviewed: 2026-12-28
- evidence: Wrote `/plan_exercises/{id}` with a matching parameter, then renamed it to `exercise_id` in all four places. Asked whether the name has to match the table's column (no) and whether the path and the parameter must match (yes, explained).

## array-filter

- status: practicing
- depends-on: callbacks, immutable-state-updates
- introduced: 2026-12-28
- last-reviewed: 2026-12-28
- evidence: Asked for the real type definition of `filter` instead of a summary. Asked if there was another way to remove one item. Filled in the condition `exercise.id !== songId` correctly, with a songs example to go by.

## where-code-goes

- status: introduced
- depends-on: react-components
- introduced: 2026-12-28
- last-reviewed: 2026-12-30
- evidence: Asked how to know to start with the backend, and how to choose a file for new code. Summed it up as: anything about planning workouts goes in `WorkoutPlan.tsx`, and the rest depends. No check yet. 2026-12-30: asked how to know that the check belongs in `logSet`. Said the question "when should this run?" made sense. No check yet.

## sql-current-date

- status: practicing
- depends-on: sql-insert
- introduced: 2026-12-29
- last-reviewed: 2026-12-30
- evidence: Said the page doesn't need to send the date because it can be worked out when the set is saved, without knowing the syntax. Used `CURRENT_DATE` correctly after an example on `runs`. 2026-12-30: used `CURRENT_DATE` alone in a `WHERE`, to get only today's sets.

## duplicate-submissions

- status: practicing
- depends-on: post-requests
- introduced: 2026-12-29
- last-reviewed: 2026-12-30
- evidence: Answered that tapping log twice saves the set twice, and that the backend can't tell the second one was a mistake. 2026-12-30: predicted that a second tap saves again, with 0 and 0 because the boxes were just emptied. Added the lock with `setSaving` and reported that a set was posted only once (one new row in the table). At first had no clue when the button could be tapped again; after a trace of `saving`, explained that turning it on above the check would lock the button forever, because an invalid input returns early.

## client-side-routing

- status: seed
- depends-on: react-state
- introduced: —
- last-reviewed: —
- evidence: — (2026-12-29: asked why the back button won't move between screens, and suggested remembering the previous URL in a variable. Comes due in section 8 if they choose to add a router.)

## string-literal-types

- status: practicing
- depends-on: typescript-basics
- introduced: 2026-12-29
- last-reviewed: 2026-12-29
- evidence: Wrote `useState<'home' | 'edit' | 'workout'>('home')` from a music app example. Questioned why a string can be a type, then worked out unprompted that `<2>` is a number type that only allows 2.

## jsx-fragments

- status: practicing
- depends-on: jsx
- introduced: 2026-12-29
- last-reviewed: 2026-12-29
- evidence: Wrapped two buttons in `<>...</>` from an example. Later put two elements side by side, got "JSX expressions must have one parent element", and fixed it with `<>` themselves.

## component-unmounting

- status: practicing
- depends-on: react-state, short-circuit-conditional-rendering
- introduced: 2026-12-29
- last-reviewed: 2026-12-29
- evidence: Predicted that the plan goes back to Upper 1 after leaving the edit screen, because switching screens resets the state; said it was a feeling and wasn't sure why. The reason, and why state in `App` survives, was explained.

## exports-and-imports

- status: introduced
- depends-on: react-components
- introduced: 2026-12-29
- last-reviewed: 2026-12-30
- evidence: Exported and imported `LogWorkout` correctly, then asked what `export default` does (explained). No check yet. 2026-12-30: asked what `export` does, then summed it up as letting other files use it.

## props

- status: practicing
- depends-on: react-components, typescript-basics
- introduced: 2026-12-30
- last-reviewed: 2026-12-30
- evidence: Took many questions. Worked out that the tag makes a struct and that the struct is what the function accepts. Asked why the type cannot be just `Exercise`, and what connects the three names. First left `info=` out of the tag, then added it after a hint. Check again.

## destructuring

- status: introduced
- depends-on: props
- introduced: 2026-12-30
- last-reviewed: 2026-12-30
- evidence: Said that `{ info }` unpacks the object so `info.id` can be used directly, then lost the point of it. Asked for the word for it. Wrote a code comment that describes it correctly. Check again.

## state-per-list-item

- status: practicing
- depends-on: props, react-state, list-rendering
- introduced: 2026-12-30
- last-reviewed: 2026-12-30
- evidence: Predicted that with one shared `weight` state the other nine boxes change too. Asked whether the state could be set inside the `.map` instead (explained why not). Concluded that several exercises that are each edited on their own need their own component.

## rules-of-hooks

- status: introduced
- depends-on: react-state
- introduced: 2026-12-30
- last-reviewed: 2026-12-30
- evidence: Told that `useState` cannot be called inside a `.map`. No check yet.
