import { useState, useEffect } from 'react'
import './App.css'

/* ========== 1. COSTANTI E CARICAMENTO ========== */
const CHIAVE = 'todo-tasks'
const CHIAVE_NOME = 'todo-nome'

// Es 5: caricamento resistente ai dati rotti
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

/* ========== 2. COMPONENTE BENVENUTO (Es 7) ========== */
function Benvenuto() {
  const [nome, setNome] = useState(() => localStorage.getItem(CHIAVE_NOME) || '')
  const [nomeInserito, setNomeInserito] = useState('')

  function confermaNome() {
    const valore = nomeInserito.trim()
    if (valore === '') return
    localStorage.setItem(CHIAVE_NOME, valore)
    setNome(valore)
  }

  if (nome) {
    return <p className="benvenuto">Ciao <strong>{nome}</strong>, bentornato!</p>
  }

  return (
    <div className="benvenuto">
      <input
        className="campo"
        placeholder="Come ti chiami?"
        value={nomeInserito}
        onChange={(e) => setNomeInserito(e.target.value)}
      />
      <button className="bottone" onClick={confermaNome}>Salva</button>
    </div>
  )
}

/* ========== 3. APP ========== */
function App() {
  // STATO: lo legge da localStorage solo al primo avvio
  const [tasks, setTasks] = useState(caricaStato)
  const [testo, setTesto] = useState('')

  // PERSISTENZA (Es 4): ogni volta che tasks cambia, salvo.
  useEffect(() => {
    localStorage.setItem(CHIAVE, JSON.stringify(tasks))
  }, [tasks])

  /* ---------- AZIONI ---------- */
  function addTask(e) {
    e.preventDefault()
    const titolo = testo.trim()
    setTesto('')
    if (titolo === '') return
    setTasks([...tasks, { id: Date.now(), title: titolo, completed: false }])
  }

  function toggleTask(id) {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        return { ...task, completed: !task.completed }
      }
      return task
    }))
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // Es 9
  function deleteCompletati() {
    if (!confirm('Elimino tutti i task completati?')) return
    setTasks(tasks.filter(task => !task.completed))
  }

  /* ---------- VALORI DERIVATI (Es 2 e Es 8) ---------- */
  const totali = tasks.length
  const completati = tasks.filter(task => task.completed).length
  const daFare = tasks.filter(task => !task.completed).length

  let messaggio
  if (totali === 0) {
    messaggio = 'Nessun task per ora, goditi la giornata!'
  } else if (daFare === 0) {
    messaggio = 'Hai fatto tutto, bravo!'
  } else {
    messaggio = `Ti restano ${daFare} task su ${totali}, ce la fai!`
  }

  /* ---------- VIEW ---------- */
  return (
    <div className="app">
      <header className="intestazione">
        <h1>I miei task</h1>
        <Benvenuto />
      </header>

      <form className="form-task" onSubmit={addTask}>
        <input
          className="campo"
          type="text"
          placeholder="Cosa vuoi fare oggi?"
          autoComplete="off"
          value={testo}
          onChange={(e) => setTesto(e.target.value)}
        />
        <button className="bottone" type="submit">Aggiungi</button>
      </form>

      <ul className="lista">
        {tasks.map(task => (
          <li
            key={task.id}
            className={task.completed ? 'elemento completato' : 'elemento'}
          >
            <span
              className={task.completed ? 'titolo fatto' : 'titolo'}
              onClick={() => toggleTask(task.id)}
            >
              {task.title}
            </span>
            <button
              className="bottone-elimina"
              onClick={() => deleteTask(task.id)}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <footer className="riepilogo">
        <p className="contatori">
          Totali <strong>{totali}</strong> · Completati <strong>{completati}</strong> · Da fare <strong>{daFare}</strong>
        </p>
        <p className="messaggio">{messaggio}</p>

        {/* Es 9: il pulsante compare solo se c'è almeno un completato */}
        {completati > 0 && (
          <button className="bottone bottone-secondario" onClick={deleteCompletati}>
            Elimina i completati ({completati})
          </button>
        )}
      </footer>
    </div>
  )
}

export default App