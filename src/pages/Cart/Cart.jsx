import React from 'react'
import './Cart.css'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import CartTotal from '../../components/CartTotal/CartTotal'



const Cart = () => {
  return (
    <div className='cart'>
      <div className="cart-page">
        <Navbar />
        <CartTotal />
      </div>
      <div className="cart-footer">
        <Footer />
      </div>

    </div>
  )
}

export default Cart
