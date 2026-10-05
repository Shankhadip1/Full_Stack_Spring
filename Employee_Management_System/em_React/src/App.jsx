import React from 'react'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import HeaderComponent from './components/HeaderComponent'
import FooterComponent from './components/FooterComponent'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddEmployee from './components/AddEmployee'
import Login from './components/Login'
import Register from './components/Register'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <HeaderComponent/>
    <Routes>
      {/* public */}
      <Route path='/login' element={ <Login/> }></Route>
      <Route path='/register' element={ <Register/> }></Route>

      {/* protected: redirect to /login when not logged in */}
      <Route path='/' element={ <ProtectedRoute><ListEmployeeComponent/></ProtectedRoute> }></Route>
      <Route path='/employee' element={ <ProtectedRoute><ListEmployeeComponent/></ProtectedRoute> }></Route>
      <Route path='/add-employee' element={ <ProtectedRoute><AddEmployee/></ProtectedRoute> }></Route>
      <Route path='/edit-employee/:id' element={ <ProtectedRoute><AddEmployee/></ProtectedRoute> }></Route>
    </Routes>

    <FooterComponent/>
    </BrowserRouter>
    </>
  )
}

export default App
