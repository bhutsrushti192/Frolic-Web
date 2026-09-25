import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LoginPage from './Pages/LoginPage'
import Layout from './Component/Layout'
import Institute from './Pages/Institute'
import Registerpage from './Pages/Registerpage'
import Department from './Pages/Department'
import Event from './Pages/Event'
import Events from './Pages/Events'
import ProtectedRoute from './Component/ProtectedRoute'
import { AuthProvider } from './context/AuthProvider'
import Users from './Pages/Users'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AuthProvider>
     <BrowserRouter>
     <Routes>
      <Route path='/login' element={<LoginPage/>}></Route>
      <Route path='/register' element={<Registerpage/>}></Route>
      <Route path='/' element={<ProtectedRoute><Layout/></ProtectedRoute>}>
      <Route path='/institute' element={<ProtectedRoute><Institute/></ProtectedRoute>}></Route>
      <Route path='/department' element={<ProtectedRoute><Department/></ProtectedRoute>}></Route>
      <Route path='/event' element={<ProtectedRoute><Event/></ProtectedRoute>}></Route>
      <Route path='/users' element={<ProtectedRoute><Users/></ProtectedRoute>}></Route>
      {/* <Route path='/Events' element={<Events/>}></Route> */}
      </Route>
     </Routes>
     </BrowserRouter>
     </AuthProvider>
    </>
  )
}

export default App
