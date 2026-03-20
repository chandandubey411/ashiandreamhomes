import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiMaximize, FiHome } from 'react-icons/fi';

const PropertyCard = ({ property }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-gray-200/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
          {property.status || 'For Sale'}
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary font-bold px-3 py-1.5 rounded-lg shadow-md">
          {property.price}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-secondary mb-2 font-medium">
          <FiMapPin />
          <span className="truncate">{property.location}</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-4 line-clamp-1 group-hover:text-primary transition-colors">
          {property.title}
        </h3>

        {/* Features */}
        <div className="flex items-center gap-4 py-4 border-y border-gray-100 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <FiHome className="text-primary/70" />
            <span className="text-sm font-medium">{property.type || 'Apartment'}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <FiMaximize className="text-primary/70" />
            <span className="text-sm font-medium">{property.size || '1200 sq.ft'}</span>
          </div>
        </div>

        {/* Action */}
        <Link
          to={`/property/${property.id || 1}`}
          className="block w-full text-center py-3 px-4 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-white transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default PropertyCard;
