import React from 'react'
import Navbar from '../components/Navbar'
import BannerCarousel from '../components/BannerCarousel'
import Footer from '../components/Footer'
import HomePackages from '../components/HomePackages'
const HomePage = () => {
  return (
    <div>
        <Navbar />
        <BannerCarousel />
        <HomePackages />
        <Footer />
    </div>
  )
}

export default HomePage