import { useState } from 'react'

type Exercise = {
  id: number
  name: string
  sets: number
  weight_lbs: number
  reps: number
}

function WorkoutPlan() {
  const [exercises, setExercises] = useState<Exercise[]>([
    { id: 1, name: 'bench', sets: 3, weight_lbs: 135, reps: 8 },
    { id: 2, name: 'row', sets: 3, weight_lbs: 115, reps: 8 },
  ])
  const [name, setName] = useState<string>('');
  const [sets, setSets] = useState<string>('');
  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>('');

  function addExercise(e: React.SubmitEvent) {
    e.preventDefault();
    // TODO(you): make newList (the old exercises plus the new one), then save it with setExercises
    const newList = []  
    newList.push(...exercises) // ... adds everything as a list, if exercise then its a list inside a list 
    newList.push({id: Date.now(), name: name, sets: Number(sets), weight_lbs: Number(weight), reps: Number(reps)})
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
      <ul>
        {exercises.map((exercise) => (
          <li key={exercise.id}>
              {exercise.name} - {exercise.weight_lbs}lbs : {exercise.sets}x{exercise.reps}
          </li>  
        ))}
      </ul>
    </section>
  )
}

export default WorkoutPlan
