import { useRecoilState } from 'recoil'
import { filterState } from '../atoms/filterState'

const FILTER_OPTIONS = [
  { value: 'all', label: 'Todas' },
  { value: 'completed', label: 'Concluidas' },
  { value: 'pending', label: 'Pendentes' },
]

function TaskFilters() {
  const [filter, setFilter] = useRecoilState(filterState)

  return (
    <div className="task-filters">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={filter === option.value ? 'active' : ''}
          onClick={() => setFilter(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export default TaskFilters
