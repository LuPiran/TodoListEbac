import { useRecoilValue, useSetRecoilState } from 'recoil'
import { tasksState } from '../atoms/tasksState'
import { filteredTasksState } from '../selectors/filteredTasksState'

function TaskList() {
  const filteredTasks = useRecoilValue(filteredTasksState)
  const setTasks = useSetRecoilState(tasksState)

  const toggleTask = (taskId) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const removeTask = (taskId) => {
    setTasks((previousTasks) => previousTasks.filter((task) => task.id !== taskId))
  }

  if (!filteredTasks.length) {
    return <p className="empty-state">Nenhuma tarefa encontrada para este filtro.</p>
  }

  return (
    <ul className="task-list">
      {filteredTasks.map((task) => (
        <li key={task.id}>
          <span className={task.completed ? 'completed' : ''}>{task.title}</span>
          <div className="actions">
            <button type="button" onClick={() => toggleTask(task.id)}>
              {task.completed ? 'Desmarcar' : 'Concluir'}
            </button>
            <button type="button" className="danger" onClick={() => removeTask(task.id)}>
              Remover
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default TaskList
