
import { NavLink } from 'react-router-dom'
import { categories } from '../utils/categories'
import { useTaskStore } from '../store/taskStore'
import { LogOut } from 'lucide-react'
import { useAuthStore } from '../store/authStore'

function Sidebar() {
  const tasks = useTaskStore((state) => state.tasks)
  const signOut = useAuthStore((state) => state.signOut)
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        My Task Manager
      </div>

      <nav aria-label="Main navigation">
        <div className="nav-section">
          <NavLink to="/" end>
            Overview
          </NavLink>

          <NavLink to="/tasks">
            All Tasks
          </NavLink>
        </div>

        <div className="nav-section">
          <h2 className="nav-heading">My Spaces</h2>

          {categories.map((category) => (
            <NavLink
              key={category}
              to={`/spaces/${category.toLowerCase()}`}
            >
              <span>{category}</span>

              <span className="task-count">
                {
                  tasks.filter(
                    (task) => task.category === category
                  ).length
                }
              </span>
            </NavLink>
          ))}
        </div>
      </nav>
      <div className="sidebar-account">
      <div className="account-info">
        <div className="account-avatar" aria-hidden="true">
          S
        </div>

        <div>
          <strong>Demo Student</strong>
          <span>Personal workspace</span>
        </div>
      </div>

      <button
        type="button"
        className="logout-button"
        onClick={signOut}
      >
        <LogOut size={18} aria-hidden="true" />
        Sign out
      </button>
    </div>
    </aside>
  )
}

export default Sidebar
