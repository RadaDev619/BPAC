import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom'
import { Public } from './pages/Public'
import Login from './pages/Login'
import Vet from './components/vet/VetHome'
import Shelter from './components/Shelter/SHelterHome'
import User from './components/User/UserHome'


function App() {

  return (
    <BrowserRouter>
     <Routes>
      <Route path='/' index element={<Public/>} />
      <Route path='/login' element={<Login/>}/>
      <Route path='/vet' element={<Vet/>}/>
      <Route path='/shelter' element={<Shelter/>}/>
      <Route path='/user' element={<User/>}/>
     </Routes>
    </BrowserRouter>
  )
}

export default App
