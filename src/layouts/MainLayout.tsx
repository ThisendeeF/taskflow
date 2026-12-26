
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import { useTaskStore } from '../store/taskStore'

function MainLayout() {
  const loadTasks = useTaskStore(
    (state) => state.loadTasks
  )

  useEffect(() => {
    void loadTasks()
  }, [loadTasks])

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default MainLayout
