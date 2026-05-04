import './App.css'
import TaskFilters from './components/TaskFilters'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

function App() {
  return (
    <main className="app">
      <h1>Lista de Tarefas</h1>
      <TaskForm />
      <TaskFilters />
      <TaskList />
    </main>
  )
}

export default App
