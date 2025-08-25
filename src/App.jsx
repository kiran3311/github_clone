import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './pages/Login'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import Layout from './layouts/Layout'
import NewProject from './pages/NewProject'
import UserManagement from './pages/UserManagement'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/dashboard' element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path='/newPoject' element={
          <ProtectedRoute>
            <Layout>
              <NewProject />
            </Layout>
          </ProtectedRoute>
        } />

        <Route path='/userManagement' element={
          <ProtectedRoute>
            <Layout>
              <UserManagement />
            </Layout>
          </ProtectedRoute>
        } />

      </Routes>

    </>
  )
}

export default App
