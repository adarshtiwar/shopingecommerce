import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ShopContext } from '../content/ShopContext';
import { assets, products } from '../assets/assets';

const Product = () => {
  const { productId } = useParams();
  const { Products ,addtocart} = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [selectedSize, setSelectedSize] = useState(null); // State for selected size
  const [activeTab, setActiveTab] = useState('description'); // Tab state for Description and Reviews

  const fetchProductData = async () => {
    products.forEach((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
  };

  return productData ? (
    <div className="max-w-screen-lg mx-auto border-t-2 pt-10 px-8">
      <div className="flex gap-8">
        {/* Left Section: Image Gallery */}
        <div className="flex">
          {/* Thumbnail Images */}
          <div className="flex flex-col gap-4 pr-4 overflow-y-auto">
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className="w-20 h-20 object-cover cursor-pointer hover:opacity-80 transition-opacity border border-gray-300 rounded-lg"
                alt={`Product ${index + 1}`}
              />
            ))}
          </div>
          
          {/* Main Image */}
          <img
            className="w-[500px] h-auto rounded-lg shadow-lg object-cover"
            src={image}
            alt="Selected Product"
          />
        </div>

        {/* Right Section: Product Details */}
        <div className="flex-1">
          <h1 className="text-3xl font-semibold mb-2">{productData.title}</h1>

          {/* Star Rating */}
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>
          <div className="flex items-center gap-1 mb-4"> 
            {[...Array(4)].map((_, index) => (
              <img key={index} src={assets.star_icon} alt="star" className="w-5 h-5 text-yellow-500" />
            ))}
            <img src={assets.star_dull_icon} alt="star" className="w-5 h-5 text-gray-400" />
            <span className="text-gray-600 ml-2">(122 reviews)</span>
          </div>

          <p className="text-2xl font-bold text-gray-800 mb-4">${productData.price}</p>
          <p className="text-lg text-gray-500 mb-6">{productData.description}</p>

          {/* Size Selection Section */}
          <div className="flex flex-col gap-4 mb-6">
            <p className="font-medium">Select Size</p>
            <div className="flex gap-2">
              {productData.sizes.map((size, index) => (
                <button
                  key={index}
                  onClick={() => handleSizeSelect(size)}
                  className={`px-4 py-2 border rounded-lg transition-colors ${
                    selectedSize === size
                      ? 'bg-black text-white' // Highlight selected size
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button onClick={()=>addtocart(productData._id,selectedSize)} className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
            ADD TO CART
          </button>
        </div>
      </div>

      {/* Tab Section for Description and Reviews */}
      <div className="mt-12">
        <div className="flex border-b border-gray-300 mb-6">
          <button
            onClick={() => setActiveTab('description')}
            className={`px-6 py-3 text-lg font-medium ${
              activeTab === 'description' ? 'border-b-2 border-black text-black' : 'text-gray-500'
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-3 text-lg font-medium ${
              activeTab === 'reviews' ? 'border-b-2 border-black text-black' : 'text-gray-500'
            }`}
          >
            Reviews
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'description' && (
          <div className="text-gray-700 text-md leading-relaxed">
            <p>{productData.description}</p>
            <div className="mt-6 text-sm text-gray-500 space-y-2">
              <p>100% Original product.</p>
              <p>Cash on delivery is available on this product.</p>
              <p className='mb-5'>Easy return and exchange policy within 7 days.</p>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="text-gray-700 text-md leading-relaxed">
            <h2 className="text-xl font-medium mb-4">Customer Reviews</h2>
            <p>⭐️⭐️⭐️⭐️☆</p>
            <p className="text-gray-600">"Great product! Exactly as described. Highly recommend."</p>
            <p className="text-gray-600 mt-4">"Good quality but a bit expensive. Overall satisfied."</p>
            <p className="mb-[40px] text-gray-600 mt-4">"Not what I expected. The color was slightly off."</p>
          </div>
        )}
      </div>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
