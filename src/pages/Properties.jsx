import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import PropertyCard from '../components/PropertyCard';
import { FiFilter, FiSearch } from 'react-icons/fi';
import { properties } from '../data/properties';

const Properties = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  const filters = ['All', 'Apartment', 'Villa', 'Commercial', 'Ready to Move'];

  // Filter properties by type/status and search query
  const filteredProperties = properties.filter(p => {
    const matchesFilter = activeFilter === 'All' || p.type === activeFilter || p.status === activeFilter;
    const matchesSearch = p.location.toLowerCase().includes(searchQuery.toLowerCase()) || p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const displayedProperties = filteredProperties.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Featured Properties" 
          subtitle="Our Portfolio" 
          description="Explore our handpicked selection of premium properties in Raj Nagar Extension and surrounding areas."
        />

        {/* Filters and Search Bar */}
        <div className="mt-12 mb-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 text-gray-500 font-medium mr-2">
              <FiFilter /> Filter by:
            </span>
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${activeFilter === filter ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'}`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="Search by location or title..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none shadow-sm"
            />
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProperties.length > 0 ? (
            displayedProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))
          ) : (
            <div className="col-span-full py-10 text-center text-gray-500 font-medium">
              No properties found matching your criteria.
            </div>
          )}
        </div>

        {/* Load More */}
        {visibleCount < filteredProperties.length && (
          <div className="mt-16 text-center">
            <button 
              onClick={handleLoadMore}
              className="px-8 py-4 border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all shadow-md"
            >
              Load More Properties
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Properties;
