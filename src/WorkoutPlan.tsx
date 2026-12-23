import { useEffect, useState } from 'react'

type Exercise = {
  id: number
  exercise: string
  sets: number
  weight_lbs: number
  reps: number
}

function WorkoutPlan() {
  const [exercises, setExercises] = useState<Exercise[]>([]) // start with an empty list 
  const [name, setName] = useState<string>('');
  const [sets, setSets] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>('');
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadWorkouts() {
      try {
        const response = await fetch("http://localhost:8000/plan_exercises?plan_id=1")
        const data = await response.json()
        setError(null)
        setExercises(data)
      } catch (err) {
        setError("failed to load workouts")
      }
    } 
    loadWorkouts()
  }, [])
 
  function addExercise(e: React.SubmitEvent) {
    e.preventDefault();
    const newList = []  
    newList.push(...exercises) // ... adds everything as a list, if exercise then its a list inside a list 
    newList.push({id: Date.now(), exercise: name, sets: Number(sets), weight_lbs: Number(weight), reps: Number(reps)})
    setExercises(newList)

    // to reset the stuff so we can add new workout
    setName('');
    setSets('');
    setWeight('');
    setReps('');
  }

  return (
    <section id="plan">
      <h2>My plan</h2>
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
          </li>  
        ))}
      </ul>
    </section>
  )
}

export default WorkoutPlan
