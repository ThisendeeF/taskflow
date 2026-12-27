import {
  HashRouter,
  Routes,
  Route,
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import ProtectedRoute from './components/ProtectedRoute'

import HomePage from './pages/HomePage'
import TasksPage from './pages/TasksPage'
import SpacePage from './pages/SpacePage'
import TaskDetailsPage from './pages/TaskDetailsPage'
import CreateTaskPage from './pages/CreateTaskPage'
import CreateSpacePage from './pages/CreateSpacePage'
import EditTaskPage from './pages/EditTaskPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'

import './App.css'

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />

            <Route
              path="tasks"
              element={<TasksPage />}
            />

            <Route
              path="tasks/new"
              element={<CreateTaskPage />}
            />

            <Route
              path="tasks/:id"
              element={<TaskDetailsPage />}
            />

            <Route
              path="tasks/:id/edit"
              element={<EditTaskPage />}
            />

            <Route
              path="new-space"
              element={<CreateSpacePage />}
            />

            <Route
              path="spaces/:category"
              element={<SpacePage />}
            />

            <Route
              path="*"
              element={<NotFoundPage />}
            />
          </Route>
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App