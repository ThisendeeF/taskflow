
import { HashRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import TasksPage from './pages/TasksPage'
import SpacePage from './pages/SpacePage'
import NotFoundPage from './pages/NotFoundPage'
import './App.css'
import TaskDetailsPage from './pages/TaskDetailsPage'
import CreateTaskPage from './pages/CreateTaskPage'
import EditTaskPage from './pages/EditTaskPage'


function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />

          <Route
            path="tasks"
            element={<TasksPage />}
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
            path="spaces/:category"
            element={<SpacePage />}
          />
          <Route
            path="tasks/new"
            element={<CreateTaskPage />}
          />

          <Route
            path="*"
            element={<NotFoundPage />}
          />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App
