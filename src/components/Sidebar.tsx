import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ListChecks, ListTodo, LogOut, Menu, X } from 'lucide-react'
import { categories } from '../utils/categories'
import { categoryIcons } from '../utils/categoryIcons'
import { useTaskStore } from '../store/taskStore'
import { useAuthStore } from '../store/authStore'

function Sidebar() {
  const tasks = useTaskStore((state) => state.tasks)
  const signOut = useAuthStore((state) => state.signOut)
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <NavLink className="sidebar-brand" to="/" onClick={closeMenu}>
          <span className="brand-icon">
            <ListChecks size={23} aria-hidden="true" />
          </span>
          <span>My Task Manager</span>
        </NavLink>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="workspace-navigation"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      <nav
        id="workspace-navigation"
        className={`sidebar-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="nav-section">
          <h2 className="nav-heading">Workspace</h2>
          <NavLink to="/" end onClick={closeMenu}>
            <span className="nav-label">
              <LayoutDashboard size={18} aria-hidden="true" /> Overview
            </span>
          </NavLink>

          <NavLink to="/tasks" onClick={closeMenu}>
            <span className="nav-label">
              <ListTodo size={18} aria-hidden="true" /> All Tasks
            </span>
          </NavLink>
        </div>

        <div className="nav-section">
          <h2 className="nav-heading">My Spaces</h2>
          {categories.map((category) => {
            const Icon = categoryIcons[category]

            return (
              <NavLink
                key={category}
                to={`/spaces/${category.toLowerCase()}`}
                onClick={closeMenu}
              >
                <span className="nav-label">
                  <Icon size={18} aria-hidden="true" /> {category}
                </span>
                <span className="task-count">
                  {tasks.filter((task) => task.category === category).length}
                </span>
              </NavLink>
            )
          })}
        </div>
      </nav>

      <div className="sidebar-account">
        <div className="account-info">
          <div className="account-avatar" aria-hidden="true">S</div>
          <div>
            <strong>Demo Student</strong>
            <span>Personal workspace</span>
          </div>
        </div>
        <button type="button" className="logout-button" onClick={signOut}>
          <LogOut size={18} aria-hidden="true" /> Sign out
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
