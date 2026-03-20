import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import { FiX, FiZoomIn } from 'react-icons/fi';
import g1 from '../assets/gallery/gallery1.jpeg';
import g2 from '../assets/gallery/gallery2.jpeg';
import g3 from '../assets/gallery/gallery3.jpeg';
import g4 from '../assets/gallery/gallery4.jpeg';
import g5 from '../assets/gallery/gallery5.jpeg';
import gi1 from '../assets/gallery/gallery_int_1_1773996745756.png';
import gi2 from '../assets/gallery/gallery_int_2_1773996762773.png';

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState('');

  const images = [
    { id: 1, src: g1, alt: "Modern Villa Exterior" },
    { id: 2, src: g2, alt: "Living Room Design" },
    { id: 3, src: g3, alt: "Spacious Kitchen" },
    { id: 4, src: g4, alt: "Luxury Bedroom" },
    { id: 5, src: g5, alt: "Garden View" },
    { id: 6, src: gi1, alt: "Luxury Interior" },
    { id: 7, src: gi2, alt: "Designer Kitchen" },
  ];

  const openLightbox = (image) => {
    setCurrentImage(image.src);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading 
          title="Project Gallery" 
          subtitle="Visual Tour" 
          description="Take a visual tour of our premium properties and projects in Raj Nagar Extension."
        />

        {/* Gallery Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map(img => (
            <div 
              key={img.id} 
              className="relative rounded-2xl overflow-hidden shadow-md group cursor-pointer aspect-[4/3]"
              onClick={() => openLightbox(img)}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
                <div className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center mb-3 group-hover:scale-100 scale-50 transition-transform duration-500">
                  <FiZoomIn size={24} />
                </div>
                <span className="font-medium text-lg tracking-wide">{img.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-gray-900/95 flex items-center justify-center p-4 backdrop-blur-sm">
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-primary text-white rounded-full flex items-center justify-center transition-colors border border-white/20"
          >
            <FiX size={28} />
          </button>
          
          <div className="max-w-6xl w-full max-h-[90vh] relative">
            <img 
              src={currentImage} 
              alt="Gallery Preview" 
              className="w-full h-full object-contain max-h-[85vh] rounded-lg shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
