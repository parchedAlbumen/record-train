import { useEffect, useState } from 'react'

export type Exercise = {
  id: number
  exercise: string
  sets: number
  weight_lbs: number
  reps: number
}

export type Plan = {
  id: number 
  workout_name: string
}

function WorkoutPlan() {
  const [exercises, setExercises] = useState<Exercise[]>([]) // start with an empty list 
  const [name, setName] = useState<string>('');
  const [sets, setSets] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>('');
  const [error, setError] = useState<string | null>(null)
  const [plans, setPlans] = useState<Plan[]>([])
  const [selectedPlanId, setSelectedPlanId] = useState<number>(1)

  useEffect(() => {
    async function loadWorkouts() { 
      try {
        const response = await fetch(`http://localhost:8000/plan_exercises?plan_id=${selectedPlanId}`)
        if (!response.ok) throw new Error("load failed")
        const data = await response.json()
        setError(null)
        setExercises(data)
      } catch (err) {
        setError("failed to load workouts")
      }
    } 
    loadWorkouts()
  }, [selectedPlanId])

  useEffect(() => {
    async function loadPlans() {
      try {
        const response = await fetch("http://localhost:8000/plans") 
        if (!response.ok) throw new Error("load plan failed!")
        const data = await response.json()
        setPlans(data)
      } catch (err) {
        setError("failed to load plans")
      }
    }
    loadPlans()
  }, [])
 
  async function addExercise(e: React.SubmitEvent) {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8000/plan_exercises", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({plan_id: selectedPlanId, exercise: name, sets: Number(sets), weight_lbs: Number(weight), reps: Number(reps)})
      })
      // error check if response actually worked 
      if (!response.ok) throw new Error("save failed")
      const data = await response.json() 
      setError(null)
      setExercises([...exercises, data]) // why add [] 
      // clean up, so u can add more stuff
      setName('') 
      setSets('')
      setReps('')
      setWeight('')
    } catch {
      setError("failed to save exercise")
    }
  }

  async function deleteExercise(exerciseId: number) {
      try {
        const response = await fetch(`http://localhost:8000/plan_exercises/${exerciseId}`, { method: "DELETE"})
        if (!response.ok) throw new Error("delete failed")
        setExercises(exercises.filter((exercise) => exercise.id !== exerciseId))
        setError("")
      } catch {
        setError("failed to delete exercise")
      }
  }

  return (
    <section id="plan">
      <h2>My plans</h2>
      {plans.map((plan) => (
        <button key={plan.id} type="button" onClick={(() => setSelectedPlanId(plan.id))}>{plan.workout_name}</button>
      ))}
      <form onSubmit={addExercise}>
        <input placeholder="Exercise" required value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Sets" type="number" required value={sets} onChange={(e) => setSets(e.target.value)} />
        <input placeholder="Weight (lbs)" type="number" step="any" required value={weight} onChange={(e) => setWeight(e.target.value)} />
        <input placeholder="Reps" type="number" required value={reps} onChange={(e) => setReps(e.target.value)} />
        <button type="submit">Add</button>
      </form>
      <h2>workouts</h2>
      {error && <p>{error}</p>}
      <ul>
        {exercises.map((info) => (
          <li key={info.id}>
              {info.exercise} - {info.weight_lbs}lbs : {info.sets}x{info.reps}
              <button type="button" onClick={() => deleteExercise(info.id)}>Delete</button>
          </li>  
        ))}
      </ul>
    </section>
  )
}

export default WorkoutPlan
