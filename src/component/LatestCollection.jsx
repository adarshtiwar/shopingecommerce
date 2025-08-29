import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../content/ShopContext';
import Title from './Title';
import ProductItem from './Productitem';

const LatestCollection = () => {
  // Getting products from context
  const { products } = useContext(ShopContext);
  
  // State to store the latest products
  const [latestProducts, setLatestProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect to update latest products on component mount
  useEffect(() => {
    if (products.length > 0) {
      setLatestProducts(products.slice(0, 10));
      setLoading(false);
    } else {
      setError("No products available.");
      setLoading(false);
    }
  }, [products]);

  if (loading) {
    return <p className='text-center py-8 text-gray-600'>Loading...</p>;
  }

  if (error) {
    return <p className='text-center py-8 text-red-600'>{error}</p>;
  }

  return (
    <div className='text-center py-8'>
      {/* Title Section */}
      <Title text1={'LATEST'} text2={'COLLECTIONS'} />

      {/* Description */}
      <p className='w-3/4 mx-auto text-xs sm:text-sm md:text-base text-gray-600 mb-12'>
        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
      </p>

      {/* Products Grid */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-12 mx-auto'> 
        {latestProducts.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default LatestCollection;