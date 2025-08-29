import React from 'react';
import { assets } from '../assets/assets';

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row border border-gray-400'>
      {/* Hero Left Side */}
      <div className='w-full sm:w-1/2 flex flex-col items-start justify-center py-10 px-5'>
        <div className='text-[#414141]'>
          <div className='flex items-center gap-2'>
            <p className='w-8 md:w-11 h-[2px] bg-[#414141]'></p>
            <span className='font-medium text-sm md:text-base'>OUR</span>
          </div>

          <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed'>Latest Arrivals</h1>

          <div className='flex items-center gap-2 mt-3'>
            <p className='font-semibold text-sm md:text-base cursor-pointer transition duration-300 hover:text-blue-600'>SHOP NOW</p>
            <p className='w-8 md:w-11 h-[1px] bg-[#414141]'></p>
          </div>
        </div>
      </div>

      {/* Hero Right Side */}
      <div className='w-full sm:w-1/2 heroimg'>
        <img className='w-full h-[70vh] object-cover rounded-lg' src={assets.hero_img} alt="Latest fashion arrivals" />
      </div>
    </div>
  );
};

export default Hero;