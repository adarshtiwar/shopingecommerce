import React, { useContext, useEffect, useRef, useState } from 'react';
import { assets } from '../assets/assets';
import { NavLink, Link } from 'react-router-dom';
import { ShopContext } from '../content/ShopContext';

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [showLogin, setShowLogin] = useState(false); // State for Login Modal
  const dropdownRef = useRef(null);
  
  const { setShowSearch, getcartcount } = useContext(ShopContext);

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);
  const toggleSidebar = () => setVisible(prev => !prev);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className='flex items-center justify-between py-5 font-medium'>
      <Link to='/'><img src={assets.logo} className="w-36" alt="Logo" /></Link>
      
      <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
        <li><NavLink to="/" className='flex flex-col items-center gap-1'>Home</NavLink></li>
        <li><NavLink to="/collection" className='flex flex-col items-center gap-1'>Collection</NavLink></li>
        <li><NavLink to="/about" className='flex flex-col items-center gap-1'>About</NavLink></li>
        <li><NavLink to="/contact" className='flex flex-col items-center gap-1'>Contact</NavLink></li>
        <li><NavLink to="/login" className='flex flex-col items-center gap-1'>Login</NavLink></li>
      </ul>

      <div className="flex items-center gap-6">
        <img onClick={() => setShowSearch(true)} src={assets.search_icon} className='w-5 cursor-pointer' alt="Search" />

        <div className='relative' ref={dropdownRef}>
          <img
            src={assets.profile_icon}
            className='w-5 cursor-pointer'
            alt="Profile"
            onClick={toggleDropdown}
          />
          {isDropdownOpen && (
            <div className='absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg'>
              <ul className='text-sm text-gray-700'>
                <li className='hover:bg-gray-100 px-4 py-2'><NavLink to="/profile">My Profile</NavLink></li>
                <li className='hover:bg-gray-100 px-4 py-2'><NavLink to="/order">Order</NavLink></li>
                <li className='hover:bg-gray-100 px-4 py-2'>
                  <button onClick={() => setShowLogin(true)} className='w-full text-left'>Login</button>
                </li>
              </ul>
            </div>
          )}
        </div>

        <Link to='/cart' className='relative'>
          <img src={assets.cart_icon} className='w-5 min-w-5' alt="Cart" />
          <p className="absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white rounded-full text-[8px]">
            {getcartcount()}
          </p>
        </Link>

        <img onClick={toggleSidebar} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt="Menu" />
      </div>

      {/* Sidebar Menu */}
      <div className={`absolute top-0 right-0 bottom-0 bg-white transition-all ${visible ? 'w-full' : 'w-0'} overflow-hidden`}>
        <div className='flex flex-col text-gray-600 p-4'>
          <button onClick={toggleSidebar} className="text-left">Close</button>
          <NavLink onClick={() => setVisible(false)} to="/" className='py-2'>Home</NavLink>
          <NavLink onClick={() => setVisible(false)} to="/collection" className='py-2'>Collection</NavLink>
          <NavLink onClick={() => setVisible(false)} to="/about" className='py-2'>About</NavLink>
          <NavLink onClick={() => setVisible(false)} to="/contact" className='py-2'>Contact</NavLink>
          <NavLink onClick={() => setVisible(false)} to="/login" className='py-2'>Login</NavLink>
        </div>
      </div>

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-md shadow-lg w-96">
            <h2 className="text-lg font-semibold">Login</h2>
            <input type="text" placeholder="Username" className="border p-2 w-full mt-3" />
            <input type="password" placeholder="Password" className="border p-2 w-full mt-3" />
            <button className="bg-blue-600 text-white px-4 py-2 mt-4 w-full">Login</button>
            <button onClick={() => setShowLogin(false)} className="text-red-500 mt-2 w-full">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;
