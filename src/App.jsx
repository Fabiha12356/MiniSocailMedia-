import { useState } from 'react'


import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import CreateAccount from './Components/CreateAccount'
import { Route,Routes } from 'react-router-dom'
import Dashboard from './Components/Dashboard'

export const App = () => {
  return (

 <Routes>
  <Route path='/' element={  <CreateAccount/>}/>
  <Route path='/login' element={  <CreateAccount/>}/>
  <Route path='/dashboard' element={  <Dashboard/>}/>
 </Routes>



  )
}

export default App
