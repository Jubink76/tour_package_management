// components/HomePackages.jsx
import React, { useEffect, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import PackageCard from './PackageCard';
import { useNavigate } from 'react-router-dom';

const HomePackages = () => {
  const [packages, setPackages] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
  const fetchPackages = async () => {
    try {
      const res = await axiosInstance.get('/packages/');
      setPackages(res.data.slice(0, 4)); // Limit to first 4
    } catch (error) {
      console.error('Error fetching packages:', error);
    }
  };

  fetchPackages();
}, []);

  return (
    <div className="max-w-7xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold mb-6 text-center">Popular Tour Packages</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map(pkg => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>

      <div className="text-center mt-8">
        <button
          onClick={() => navigate('/packages')}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          Explore More Packages
        </button>
      </div>
    </div>
  );
};

export default HomePackages;
