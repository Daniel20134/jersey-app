import React, { useContext, useState } from 'react'
import './CartTotal.css'
import { jerseyData } from '../../assets/index.js'
import { JerseyContext } from '../../context/jerseyContext.jsx'
import {Link} from 'react-router-dom'

const CartTotal = () => {

  const { cartItems, removeFromCart, totalItems ,totalCartAmount ,slashPrice , DiscountedPrice } = useContext(JerseyContext)
  console.log(totalItems)
   
  const [data , setData] = useState({
      promocode : ""
  
  })

  let [discount , setDiscount] = useState(null)


  const onchangeHandler = (event) => {
     const name = event.target.name
     const value = event.target.value
     setData((prev) => ({...prev , [name] : value}))
     console.log(value)
  }

  const onSubmitHandler = (event) => {
  event.preventDefault();
  if (totalItems > 0) {
    const discountValue = slashPrice(data.promocode);
    setDiscount(discountValue); // save discount in state
    console.log("Discount applied:", discountValue);
    setData({ promocode: "" });
  }
};



  
  return (
    <div className='cart-display'>
      <div className='cart-title'>
        <p>Items</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      <div className='cart-items'>
        {jerseyData.map((jersey, index) => {
          if (cartItems[jersey.id] > 0) {
            return <div key={jersey.id}>
              <div className='cart-item' key={jersey.id}>
                <img src={jersey.image} alt="" />
                <p>{jersey.name}</p>
                <p>${jersey.price.toFixed(2)}</p>
                <p>{cartItems[jersey.id]}</p>
                <p>${jersey.price * cartItems[jersey.id]}</p>
                <p onClick={() => removeFromCart(jersey.id)} className='cart-item-remove'>X</p>
              </div>
              <hr />
            </div>
          }
        })}
      </div>
      <div className='cart-bottom'>
        <div className="cart-left">
          <h2>Cart Totals</h2>
          <div className='cart-left-item'>
            <p>Subtotal</p>
            <p>${DiscountedPrice()}</p>
          </div>
          <hr />
          <div className='cart-left-item'>
            <p>Delivery Fee</p>
            <p>${2}</p>
          </div>
          <hr />
          <div className='cart-left-item'>
            <p>Total</p>
            <p>${DiscountedPrice() + 2 }</p>
          </div>
          <hr />
        <Link to={'/order'}>
           <button>PROCEED TO CHECKOUT</button>
        </Link>
        </div>

        <div className="cart-right">
          <p>If you have a promocode enter it here</p>
          <div className='cart-right-input'>
            <input type="text" placeholder='promocode' name='promocode' value={data.promocode} onChange={onchangeHandler} />
            <button onClick={onSubmitHandler} >Submit</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
