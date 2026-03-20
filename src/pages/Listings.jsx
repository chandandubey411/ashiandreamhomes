import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';

const Listings = () => {
  const [visibleCount, setVisibleCount] = useState(8);
  const [sortBy, setSortBy] = useState('Newest First');

  // Clone properties to sort without mutating original array
  let sortedProperties = [...properties];
  if (sortBy === 'Price: Low to High') {
    sortedProperties.sort((a, b) => parseInt(a.price.replace(/[^\d]/g, '')) - parseInt(b.price.replace(/[^\d]/g, '')));
  } else if (sortBy === 'Price: High to Low') {
    sortedProperties.sort((a, b) => parseInt(b.price.replace(/[^\d]/g, '')) - parseInt(a.price.replace(/[^\d]/g, '')));
  }

  const displayedProperties = sortedProperties.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 4);
  };

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="All Listings" 
          subtitle="Explore Options" 
          description="Browse our complete directory of properties currently available across Ghaziabad."
        />

        {/* Results Header */}
        <div className="mt-12 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <p className="text-gray-600 font-medium">Showing <span className="font-bold text-gray-900">{displayedProperties.length}</span> of <span className="font-bold text-gray-900">{properties.length}</span> Properties</p>
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-gray-600">Sort By:</label>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
            >
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProperties.map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {/* Load More or Pagination fallback */}
        {visibleCount < properties.length && (
          <div className="mt-16 text-center">
            <button 
              onClick={handleLoadMore}
              className="px-8 py-4 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all shadow-md"
            >
              Load More Listings
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;
