import axios from "../axios";
import { useState, useEffect, createContext } from "react";

const AppContext = createContext({
  data: [],
  isError: "",
  cart: [],
  addToCart: (product) => {},
  removeFromCart: (productId) => {},
  refreshData:() =>{},
  updateStockQuantity: (productId, newQuantity) =>{}
  
});

export const AppProvider = ({ children }) => {
  console.log("Starting context")
  const [data, setData] = useState([]);
  const [isError, setIsError] = useState("");
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);


  const addToCart = (product) => {
    const existingProductIndex = cart.findIndex((item) => item.id === product.id);
    if (existingProductIndex !== -1) {
      console.log("Item present in cart")
      const updatedCart = cart.map((item, index) =>
        index === existingProductIndex
          ? { ...item, Productquantity: item.Productquantity + 1 }
          : item
      );
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    } else {
      console.log(" Not Present in cart")
      const updatedCart = [...cart, { ...product, Productquantity: 1 }];
      setCart(updatedCart);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
  };

  const removeFromCart = (productId) => {
    console.log("productID",productId)
    const updatedCart = cart.filter((item) => item.id !== productId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    console.log("CART",cart)
  };

  const refreshData = async () => {
    try {
      console.log("calling api from context Started /products",data)
      const response = await axios.get("/products");
      setData(response.data);
      console.log("calling api from context completed /products",data)
    } catch (error) {
      setIsError(error.message);
    }
  };
  useEffect(() => {
    console.log("Context useffect called")
    refreshData();
  }, []);

  const clearCart =() =>{
    setCart([]);
  }

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
  
  return (
    <AppContext.Provider value={{ data, isError, cart, addToCart, removeFromCart,refreshData, clearCart  }}>
      {
        console.log("context",data,"Cart",cart)
      }
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;