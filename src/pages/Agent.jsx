import React from 'react';
import SectionHeading from '../components/SectionHeading';
import { FiPhoneCall, FiMail, FiMapPin, FiAward } from 'react-icons/fi';

const Agent = () => {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Meet Our Expert Team" 
          subtitle="Real Estate Professionals" 
          description="Dedicated to helping you find the perfect property with transparent advice and deep local market knowledge."
        />

        <div className="mt-16 max-w-4xl mx-auto bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden flex flex-col md:flex-row border border-gray-100">
          {/* Agent Image */}
          <div className="md:w-2/5 relative h-[400px] md:h-auto">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1474&q=80" 
              alt="Lead Agent" 
              className="w-full h-full object-cover"
            />
            {/* Experience Badge */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 bg-secondary text-white rounded-lg flex items-center justify-center">
                <FiAward size={24} />
              </div>
              <div>
                <span className="block font-bold text-gray-900 leading-tight">10+ Years</span>
                <span className="block text-xs font-semibold text-gray-500 uppercase">Experience</span>
              </div>
            </div>
          </div>

          {/* Agent Details */}
          <div className="p-8 md:p-12 md:w-3/5">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Rajesh Sharma</h2>
            <p className="text-primary font-semibold text-lg mb-6">Lead Property Consultant</p>

            <p className="text-gray-600 mb-8 leading-relaxed">
              With over a decade of experience in the Ghaziabad real estate market, Rajesh specializes in premium residential and commercial properties in Raj Nagar Extension and surrounding areas. His deep understanding of local market trends ensures clients get the best return on investment.
            </p>

            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4 text-gray-700">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <FiMapPin />
                </div>
                <span className="font-medium text-lg">Raj Nagar Extension & Morta Specialist</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:08800770072" className="flex-1 px-6 py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-900 transition-all shadow-lg flex items-center justify-center gap-2 group">
                <FiPhoneCall className="group-hover:scale-110 transition-transform" /> Contact Now
              </a>
              <a href="mailto:info@ashianadreamhomes.com" className="px-6 py-4 bg-gray-100 text-gray-900 font-bold rounded-xl hover:bg-gray-200 transition-all shadow flex items-center justify-center gap-2 group">
                <FiMail className="group-hover:scale-110 transition-transform" /> Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agent;
