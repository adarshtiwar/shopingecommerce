// import React, { useContext, useState } from "react";
// import { ShopContext } from "../content/ShopContext";
// import { Link, useLocation } from "react-router-dom"; // Import Link and useLocation
// import { assets } from "../assets/assets"; // Ensure the path is correct

// const Collection = () => {
//   const { products, search, setSearch, setShowSearch } = useContext(ShopContext);
//   const [selectedCategories, setSelectedCategories] = useState([]);
//   const [sortByPrice, setSortByPrice] = useState(null); // 'lowToHigh' or 'highToLow'
  
//   const location = useLocation();

//   // Function to handle category filtering
//   const handleCategoryChange = (category) => {
//     setSelectedCategories((prev) =>
//       prev.includes(category)
//         ? prev.filter((c) => c !== category)
//         : [...prev, category]
//     );
//   };

//   // Function to handle price sorting
//   const handleSortByPrice = (order) => {
//     setSortByPrice(order);
//   };

//   // Filtered products based on selected categories
//   const filteredProducts = products.filter((product) =>
//     (selectedCategories.length > 0 ? selectedCategories.includes(product.category) : true)
//   );

//   // Sorting filtered products based on price
//   const sortedProducts = [...filteredProducts].sort((a, b) => {
//     if (sortByPrice === "lowToHigh") {
//       return a.price - b.price;
//     } else if (sortByPrice === "highToLow") {
//       return b.price - a.price;
//     }
//     return 0;
//   });

//   return (
//     <div className="flex flex-col sm:flex-row gap-4 pt-10 border-t">
//       {/* Filter Section */}
//       <div className="sm:w-1/4 w-full bg-gray-100 p-4 rounded-md shadow-md">
//         <h3 className="text-xl mb-4">Filter Options</h3>

//         {/* Category Filter */}
//         <div className="mb-6">
//           <h4 className="font-semibold mb-2">Category</h4>
//           <div className="flex flex-col space-y-2">
//             {["Men", "Women", "Kids"].map((category) => (
//               <label key={category} className="flex items-center">
//                 <input
//                   type="checkbox"
//                   value={category}
//                   onChange={() => handleCategoryChange(category)}
//                   checked={selectedCategories.includes(category)}
//                   className="mr-2"
//                 />
//                 {category}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Price Sorting */}
//         <div className="mb-6">
//           <h4 className="font-semibold mb-2">Sort by Price</h4>
//           <button
//             className={`block mb-2 ${sortByPrice === "lowToHigh" ? "font-bold" : ""}`}
//             onClick={() => handleSortByPrice("lowToHigh")}
//           >
//             Price: Low to High
//           </button>
//           <button
//             className={`block ${sortByPrice === "highToLow" ? "font-bold" : ""}`}
//             onClick={() => handleSortByPrice("highToLow")}
//           >
//             Price: High to Low
//           </button>
//         </div>
//       </div>

//       {/* Products Section */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
//   {sortedProducts.map((product) => (
//     <div key={product._id} className="border p-4 rounded-md shadow-sm">
//       <Link to={`/product/${product._id}`}>
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full h-40 object-cover mb-4 rounded-md"
//         />
//       </Link>
//       <h4 className="font-semibold">{product.name}</h4>
//       <p className="text-lg font-bold">₹{product.price}</p> {/* Format price */}
//     </div>
//   ))}
// </div>
//     </div>
//   );
// };

// export default Collection;



import React, { useContext, useState } from "react";
import { ShopContext } from "../content/ShopContext";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";

const Collection = () => {
  const { products, search } = useContext(ShopContext); // Using the search value from context
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortByPrice, setSortByPrice] = useState(null); // 'lowToHigh' or 'highToLow'
  
  const location = useLocation();

  // Function to handle category filtering
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // Function to handle price sorting
  const handleSortByPrice = (order) => {
    setSortByPrice(order);
  };

  // Filtered products based on selected categories and search term
  const filteredProducts = products
    .filter((product) => {
      // Check if the product matches the search term
      if (search) {
        return product.name.toLowerCase().includes(search.toLowerCase());
      }
      return true; // If no search, show all products
    })
    .filter((product) =>
      selectedCategories.length > 0 ? selectedCategories.includes(product.category) : true
    );

  // Sorting filtered products based on price
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortByPrice === "lowToHigh") {
      return a.price - b.price;
    } else if (sortByPrice === "highToLow") {
      return b.price - a.price;
    }
    return 0;
  });

  return (
    <div className="flex flex-col sm:flex-row gap-4 pt-10 border-t">
      {/* Filter Section */}
      <div className="sm:w-1/4 w-full bg-gray-100 p-4 rounded-md shadow-md">
        <h3 className="text-xl mb-4">Filter Options</h3>

        {/* Category Filter */}
        <div className="mb-6">
          <h4 className="font-semibold mb-2">Category</h4>
          <div className="flex flex-col space-y-2">
            {["Men", "Women", "Kids"].map((category) => (
              <label key={category} className="flex items-center">
                <input
                  type="checkbox"
                  value={category}
                  onChange={() => handleCategoryChange(category)}
                  checked={selectedCategories.includes(category)}
                  className="mr-2"
                />
                {category}
              </label>
            ))}
          </div>
        </div>

        {/* Price Sorting */}
        <div className="mb-6">
          <h4 className="font-semibold mb-2">Sort by Price</h4>
          <button
            className={`block mb-2 ${sortByPrice === "lowToHigh" ? "font-bold" : ""}`}
            onClick={() => handleSortByPrice("lowToHigh")}
          >
            Price: Low to High
          </button>
          <button
            className={`block ${sortByPrice === "highToLow" ? "font-bold" : ""}`}
            onClick={() => handleSortByPrice("highToLow")}
          >
            Price: High to Low
          </button>
        </div>
      </div>

      {/* Products Section */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {sortedProducts.map((product) => (
          <div key={product._id} className="border p-4 rounded-md shadow-sm">
            <Link to={`/product/${product._id}`}>
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover mb-4 rounded-md"
              />
            </Link>
            <h4 className="font-semibold">{product.name}</h4>
            <p className="text-lg font-bold">₹{product.price}</p> {/* Format price */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collection;
