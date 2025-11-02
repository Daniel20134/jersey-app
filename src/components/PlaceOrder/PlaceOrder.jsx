import React, { useContext } from 'react'
import './PlaceOrder.css'
import { JerseyContext } from '../../context/jerseyContext'
const PlaceOrder = () => {

    const { DiscountedPrice } = useContext(JerseyContext)

    return (
        <div className='place-order'>
            <div className='place-order-left'>
                <h2>Delivery Information</h2>
                <div className="multi-fields">
                    <input type="text" placeholder='First-name' />
                    <input type="text" placeholder='Last-name' />
                </div>
                <input type="email" placeholder='Email Address' />
                <input type="text" placeholder='Street' />
                <div className='multi-fields'>
                    <input type="text" placeholder='City' />
                    <input type="text" placeholder='State' />
                </div>
                <div className='multi-fields'>
                    <input type="text" placeholder='Zip code' />
                    <input type="text" placeholder='Country' />
                </div>
                <input type="Number" placeholder='Phone' />
            </div>
            <div className='place-order-right'>
                <h2>Cart Totals</h2>
                <div className='place-order-items' >

                    <div className="place-order-item">
                        <p>Subtotal</p>
                        <p>${DiscountedPrice().toFixed(2)}</p>
                    </div>
                    <hr />
                    <div className='place-order-item'>
                        <p>Delivery Fee</p>
                        <p>${2}</p>
                    </div>
                    <hr />
                    <div className='place-order-item'>
                        <p>Total</p>
                        <p>${DiscountedPrice() + 2}</p>
                    </div>
                    <hr />
                </div>



                <button className='place-order-button'>PROCEED TO PAYMENT</button>

            </div>
        </div>
    )
}

export default PlaceOrder
