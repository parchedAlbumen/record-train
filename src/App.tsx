import { useEffect, useState } from 'react'
import './App.css'
import WorkoutPlan from './WorkoutPlan'

type Run = {
  id: number
  date: string
  distance_km: number
  duration_min: number
}

function App() {
  const [runs, setRuns] = useState<Run[]>([])
  const [error, setError] = useState<string | null>(null) //we want to display that error existed, instead of handling it silently
  const [longOnly, setLongOnly] = useState<boolean>(false)
  
  useEffect(() => {
    async function loadRuns() {
      try {
        let min_km = longOnly ? 5 : 0
        const response = await fetch(`http://localhost:8000/runs?min_km=${min_km}`)
        if (!response.ok) throw new Error("load failed")
        const data = await response.json()
        setError(null)
        setRuns(data)
      } catch (err) {
        setError("failed to load runs!")
      }
    }
    loadRuns()
  }, [longOnly])

  return (
    <>
      <h1>hello chatty chat </h1>
      <WorkoutPlan />

      <section id="runs">
        <h2>Your runs</h2>
        {error && <p>{error}</p>}
        <button
          type="button"
          className="onlyLong"
          onClick={() => setLongOnly(!longOnly)}>
            click the button bruh
        </button>
        <ul>
          {runs.map((run) => (
            <li key={run.id}>
                {run.date} - {run.distance_km}km in {run.duration_min} min
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default App
