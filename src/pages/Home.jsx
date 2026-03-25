import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiHome, FiTrendingUp, FiCheckCircle, FiPhoneCall } from 'react-icons/fi';
import SectionHeading from '../components/SectionHeading';
import PropertyCard from '../components/PropertyCard';
import TestimonialCard from '../components/TestimonialCard';
import { properties } from '../data/properties';

const Home = () => {
  // Use first 3 properties as featured
  const featuredProperties = properties.slice(0, 3);

  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Homebuyer",
      content: <><span className="text-[#FFC000]">Ashiana</span> <span className="text-[#ED1C24]">Dream</span> <span className="text-[#2D6A42]">Homes</span> made finding our dream house in Raj Nagar Extension a breeze. Their transparency and professionalism are unmatched in the area.</>,
      rating: 5,
    },
    {
      id: 2,
      name: "Sneha Sharma",
      role: "Property Investor",
      content: "I have invested in multiple properties through them. Their market knowledge regarding Meerut Road and Morta areas is exceptional.",
      rating: 5,
    }
  ];

  const whyChooseUs = [
    {
      icon: <FiShield size={32} />,
      title: "Verified Listings",
      desc: "Every property is thoroughly background-checked for secure transactions."
    },
    {
      icon: <FiHome size={32} />,
      title: "Local Expertise",
      desc: "Deep knowledge of Raj Nagar Extension, Morta, and Meerut Road."
    },
    {
      icon: <FiTrendingUp size={32} />,
      title: "Best ROI",
      desc: "We help identify properties with the highest potential for appreciation."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
            alt="Real Estate" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gray-900/60 mix-blend-multiply"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <span className="inline-block py-1.5 px-4 mb-6 text-sm font-bold tracking-widest text-secondary uppercase bg-white/10 backdrop-blur-md rounded-full border border-white/20">
            Welcome to <span className="text-[#FFC000]">Ashiana</span> <span className="text-[#ED1C24]">Dream</span> <span className="text-[#2D6A42]">Homes</span>
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Find Your Dream Home in <span className="text-secondary">Raj Nagar Extension</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light">
            Buy, sell, and invest in premium properties across Ghaziabad with trusted local experts.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/properties" className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-blue-900 transition-all shadow-lg shadow-primary/30 flex items-center justify-center gap-2 group">
              View Properties
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-all shadow-lg flex items-center justify-center">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Service Areas Highlight */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">Our Prime Service Areas</p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 lg:gap-16">
            {['Raj Nagar Extension', 'Meerut Road', 'Humtum Road', 'Morta'].map((area, idx) => (
              <div key={area} className="flex items-center gap-2 text-gray-700 font-semibold text-lg">
                <FiCheckCircle className="text-accent" />
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <SectionHeading 
              title="Featured Properties" 
              subtitle="Exclusive Selection" 
              description="Discover the finest properties handpicked for our discerning clients."
              align="left"
            />
            <Link to="/properties" className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-blue-900 mb-6 group">
              Explore All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          
          <div className="mt-10 md:hidden text-center">
            <Link to="/properties" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary font-bold rounded-xl border-2 border-primary hover:bg-primary hover:text-white transition-colors">
              Explore All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 rounded-l-full -mr-32 blur-3xl content-empty pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading 
            title={<>Why Choose <span className="text-[#FFC000]">Ashiana</span> <span className="text-[#ED1C24]">Dream</span> <span className="text-[#2D6A42]">Homes</span>?</>} 
            subtitle="The Ashiana Advantage" 
            description="We combine local expertise with transparent practices to ensure you get the best property deals."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
            {whyChooseUs.map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 transition-transform duration-300 text-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading 
            title="What Our Clients Say" 
            subtitle="Testimonials" 
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
            {testimonials.map(test => (
              <TestimonialCard key={test.id} testimonial={test} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary z-0"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80')] mix-blend-overlay opacity-20 bg-cover bg-center z-0"></div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Find Your Dream Home?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Take the first step towards your new property. Contact our experts today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto px-8 py-4 bg-secondary text-white font-bold rounded-xl hover:bg-amber-600 transition-all shadow-lg flex items-center justify-center">
              Schedule a Visit
            </Link>
            <a href="tel:08800770072" className="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all backdrop-blur-md flex items-center justify-center gap-2">
              <FiPhoneCall /> Call 08800770072
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
