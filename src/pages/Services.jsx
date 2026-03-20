import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { FiHome, FiKey, FiTrendingUp, FiBriefcase, FiCheckCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: <FiHome size={40} />,
      title: "Property Buying",
      desc: "We help you find your dream home matched to your budget and lifestyle preferences with end-to-to support.",
      features: ["Verified Listings", "Site Visit Assistance", "Negotiation Support"]
    },
    {
      icon: <FiKey size={40} />,
      title: "Selling Assistance",
      desc: "Get the best price for your property. We handle marketing, viewings, and paperwork to ensure a smooth sale.",
      features: ["Market Valuation", "Professional Photography", "Legal Assistance"]
    },
    {
      icon: <FiCheckCircle size={40} />,
      title: "Rental Services",
      desc: "Find reliable tenants or the perfect rental home with our comprehensive lease management services.",
      features: ["Tenant Background Check", "Lease Drafting", "Rent Collection Tracking"]
    },
    {
      icon: <FiTrendingUp size={40} />,
      title: "Investment Consulting",
      desc: "Strategic advice on real estate portfolios to maximize profitability and long-term capital appreciation.",
      features: ["ROI Analysis", "Market Trends Insights", "Pre-launch Offers"]
    }
  ];

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Our Services" 
          subtitle="What We Offer" 
          description="Comprehensive real estate solutions tailored to your needs. From buying and selling to professional consulting."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 md:p-10 rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="w-20 h-20 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg">{service.desc}</p>
              
              <ul className="space-y-3 border-t border-gray-100 pt-6">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-gray-700 font-medium">
                    <FiCheckCircle className="text-secondary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 bg-primary rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">Need Expert Real Estate Advice?</h2>
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto relative z-10">
            Our team of professionals is ready to help you navigate the Raj Nagar Extension property market.
          </p>
          <Link to="/contact" className="inline-block px-8 py-4 bg-secondary text-white font-bold rounded-xl hover:bg-amber-600 transition-all shadow-lg relative z-10">
            Contact Us Today
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
