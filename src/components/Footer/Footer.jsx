import React from 'react'
import './Footer.css'
import { FaFacebookSquare } from "react-icons/fa";
import { CiInstagram } from "react-icons/ci";
import { BsTwitterX } from "react-icons/bs";
import { FaTiktok } from "react-icons/fa";

const Footer = () => {
    return (
        <div className='footer'>
            <h1 className='footer-logo'>Bluedev store</h1>
            <div className='footer-content'>

                <div className="footer-content-left">
                    <div className='footer-left'>
                        <h2>About Us</h2>
                        <ul>
                            <li>FAQs</li>
                            <li>Shipping and Delivery</li>
                            <li>Return and exchanges</li>
                            <li>Contact us</li>
                        </ul>
                    </div>
                    <div className='footer-middle'>
                        <h2>Shop</h2>
                        <ul>
                            <li>Men's Jerseys</li>
                            <li>Women's Jerseys</li>
                            <li>Kids Jersey</li>
                            <li>Customises Jerseys</li>
                        </ul>
                    </div>
                    <div className='footer-right'>
                        <h2>Contact us</h2>
                    
                            <ul>
                            <li>Facebook</li>
                            <li>Instagram</li>
                            <li>Twitter</li>
                            <li>Tiktok</li>
                        </ul>
                    
                    </div>
                </div>
                <div className="footer-content-right">
                    <h1>Stay in Touch</h1>
                    <div className='footer-cta'>
                        <input type="email" placeholder='Type your email' />
                        <button>Submit</button>
                    </div>
                </div>
            </div>
          
          <div className='footer-line'></div>
          <div className='footer-copyright'>
                 <div className='footer-icons'>
                       <FaFacebookSquare size={25} />
                     <CiInstagram size={25} />
                       <BsTwitterX size={25} />
                 </div>
                 <p>©Copyright 2025 . All Rights Reserved</p>
          </div>
        </div>
    )
}

export default Footer
