import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { FiMapPin, FiPhoneCall, FiMail, FiClock } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.name && formData.phone) {
      setIsSubmitting(true);
      
      const formPayload = new FormData();
      // Replace with your Web3Forms access key generated for Ashianadreamhomes@gmail.com
      formPayload.append("access_key", "YOUR_WEB3FORMS_ACCESS_KEY_HERE");
      formPayload.append("name", formData.name);
      formPayload.append("phone", formData.phone);
      formPayload.append("message", formData.message);

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formPayload
        });

        const data = await response.json();

        if (data.success) {
          setStatus('Message sent successfully! We will contact you soon.');
          setFormData({ name: '', phone: '', message: '' });
        } else {
          setStatus('Something went wrong. Please try again.');
        }
      } catch (error) {
        setStatus('Error submitting form. Please check your connection.');
      } finally {
        setIsSubmitting(false);
        setTimeout(() => setStatus(''), 5000);
      }
    }
  };

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Contact Us" 
          description="Have a question or want to schedule a property visit? Reach out to us today."
        />
        
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg shadow-gray-200/50">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <FiMapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">Office Address</h4>
                    <p className="text-gray-600 mt-1">Shop No-11, Ajnara integrity, Raj Nagar Extension Rd,<br /> Raj Nagar Extension, Ghaziabad, Uttar Pradesh 201003, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <FiPhoneCall size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">Phone Number</h4>
                    <a href="tel:08800770072" className="text-gray-600 mt-1 hover:text-primary transition-colors inline-block font-bold">08800770072</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0">
                    <FiClock size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">Working Hours</h4>
                    <p className="text-gray-600 mt-1">Tue–Sun: 10:00 AM – 7:00 PM</p>
                    <p className="text-accent font-medium mt-1">Monday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="bg-gray-200 h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg border border-gray-100 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1776093.8811213109!2d75.72155550679308!3d29.605623375708504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1de71eafafd%3A0x99c536c8d287a9d8!2sAshiana%20Dream%20Homes-%20Property%20Dealer%20Raj%20Nagar%20Extension!5e0!3m2!1sen!2sin!4v1774002943433!5m2!1sen!2sin" 
                className="w-full h-full" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Ashiana Dream Homes Location Map"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg shadow-gray-200/50">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h3>
            
            {status && (
              <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-xl border border-green-200">
                {status}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-gray-400"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number <span className="text-red-500">*</span></label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-gray-400"
                  placeholder="+91 8800770072"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message (Optional)</label>
                <textarea
                  id="message"
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-gray-400 resize-none"
                  placeholder="Tell us what kind of property you are looking for..."
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-white py-4 px-6 rounded-xl font-bold hover:bg-blue-900 transition-colors shadow-lg shadow-primary/30 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending inquiry...' : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
