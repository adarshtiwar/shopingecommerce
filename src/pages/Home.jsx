import React from 'react'
import Hero from '../component/Hero'
import LatestCollection from '../component/LatestCollection'
import Bestseller from '../component/Bestseller'
import OurPolicy from '../component/Ourpolicy'

const Home = () => {
  return (
    <div>
      <Hero/>
      <LatestCollection/>
      <Bestseller/>
      <OurPolicy/>
    </div>
  )
}

export default Home
