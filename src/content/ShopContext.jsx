import React, { createContext, useEffect, useState } from "react";
// import { products } from "../assets/assets";
import { products } from "../assets/assets";
import { toast } from "react-toastify";
export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const [currency, setCurrency] = useState("INR"); // Use currency code instead of symbol
  const [deliveryFees, setDeliveryFees] = useState(10);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
const [cartitems,setcartitems]=useState({})
const addtocart=async(itemId,size)=>{
  let cartData=structuredClone(cartitems);
  if (cartData[itemId]) {
    if (!size) {
      toast.error('Plese select the size');
      return;
      
    }
    if (cartData[itemId][size]) {
      cartData[itemId][size]+=1;
      
    }
    else{
      cartData[itemId][size]=1;
    }
  
    
  }
  else{
    cartData[itemId]={};
    cartData[itemId][size]=1;
  }
  setcartitems(cartData)
}
  // Filter products based on the search term
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

const getcartcount=()=>{
  let totalcount=0;
  for(const items in cartitems){
    for(const item in cartitems[items]){
      try { if(cartitems[items][item]>0){
        totalcount+=cartitems[items][item];
      }
        
      } catch (error) {
        
      }
    }
  } return totalcount;
}
  const value = {
    products,
    filteredProducts,
    currency,
    deliveryFees,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    setCurrency,
    setDeliveryFees,cartitems,addtocart,getcartcount
  };

  return (
    <ShopContext.Provider value={value}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;