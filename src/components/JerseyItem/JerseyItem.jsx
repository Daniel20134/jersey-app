import React ,{useContext, useState} from 'react'
import './JerseyItem.css'
import { JerseyContext } from '../../context/jerseyContext'

const JerseyItem = ({ id , name , image , price , club , }) => {
    const {addToCart , removeFromCart , cartItems , totalItems} = useContext(JerseyContext)

  console.log(cartItems)
  console.log(totalItems)
    return (

        <div className='jersey-shirt' key={id}>
            <img src={image} alt="" />
            <p>{name}</p>
            <p>${price.toFixed(2)}</p>
                        {!cartItems[id]
                    ? <div className='add' onClick={() => addToCart(id)}>+</div>
                    : <div className='hero-item-counter'>
                        <div className='item-counter'>
                            <p className='minus' onClick={() => removeFromCart(id)}>-</p>
                            <p>{cartItems[id]}</p>
                            <p className='plus' onClick={() => addToCart(id)}>+</p>
                        </div>

                    </div>
            }
        </div>

    )
}

export default JerseyItem
