import React, { useContext } from "react";
import PropTypes from "prop-types"; // Import PropTypes for prop validation
import { ShopContext } from "../content/ShopContext";  // Updated import path
import { Link } from "react-router-dom";

const ProductItem = ({ id, name, image, price }) => {
  const { currency } = useContext(ShopContext);

  // Format price based on currency
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency || 'USD', // Fallback to 'USD' if currency is not defined
  }).format(price);

  return (
    <Link to={`/product/${id}`} className='block'>
      <div className='overflow-hidden transition-transform transform hover:scale-105'>
        <img 
          src={image} 
          alt={name} 
          className='w-full h-auto transition ease-in-out' 
          onError={(e) => { e.target.src = 'path/to/placeholder-image.jpg'; }} // Placeholder image on error
        />
        <p className='pb-1 text-sm font-semibold'>{name}</p>
        <p className='text-sm'>{formattedPrice}</p>
      </div>
    </Link>
  );
};

// Prop validation
ProductItem.propTypes = {
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
};

export default ProductItem;