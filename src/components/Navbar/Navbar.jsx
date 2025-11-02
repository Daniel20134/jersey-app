import React, { useContext, useState } from 'react'
import { SlBasket } from 'react-icons/sl'
import { AiOutlineShopping } from "react-icons/ai";
import { IoSearchOutline } from "react-icons/io5";
import { Link } from 'react-router-dom'
import './Navbar.css'
import { JerseyContext } from '../../context/jerseyContext';
const Navbar = () => {

  const { login, setLogin, cartItems, totalItems } = useContext(JerseyContext)



  return (
    <div className='navbar'>
      <div className='navbar-first'>
        <div className='navbar-mini'>
          <Link to={'/'}>
            <h2>Bluedev Store</h2>
          </Link>
        </div>
      </div>
      <ul className="navbar-second">
        <li>Home</li>
        <li>Collections</li>
        <li>New</li>
        <li>Pricing</li>
      </ul>

      <div className='navbar-third'>
        <div className='navbar-icons'>
          <div className="navbar-icon">
            <IoSearchOutline size={25} color='black' className='search' />

            <AiOutlineShopping size={25} color='black' />
          </div>
          <div className='cart-icon' >
            <Link to={'/cart'}>
              <SlBasket size={25} color='black' />
              {
                totalItems > 0 ? <div className='red-circle'>
                  {totalItems}
                </div> : <></>
              }

            </Link>
          </div>
        </div>

        <button onClick={() => setLogin((prev) => !prev)} >
          Sign in
        </button>
      </div>

    </div>


  )
}

export default Navbar
