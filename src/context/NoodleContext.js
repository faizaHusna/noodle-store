import React, { createContext, useState } from "react";

export const NoodleContext = createContext();

export const NoodleProvider = ({ children }) => {
  const [cart, setCart] = useState(0);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCart((prevCart) => prevCart + 1);
    setCartItems((prevItems) => [...prevItems, item]);
  };

  const resetCart = () => {
    setCart(0);
    setCartItems([]);
  };

  return (
    <NoodleContext.Provider value={{ cart, addToCart, resetCart, cartItems }}>
      {children}
    </NoodleContext.Provider>
  );
};