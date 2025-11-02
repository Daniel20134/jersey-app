import React, { useContext, useState } from 'react'
import Home from './pages/Home/Home'
import { JerseyContext } from './context/jerseyContext'
import LoginPopup from './components/LoginPopup/LoginPopup'
import { Routes, Route } from 'react-router-dom'
import Cart from './pages/Cart/Cart'
import Order from './pages/Order/Order'



const App = () => {
  const { login, setLogin } = useContext(JerseyContext)
  return (
    <>
      {login ? <LoginPopup /> : <></>}
      <div className='app'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<Order />} />
        </Routes>

      </div>
    </>

  )
}

export default App
