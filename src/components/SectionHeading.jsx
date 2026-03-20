import React from 'react';

const SectionHeading = ({ subtitle, title, description, align = 'center' }) => {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : align === 'left' ? 'text-left' : 'text-right'}`}>
      {subtitle && (
        <span className="inline-block py-1 pr-3 pl-1 mb-3 text-sm font-semibold tracking-wider text-secondary uppercase border-l-4 border-secondary rounded-r-md bg-secondary/10">
          <span className="ml-2">{subtitle}</span>
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
      {description && (
        <p className={`text-gray-600 max-w-2xl text-lg ${align === 'center' ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
