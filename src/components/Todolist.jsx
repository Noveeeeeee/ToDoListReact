import TodoItem from './TodoItem'

function TodoList({ tasks, onToggle, onElimina, onModifica }) {
  if (tasks.length === 0) {
    return <p className="vuoto">Nessun task. Aggiungine uno qui sopra.</p>
  }

  return (
    <ul className="lista">
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onElimina={onElimina}
          onModifica={onModifica}
        />
      ))}
    </ul>
  )
}

export default TodoList
