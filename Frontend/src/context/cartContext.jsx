
import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import React from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      axios.get("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => setCart(res.data));
    }
  }, [token]);

  const addToCart = async (projectId) => {
    if (!token) {
      alert("Please login first");
      return;
    }
    await axios.post("http://localhost:5000/api/cart/add", 
      { project_id: projectId, qty: 1 },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Added to cart!");
  };

  const removeFromCart = async (id) => {
    await axios.delete(`http://localhost:5000/api/cart/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};