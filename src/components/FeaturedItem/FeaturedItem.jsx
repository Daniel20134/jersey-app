import { useContext } from 'react'
import './FeaturedItem.css'
import { JerseyContext } from '../../context/jerseyContext'

const FeaturedItem = ({ image, name, price, id }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(JerseyContext)
  console.log(cartItems)

  const test = true

  return (
    <div>
      <div className='featured-item-card'>
        <img src={image} alt="" />
        <p>{name}</p>
        <p>${price.toFixed(2)}</p>
        {!cartItems[id] ? <div className='add-icon' onClick={() => addToCart(id)}>+</div>
          : <div className='hero-item-counter-icon'>
            <div className='item-counter-icon'>
              <p className='plus-icon' onClick={() => removeFromCart(id)}>-</p>
              <p>{cartItems[id]}</p>
              <p className='minus-icon' onClick={() => addToCart(id)}>+</p>
            </div>

          </div>
        }
      </div>

    </div>
  )
}

export default FeaturedItem
