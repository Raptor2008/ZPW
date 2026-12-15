import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const imie = "Jan"
  let rok = new Date().getFullYear();

  return (
    <div>
      <h1>Moja pierwsza aplikacja</h1>
      <p>Cześć, {imie}</p>
      <p>Mamy rok, {rok}</p>
    </div>
  )

}

export default App
