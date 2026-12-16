import { useState } from 'react'
import './App.css'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

const CHIAVE = 'todo-tasks'

function caricaStato() {
  const testo = localStorage.getItem(CHIAVE)
  if (testo === null) return []

  try {
    const dati = JSON.parse(testo)
    return Array.isArray(dati) ? dati : []
  } catch (errore) {
    console.error('Dati salvati non validi, riparto da zero:', errore.message)
    return []
  }
}

function salvaStato(tasks) {
  localStorage.setItem(CHIAVE, JSON.stringify(tasks))
}

function App() {
  const [tasks, setTasks] = useState(caricaStato)

  // Un solo posto che aggiorna lo stato e lo salva
  function aggiorna(nuoviTasks) {
    setTasks(nuoviTasks)
    salvaStato(nuoviTasks)
  }

  function aggiungiTask(title) {
    aggiorna([...tasks, { id: Date.now(), title: title, completed: false }])
  }

  function toggleTask(id) {
    aggiorna(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ))
  }

  function eliminaTask(id) {
    aggiorna(tasks.filter(t => t.id !== id))
  }

  function modificaTask(id, nuovoTitolo) {
    aggiorna(tasks.map(t =>
      t.id === id ? { ...t, title: nuovoTitolo } : t
    ))
  }

  const completati = tasks.filter(t => t.completed).length

  return (
    <main className="app">
      <h1 className="intestazione">I miei task</h1>
      <TodoInput onAggiungi={aggiungiTask} />
      <TodoList
        tasks={tasks}
        onToggle={toggleTask}
        onElimina={eliminaTask}
        onModifica={modificaTask}
      />
      <p id="info" className="riepilogo">
        Totali: {tasks.length} · Completati: {completati}
      </p>
    </main>
  )
}

export default App
