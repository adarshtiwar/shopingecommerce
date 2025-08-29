import React from 'react';

const Title = ({ text1, text2 }) => {
  return (
    <div className='inline-flex items-center gap-3'>
      {/* First part of the title */}
      <p className='text-gray-500 text-lg md:text-xl tracking-wide'>{text1}</p>
      
      {/* Second part of the title */}
      <span className='text-gray-800 font-semibold text-lg md:text-xl'>{text2}</span>
      
      {/* Decorative line */}
      <hr className='h-[2px] w-16 bg-gray-800' />
    </div>
  );
};

export default Title;
