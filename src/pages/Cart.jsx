// import React, { useContext, useEffect, useState } from 'react';
// import { ShopContext } from '../content/ShopContext';
// import Title from '../component/Title';

// const Cart = () => {
//   const { products, currency, cartitems } = useContext(ShopContext);
//   const [cartdata, setCartData] = useState([]);

//   useEffect(() => {
//     const tempdata = [];
//     for (const productId in cartitems) {
//       const sizes = cartitems[productId]; // Assuming sizes are nested
//       for (const size in sizes) {
//         if (sizes[size] > 0) {
//           tempdata.push({
//             _id: productId,
//             size: size,
//             quantity: sizes[size],
//           });
//         }
//       }
//     }
//     setCartData(tempdata);
//   }, [cartitems]);

//   return (
//     <div className="border-t pt-14">
//       <div className="text-2xl mb-3">
//         <Title text1={'Your'} text2={'Cart'} />
//       </div>
//       <div>
//         {cartdata.map((item, index) => {
//           const productData = products.find((product) => product._id === item._id);
//           if (!productData) return null; // Skip if product data is missing
//           return (
//             <div key={index} className="py-4 border-t border-b">
//               <div className="flex items-start gap-6">
//                 {productData.image && productData.image[0] && (
//                   <img
//                     className="w-16 sm:w-20"
//                     src={productData.image[0]}
//                     alt={`${productData.name} thumbnail`}
//                   />
//                 )}
//                 <div>
//                   <div className="font-bold">{productData.name}</div>
//                   <div>Size: {item.size}</div>
//                   <div>Quantity: {item.quantity}</div>
//                   <div>Price: {currency}{' '}{productData.price * item.quantity}</div>
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Cart;
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../content/ShopContext";
import Title from "../component/Title";

const Cart = () => {
  const { products, currency, cartitems, updateCartItem } = useContext(ShopContext);
  const [cartdata, setCartData] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const shippingFee = 10.0; // Fixed shipping fee

  // Calculate cart data and subtotal
  useEffect(() => {
    const tempdata = [];
    let tempSubtotal = 0;

    for (const productId in cartitems) {
      const sizes = cartitems[productId];
      for (const size in sizes) {
        if (sizes[size] > 0) {
          const product = products.find((product) => product._id === productId);
          if (product) {
            const itemTotal = product.price * sizes[size];
            tempdata.push({
              _id: productId,
              name: product.name,
              size: size,
              quantity: sizes[size],
              price: product.price,
              image: product.image[0], // Assuming first image is used
            });
            tempSubtotal += itemTotal;
          }
        }
      }
    }

    setCartData(tempdata);
    setSubtotal(tempSubtotal);
  }, [cartitems, products]);

  const total = subtotal + shippingFee;

  return (
    <div className="border-t pt-14 max-w-7xl mx-auto p-6">
      {/* Title */}
      <div className="text-2xl mb-6">
        <Title text1={"Your"} text2={"Cart"} />
      </div>

      {/* Cart Items */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Cart Products */}
        <div className="md:col-span-2">
          {cartdata.length === 0 ? (
            <div className="text-center text-gray-600">
              Your cart is empty.
            </div>
          ) : (
            cartdata.map((item, index) => (
              <div key={index} className="py-4 border-t flex justify-between items-center">
                <div className="flex items-center gap-4">
                  {item.image && (
                    <img
                      className="w-20 h-20 object-cover rounded"
                      src={item.image}
                      alt={`${item.name}`}
                    />
                  )}
                  <div>
                    <div className="font-bold">{item.name}</div>
                    <div className="text-gray-600 text-sm">Size: {item.size}</div>
                    <div className="text-gray-600 text-sm">Price: {currency} {item.price}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => updateCartItem(item._id, item.size, -1)}
                    className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                  >
                    -
                  </button>
                  <input
                    type="text"
                    value={item.quantity}
                    className="border w-12 text-center rounded"
                    readOnly
                  />
                  <button
                    onClick={() => updateCartItem(item._id, item.size, 1)}
                    className="px-3 py-1 border rounded bg-gray-100 hover:bg-gray-200"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Summary */}
        <div className="bg-gray-100 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold mb-4">Cart Totals</h2>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Subtotal</span>
            <span>{currency} {subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Shipping Fee</span>
            <span>{currency} {shippingFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total</span>
            <span>{currency} {total.toFixed(2)}</span>
          </div>
          <button className="bg-black text-white w-full py-2 mt-4 rounded-lg hover:bg-gray-800">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

