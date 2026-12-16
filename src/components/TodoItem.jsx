import { useState } from 'react'

function TodoItem({ task, onToggle, onElimina, onModifica }) {
  const [inModifica, setInModifica] = useState(false)
  const [bozza, setBozza] = useState(task.title)

  function apri() {
    setBozza(task.title)
    setInModifica(true)
  }

  function salva() {
    if (bozza.trim() !== '') {
      onModifica(task.id, bozza.trim())
    }
    setInModifica(false)
  }

  return (
    <li className={task.completed ? 'elemento completato' : 'elemento'}>
      {inModifica ? (
        <input
          className="campo"
          value={bozza}
          onChange={e => setBozza(e.target.value)}
          onBlur={salva}
          onKeyDown={e => { if (e.key === 'Enter') salva() }}
          autoFocus
        />
      ) : (
        <span
          className={task.completed ? 'titolo fatto' : 'titolo'}
          onClick={() => onToggle(task.id)}
        >
          {task.title}
        </span>
      )}
      <button className="bottone-modifica" onClick={apri}>✎</button>
      <button className="bottone-elimina" onClick={() => onElimina(task.id)}>×</button>
    </li>
  )
}

export default TodoItem
