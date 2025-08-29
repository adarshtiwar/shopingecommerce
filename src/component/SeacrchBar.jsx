import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../content/ShopContext';
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';

const SearchBar = () => {
    const { setSearch, showSearch, setShowSearch } = useContext(ShopContext);
    const [searchInput, setSearchInput] = useState('');
    const [visible, setVisible] = useState(true);
    const location = useLocation();

    useEffect(() => {
        setVisible(location.pathname.includes('/collection'));
    }, [location]);

    const handleSearch = () => {
        setSearch(searchInput);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const clearSearch = () => {
        setSearchInput('');
        setSearch('');
    };

    return showSearch && visible ? (
        <div className='flex items-center justify-center py-4'>
            <div className='relative w-3/4 md:w-1/2 lg:w-1/3'>
                <input 
                    value={searchInput} 
                    onChange={(e) => setSearchInput(e.target.value)} 
                    onKeyPress={handleKeyPress}
                    className='w-full p-3 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition duration-300 ease-in-out'
                    type="text" 
                    placeholder='Search for products...' 
                    aria-label="Search for products"
                />
                <div className='absolute inset-y-0 right-0 flex items-center pr-3'>
                    <button 
                        onClick={handleSearch} 
                        className='flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-lg transition-transform duration-300 hover:scale-110 hover:from-blue-600 hover:to-blue-700'
                        aria-label="Search"
                    >
                        <img 
                            src={assets.search_icon} 
                            alt="Search" 
                            className='w-5 h-5' 
                        />
                    </button>
                    <button 
                        onClick={() => {
                            setShowSearch(false);
                            clearSearch();
                        }} 
                        className='flex items-center justify-center w-10 h-10 text-white rounded-full cursor-pointer ml-2 shadow-lg transition-transform duration-300 hover:scale-110'
                        aria-label="Close search bar"
                    >
                        <img 
                            src={assets.cross_icon} 
                            alt="Close" 
                            className='w-4 h-4' 
                        />
                    </button>
                </div>
            </div>
        </div>
    ) : null;
}

export default SearchBar;