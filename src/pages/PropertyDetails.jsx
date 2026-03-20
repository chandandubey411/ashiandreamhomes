import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { properties } from '../data/properties';
import { FiMapPin, FiHome, FiMaximize, FiCheckCircle, FiArrowLeft, FiPhoneCall } from 'react-icons/fi';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    // Find property by id (convert id param to number)
    const foundProperty = properties.find(p => p.id === parseInt(id));
    setProperty(foundProperty);
  }, [id]);

  if (!property) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Property Not Found</h2>
        <button onClick={() => navigate(-1)} className="text-primary font-semibold hover:underline">
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Banner Image */}
      <div className="w-full h-[60vh] max-h-[600px] relative">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 w-full px-4 sm:px-6 lg:px-8 pb-10 max-w-7xl mx-auto">
          <button 
            onClick={() => navigate(-1)} 
            className="mb-8 flex items-center gap-2 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white px-4 py-2 rounded-lg transition-colors font-medium border border-white/30 w-fit cursor-pointer"
          >
            <FiArrowLeft /> Back to Properties
          </button>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block py-1.5 px-4 mb-4 text-xs font-bold tracking-widest text-white uppercase bg-primary rounded-lg shadow-md">
                {property.status}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 leading-tight">{property.title}</h1>
              <div className="flex items-center gap-2 text-gray-200 text-lg">
                <FiMapPin className="text-secondary" />
                <span>{property.location}</span>
              </div>
            </div>
            <div className="bg-white p-4 rounded-xl shadow-xl border border-gray-100 min-w-[200px] text-center">
              <span className="block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Asking Price</span>
              <span className="block text-4xl font-bold text-primary">{property.price}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-10">
          {/* Key Details Overview */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <FiHome size={24} />
              </div>
              <div>
                <span className="block text-sm text-gray-500 font-medium">Property Type</span>
                <span className="block text-lg font-bold text-gray-900">{property.type}</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                <FiMaximize size={24} />
              </div>
              <div>
                <span className="block text-sm text-gray-500 font-medium">Super Area</span>
                <span className="block text-lg font-bold text-gray-900">{property.size}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">About this Property</h3>
            <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line">
              {property.description}
            </p>
          </div>

          {/* Amenities */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 border-b border-gray-100 pb-4">Key Amenities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {property.amenities?.map((amenity, idx) => (
                <div key={idx} className="flex items-center gap-3 text-gray-700 font-medium text-lg bg-gray-50 p-3 rounded-xl border border-gray-100 border-l-4 border-l-secondary">
                  <FiCheckCircle className="text-secondary shrink-0" size={20} />
                  {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-2xl shadow-xl border-t-8 border-secondary sticky top-28">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Interested in this property?</h3>
            <p className="text-gray-600 mb-8">Contact our experts for a detailed tour and pricing discussion.</p>
            
            <a href="tel:08800770072" className="w-full flex justify-center items-center gap-2 bg-primary text-white py-4 rounded-xl font-bold hover:bg-blue-900 transition-colors shadow-lg shadow-primary/30 mb-4">
              <FiPhoneCall size={20} />
              Call 08800770072
            </a>
            
            <Link to="/contact" className="w-full block text-center py-4 rounded-xl border-2 border-primary text-primary font-bold hover:bg-gray-50 transition-colors">
              Send an Enquiry
            </Link>
            
            <div className="mt-8 p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
              <span className="block text-sm text-gray-500 mb-1">Listed under Agent:</span>
              <span className="block font-bold text-gray-900">Rajesh Sharma</span>
              <Link to="/agent" className="text-secondary font-medium text-sm hover:underline mt-1 inline-block">View Agent Profile</Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PropertyDetails;
