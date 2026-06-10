import { useState } from 'react'

function Carte({ titre, description }) {
  const [clics, setClics] = useState(0)

  return (
    <div style={{ border: "2px solid #6C63FF", borderRadius: "8px", padding: "16px", margin: "8px" }}>
      <h2>{titre}</h2>
      <p>{description}</p>
      <button onClick={() => setClics(clics + 1)}>
        Cliqué {clics} fois
      </button>
    </div>
  )
}

function App() {
  return (
    <div style={{ padding: "32px" }}>
      <h1>Mes cartes React</h1>
      <Carte titre="JavaScript" description="Le langage du web" />
      <Carte titre="React" description="Une librairie pour créer des interfaces" />
      <Carte titre="Vite" description="Un outil pour démarrer rapidement" />
    </div>
  )
}

export default App