
import { NavLink } from 'react-router-dom'
import { categories } from '../utils/categories'
import { useTaskStore } from '../store/taskStore'

function Sidebar() {
  const tasks = useTaskStore((state) => state.tasks)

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
    </aside>
  )
}

export default Sidebar
