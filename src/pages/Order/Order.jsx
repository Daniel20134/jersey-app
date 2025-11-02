import React from 'react'
import './Order.css'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import PlaceOrder from '../../components/PlaceOrder/PlaceOrder'

const Order = () => {

    
    return (
        <div className='order-page'>
            <div className='order'>
                <Navbar />
                <PlaceOrder />

            </div>
            <div className='order-footer'>
                <Footer />
            </div>

        </div>
    )
}

export default Order
