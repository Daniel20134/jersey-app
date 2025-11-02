import { createContext, useEffect, useState } from "react";
import { jerseyData } from '../assets/index'

// 1. Create the context object
export const JerseyContext = createContext(null);

// 2. Create the Provider component
export const JerseyContextProvider = ({ children }) => {
  // State you want to share globally
  const [active, setActive] = useState(null)
  const [login, setLogin] = useState(false)
  const [cartItems, setCartItems] = useState({})
  let [discount , setDiscount] = useState(null)
  // Global functions
  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }))
    }
    else {
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }))
    }
  }

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }))
  }

  const totalItems = Object.values(cartItems).reduce((sum, qty) => sum + qty, 0)
  // convert the object into array and add the values the qty is the value and the 0 is sum

  const totalCartAmount = () => {
    let total = 0
    

    for (let i = 0; i < jerseyData.length; i++) {
      let jersey = jerseyData[i]
      let quantity = cartItems[jersey.id]
      if (quantity > 0) {
        total += jersey.price * cartItems[jersey.id]
      }
    }
    return Number(total.toFixed(2));

  }

  const DiscountedPrice = () => {
if (discount === 0 || discount === null)  {
  return totalCartAmount()
}
else {
  return totalCartAmount() - discount
}
}


useEffect(() => {
  console.log("Cart total:", totalCartAmount());
}, [cartItems]);


const slashPrice = (value) => {
  let promocode = "bluedev"
    if (value === promocode) {
    return totalCartAmount() / 10
   } 
  return 0
}

  const context_value = {
    addToCart,
    removeFromCart,
    cartItems,
    setCartItems,
    login,
    setLogin,
    active,
    setActive,
    totalItems,
    jerseyData,
    totalCartAmount,
    slashPrice,
    DiscountedPrice
  }

  useEffect(() => { console.log(cartItems) }, [cartItems])

  return (
    <JerseyContext.Provider
      value={context_value}
    >
      {children}
    </JerseyContext.Provider>
  );
};

