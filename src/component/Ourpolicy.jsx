import React from 'react';
import { assets } from '../assets/assets';
import Title from './Title'; // Make sure to import the Title component

const OurPolicy = () => {
  return (
    <>
      <div className='text-center text-3xl py-8'>
        <Title text1={'Our'} text2={'POLICY'} />
        <p className='w-3/4 mx-auto text-xs sm:text-sm md:text-base text-gray-600'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora sunt quas quam sapiente doloremque perspiciatis asperiores velit repudiandae eius unde delectus, adipisci voluptas esse totam nisi hic aliquam fugiat earum.
        </p>
      </div>

      <div className="my-10 flex justify-around"> {/* Flex row layout with spacing */}
        {/* Easy Exchange */}
        <div className="text-center">
          <img
            className="m-auto mb-2"
            src={assets.exchange_icon}
            alt="Easy Exchange"
          />
          <p className="font-semibold">Easy Exchange</p>
          <p className="text-gray-600">We offer hassle-free exchange.</p>
        </div>

        {/* 7 Days Return */}
        <div className="text-center">
          <img
            className="m-auto mb-2"
            src={assets.quality_icon}
            alt="7 Days Return"
          />
          <p className="font-semibold">7 Days Return</p>
          <p className="text-gray-600">We provide a 7 days free return policy.</p>
        </div>

        {/* Best Customer Support */}
        <div className="text-center">
          <img
            className="w-12 m-auto mb-2"
            src={assets.support_img}
            alt="Best Customer Support"
          />
          <p className="font-semibold">Best Customer Support</p>
          <p className="text-gray-600">We provide 24/7 customer support.</p>
        </div>
      </div>
    </>
  );
};

export default OurPolicy;
