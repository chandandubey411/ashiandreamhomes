import React from 'react';
import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';

const Testimonials = () => {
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
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Seller",
      content: "Sold my 3BHK flat within a month at a highly competitive price. Their marketing and network are truly commendable.",
      rating: 5,
    },
    {
      id: 4,
      name: "Pooja Singh",
      role: "First-time Buyer",
      content: "As a first-time buyer, I was anxious. But the team guided me through every step, from viewing properties to finalizing the loan.",
      rating: 4,
    }
  ];

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="What Our Clients Say" 
          subtitle="Testimonials" 
          description="Read real stories from families and investors who trusted us with their real estate journey."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map(test => (
            <TestimonialCard key={test.id} testimonial={test} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
