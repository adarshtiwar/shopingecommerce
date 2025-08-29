import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../content/ShopContext';
import Title from './Title';
import ProductItem from './Productitem';

const Bestseller = () => {
  const { products } = useContext(ShopContext); // Access products from context
  const [bestSeller, setBestSeller] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  useEffect(() => {
    if (!products) {
      setError('No products available');
      setLoading(false);
      return;
    }

    // Filter products with bestseller: true
    const bestProduct = products.filter((item) => item.bestseller); // Ensure 'bestseller' matches the field in the product objects
    setBestSeller(bestProduct.slice(0, 5)); // Show top 5 best-sellers
    setLoading(false); // Set loading to false after fetching
  }, [products]);

  if (loading) {
    return <div className="text-center py-10">Loading best sellers...</div>; // Loading message
  }

  if (error) {
    return <div className="text-center text-red-500 py-10">{error}</div>; // Error message
  }

  return (
    <div className='my-10'>
      {/* Title Section */}
      <div className='text-center text-3xl py-8'>
        <Title text1={'Best'} text2={'SELLERS'} />
        <p className='w-3/4 mx-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Discover our top-selling products that our customers love!
        </p>
      </div>

      {/* Products Grid */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
        {bestSeller.length > 0 ? (
          bestSeller.map((item, index) => (
            <ProductItem
              key={index}
              id={item._id}
              image={item.image[0]} // Assuming each image is an array; adjust accordingly
              name={item.name}
              price={item.price}
              alt={`Image of ${item.name}`} // Accessibility improvement
            />
          ))
        ) : (
          <p>No best sellers available</p> // Show message if no best-sellers found
        )}
      </div>
    </div>
  );
};

export default Bestseller;