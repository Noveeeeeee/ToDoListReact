import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// 1. Dove vive lo stato
// Vanilla: in main.js, in una variabile globale tasks che le azioni riassegnano.
// React: in App.jsx, con useState. TodoInput e TodoItem hanno solo stati locali (il testo che scrivo e la modifica).
// 2. Quante volte compare render()
// Vanilla: 6 volte, 1 definizione e 5 chiamate (nelle 4 azioni e all'avvio). Se ne dimentico una, i dati cambiano ma lo schermo no.
// React: nessuna, ridisegna da solo quando chiamo setTasks.
// 3. Come si sa su quale task ho cliccato
// Vanilla: un solo listener sulla lista, che trova la riga con closest("li") e legge l'id da dataset.id, convertito con Number().
// React: ogni riga ha onClick={() => onToggle(task.id)}, l'id è già a disposizione.
// 4. Righe rimaste identiche
// localStorage con la chiave "todo-tasks", JSON.stringify e JSON.parse.
// Le tre formule: spread per aggiungere, map per completare, filter per eliminare.
// Date.now() per l'id, trim() per i task vuoti, preventDefault() nel form.
// Il conteggio dei completati con filter.
