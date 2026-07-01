import { useState, useEffect } from 'react'
import Header from './components/Header'

function App() {

  const [treinos, setTreinos] = useState([])

  useEffect(() => {
    const buscarTreinos = async () => {
      const res = await fetch('http://localhost:3000/treinos')
      const data = await res.json()
      setTreinos(data.treinos)
    }
    buscarTreinos()
  }, [])

  return (
    <div>
      <Header />
      {treinos.map(treinos => (
        <div key={treinos.id}>

          <p>{treinos.nome}</p>
        </div>
      ))}
    </div>
  )
}

export default App