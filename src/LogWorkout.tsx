import { useEffect, useState } from 'react'
import type { Exercise, Plan } from './WorkoutPlan'

type Exercises = {
  exercise: string
  weight_lbs: number
  reps: number 
}

function ProgressPage() {
  const [exercises, setExercises] = useState<Exercises[]>([])  
  const [error, setError] = useState<string | null>(null)
  useEffect(() => {

  async function getCurrentProgress() {
    try {
      const response = await fetch("http://localhost:8000/lifting_sets")
      if (!response.ok) throw new Error("fetching failed")
      const data = await response.json()
      console.log("i got here")

      setError(null)
      setExercises(data)
    } catch {
      setError("failed to load lifting sets")
    }
  }
  getCurrentProgress()
}, [])

  return (
    <>
    <h2>current progress</h2>
    {error && <p>{error}</p>}
    <ul>
      {exercises.map((info) => (
          <li>
            {info.exercise} - {info.weight_lbs} - {info.reps}
          </li>
      ))}
    </ul>
    </>
  )
}

// left info destructs, right info is supposed to be a struct because of tag info={exercise}
function ExerciseRow({ info }: { info: Exercise }) {
  const [weight, setWeight] = useState<string>(String(info.weight_lbs))
  const [reps, setReps] = useState<string>(String(info.reps))
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState<boolean>(false)

  async function logSet() {
    if (weight === '' || Number(weight) < 0 || Number(reps) <= 0) {
      setError("invalid inputs")
      return
    }
    try {
      setSaving(true)
      const response = await fetch("http://localhost:8000/lifting_sets", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({exercise: info.exercise, weight_lbs: Number(weight), reps: Number(reps)})
      })
      if (!response.ok) throw new Error("post failed")
      setError(null)

      // clean up
      setWeight('')
      setReps('')
    } catch {
      setError("failed to save set")
    } finally {
      setSaving(false)
    }
  }

  return (
    <li>
      {info.exercise}
      <input placeholder="Weight (lbs)" type="number" step="any" value={weight} onChange={(e) => setWeight(e.target.value)} />
      <input placeholder="Reps" type="number" value={reps} onChange={(e) => setReps(e.target.value)} />
      <button type="button" disabled={saving} onClick={logSet}>Log</button>
      {error && <p>{error}</p>}
    </li>
  )
}

function LogWorkout() {
  const [plans, setPlans] = useState<Plan[]>([])
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null) // null = no plan picked yet
  const [error, setError] = useState<string | null>(null)
  const [logScreen, setLogScreen] = useState<'workout'| 'current_progress'>('workout')

  useEffect(() => {
    async function loadPlans() {
      try {
        const response = await fetch("http://localhost:8000/plans")
        if (!response.ok) throw new Error("failed to fetch")
        const data = await response.json()
        setError(null)
        setPlans(data)
      } catch {
        setError("failed to load plans")
      }
    }
    loadPlans()
  }, [])

  useEffect(() => {
    if (selectedPlanId === null) return // no plan picked yet, so nothing to load
    async function loadExercises() {
      try {
        const response = await fetch(`http://localhost:8000/plan_exercises?plan_id=${selectedPlanId}`)
        if (!response.ok) throw new Error("failed to fetch")
        const data = await response.json()
        setError(null)
        setExercises(data)
      } catch {
        setError("failed to load exercises")
      }
    }
    loadExercises()
  }, [selectedPlanId])

  return (
    <>
      {logScreen === 'workout' && ( // if we in workout, only show this
    <section id="logWorkout">
      <h2>Workout Logging</h2>
      {error && <p>{error}</p>}
      <button type="button" onClick={() => setLogScreen('current_progress')}> check logged </button>
      {
        plans.map((plan) => (
          <button key={plan.id} type="button" onClick={() => setSelectedPlanId(plan.id)}>{plan.workout_name}</button>
        ))
      }
      <ul>
        {exercises.map((exercise) => (
          <ExerciseRow key={exercise.id} info={exercise}/>
        ))}
      </ul>
    </section>
      )}

      {logScreen === 'current_progress' && (
        <>
          <button type="button" onClick={() => setLogScreen('workout')}> go back </button>
          <ProgressPage />
        </>
      )}
    </>
  )
}

export default LogWorkout
