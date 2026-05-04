import { useState } from 'react'
import { useSetRecoilState } from 'recoil'
import { tasksState } from '../atoms/tasksState'

function TaskForm() {
  const [title, setTitle] = useState('')
  const setTasks = useSetRecoilState(tasksState)

  const handleSubmit = (event) => {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      return
    }

    setTasks((previousTasks) => [
      ...previousTasks,
      {
        id: crypto.randomUUID(),
        title: trimmedTitle,
        completed: false,
      },
    ])

    setTitle('')
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Digite uma nova tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button type="submit">Adicionar</button>
    </form>
  )
}

export default TaskForm
