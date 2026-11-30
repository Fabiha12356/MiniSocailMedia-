import { useState } from 'react'


import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import CreateAccount from './Components/CreateAccount'
import { Route,Routes } from 'react-router-dom'

export const App = () => {
  return (

 <Routes>
  <Route path='/' element={  <CreateAccount/>}/>
  <Route path='/login' element={  <CreateAccount/>}/>
 </Routes>



  )
}

export default App
