import React from 'react';

const WhatsAppButton = () => {
  const phoneNumber = "918800770072"; // Indian country code + number
  const message = "Hi Ashiana Dream Homes! I'm interested in finding a property in Raj Nagar Extension.";
  const encodedMessage = encodeURIComponent(message);
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-2 rounded-full shadow-lg shadow-[#25D366]/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-10 h-10"
      >
        <path d="M16.6 14c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.2-.5-.5-1-1.1-1.4-1.7-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.3.2-.4.1-.2 0-.4 0-.5C10 9 9.3 7.6 9 7c-.1-.4-.3-.5-.5-.5h-.5c-.2 0-.5.2-.7.4-.6.6-1.5 1.7-1.5 3.1s1.4 2.9 1.6 3.2c.2.3 2.1 3.4 5.3 4.7 2.4 1 2.8 1 3.8.9.9-.1 1.9-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.2-.1-.5-.2-.8-.3zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.4.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.1c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3C4.1 14.8 3.6 13.4 3.6 12 3.6 7.4 7.4 3.6 12 3.6s8.4 3.8 8.4 8.4-3.8 8.4-8.4 8.4z" />
      </svg>
      {/* Tooltip visible on hover for desktop */}
      <span className="absolute right-full mr-4 bg-white text-gray-900 text-sm px-3 py-1.5 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap font-medium hidden md:block">
        Chat with us
      </span>
    </a>
  );
};

export default WhatsAppButton;
