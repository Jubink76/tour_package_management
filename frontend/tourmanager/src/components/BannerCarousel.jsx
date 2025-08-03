import React, { useEffect, useState } from 'react';
import { getBanners } from '../api/bannerApi';

const BannerCarousel = () => {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    getBanners()
      .then(data => setBanners(data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners]);

  if (banners.length === 0) return null;

  return (
    <div className="relative w-full h-[400px] overflow-hidden">
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`
            absolute top-0 left-0 w-full h-full transition-opacity duration-1000 
            ${current === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}
          `}
        >
          <img
            src={banner.image}
            alt={banner.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 px-6 py-3 rounded-lg text-white text-xl text-center font-semibold">
            {banner.title}
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-3 w-full flex justify-center items-center space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              current === index ? 'bg-white' : 'bg-white/50'
            } transition-colors duration-300`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default BannerCarousel;
