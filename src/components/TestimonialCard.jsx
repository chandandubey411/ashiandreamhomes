import React from 'react';
import { FaStar } from 'react-icons/fa';

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg shadow-gray-200/50 relative border-t-4 border-secondary hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col">
      {/* Quote Icon */}
      <div className="absolute -top-6 right-8 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg text-2xl font-serif">
        "
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-6 text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} size={18} className={i < (testimonial.rating || 5) ? 'text-secondary' : 'text-gray-200'} />
        ))}
      </div>

      {/* Content */}
      <p className="text-gray-600 leading-relaxed italic mb-8 flex-grow">
        "{testimonial.content}"
      </p>

      {/* User */}
      <div className="flex items-center gap-4 mt-auto">
        <div className="w-14 h-14 rounded-full bg-gray-100 overflow-hidden border-2 border-primary/20 shrink-0">
          {testimonial.image ? (
            <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl h-full">
              {testimonial.name?.charAt(0) || 'U'}
            </div>
          )}
        </div>
        <div>
          <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
          <span className="text-sm text-secondary font-medium">{testimonial.role || 'Happy Client'}</span>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
