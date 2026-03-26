import React from 'react';
import { Link } from 'react-router-dom';
import { FiMapPin, FiPhoneCall, FiClock, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} alt="Ashiana Dream Homes" className="h-12 w-auto object-contain bg-white rounded-lg p-1" />
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-tight">
                  <span className="text-[#FFC000]">Ashiana</span> <span className="text-[#ED1C24]">Dream</span>
                </span>
                <span className="text-xs text-[#2D6A42] tracking-widest font-bold uppercase mt-0.5">Homes</span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              Your trusted partner for buying, selling, and investing in premium properties in Raj Nagar Extension, Ghaziabad. We bring transparency and professionalism to your real estate journey.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <FiTwitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-secondary after:rounded-full">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-secondary transition-colors inline-block">Home</Link></li>
              <li><Link to="/properties" className="hover:text-secondary transition-colors inline-block">Properties</Link></li>
              <li><Link to="/services" className="hover:text-secondary transition-colors inline-block">Our Services</Link></li>
              <li><Link to="/listings" className="hover:text-secondary transition-colors inline-block">All Listings</Link></li>
              <li><Link to="/contact" className="hover:text-secondary transition-colors inline-block">Contact Us</Link></li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-secondary after:rounded-full">Service Areas</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>Raj Nagar Extension</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>Meerut Road</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>Humtum Road</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>Morta</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-12 after:h-1 after:bg-secondary after:rounded-full">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center shrink-0">
                  <FiMapPin className="text-secondary" />
                </div>
                <span className="text-sm">Shop No-11, Ajnara integrity,<br /> Raj Nagar Extension Rd, Raj Nagar Extension, Ghaziabad,<br/>Uttar Pradesh 201003, India</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center shrink-0">
                  <FiPhoneCall className="text-secondary" />
                </div>
                <a href="tel:08800770072" className="text-sm hover:text-white transition-colors font-bold">08800770072</a>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center shrink-0">
                  <FiClock className="text-secondary" />
                </div>
                <div className="text-sm">
                  <p>Tue–Sun: 10 AM – 7 PM</p>
                  <p className="text-accent mt-0.5">Mon: Closed</p>
                </div>
              </li>
            </ul>
          </div>
          
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} <span className="text-[#FFC000]">Ashiana</span> <span className="text-[#ED1C24]">Dream</span> <span className="text-[#2D6A42]">Homes</span>. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
