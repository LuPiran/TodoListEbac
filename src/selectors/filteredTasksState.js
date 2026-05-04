import { selector } from 'recoil'
import { filterState } from '../atoms/filterState'
import { tasksState } from '../atoms/tasksState'

export const filteredTasksState = selector({
  key: 'filteredTasksState',
  get: ({ get }) => {
    const tasks = get(tasksState)
    const filter = get(filterState)

    if (filter === 'completed') {
      return tasks.filter((task) => task.completed)
    }

    if (filter === 'pending') {
      return tasks.filter((task) => !task.completed)
    }

    return tasks
  },
})
